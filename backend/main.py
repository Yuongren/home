from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from typing import List, Optional
from jose import JWTError, jwt
import os
import hashlib
from dotenv import load_dotenv

from database import SessionLocal, engine, Base
from models import User, Job, Service
from schemas import UserCreate, Token

# ==================== ENV & DB ====================

load_dotenv()
Base.metadata.create_all(bind=engine)

# ==================== APP ====================

app = FastAPI(
    title="HomeReps API",
    version="1.0.0",
    description="Home repair service marketplace API"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==================== SECURITY ====================

SECRET_KEY = os.getenv("SECRET_KEY", "change-this-in-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/login")

# ==================== UTILS ====================

def get_password_hash(password: str) -> str:
    pepper = os.getenv("PEPPER", "home-reps-pepper-12345")
    return hashlib.sha256(f"{password}{pepper}".encode()).hexdigest()

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return get_password_hash(plain_password) == hashed_password

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=15))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ==================== AUTH ====================

async def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if not email:
            raise credentials_exception
    except JWTError:
        raise credentials_exception

    user = db.query(User).filter(User.email == email).first()
    if not user:
        raise credentials_exception
    return user

# ==================== DEFAULT DATA ====================

def init_default_data(db: Session):
    if db.query(Service).count() == 0:
        db.add_all([
            Service(
                name="Electrical Repair",
                category="electrical",
                duration="1-2 hours",
                price_range="$50-$150",
                is_green_certified=True,
                description="Fix electrical issues, outlets, lighting",
                icon="⚡"
            ),
            Service(
                name="Plumbing Fix",
                category="plumbing",
                duration="1-3 hours",
                price_range="$75-$200",
                is_green_certified=True,
                description="Leaks, fixtures, pipe repairs",
                icon="🔧"
            ),
        ])
        db.commit()

    if db.query(User).count() == 0:
        db.add(User(
            name="Test User",
            email="test@example.com",
            phone="123-456-7890",
            password=get_password_hash("password123"),
            role="customer",
            rating=0.0,
            is_active=True,
            bio="",
            profile_image=""
        ))
        db.commit()

# ==================== AUTH ROUTES ====================

@app.post("/api/register", response_model=Token)
def register(user: UserCreate, db: Session = Depends(get_db)):
    if db.query(User).filter(User.email == user.email).first():
        raise HTTPException(status_code=400, detail="Email already registered")

    new_user = User(
        name=user.name,
        email=user.email,
        phone=user.phone,
        password=get_password_hash(user.password),
        role=user.role,
        rating=0.0,
        is_active=True,
        bio="",
        profile_image=""
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    token = create_access_token(
        {"sub": new_user.email},
        timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    )

    return {"access_token": token, "token_type": "bearer", "user": new_user}

@app.post("/api/login", response_model=Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == form_data.username).first()
    if not user or not verify_password(form_data.password, user.password):
        raise HTTPException(status_code=401, detail="Incorrect email or password")

    token = create_access_token(
        {"sub": user.email},
        timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    )

    return {"access_token": token, "token_type": "bearer", "user": user}

# ==================== CORE ROUTES ====================

@app.get("/api/health")
def health():
    return {"status": "healthy", "timestamp": datetime.utcnow()}

@app.get("/api/services")
def get_services(db: Session = Depends(get_db)):
    return db.query(Service).all()

# ==================== JOB ROUTES ====================

@app.get("/api/jobs/open")
def get_open_jobs(db: Session = Depends(get_db)):
    jobs = db.query(Job).filter(Job.status == "open").all()
    return jobs

@app.post("/api/jobs")
def create_job(
    job_data: dict,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role != "customer":
        raise HTTPException(status_code=403, detail="Only customers can post jobs")

    job = Job(
        title=job_data["title"],
        description=job_data["description"],
        location=job_data["location"],
        urgency=job_data["urgency"],
        budget=float(job_data["budget"]),
        status="open",
        customer_id=current_user.id,
        created_at=datetime.utcnow()
    )
    db.add(job)
    db.commit()
    db.refresh(job)
    return job

@app.get("/api/my-jobs")
def get_my_jobs(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role == "customer":
        return db.query(Job).filter(Job.customer_id == current_user.id).all()

    quoted_ids = [q.job_id for q in current_user.quotes]
    return db.query(Job).filter(Job.id.in_(quoted_ids)).all()

# ==================== STARTUP ====================

@app.on_event("startup")
def startup():
    db = SessionLocal()
    try:
        init_default_data(db)
    finally:
        db.close()

# ==================== RUN ====================

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

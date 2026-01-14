from pydantic import BaseModel, EmailStr, Field, validator
from typing import List, Optional, Dict, Any
from datetime import datetime, date
from enum import Enum

# Enums
class Role(str, Enum):
    CUSTOMER = "customer"
    PRO = "pro"

class Urgency(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"

class JobStatus(str, Enum):
    OPEN = "open"
    ASSIGNED = "assigned"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"
    CANCELLED = "cancelled"

class QuoteStatus(str, Enum):
    PENDING = "pending"
    ACCEPTED = "accepted"
    REJECTED = "rejected"

# User Schemas
class UserBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    phone: str = Field(..., min_length=10, max_length=20)
    role: Role

class UserCreate(UserBase):
    password: str = Field(..., min_length=6)
    
    @validator('password')
    def password_strength(cls, v):
        if len(v) < 6:
            raise ValueError('Password must be at least 6 characters long')
        return v

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    phone: str
    role: str
    rating: Optional[float] = None
    bio: Optional[str] = None  # Add = None to make it optional
    profile_image: Optional[str] = None  # Add = None to make it optional
    is_active: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

class UserUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=100)
    phone: Optional[str] = Field(None, min_length=10, max_length=20)
    bio: Optional[str]
    profile_image: Optional[str]

# Auth Schemas
class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse

class TokenData(BaseModel):
    email: Optional[str] = None

class ForgotPassword(BaseModel):
    email: EmailStr

class ResetPassword(BaseModel):
    token: str
    new_password: str = Field(..., min_length=6)

# Job Schemas
class JobBase(BaseModel):
    title: str = Field(..., min_length=5, max_length=200)
    description: str = Field(..., min_length=10)
    location: str = Field(..., min_length=5)
    urgency: Urgency
    budget: float = Field(..., gt=0)
    service_ids: List[int] = []

class JobCreate(JobBase):
    pass

class JobUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=5, max_length=200)
    description: Optional[str] = Field(None, min_length=10)
    location: Optional[str] = Field(None, min_length=5)
    urgency: Optional[Urgency]
    budget: Optional[float] = Field(None, gt=0)
    status: Optional[JobStatus]

class JobResponse(JobBase):
    id: int
    customer_id: int
    pro_id: Optional[int]
    status: JobStatus
    created_at: datetime
    updated_at: datetime
    quotes_count: int = 0
    customer: Optional[UserResponse] = None
    pro: Optional[UserResponse] = None
    services: List["ServiceResponse"] = []
    
    class Config:
        from_attributes = True

# Quote Schemas
class QuoteBase(BaseModel):
    amount: float = Field(..., gt=0)
    materials: Optional[str]
    estimated_hours: int = Field(..., gt=0)
    job_id: int

class QuoteCreate(QuoteBase):
    pass

class QuoteUpdate(BaseModel):
    amount: Optional[float] = Field(None, gt=0)
    materials: Optional[str]
    estimated_hours: Optional[int] = Field(None, gt=0)
    status: Optional[QuoteStatus]

class QuoteResponse(QuoteBase):
    id: int
    pro_id: int
    status: QuoteStatus
    created_at: datetime
    pro: Optional[UserResponse] = None
    job: Optional[JobResponse] = None
    
    class Config:
        from_attributes = True

# Service Schemas
class ServiceBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    category: str = Field(..., min_length=2, max_length=50)
    duration: str = Field(..., min_length=2, max_length=50)
    price_range: str = Field(..., min_length=2, max_length=50)
    is_green_certified: bool = False
    description: Optional[str]
    icon: Optional[str]

class ServiceCreate(ServiceBase):
    pass

class ServiceResponse(ServiceBase):
    id: int
    
    class Config:
        from_attributes = True

# Review Schemas
class ReviewBase(BaseModel):
    rating: float = Field(..., ge=1, le=5)
    comment: Optional[str] = Field(None, max_length=500)
    pro_id: int

class ReviewCreate(ReviewBase):
    job_id: int

class ReviewResponse(ReviewBase):
    id: int
    customer_id: int
    job_id: int
    created_at: datetime
    customer: Optional[UserResponse] = None
    
    class Config:
        from_attributes = True

# Certification Schemas
class CertificationBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    issuer: str = Field(..., min_length=2, max_length=100)
    issue_date: date
    expiry_date: date
    credential_id: Optional[str]

class CertificationCreate(CertificationBase):
    pass

class CertificationResponse(CertificationBase):
    id: int
    user_id: int
    days_until_expiry: Optional[int] = None
    
    class Config:
        from_attributes = True

# Availability Schemas
class AvailabilityBase(BaseModel):
    day_of_week: int = Field(..., ge=0, le=6)
    start_time: str
    end_time: str
    is_available: bool = True

class AvailabilityCreate(AvailabilityBase):
    pass

class AvailabilityResponse(AvailabilityBase):
    id: int
    user_id: int
    
    class Config:
        from_attributes = True

# Search Schemas
class SearchQuery(BaseModel):
    query: Optional[str] = None
    category: Optional[str] = None
    location: Optional[str] = None
    min_budget: Optional[float] = None
    max_budget: Optional[float] = None
    urgency: Optional[Urgency] = None
    green_certified: Optional[bool] = None
    sort_by: Optional[str] = "created_at"
    sort_order: Optional[str] = "desc"

# Dashboard Stats
class DashboardStats(BaseModel):
    total_jobs: int
    active_jobs: int
    pending_quotes: int
    total_earnings: float
    avg_rating: float
    upcoming_jobs: int

JobResponse.model_rebuild()
QuoteResponse.model_rebuild()
ReviewResponse.model_rebuild()
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Table, Text
from sqlalchemy.orm import relationship
from database import Base
from datetime import datetime

# Many-to-many relationship tables
user_services = Table(
    'user_services',
    Base.metadata,
    Column('user_id', Integer, ForeignKey('users.id'), primary_key=True),
    Column('service_id', Integer, ForeignKey('services.id'), primary_key=True)
)

job_services = Table(
    'job_services',
    Base.metadata,
    Column('job_id', Integer, ForeignKey('jobs.id'), primary_key=True),
    Column('service_id', Integer, ForeignKey('services.id'), primary_key=True)
)

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(100), unique=True, nullable=False, index=True)
    phone = Column(String(20), nullable=False)
    password = Column(String(255), nullable=False)  # CHANGED TO 'password' from 'password_hash'
    role = Column(String(20), nullable=False)  # 'customer' or 'pro'
    rating = Column(Float, default=0.0)
    bio = Column(Text)
    profile_image = Column(String(255))
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # One-to-many relationships
    jobs_posted = relationship("Job", back_populates="customer", foreign_keys="Job.customer_id")
    jobs_assigned = relationship("Job", back_populates="pro", foreign_keys="Job.pro_id")
    quotes = relationship("Quote", back_populates="pro")
    reviews_received = relationship("Review", back_populates="pro", foreign_keys="Review.pro_id")
    reviews_given = relationship("Review", back_populates="customer", foreign_keys="Review.customer_id")
    certifications = relationship("Certification", back_populates="user")
    availabilities = relationship("Availability", back_populates="user")
    
    # Many-to-many relationships
    services = relationship("Service", secondary=user_services, back_populates="users")

class Job(Base):
    __tablename__ = "jobs"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=False)
    location = Column(String(200), nullable=False)
    urgency = Column(String(20), nullable=False)
    budget = Column(Float, nullable=False)
    status = Column(String(20), default="open")
    customer_id = Column(Integer, ForeignKey("users.id"))
    pro_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    completed_at = Column(DateTime, nullable=True)
    
    customer = relationship("User", foreign_keys=[customer_id], back_populates="jobs_posted")
    pro = relationship("User", foreign_keys=[pro_id], back_populates="jobs_assigned")
    quotes = relationship("Quote", back_populates="job", cascade="all, delete-orphan")
    services = relationship("Service", secondary=job_services, back_populates="jobs")

class Quote(Base):
    __tablename__ = "quotes"
    
    id = Column(Integer, primary_key=True, index=True)
    amount = Column(Float, nullable=False)
    materials = Column(Text)
    estimated_hours = Column(Integer, nullable=False)
    status = Column(String(20), default="pending")
    job_id = Column(Integer, ForeignKey("jobs.id"))
    pro_id = Column(Integer, ForeignKey("users.id"))
    created_at = Column(DateTime, default=datetime.utcnow)
    expires_at = Column(DateTime)
    
    job = relationship("Job", back_populates="quotes")
    pro = relationship("User", back_populates="quotes")

class Service(Base):
    __tablename__ = "services"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    category = Column(String(50), nullable=False)
    duration = Column(String(50), nullable=False)
    price_range = Column(String(50), nullable=False)
    is_green_certified = Column(Boolean, default=False)
    description = Column(Text)
    icon = Column(String(50))
    
    users = relationship("User", secondary=user_services, back_populates="services")
    jobs = relationship("Job", secondary=job_services, back_populates="services")

class Review(Base):
    __tablename__ = "reviews"
    
    id = Column(Integer, primary_key=True, index=True)
    rating = Column(Float, nullable=False)
    comment = Column(Text)
    customer_id = Column(Integer, ForeignKey("users.id"))
    pro_id = Column(Integer, ForeignKey("users.id"))
    job_id = Column(Integer, ForeignKey("jobs.id"))
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    customer = relationship("User", foreign_keys=[customer_id], back_populates="reviews_given")
    pro = relationship("User", foreign_keys=[pro_id], back_populates="reviews_received")
    job = relationship("Job")

class Certification(Base):
    __tablename__ = "certifications"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    issuer = Column(String(100), nullable=False)
    issue_date = Column(DateTime, nullable=False)
    expiry_date = Column(DateTime, nullable=False)
    credential_id = Column(String(100))
    user_id = Column(Integer, ForeignKey("users.id"))
    
    # Relationships
    user = relationship("User", back_populates="certifications")

class Availability(Base):
    __tablename__ = "availabilities"
    
    id = Column(Integer, primary_key=True, index=True)
    day_of_week = Column(Integer, nullable=False)  # 0=Monday, 6=Sunday
    start_time = Column(String(10), nullable=False, default="09:00")
    end_time = Column(String(10), nullable=False, default="17:00")
    is_available = Column(Boolean, default=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    
    # Relationships
    user = relationship("User", back_populates="availabilities")
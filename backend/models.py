from sqlalchemy import (
    Column, String, Integer, Float, Boolean, Text, DateTime, Enum, ForeignKey
)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
import enum
from .database import Base


class ProfileStatus(str, enum.Enum):
    pending = "pending"
    approved = "approved"
    rejected = "rejected"


class Gender(str, enum.Enum):
    male = "male"
    female = "female"


class UserRole(str, enum.Enum):
    admin = "admin"
    member = "member"


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, nullable=True, index=True)
    member_id = Column(String(20), unique=True, nullable=True, index=True)  # e.g. VM-801
    mobile = Column(String(15), unique=True, nullable=True, index=True)
    hashed_password = Column(String(255), nullable=False)
    role = Column(Enum(UserRole), nullable=False, default=UserRole.member)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    profile = relationship("Profile", back_populates="user", uselist=False)


class Profile(Base):
    __tablename__ = "profiles"

    id = Column(Integer, primary_key=True, index=True)
    member_id = Column(String(20), unique=True, index=True)  # VM-801
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)

    # Basic identity
    name = Column(String(255), nullable=False)
    gender = Column(Enum(Gender), nullable=False)
    age = Column(Integer)
    dob = Column(String(20))  # stored as string DD/MM/YYYY
    height = Column(String(20))  # e.g. "5'6\""
    photo_url = Column(String(500), nullable=True)

    # Religion / caste
    religion = Column(String(100), default="Hindu")
    caste = Column(String(100))
    mother_tongue = Column(String(100))

    # Contact
    phone = Column(String(20))
    parent_phone = Column(String(20))
    contact_person = Column(String(100))
    contact_timing = Column(String(100))

    # Education & Career
    education = Column(String(255))
    job = Column(String(255))
    employed_in = Column(String(100))  # Govt / Private / Business / Not working
    salary = Column(String(100))

    # Address
    door_no = Column(String(50))
    street = Column(String(255))
    city = Column(String(100))
    district = Column(String(100))
    state = Column(String(100))
    pincode = Column(String(10))

    # Vallalar specifics
    vallalar_follow_years = Column(Integer, default=0)
    vallalar_experience = Column(Text, nullable=True)
    eat_non_veg = Column(Boolean, default=False)
    non_veg_follow_years = Column(String(255), nullable=True)

    # Jaatagam / Horoscope
    jaatagam_uploaded = Column(Boolean, default=False)
    jaatagam_file_name = Column(String(255), nullable=True)
    jaatagam_url = Column(String(500), nullable=True)
    raasi = Column(String(100), nullable=True)
    nakshatram = Column(String(100), nullable=True)
    lagnam = Column(String(100), nullable=True)
    dosham = Column(String(100), nullable=True)

    # Family
    family_father = Column(String(255), nullable=True)
    family_mother = Column(String(255), nullable=True)
    family_siblings = Column(String(255), nullable=True)

    # About
    about = Column(Text, nullable=True)

    # Verification / status
    status = Column(Enum(ProfileStatus), default=ProfileStatus.pending, index=True)
    submitted_at = Column(DateTime(timezone=True), server_default=func.now())
    approved_at = Column(DateTime(timezone=True), nullable=True)
    approved_by = Column(String(100), nullable=True)
    rejection_reason = Column(Text, nullable=True)

    # Role badge
    role = Column(String(100), nullable=True)  # e.g. "Vallalar Trust - Secretary"

    user = relationship("User", back_populates="profile")

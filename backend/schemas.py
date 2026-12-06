from pydantic import BaseModel, EmailStr, field_validator
from typing import Optional, List
from datetime import datetime
from .models import ProfileStatus, Gender, UserRole


# ─── Auth ────────────────────────────────────────────────────────────────────

class LoginRequest(BaseModel):
    identifier: str   # email, member_id (VM-xxx), or mobile
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    role: str
    member_id: Optional[str] = None
    name: Optional[str] = None
    gender: Optional[str] = None


# ─── Profile ─────────────────────────────────────────────────────────────────

class ProfileBase(BaseModel):
    name: str
    gender: Gender
    age: Optional[int] = None
    dob: Optional[str] = None
    height: Optional[str] = None
    religion: Optional[str] = "Hindu"
    caste: Optional[str] = None
    mother_tongue: Optional[str] = None
    phone: Optional[str] = None
    parent_phone: Optional[str] = None
    contact_person: Optional[str] = None
    contact_timing: Optional[str] = None
    education: Optional[str] = None
    job: Optional[str] = None
    employed_in: Optional[str] = None
    salary: Optional[str] = None
    door_no: Optional[str] = None
    street: Optional[str] = None
    city: Optional[str] = None
    district: Optional[str] = None
    state: Optional[str] = None
    pincode: Optional[str] = None
    vallalar_follow_years: Optional[int] = 0
    vallalar_experience: Optional[str] = None
    eat_non_veg: Optional[bool] = False
    non_veg_follow_years: Optional[int] = None
    jaatagam_uploaded: Optional[bool] = False
    raasi: Optional[str] = None
    nakshatram: Optional[str] = None
    lagnam: Optional[str] = None
    dosham: Optional[str] = None
    family_father: Optional[str] = None
    family_mother: Optional[str] = None
    family_siblings: Optional[str] = None
    about: Optional[str] = None
    role: Optional[str] = None


class ProfileCreate(ProfileBase):
    password: str   # for creating the linked User account


class ProfileUpdate(ProfileBase):
    name: Optional[str] = None
    gender: Optional[Gender] = None


class ProfileOut(ProfileBase):
    id: int
    member_id: Optional[str] = None
    photo_url: Optional[str] = None
    jaatagam_url: Optional[str] = None
    jaatagam_file_name: Optional[str] = None
    status: ProfileStatus
    submitted_at: Optional[datetime] = None
    approved_at: Optional[datetime] = None
    approved_by: Optional[str] = None
    rejection_reason: Optional[str] = None

    class Config:
        from_attributes = True


class ProfileListItem(BaseModel):
    """Lightweight model for list views (no sensitive contact info for non-members)"""
    id: int
    member_id: Optional[str] = None
    name: str
    gender: Gender
    age: Optional[int] = None
    height: Optional[str] = None
    education: Optional[str] = None
    job: Optional[str] = None
    city: Optional[str] = None
    district: Optional[str] = None
    state: Optional[str] = None
    caste: Optional[str] = None
    raasi: Optional[str] = None
    nakshatram: Optional[str] = None
    photo_url: Optional[str] = None
    status: ProfileStatus
    role: Optional[str] = None
    jaatagam_uploaded: Optional[bool] = False
    vallalar_follow_years: Optional[int] = 0
    eat_non_veg: Optional[bool] = False
    submitted_at: Optional[datetime] = None
    approved_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# ─── Admin ───────────────────────────────────────────────────────────────────

class ApproveRequest(BaseModel):
    approved_by: Optional[str] = "Admin"


class RejectRequest(BaseModel):
    reason: str


# ─── Upload ──────────────────────────────────────────────────────────────────

class UploadResponse(BaseModel):
    url: str
    filename: str
    size: int

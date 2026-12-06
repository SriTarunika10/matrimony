from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy.sql import func
from typing import Optional
from ..database import get_db
from ..models import Profile, ProfileStatus
from ..schemas import ApproveRequest, RejectRequest
from ..serializers import profile_to_dict

router = APIRouter(prefix="/admin", tags=["Admin"])


def _find_profile(db: Session, profile_id: str) -> Profile | None:
    profile = db.query(Profile).filter(Profile.member_id == profile_id).first()
    if not profile and profile_id.isdigit():
        profile = db.query(Profile).filter(Profile.id == int(profile_id)).first()
    return profile


@router.get("/profiles")
def list_all_profiles(
    status: Optional[str] = Query(None),
    db: Session = Depends(get_db),
):
    query = db.query(Profile)
    if status and status.lower() in ("pending", "approved", "rejected"):
        query = query.filter(Profile.status == ProfileStatus(status.lower()))
    profiles = query.order_by(Profile.id.asc()).all()
    return [profile_to_dict(p) for p in profiles]


@router.put("/profiles/{profile_id}/approve")
def approve_profile(
    profile_id: str,
    payload: ApproveRequest = ApproveRequest(),
    db: Session = Depends(get_db),
):
    profile = _find_profile(db, profile_id)
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")

    profile.status = ProfileStatus.approved
    profile.approved_at = func.now()
    profile.approved_by = payload.approved_by or "Admin - Vadalur Office"
    profile.rejection_reason = ""

    db.commit()
    db.refresh(profile)
    return profile_to_dict(profile)


@router.put("/profiles/{profile_id}/reject")
def reject_profile(
    profile_id: str,
    payload: RejectRequest,
    db: Session = Depends(get_db),
):
    profile = _find_profile(db, profile_id)
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")

    profile.status = ProfileStatus.rejected
    profile.rejection_reason = payload.reason

    db.commit()
    db.refresh(profile)
    return profile_to_dict(profile)

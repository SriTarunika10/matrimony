from fastapi import APIRouter, Depends, HTTPException, Query, Body
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import Optional, Any
from ..database import get_db
from ..models import Profile, ProfileStatus, Gender, User, UserRole
from ..auth import get_password_hash
from ..serializers import profile_to_dict

router = APIRouter(prefix="/profiles", tags=["Profiles"])


def _next_member_id(db: Session) -> str:
    max_id = db.query(func.max(Profile.id)).scalar() or 0
    return f"VM-{801 + max_id}"


def _find_profile(db: Session, profile_id: str) -> Profile | None:
    profile = db.query(Profile).filter(Profile.member_id == profile_id).first()
    if not profile and profile_id.isdigit():
        profile = db.query(Profile).filter(Profile.id == int(profile_id)).first()
    return profile


@router.get("")
def list_approved_profiles(
    gender: Optional[str] = Query(None),
    district: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    db: Session = Depends(get_db),
):
    query = db.query(Profile).filter(Profile.status == ProfileStatus.approved)

    if gender and gender.lower() in ("male", "female"):
        query = query.filter(Profile.gender == Gender(gender.lower()))

    if district:
        query = query.filter(Profile.district.ilike(f"%{district}%"))

    if search:
        term = f"%{search}%"
        query = query.filter(
            (Profile.name.ilike(term))
            | (Profile.member_id.ilike(term))
            | (Profile.city.ilike(term))
            | (Profile.job.ilike(term))
            | (Profile.education.ilike(term))
        )

    profiles = query.order_by(Profile.id.asc()).all()
    return [profile_to_dict(p) for p in profiles]


@router.get("/{profile_id}")
def get_profile(profile_id: str, db: Session = Depends(get_db)):
    profile = _find_profile(db, profile_id)
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return profile_to_dict(profile)


@router.post("", status_code=201)
def create_profile(payload: dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    raw_gender = str(payload.get("gender", "Female")).strip().lower()
    gender_enum = Gender.female if raw_gender == "female" else Gender.male

    address = payload.get("address") or {}
    family = payload.get("family") or {}

    eat_non_veg_raw = payload.get("eatNonVeg", False)
    eat_non_veg = (
        eat_non_veg_raw is True
        or str(eat_non_veg_raw).strip().lower() == "yes"
    )

    member_id = payload.get("id") or _next_member_id(db)
    while db.query(Profile).filter(Profile.member_id == member_id).first():
        member_id = f"VM-{int(member_id.split('-')[1]) + 1}"

    phone = payload.get("phone") or ""
    password = payload.get("password") or "password123"

    # Create User if phone isn't already registered
    user = None
    if phone:
        existing_user = db.query(User).filter(User.mobile == phone).first()
        if not existing_user:
            user = User(
                member_id=member_id,
                mobile=phone,
                hashed_password=get_password_hash(password),
                role=UserRole.member,
            )
            db.add(user)
            db.flush()

    role_val = payload.get("role") or ("Bride" if gender_enum == Gender.female else "Groom")

    new_profile = Profile(
        member_id=member_id,
        user_id=user.id if user else None,
        name=payload.get("name", "Sanmarga Member"),
        gender=gender_enum,
        role=role_val,
        age=int(payload["age"]) if payload.get("age") else None,
        dob=payload.get("dob", ""),
        height=payload.get("height", ""),
        photo_url=payload.get("photo") or payload.get("photo_url") or "",
        religion=payload.get("religion", "Samarasa Suddha Sanmarga"),
        caste=payload.get("caste") or payload.get("casteTradition") or "Sanmarga Follower (Casteless Creed)",
        mother_tongue=payload.get("motherTongue") or payload.get("mother_tongue") or "Tamil",
        phone=phone,
        parent_phone=payload.get("parentPhone") or payload.get("parent_phone") or "",
        contact_person=payload.get("contactPerson") or payload.get("contact_person") or "",
        contact_timing=payload.get("contactTiming") or payload.get("contact_timing") or "9:00 AM - 8:30 PM",
        education=payload.get("education", ""),
        job=payload.get("job", ""),
        employed_in=payload.get("employedIn") or payload.get("employed_in") or "",
        salary=payload.get("salary", ""),
        door_no=address.get("doorNo") or payload.get("doorNo") or "",
        street=address.get("street") or payload.get("street") or "",
        city=address.get("city") or payload.get("city") or "",
        district=address.get("district") or payload.get("district") or "",
        state=address.get("state") or payload.get("state") or "Tamil Nadu",
        pincode=address.get("pincode") or payload.get("pincode") or "",
        vallalar_follow_years=int(payload.get("vallalarFollowYears") or 0),
        vallalar_experience=payload.get("vallalarExperience") or "",
        eat_non_veg=eat_non_veg,
        non_veg_follow_years=str(payload.get("nonVegFollowYears") or ""),
        jaatagam_uploaded=bool(payload.get("jaatagamUploaded", False)),
        jaatagam_file_name=payload.get("jaatagamFileName") or "",
        jaatagam_url=payload.get("jaatagamPreviewUrl") or payload.get("jaatagam_url") or "",
        raasi=payload.get("raasi", ""),
        nakshatram=payload.get("nakshatram", ""),
        lagnam=payload.get("lagnam", ""),
        dosham=payload.get("dosham", ""),
        family_father=family.get("father") or payload.get("familyFather") or "",
        family_mother=family.get("mother") or payload.get("familyMother") or "",
        family_siblings=family.get("siblings") or payload.get("familySiblings") or "",
        about=payload.get("about", ""),
        status=ProfileStatus.pending,
    )

    db.add(new_profile)
    db.commit()
    db.refresh(new_profile)
    return profile_to_dict(new_profile)


@router.put("/{profile_id}")
def update_profile(profile_id: str, payload: dict[str, Any] = Body(...), db: Session = Depends(get_db)):
    profile = _find_profile(db, profile_id)
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")

    simple_map = {
        "name": "name",
        "dob": "dob",
        "height": "height",
        "photo": "photo_url",
        "photo_url": "photo_url",
        "religion": "religion",
        "caste": "caste",
        "motherTongue": "mother_tongue",
        "phone": "phone",
        "parentPhone": "parent_phone",
        "contactPerson": "contact_person",
        "contactTiming": "contact_timing",
        "education": "education",
        "job": "job",
        "employedIn": "employed_in",
        "salary": "salary",
        "vallalarExperience": "vallalar_experience",
        "jaatagamFileName": "jaatagam_file_name",
        "jaatagamPreviewUrl": "jaatagam_url",
        "raasi": "raasi",
        "nakshatram": "nakshatram",
        "lagnam": "lagnam",
        "dosham": "dosham",
        "about": "about",
    }

    for key, attr in simple_map.items():
        if key in payload and payload[key] is not None:
            setattr(profile, attr, payload[key])

    if "age" in payload and payload["age"]:
        profile.age = int(payload["age"])

    db.commit()
    db.refresh(profile)
    return profile_to_dict(profile)

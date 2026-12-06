from .models import Profile


def _fmt_date(dt) -> str:
    if not dt:
        return ""
    if isinstance(dt, str):
        return dt
    return dt.strftime("%d %b %Y")


def profile_to_dict(p: Profile) -> dict:
    """Serialize a Profile ORM instance to the exact camelCase structure expected by the React frontend."""
    gender_val = p.gender.value.capitalize() if p.gender else "Female"
    default_role = "Bride" if gender_val == "Female" else "Groom"

    return {
        "id": p.member_id or f"VM-{800 + p.id}",
        "dbId": p.id,
        "name": p.name,
        "gender": gender_val,
        "role": p.role or default_role,
        "age": p.age,
        "dob": p.dob or "",
        "height": p.height or "",
        "photo": p.photo_url or "",
        "religion": p.religion or "Samarasa Suddha Sanmarga",
        "caste": p.caste or "Sanmarga Follower (Casteless Creed)",
        "motherTongue": p.mother_tongue or "Tamil",
        "phone": p.phone or "",
        "parentPhone": p.parent_phone or "",
        "contactPerson": p.contact_person or "",
        "contactTiming": p.contact_timing or "9:00 AM - 8:30 PM",
        "job": p.job or "",
        "employedIn": p.employed_in or "",
        "salary": p.salary or "",
        "education": p.education or "",
        "address": {
            "doorNo": p.door_no or "",
            "street": p.street or "",
            "city": p.city or "",
            "district": p.district or "",
            "state": p.state or "Tamil Nadu",
            "pincode": p.pincode or "",
        },
        "vallalarFollowYears": p.vallalar_follow_years or 0,
        "vallalarExperience": p.vallalar_experience or "",
        "eatNonVeg": "Yes" if p.eat_non_veg else "No",
        "nonVegFollowYears": p.non_veg_follow_years or "",
        "jaatagamUploaded": bool(p.jaatagam_uploaded),
        "jaatagamFileName": p.jaatagam_file_name or "",
        "jaatagamPreviewUrl": p.jaatagam_url or "",
        "raasi": p.raasi or "",
        "nakshatram": p.nakshatram or "",
        "lagnam": p.lagnam or "",
        "dosham": p.dosham or "",
        "status": p.status.value if p.status else "pending",
        "submittedAt": _fmt_date(p.submitted_at),
        "approvedAt": _fmt_date(p.approved_at),
        "approvedBy": p.approved_by or "",
        "rejectionReason": p.rejection_reason or "",
        "about": p.about or "",
        "family": {
            "father": p.family_father or "",
            "mother": p.family_mother or "",
            "siblings": p.family_siblings or "",
        },
    }

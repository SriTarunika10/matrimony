from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import User, UserRole, Profile
from ..schemas import LoginRequest, TokenResponse
from ..auth import verify_password, create_access_token

router = APIRouter(prefix="/auth", tags=["Authentication"])


def find_user_by_identifier(db: Session, identifier: str) -> User | None:
    """Match by email, member_id (VM-xxx), or mobile number."""
    identifier = identifier.strip()
    user = db.query(User).filter(User.email == identifier).first()
    if user:
        return user
    user = db.query(User).filter(User.member_id == identifier).first()
    if user:
        return user
    user = db.query(User).filter(User.mobile == identifier).first()
    return user


@router.post("/login", response_model=TokenResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    user = find_user_by_identifier(db, payload.identifier)

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials",
        )

    if not verify_password(payload.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials",
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account is deactivated",
        )

    token_data = {
        "user_id": user.id,
        "role": user.role.value,
        "member_id": user.member_id,
    }
    token = create_access_token(token_data)

    # Fetch name and gender from profile
    name = None
    gender = None
    if user.profile:
        name = user.profile.name
        if user.profile.gender:
            gender = user.profile.gender.value.capitalize()

    return TokenResponse(
        access_token=token,
        role=user.role.value,
        member_id=user.member_id,
        name=name,
        gender=gender,
    )


@router.post("/logout")
def logout():
    # Stateless JWT — client just discards the token
    return {"message": "Logged out successfully"}

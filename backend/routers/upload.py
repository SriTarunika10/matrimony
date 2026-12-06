import os
import uuid
from pathlib import Path
from fastapi import APIRouter, UploadFile, File, HTTPException
from ..config import settings
from ..schemas import UploadResponse

router = APIRouter(prefix="/upload", tags=["Uploads"])

ALLOWED_IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
ALLOWED_JAATAGAM_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".pdf"}
MAX_BYTES = settings.MAX_FILE_SIZE_MB * 1024 * 1024

BASE_DIR = Path(__file__).resolve().parent.parent
PHOTOS_DIR = BASE_DIR / settings.UPLOAD_DIR / "photos"
JAATAGAM_DIR = BASE_DIR / settings.UPLOAD_DIR / "jaatagam"
PHOTOS_DIR.mkdir(parents=True, exist_ok=True)
JAATAGAM_DIR.mkdir(parents=True, exist_ok=True)


async def _save_upload(file: UploadFile, target_dir: Path, url_prefix: str, allowed_exts: set[str]) -> UploadResponse:
    ext = Path(file.filename or "").suffix.lower()
    if ext not in allowed_exts:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file type '{ext}'. Allowed: {', '.join(sorted(allowed_exts))}",
        )

    content = await file.read()
    if len(content) > MAX_BYTES:
        raise HTTPException(
            status_code=400,
            detail=f"File too large. Maximum size is {settings.MAX_FILE_SIZE_MB} MB.",
        )

    unique_name = f"{uuid.uuid4().hex}{ext}"
    dest = target_dir / unique_name
    dest.write_bytes(content)

    return UploadResponse(
        url=f"{url_prefix}/{unique_name}",
        filename=file.filename or unique_name,
        size=len(content),
    )


@router.post("/photo", response_model=UploadResponse)
async def upload_photo(file: UploadFile = File(...)):
    return await _save_upload(file, PHOTOS_DIR, "/uploads/photos", ALLOWED_IMAGE_EXTENSIONS)


@router.post("/jaatagam", response_model=UploadResponse)
async def upload_jaatagam(file: UploadFile = File(...)):
    return await _save_upload(file, JAATAGAM_DIR, "/uploads/jaatagam", ALLOWED_JAATAGAM_EXTENSIONS)

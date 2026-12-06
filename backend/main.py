from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from .database import engine, Base
from .config import settings
from .routers import auth, profiles, admin, upload

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Vallalar Matrimony API",
    description="FastAPI + PostgreSQL backend for Samarasa Suddha Sanmarga Matrimony",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r".*",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve uploaded photos and jaatagam files
uploads_path = Path(__file__).resolve().parent / settings.UPLOAD_DIR
uploads_path.mkdir(parents=True, exist_ok=True)
(uploads_path / "photos").mkdir(parents=True, exist_ok=True)
(uploads_path / "jaatagam").mkdir(parents=True, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=str(uploads_path)), name="uploads")

app.include_router(auth.router)
app.include_router(profiles.router)
app.include_router(admin.router)
app.include_router(upload.router)


@app.get("/health")
def health_check():
    return {"status": "ok", "service": "vallalar-matrimony-api"}

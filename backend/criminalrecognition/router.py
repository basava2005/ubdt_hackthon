from fastapi import APIRouter, UploadFile, File, Form, Depends
from sqlalchemy.orm import Session
import shutil, os
from database import SessionLocal
import models

router = APIRouter()
UPLOAD_DIR = "data/faces"
os.makedirs(UPLOAD_DIR, exist_ok=True)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/register")
def register_suspect(
    name: str = Form(...),
    case_id: str = Form(...),
    priority: str = Form(...),
    photo: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    file_path = os.path.join(UPLOAD_DIR, photo.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(photo.file, buffer)

    suspect = models.Suspect(
        name=name,
        case_id=case_id,
        priority=priority,
        image_path=file_path
    )

    db.add(suspect)
    db.commit()
    db.refresh(suspect)

    return {"message": "Suspect registered", "id": suspect.id}

@router.get("/list")
def list_suspects(db: Session = Depends(get_db)):
    suspects = db.query(models.Suspect).all()
    return suspects
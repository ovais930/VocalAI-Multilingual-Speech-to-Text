
from fastapi import (
    APIRouter,
    UploadFile,
    File,
    Form,
    Depends,
    HTTPException
)
from sqlalchemy.orm import Session
from pathlib import Path
import tempfile
import os

from ..database import get_db
from ..services.speech_service import transcribe_audio
from .. import models, schemas


router = APIRouter(
    prefix="/api/transcriptions",
    tags=["Transcriptions"]
)


# CREATE - Save transcription manually
@router.post("/", response_model=schemas.TranscriptionResponse)
def create_transcription(
    data: schemas.TranscriptionCreate,
    db: Session = Depends(get_db)
):
    transcription = models.Transcription(**data.model_dump())

    db.add(transcription)
    db.commit()
    db.refresh(transcription)

    return transcription


# READ - Get all transcriptions
@router.get("/", response_model=list[schemas.TranscriptionResponse])
def get_transcriptions(db: Session = Depends(get_db)):
    return db.query(models.Transcription).order_by(
        models.Transcription.created_at.desc()
    ).all()


# READ - Get one transcription
@router.get(
    "/{transcription_id}",
    response_model=schemas.TranscriptionResponse
)
def get_transcription(
    transcription_id: int,
    db: Session = Depends(get_db)
):
    transcription = db.query(models.Transcription).filter(
        models.Transcription.id == transcription_id
    ).first()

    if not transcription:
        raise HTTPException(
            status_code=404,
            detail="Transcription not found"
        )

    return transcription


# UPDATE - Edit transcription
@router.put(
    "/{transcription_id}",
    response_model=schemas.TranscriptionResponse
)
def update_transcription(
    transcription_id: int,
    data: schemas.TranscriptionUpdate,
    db: Session = Depends(get_db)
):
    transcription = db.query(models.Transcription).filter(
        models.Transcription.id == transcription_id
    ).first()

    if not transcription:
        raise HTTPException(
            status_code=404,
            detail="Transcription not found"
        )

    update_data = data.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(transcription, key, value)

    db.commit()
    db.refresh(transcription)

    return transcription


# DELETE - Delete transcription
@router.delete("/{transcription_id}")
def delete_transcription(
    transcription_id: int,
    db: Session = Depends(get_db)
):
    transcription = db.query(models.Transcription).filter(
        models.Transcription.id == transcription_id
    ).first()

    if not transcription:
        raise HTTPException(
            status_code=404,
            detail="Transcription not found"
        )

    db.delete(transcription)
    db.commit()

    return {"message": "Transcription deleted successfully"}


# AUDIO TRANSCRIPTION
@router.post("/transcribe")
def transcribe_file(
    file: UploadFile = File(...),
    language: str = Form(default="auto"),
    db: Session = Depends(get_db)
):
    allowed_extensions = {
        ".wav", ".mp3", ".m4a", ".ogg", ".webm"
    }

    allowed_languages = {
        "auto", "en", "hi", "ur", "kn", "ta", "te", "ar"
    }

    filename = file.filename or "audio"
    extension = Path(filename).suffix.lower()

    if extension not in allowed_extensions:
        raise HTTPException(
            status_code=400,
            detail="Unsupported audio format"
        )

    if language not in allowed_languages:
        raise HTTPException(
            status_code=400,
            detail="Unsupported language selection"
        )

    temp_path = None

    try:
        with tempfile.NamedTemporaryFile(
            delete=False,
            suffix=extension
        ) as temp_file:

            temp_file.write(file.file.read())
            temp_path = temp_file.name

        selected_language = (
            None if language == "auto" else language
        )

        result = transcribe_audio(
            temp_path,
            language=selected_language
        )

        transcription = models.Transcription(
            title=Path(filename).stem,
            text=result["text"],
            language=result["language"]
        )

        db.add(transcription)
        db.commit()
        db.refresh(transcription)

        return {
            "message": "Audio transcribed successfully",
            "id": transcription.id,
            "title": transcription.title,
            "text": transcription.text,
            "language": transcription.language,
            "language_probability": result["language_probability"]
        }

    except Exception as e:
        db.rollback()

        raise HTTPException(
            status_code=500,
            detail=f"Transcription failed: {str(e)}"
        )

    finally:
        if temp_path and os.path.exists(temp_path):
            os.remove(temp_path)

        file.file.close()

from pydantic import BaseModel, ConfigDict
from datetime import datetime
from typing import Optional


class TranscriptionCreate(BaseModel):
    title: str
    text: str
    language: Optional[str] = None


class TranscriptionUpdate(BaseModel):
    title: Optional[str] = None
    text: Optional[str] = None
    language: Optional[str] = None


class TranscriptionResponse(BaseModel):
    id: int
    title: str
    text: str
    language: Optional[str]
    created_at: datetime
    updated_at: Optional[datetime]

    model_config = ConfigDict(from_attributes=True)
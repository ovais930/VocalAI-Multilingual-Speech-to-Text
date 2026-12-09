
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import Base, engine
from . import models
from .routes import transcription

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Real-Time Speech to Text API",
    description="Multilingual Speech Recognition Application",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(transcription.router)


@app.get("/")
def home():
    return {
        "message": "Speech to Text API is running!"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}

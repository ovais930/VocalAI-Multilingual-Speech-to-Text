# 🎙️ VocalAI – Multilingual Speech Recognition Application
# VocalAI


VocalAI is a web-based multilingual speech-to-text application that converts audio recordings into written text using AI-powered speech recognition.

The application allows users to upload audio files, select their preferred language, generate transcriptions, and manage their previous transcription records through an interactive dashboard.

## ✨ Features

- **Audio Upload:** Upload audio recordings for transcription.
- **Multilingual Recognition:** Supports English, Hindi, Urdu, Kannada, Tamil, Telugu, and Arabic.
- **AI-Powered Transcription:** Uses Faster-Whisper for speech recognition.
- **Automatic Language Detection:** Detects the language when Auto is selected.
- **Language Selection:** Allows users to manually select the audio language.
- **Database Integration:** Stores transcription results.
- **Transcription History:** View previously generated transcriptions.
- **Search Functionality:** Search saved transcriptions.
- **Delete Records:** Delete unwanted transcription records.
- **Download Transcription:** Download the generated text.
- **Copy Text:** Copy transcription results easily.
- **Responsive Interface:** User-friendly dark-themed interface.

## 🛠️ Technologies Used

### Backend
- Python
- FastAPI
- Faster-Whisper
- SQLAlchemy
- Uvicorn

### Frontend
- React.js
- TypeScript
- Vite
- HTML
- CSS

### Database
- SQL database configured through SQLAlchemy.

## 📁 Project Structure

```text
speech-to-text-app/
│
├── backend/
│   └── app/
│       ├── main.py
│       ├── database.py
│       ├── models.py
│       ├── schemas.py
│       ├── routes/
│       │   └── transcription.py
│       └── services/
│           └── speech_service.py
│
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   └── api.ts
│   ├── package.json
│   └── index.html
│
├── venv/
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd speech-to-text-app
```

### 2. Create a Python Virtual Environment

```bash
python -m venv venv
```

Activate the environment on Windows:

```cmd
venv\Scripts\activate
```

### 3. Install Backend Dependencies

Navigate to the backend directory:

```bash
cd backend
```

If your project contains `requirements.txt`, install the dependencies:

```bash
pip install -r requirements.txt
```

### 4. Start the Backend Server

From the project root, with the virtual environment activated:

```bash
cd backend
python -m uvicorn app.main:app --reload
```

Backend URL:

`http://127.0.0.1:8000`

API Documentation:

`http://127.0.0.1:8000/docs`

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 6. Start the Frontend Server

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173`

## 🌍 Supported Languages

| Language | Language Code |
|---|---|
| English | en |
| Hindi | hi |
| Urdu | ur |
| Kannada | kn |
| Tamil | ta |
| Telugu | te |
| Arabic | ar |
| Automatic Detection | auto |

## 🔄 Application Workflow

1. The user opens the VocalAI web application.
2. The user uploads an audio file.
3. The user selects a language or chooses automatic detection.
4. The audio file is sent to the FastAPI backend.
5. Faster-Whisper processes the audio and generates text.
6. The transcription result is returned to the frontend.
7. The result is saved in the database.
8. Users can view, search, copy, download, and delete saved transcriptions.

## 📸 Screenshots

Add your actual application screenshots in a folder named `screenshots`.

Suggested screenshots:

- Home Page
- Audio Upload Section
- Language Selection
- Transcription Result
- Transcription History
- API Documentation

Example:
## 📸 Application Screenshots

## 📸 Application Screenshots

### 1. Home Page
![VocalAI Home Page](./screenshots/home.png)

### 2. Audio Upload
![Audio Upload](./screenshots/upload.png)

### 3. Transcription Result
![Transcription Result](./screenshots/transcription.png)

### 4. Transcription Results
![Transcription Results](./screenshots/results.png)

### 5. API Documentation
![API Documentation](./screenshots/API_docs.png)
## 🎯 Project Objective

The main objective of VocalAI is to develop an easy-to-use multilingual speech recognition application that converts spoken language into text using artificial intelligence.

It aims to simplify speech transcription and provide an efficient way to store and manage transcription records.
## 🎯 Project Objective

The main objective of VocalAI is to develop an easy-to-use multilingual speech recognition application that converts spoken language into text using artificial intelligence.

It aims to simplify speech transcription and provide an efficient way to store and manage transcription records.

## 🚀 Future Enhancements

- Real-time speech recognition.
- Audio playback for saved transcriptions.
- Export transcriptions as PDF and DOCX.
- Additional language support.
- User authentication and personalized dashboards.

## 👨‍💻 Project Information

**Project Name:** VocalAI – Multilingual Speech Recognition Application

**Domain:** Artificial Intelligence and Natural Language Processing

**Backend:** Python, FastAPI

**Frontend:** React, TypeScript

**Speech Recognition:** Faster-Whisper

---

*Developed as an AI-powered multilingual speech recognition application.*



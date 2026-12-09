
from faster_whisper import WhisperModel

# Load the Whisper model once when the application starts
model = WhisperModel(
    "small",
    device="cpu",
    compute_type="int8"
)


def transcribe_audio(file_path: str, language=None):
    """
    Transcribe audio using Faster-Whisper.

    language=None means automatic language detection.
    Examples: en, hi, ur, kn, ta, te, ar
    """

    segments, info = model.transcribe(
        file_path,
        beam_size=5,
        language=language
    )

    transcription_text = " ".join(
        segment.text.strip() for segment in segments
    )

    return {
        "text": transcription_text,
        "language": info.language,
        "language_probability": info.language_probability
    }

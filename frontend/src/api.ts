
const API_BASE_URL = "http://127.0.0.1:8000";

export async function transcribeAudio(
  file: File,
  language: string
) {
  const formData = new FormData();

  formData.append("file", file);
  formData.append("language", language);

  const response = await fetch(
    `${API_BASE_URL}/api/transcriptions/transcribe`,
    {
      method: "POST",
      body: formData,
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Transcription failed");
  }

  return data;
}

export async function getTranscriptions() {
  const response = await fetch(
    `${API_BASE_URL}/api/transcriptions/`
  );

  if (!response.ok) {
    throw new Error("Unable to fetch transcription history");
  }

  return response.json();
}

export async function deleteTranscription(id: number) {
  const response = await fetch(
    `${API_BASE_URL}/api/transcriptions/${id}`,
    {
      method: "DELETE",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Unable to delete transcription");
  }

  return data;
}

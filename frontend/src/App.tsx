
import { useEffect, useState } from "react";
import {
  transcribeAudio,
  getTranscriptions,
  deleteTranscription,
} from "./api";
import "./App.css";

type Transcription = {
  id: number;
  title: string;
  text: string;
  language: string;
};

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [language, setLanguage] = useState("auto");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const [history, setHistory] = useState<Transcription[]>([]);
  const [search, setSearch] = useState("");
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState("");
  const [selected, setSelected] = useState<Transcription | null>(null);

  // Load history from FastAPI
  const loadHistory = async () => {
    try {
      setHistoryLoading(true);
      setHistoryError("");

      const data = await getTranscriptions();
      setHistory(data);
    } catch (err) {
      setHistoryError(
        err instanceof Error ? err.message : "Unable to load history"
      );
    } finally {
      setHistoryLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  // Upload and transcribe audio
  const handleTranscribe = async () => {
    if (!file) {
      setError("Please select an audio file first.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);
      setCopied(false);

      const data = await transcribeAudio(file, language);
      setResult(data);

      // Refresh history after successful transcription
      await loadHistory();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Transcription failed"
      );
    } finally {
      setLoading(false);
    }
  };

  // Copy transcription
  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setError("Unable to copy text.");
    }
  };

  // Download transcription
  const downloadText = (item: Transcription) => {
    const blob = new Blob(
      ["\uFEFF", item.text],
      { type: "text/plain;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${item.title || "transcription"}.txt`;
    link.click();

    URL.revokeObjectURL(url);
  };

  // Delete transcription
  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this transcription?")) {
      return;
    }

    try {
      await deleteTranscription(id);

      setHistory((old) => old.filter((item) => item.id !== id));

      if (selected?.id === id) {
        setSelected(null);
      }

      if (result?.id === id) {
        setResult(null);
      }
    } catch (err) {
      setHistoryError(
        err instanceof Error ? err.message : "Delete failed"
      );
    }
  };

  const resetFile = () => {
    setFile(null);
    setResult(null);
    setError("");
    setCopied(false);
  };

  const filteredHistory = history.filter((item) => {
    const query = search.toLowerCase();

    return (
      item.title?.toLowerCase().includes(query) ||
      item.text?.toLowerCase().includes(query) ||
      item.language?.toLowerCase().includes(query)
    );
  });

  const currentResult = selected || result;
  const isRTL = ["ur", "ar"].includes(currentResult?.language);

  return (
    <div className="app">

      <nav className="navbar">
        <div className="brand">
          <span className="brand-icon">◉</span>
          <span>Vocal<span className="brand-highlight">AI</span></span>
        </div>
        <span className="nav-label">AI Speech Recognition</span>
      </nav>

      <main className="main-content">

        <section className="hero">
          <span className="eyebrow">INTELLIGENT SPEECH RECOGNITION</span>
          <h1>Turn your <span>voice</span> into text.</h1>
          <p>
            Upload your audio and let AI convert speech into
            accurate text across multiple languages.
          </p>
        </section>

        {/* AUDIO UPLOAD */}
        <section className="upload-card">
          <div className="section-heading">
            <div>
              <h2>Upload Audio</h2>
              <p>Choose an audio file to get started</p>
            </div>
            <span className="file-badge">MP3 · WAV · M4A</span>
          </div>

          <div className="language-selector">
            <label htmlFor="language">Select Transcription Language</label>

            <select
              id="language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              disabled={loading}
            >
              <option value="auto">Auto Detect Language</option>
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="ur">Urdu</option>
              <option value="kn">Kannada</option>
              <option value="ta">Tamil</option>
              <option value="te">Telugu</option>
              <option value="ar">Arabic</option>
            </select>
          </div>

          <label className="upload-area">
            <input
              type="file"
              accept=".wav,.mp3,.m4a,.ogg,.webm,audio/*"
              disabled={loading}
              onChange={(e) => {
                setFile(e.target.files?.[0] || null);
                setResult(null);
                setSelected(null);
                setError("");
              }}
            />

            <div className={`waveform ${loading ? "active" : ""}`}>
              {Array.from({ length: 25 }).map((_, index) => (
                <span
                  key={index}
                  style={{
                    animationDelay: `${index * 0.06}s`,
                    height: `${12 + Math.abs(Math.sin(index * 0.7)) * 35}px`,
                  }}
                />
              ))}
            </div>

            <h3>{file ? "Audio file selected" : "Choose an audio file"}</h3>
            <p>
              {file
                ? "Your file is ready for transcription"
                : "Click here to browse your device"}
            </p>
            <span className="browse-text">Browse Files</span>
          </label>

          {file && (
            <div className="selected-file">
              <span className="file-icon">♫</span>
              <div className="file-info">
                <strong>{file.name}</strong>
                <small>{(file.size / (1024 * 1024)).toFixed(2)} MB</small>
              </div>
              <button
                className="remove-button"
                onClick={resetFile}
                disabled={loading}
                type="button"
              >
                ✕
              </button>
            </div>
          )}

          <button
            className="transcribe-button"
            onClick={handleTranscribe}
            disabled={!file || loading}
          >
            {loading ? "Transcribing your audio..." : "✦ Transcribe Audio"}
          </button>

          {loading && (
            <p className="loading-message">
              AI is processing your audio. Please wait...
            </p>
          )}

          {error && <p className="error">{error}</p>}
        </section>

        {/* CURRENT TRANSCRIPTION */}
        {currentResult && (
          <section className="result-card">
            <div className="result-header">
              <div>
                <span className="eyebrow">YOUR RESULT</span>
                <h2>Transcription Complete</h2>
              </div>
              <span className="success-badge">✓ Completed</span>
            </div>

            <div className="metadata">
              <div>
                <small>FILE NAME</small>
                <strong>{currentResult.title}</strong>
              </div>
              <div>
                <small>DETECTED LANGUAGE</small>
                <strong>{currentResult.language?.toUpperCase()}</strong>
              </div>
              <div>
                <small>CONFIDENCE</small>
                <strong>
                  {typeof currentResult.language_probability === "number"
                    ? `${(currentResult.language_probability * 100).toFixed(1)}%`
                    : "Saved record"}
                </strong>
              </div>
            </div>

            <div className="transcript-heading">
              <h3>Recognized Text</h3>
              <span>AI Generated</span>
            </div>

            <div
              className="transcript-box"
              dir={isRTL ? "rtl" : "auto"}
              lang={currentResult.language || "auto"}
            >
              {currentResult.text}
            </div>

            <div className="result-actions">
              <button
                className="copy-button"
                onClick={() => copyText(currentResult.text)}
              >
                {copied ? "✓ Copied!" : "Copy Text"}
              </button>

              <button
                className="download-button"
                onClick={() => downloadText(currentResult)}
              >
                ↓ Download TXT
              </button>

              {selected && (
                <button
                  className="download-button"
                  onClick={() => setSelected(null)}
                >
                  Close History View
                </button>
              )}
            </div>
          </section>
        )}

        {/* TRANSCRIPTION HISTORY */}
        <section className="history-card">
          <div className="history-heading">
            <div>
              <span className="eyebrow">YOUR SAVED RECORDS</span>
              <h2>Transcription History</h2>
              <p>{history.length} saved transcription(s)</p>
            </div>

            <button
              className="refresh-button"
              onClick={loadHistory}
              disabled={historyLoading}
            >
              {historyLoading ? "Loading..." : "↻ Refresh"}
            </button>
          </div>

          <input
            className="history-search"
            type="search"
            placeholder="Search by filename, text or language..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {historyError && <p className="error">{historyError}</p>}

          {historyLoading && history.length === 0 && (
            <p className="empty-history">Loading history...</p>
          )}

          {!historyLoading && filteredHistory.length === 0 && (
            <p className="empty-history">
              {history.length === 0
                ? "No transcriptions saved yet. Upload an audio file to get started."
                : "No matching transcriptions found."}
            </p>
          )}

          <div className="history-list">
            {filteredHistory.map((item) => (
              <div className="history-item" key={item.id}>
                <div className="history-icon">♫</div>

                <div className="history-info">
                  <strong>{item.title}</strong>
                  <small>
                    {item.language?.toUpperCase()} · ID #{item.id}
                  </small>
                  <p>
                    {item.text?.length > 100
                      ? `${item.text.substring(0, 100)}...`
                      : item.text}
                  </p>
                </div>

                <div className="history-actions">
                  <button
                    className="view-button"
                    onClick={() => {
                      setSelected(item);
                      setResult(null);
                      setCopied(false);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    View
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer>
          <p>Powered by FastAPI & Faster-Whisper AI</p>
        </footer>

      </main>
    </div>
  );
}

export default App;

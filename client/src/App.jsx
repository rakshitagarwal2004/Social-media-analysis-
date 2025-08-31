import { useState } from "react"
import { Loader2, Info, Upload, AlertCircle } from "lucide-react"
import UploadZone from "./components/UploadZone"
import ExtractedText from "./components/ExtractedText"
import Suggestions from "./components/Suggestions"

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000"

export default function App() {
  const [file, setFile] = useState(null)
  const [result, setResult] = useState(null)
  const [isLoading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleFileSelected(f) {
    setFile(f)
    setResult(null)
    setError("")
    setLoading(true)
    try {
      const formData = new FormData()
      formData.append("file", f)
      const res = await fetch(`${API_BASE}/extract`, { method: "POST", body: formData })
      if (!res.ok) throw new Error((await res.json()).error || "Upload failed")
      const data = await res.json()
      setResult(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-indigo-500 to-slate-800 text-white flex flex-col">
      <header className="backdrop-blur-md bg-white/10 border-b border-white/20 shadow-md">
        <div className="max-w-4xl mx-auto flex items-center justify-between p-4">
          <h1 className="text-2xl font-extrabold tracking-tight flex items-center gap-2">
            <Upload className="w-6 h-6 text-yellow-300" /> Social Media Content Analyzer (Rakshit Agarwal)
          </h1>
          <a
            className="flex items-center gap-1 text-sm px-3 py-1 rounded-lg bg-white/20 hover:bg-white/30 transition"
            href="https://tesseract.projectnaptha.com/"
            target="_blank"
          >
            <Info className="w-4 h-4" /> About OCR
          </a>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full p-6 space-y-6">
        <UploadZone onFileSelected={handleFileSelected} isLoading={isLoading} />

        {isLoading && (
          <div className="p-6 rounded-2xl bg-white/10 border border-white/20 animate-pulse space-y-4 shadow-lg">
            <div className="h-4 bg-white/30 rounded w-1/3 mb-3"></div>
            <div className="space-y-2">
              <div className="h-3 bg-white/30 rounded"></div>
              <div className="h-3 bg-white/30 rounded w-5/6"></div>
              <div className="h-3 bg-white/30 rounded w-2/3"></div>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/80 mt-3">
              <Loader2 className="animate-spin w-4 h-4" />
              Extracting text… This may take a moment.
            </div>
          </div>
        )}

        {error && (
          <div className="p-4 rounded-xl bg-red-500/20 border border-red-400 flex items-start gap-3 shadow-md">
            <AlertCircle className="w-5 h-5 text-red-300 mt-0.5" />
            <div>
              <div className="font-medium text-red-200">Error</div>
              <div className="text-sm text-red-100">{error}</div>
            </div>
          </div>
        )}

        {result && (
          <>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/20 shadow-md">
              <div className="text-sm text-white/80">
                Extraction method:{" "}
                <span className="font-medium text-yellow-200">{result.method}</span>
              </div>
              <div className="text-xs text-white/60">File: {file?.name}</div>
            </div>
            <ExtractedText text={result.extractedText} />
            <Suggestions analysis={result.analysis} />
          </>
        )}
      </main>

      <footer className="text-center text-xs text-white/70 py-6 backdrop-blur-sm bg-black/20">
        🚀 Built with <span className="text-yellow-300">React</span>, Express, pdf-parse & Tesseract OCR.
      </footer>
    </div>
  )
}

export default function ExtractedText({ text }) {
  if (!text) return null
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xl font-semibold">Extracted Text</h2>
        <span className="badge">copy</span>
      </div>
      <pre className="whitespace-pre-wrap text-sm leading-relaxed">{text}</pre>
    </div>
  )
}

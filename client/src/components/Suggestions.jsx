function Stat({ label, value }){
  return (
    <div className="text-center">
      <div className="text-2xl font-semibold">{value}</div>
      <div className="text-xs text-slate-500">{label}</div>
    </div>
  )
}

export default function Suggestions({ analysis }){
  if (!analysis) return null
  const { stats, details, suggestions } = analysis

  return (
    <div className="card space-y-4">
      <h2 className="text-xl font-semibold">Analysis & Suggestions</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        <Stat label="Words" value={stats.words} />
        <Stat label="Chars" value={stats.characters} />
        <Stat label="Sentences" value={stats.sentences} />
        <Stat label="#Hashtags" value={stats.hashtags} />
        <Stat label="Reading Ease" value={Math.round(stats.readingEase)} />
        <Stat label="Sentiment" value={stats.sentiment} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <div className="font-medium mb-2">Detected Elements</div>
          <div className="space-y-2 text-sm">
            <div><span className="badge mr-2">Hashtags</span>{details.hashtags.join(' ') || '—'}</div>
            <div><span className="badge mr-2">Mentions</span>{details.mentions.join(' ') || '—'}</div>
            <div><span className="badge mr-2">Links</span>{details.links.join(' ') || '—'}</div>
            <div><span className="badge mr-2">Emojis</span>{details.emojis.join(' ') || '—'}</div>
          </div>
        </div>
        <div>
          <div className="font-medium mb-2">Recommendations</div>
          <ul className="list-disc ml-5 space-y-1 text-sm">
            {suggestions.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

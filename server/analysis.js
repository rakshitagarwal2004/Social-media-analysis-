// Lightweight heuristics for social media post analysis

const CTA_WORDS = [
  'follow', 'share', 'like', 'comment', 'save', 'subscribe', 'retweet', 'dm', 'link in bio', 'buy', 'download', 'join'
];

const POSITIVE_WORDS = ['great','awesome','love','amazing','win','best','happy','excited','congrats','wow','fun'];
const NEGATIVE_WORDS = ['bad','worst','angry','sad','hate','fail','problem','issue','sorry','fear'];

function sentimentScore(text) {
  const tokens = text.toLowerCase().match(/[a-z']+/g) || [];
  let score = 0;
  for (const t of tokens) {
    if (POSITIVE_WORDS.includes(t)) score += 1;
    if (NEGATIVE_WORDS.includes(t)) score -= 1;
  }
  return score;
}

function fleschReadingEase(text) {
  // Rough estimate without external deps
  const sentences = (text.match(/[.!?]+/g) || []).length || 1;
  const words = (text.match(/\b[a-zA-Z0-9']+\b/g) || []).length || 1;
  const syllables = (text.toLowerCase().match(/[aeiouy]{1,2}/g) || []).length || 1;
  const wps = words / sentences;
  const spw = syllables / words;
  const score = 206.835 - (1.015 * wps) - (84.6 * spw);
  return Math.max(0, Math.min(100, score));
}

function detectHashtags(text){
  return (text.match(/#[\p{L}0-9_]+/gu) || []);
}

function detectMentions(text){
  return (text.match(/@[\p{L}0-9_\.]+/gu) || []);
}

function detectLinks(text){
  return (text.match(/https?:\/\/\S+/g) || []);
}

function detectEmojis(text){
  // very permissive emoji regex subset
  return (text.match(/[\u{1F300}-\u{1FAFF}\u{2700}-\u{27BF}]/gu) || []);
}

export function analyzeText(text) {
  const trimmed = text.trim();
  const charCount = trimmed.length;
  const wordCount = (trimmed.match(/\b\w+\b/g) || []).length;
  const sentences = (trimmed.match(/[.!?]+/g) || []).length || (wordCount ? 1 : 0);

  const hashtags = detectHashtags(trimmed);
  const mentions = detectMentions(trimmed);
  const links = detectLinks(trimmed);
  const emojis = detectEmojis(trimmed);
  const readingEase = fleschReadingEase(trimmed);
  const sentiment = sentimentScore(trimmed);

  const suggestions = [];

  // Length heuristics for common platforms
  if (wordCount < 10) suggestions.push('Add a bit more context (aim for ~20–60 words depending on platform).');
  if (charCount > 2600) suggestions.push('Consider shortening the caption; very long text may hurt engagement on some platforms.');

  // Hashtags
  if (hashtags.length === 0) suggestions.push('Add 3–5 relevant hashtags to improve discoverability.');
  if (hashtags.length > 8) suggestions.push('Reduce hashtags; 3–8 targeted ones often perform better than many generic tags.');

  // Mentions & links
  if (mentions.length === 0) suggestions.push('Mention collaborators or brands when relevant to tap into their audience.');
  if (links.length === 0) suggestions.push('Include a link or a clear navigation cue (e.g., “link in bio”) if you want traffic.');

  // Emojis
  if (emojis.length === 0) suggestions.push('Use 1–3 relevant emojis to add tone and scannability.');

  // CTA
  const hasCTA = CTA_WORDS.some(w => trimmed.toLowerCase().includes(w));
  if (!hasCTA) suggestions.push('End with a clear call‑to‑action (e.g., “What do you think?” “Save for later!”).');

  // Questions
  if (!/[?]/.test(trimmed)) suggestions.push('Ask a question to spark comments and discussion.');

  // Readability
  if (readingEase < 50) suggestions.push('Simplify sentences and reduce jargon to improve readability.');

  // Sentiment note (neutral is fine)
  if (sentiment < -2) suggestions.push('Tone feels negative; consider balancing with positives or solutions.');
  if (sentiment > 3) suggestions.push('Strongly positive tone—great! Make sure it still sounds authentic.');

  return {
    stats: {
      characters: charCount,
      words: wordCount,
      sentences,
      hashtags: hashtags.length,
      mentions: mentions.length,
      links: links.length,
      emojis: emojis.length,
      readingEase,
      sentiment
    },
    details: { hashtags, mentions, links, emojis },
    suggestions
  };
}

import express from 'express';
import cors from 'cors';
import multer from 'multer';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';
import { extractTextFromFile } from './extractor.js';
import { analyzeText } from './analysis.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json({ limit: '2mb' }));

const uploadsDir = path.join(__dirname, 'uploads');
await fs.mkdir(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e6);
    const ext = path.extname(file.originalname) || '';
    cb(null, unique + ext);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 }, // 20MB
  fileFilter: (_req, file, cb) => {
    const ok = /^(application\/pdf|image\/)/.test(file.mimetype);
    cb(ok ? null : new Error('Only PDF or image files are allowed'), ok);
  }
});

app.get('/health', (_req, res) => res.json({ ok: true }));

app.post('/extract', upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  try {
    const { method, text } = await extractTextFromFile(req.file);
    const analysis = analyzeText(text);

    // Clean up uploaded file(s) to avoid disk growth
    try { await fs.unlink(req.file.path); } catch {}
    try { await fs.unlink(req.file.path + '.prep.png'); } catch {}

    res.json({ method, extractedText: text, analysis });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Extraction failed' });
  }
});


// Routes
app.get('/health', (_req, res) => res.json({ ok: true }));

app.post('/extract', upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  try {
    const { method, text } = await extractTextFromFile(req.file);
    const analysis = analyzeText(text);

    // Clean up files
    try { await fs.unlink(req.file.path); } catch {}
    try { await fs.unlink(req.file.path + '.prep.png'); } catch {}

    res.json({ method, extractedText: text, analysis });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Extraction failed' });
  }
});

// 👇 Add this welcome route
app.get("/", (_req, res) => {
  res.send(`
    <h1>✅ Social Media Content Analyzer API</h1>
    <p>Server is running on port ${PORT}.</p>
    <ul>
      <li>Health check: <a href="/health">/health</a></li>
      <li>Extract endpoint (POST file): <code>/extract</code></li>
    </ul>
  `);
});

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});

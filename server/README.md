# Server (Express)

## Endpoints
- `GET /health` → `{ ok: true }`
- `POST /extract` (multipart/form-data)
  - field: `file` (PDF or image)
  - response: `{ method, extractedText, analysis }`

## Env
- `PORT` (default 4000)
- `CORS_ORIGIN` (default `*`)

## Notes
- Uses `pdf-parse` for PDFs and Tesseract OCR for images.
- Temporary uploads are deleted after processing.

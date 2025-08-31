        # Social Media Content Analyzer-->(Rakshit Agarwal)

        This app extracts text from PDFs or images (scanned docs) and suggests engagement improvements for social media posts.

        ## Features
        - Drag‑and‑drop uploads
        - PDF text parsing
        - OCR for images
        - Heuristic analysis (length, readability, sentiment, hashtags, mentions, links, emojis)
        - Actionable suggestions

        ## Run Locally
        1. **Backend**
           ```bash
           cd server
           npm install
           echo "PORT=4000
CORS_ORIGIN=http://localhost:5173" > .env
           npm start
           ```

        2. **Frontend**
           ```bash
           cd ../client
           npm install
           npm run dev
           ```

        Open the displayed Vite URL (e.g., http://localhost:5173).

        ## Notes
        - No paid APIs used. OCR runs locally using Tesseract WASM.
        - For production, serve the built frontend behind a reverse proxy and harden the upload limits and validation.
        - The server deletes temporary files after processing to prevent disk growth.

        ## Security & Quality
        - Basic file type checks and size limits (20MB)
        - Errors are surfaced to the user
        - Loading states and skeleton UI
        - Clean code with separation of concerns

        ## Extend
        - Add multilingual OCR (swap 'eng' for 'eng+hin', etc. with trained data)
        - Plug in LLM rewriter for style tones
        - Add platform presets (Twitter/Instagram/LinkedIn caps)

         Github-->
         https://github.com/rakshitagarwal2004
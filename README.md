# CurrencyDtect UI

This is a Vite + React frontend for the Currency Detection project. It connects to a backend service that exposes an endpoint `/api/detect` which accepts a multipart-encoded image and returns Roboflow predictions.

Quick start

1. Copy `.env.example` to `.env` and update `VITE_API_BASE_URL` to point to your backend (e.g., `http://localhost:3000`).

2. Install dependencies and run the dev server:

```bash
cd CurrencyDtect_UI
npm install
npm run dev
```

3. Open `http://localhost:5173` (Vite default) and navigate to `Detect` to upload an image.

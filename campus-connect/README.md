# CampusConnect Frontend

![CI](https://github.com/Gaurishagarg28/campus-connect/actions/workflows/ci.yml/badge.svg)

React + Vite frontend for CampusConnect (Events + Placement Predictor).

## Environment Variables

Set these at build time (see `.env.example`):

- `VITE_API_URL` — Deployed Express API URL (e.g. `https://campus-connect-api.onrender.com`)
- `VITE_ML_URL` — Deployed FastAPI ML Service URL (e.g. `https://campus-connect-ml.onrender.com`)

## Deployment

### Vercel
1. Import the `campus-connect` repository on Vercel.
2. Framework Preset: **Vite** (`npm run build`, output directory `dist`).
3. Add `VITE_API_URL` and `VITE_ML_URL` in Project Settings → Environment Variables.
4. `vercel.json` handles client-side route rewrites (`/events/:id`, `/predict`).

### Render Static Site
1. Create a **Static Site** pointing to the `campus-connect` repository.
2. Build Command: `npm ci && npm run build`
3. Publish Directory: `dist`
4. Add `VITE_API_URL` and `VITE_ML_URL` under Environment Variables.
5. `public/_redirects` handles SPA fallback routing.

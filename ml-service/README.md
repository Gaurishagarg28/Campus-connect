# CampusConnect ML Service

![CI](https://github.com/Gaurishagarg28/ml-service/actions/workflows/ci.yml/badge.svg)

FastAPI microservice serving the CampusConnect placement predictor models (`v1` logistic regression, `v2` random forest).

## Environment Variables

See `.env.example`:

- `MODEL_VERSION` — Active model (`v1` or `v2`)
- `SHADOW_VERSION` — Optional shadow model version
- `CORS_ORIGINS` — Comma-separated allowed frontend origins (set this to your deployed Vercel/Render frontend URL)
- `PREDICTION_LOG` — Path for JSONL prediction logs (`/tmp/predictions.jsonl` in Docker)

## Deployment (Render Docker Web Service)

1. Push this repository to GitHub.
2. On Render, create a **Web Service** with **Docker** runtime (or Blueprint using `render.yaml`).
3. Health Check Path: `/health`
4. Set `MODEL_VERSION=v1` and `CORS_ORIGINS=https://your-frontend.vercel.app` (no trailing slash).

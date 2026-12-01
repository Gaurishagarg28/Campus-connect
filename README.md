# CampusConnect Monorepo

Full-stack CampusConnect application with React frontend, Express + PostgreSQL API, Redis, and FastAPI ML Placement Predictor.

## Structure

- `campus-connect/` — React + Vite frontend
- `campus-connect-api/` — Express + PostgreSQL REST API
- `ml-service/` — Python FastAPI placement predictor microservice
- `docker-compose.yml` — Full 5-container local stack (`db`, `redis`, `api`, `ml`, `web`)

## Run Locally with Docker

```bash
docker compose up -d --build
```

- Web UI: http://localhost:8080 (Placement Predictor: http://localhost:8080/predict)
- Express API: http://localhost:3002/health
- ML Service Swagger Docs: http://localhost:8000/docs

## Deployment (From This Single Repo)

### Backend API & ML Service on Render
Deploy two separate Web Services from this same repository by setting **Root Directory** (or using `render.yaml` Blueprint):
1. **API Service**: Root Directory `campus-connect-api`, Runtime Node, Build `npm ci`, Start `npm start`, Health Check `/health`. Set `DATABASE_URL` and `JWT_SECRET`.
2. **ML Service**: Root Directory `ml-service`, Runtime Docker, Health Check `/health`. Set `MODEL_VERSION=v1` and `CORS_ORIGINS` (to your deployed frontend URL).

### Frontend on Vercel (or Render Static Site)
- Import this repository and set **Root Directory** to `campus-connect`.
- Framework Preset: **Vite** (`npm run build`, output `dist`).
- Set `VITE_API_URL` and `VITE_ML_URL` to your deployed Render service URLs.

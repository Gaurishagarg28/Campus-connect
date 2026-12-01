# CampusConnect API

![CI](https://github.com/Gaurishagarg28/campus-connect-api/actions/workflows/ci.yml/badge.svg)

Express + PostgreSQL REST API for CampusConnect.

## Environment Variables

See `.env.example`:

- `DATABASE_URL` — PostgreSQL connection string (Neon or Render PostgreSQL)
- `JWT_SECRET` — Secret key used to sign JWTs
- `PORT` — Server port (defaults to `3001`; Render injects `PORT` automatically)

## Deployment (Render)

1. Push this repository to GitHub.
2. On Render, create a **Web Service** (or use `render.yaml`) connected to `campus-connect-api`.
3. Build Command: `npm ci`
4. Start Command: `npm start`
5. Health Check Path: `/health`
6. Set `DATABASE_URL` and `JWT_SECRET` in Render Environment Variables.
7. Initialize tables and seed data once against your production database:
   ```bash
   node db/run.js db/schema.sql
   node db/run.js db/seed.sql
   ```

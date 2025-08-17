# Real Estate Site — Dev Setup (Docker)

## Prereqs
- Docker & Docker Compose

## Quick start
```bash
cp .env.example .env
docker compose up --build
```

Backend will be on http://localhost:8000
MongoDB on mongodb://localhost:27017

## Seeding data
Open a shell in the backend container and run:
```bash
docker compose exec backend bash -lc "python seed_data.py"
```

## Frontend (Vite React)
In another terminal:
```bash
cd frontend
yarn install   # or npm install
yarn start     # or npm run dev (5173)
```
Then open http://localhost:5173

## CORS
Make sure FRONTEND_ORIGIN in `.env` matches your dev URL.

## Production
- Build the frontend (`yarn build`) and serve via nginx or a static host.
- Expose the backend behind a reverse proxy with HTTPS (nginx/traefik), add proper CORS and security headers.
```

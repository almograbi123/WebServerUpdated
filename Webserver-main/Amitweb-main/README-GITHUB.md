
# GitHub Upload and Deployment Guide

## Create repository and push
```bash
# from project root
git init
git add .
git commit -m "Initial commit: realty admin with auth, SEO, Cloudinary"
git branch -M main
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin main
```

## GitHub Secrets (for production or CI/CD)
Set these in Settings > Secrets and variables > Actions:
- CLOUDINARY_API_KEY
- CLOUDINARY_API_SECRET
- CLOUDINARY_CLOUD
- JWT_SECRET
- FRONTEND_ORIGIN (e.g., https://yourdomain.com)

## Run locally
- Backend in Docker: `docker compose up --build`
- Seed admin using the command in README-ADMIN.md
- Frontend: `cd frontend && yarn install && yarn start`

## Deployment tips
- Frontend: host static build on Netlify/Vercel/Nginx
- Backend: deploy Docker image to a VM or Render/Fly.io; expose port 8000 behind reverse proxy with HTTPS
- CORS: set FRONTEND_ORIGIN to your public frontend URL
- Environment: use strong JWT_SECRET; do not commit .env

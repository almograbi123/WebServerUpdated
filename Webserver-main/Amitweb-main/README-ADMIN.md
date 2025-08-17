
# Admin, Auth, and Secure Uploads

## Setup
1) Copy env and set secrets:
```
cp .env.example .env
# then edit .env and set CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET, CLOUDINARY_CLOUD, JWT_SECRET
```
2) Run services:
```
docker compose up --build
```
3) Seed admin:
```
docker compose exec backend bash -lc "python - << 'PY'
import asyncio
from seed_data import seed_admin
from database import Database

db=Database()
async def run():
  await db.connect()
  await seed_admin()
asyncio.run(run())
PY"
```
Admin: `admin@demo.com` / `Admin123!`

4) Frontend:
```
cd frontend
yarn install
yarn start
```

## Cloudinary Signed Uploads
Back-end env:
```
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
CLOUDINARY_CLOUD=your_cloud_name
```
Front-end env:
```
VITE_API_BASE=http://localhost:8000
VITE_CLOUDINARY_CLOUD=your_cloud_name
```
The client calls `/cloudinary/sign` to get `timestamp, signature, api_key`, then uploads directly to Cloudinary with `file, api_key, timestamp, signature, folder`.

## Share Links
On each property page `/property/:id`, you have buttons:
- Copy link to clipboard
- WhatsApp share link
- Uses `navigator.share` if available on device

## Notes
- In production, serve frontend behind a reverse proxy with HTTPS, set CORS to your domain only, use strong JWT secret, and consider refresh token rotation and revocation list if needed.

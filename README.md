# Food Ordering MERN Starter

React + Vite + Tailwind + Zustand + Recharts (frontend)  
Express + MongoDB + JWT + Cloudinary + Multer (backend)  
Admin mini: CRUD Foods, Orders status, Revenue charts. Pagination & search included.

## Quick Start

### 1) Mongo (optional via Docker)
```bash
docker compose up -d
```

### 2) Backend
```bash
cd backend
cp .env.example .env     # fill CLOUDINARY_* if using uploads
npm install
npm run dev              # start API :4000
npm run seed             # seed foods + create admin
```

### 3) Frontend
```bash
cd ../frontend
cp .env.example .env     # VITE_API_URL=http://localhost:4000
npm install
npm run dev              # open http://localhost:5173
```

### 4) Admin
- Go to `/admin/login` and use seeded account: `admin@example.com` / `admin123`
- Manage foods (with Cloudinary upload), orders, and charts.

## Notes
- Update CORS in backend `.env` for production.
- Add indexes as needed for scale.
- Replace Cloudinary creds in `.env` to enable image uploads.

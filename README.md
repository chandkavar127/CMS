# College Management System (CMS)

Production-ready full-stack College Management System with role-based dashboards and PWA support.

## Tech Stack

- Frontend: React (Vite), Tailwind CSS, React Router, Axios, Chart.js, React Hot Toast
- Backend: Node.js, Express.js, Sequelize ORM
- Database: MySQL
- Auth: JWT + bcrypt
- PWA: vite-plugin-pwa

## Project Structure

- backend
  - config
  - models
  - routes
  - controllers
  - middleware
  - database/schema.sql
  - server.js
- frontend
  - src/pages
  - src/components
  - src/services/api.js
  - src/App.jsx
  - src/main.jsx

## Backend Setup

1. Go to backend:
   - `cd backend`
2. Install dependencies:
   - PowerShell: `npm.cmd install`
   - CMD or Git Bash: `npm install`
3. Create MySQL database:
   - `CREATE DATABASE college_cms;`
4. Configure environment:
   - Copy `.env.example` to `.env`
   - Fill in: `DB_NAME`, `DB_USER`, `DB_PASS`, `DB_HOST`, `DB_PORT`, `JWT_SECRET`
5. Start backend:
   - Development: `npm run dev`
   - Production: `npm start`

Backend runs on `http://localhost:5000` by default.

## Frontend Setup

1. Go to frontend:
   - `cd frontend`
2. Install dependencies:
   - PowerShell: `npm.cmd install`
   - CMD or Git Bash: `npm install`
3. Configure environment:
   - Copy `.env.example` to `.env`
   - Set `VITE_API_URL=http://localhost:5000`
4. Start frontend:
   - `npm run dev`

Frontend runs on `http://localhost:5173` by default.

## Authentication

- Register API: `POST /api/auth/register`
- Login API: `POST /api/auth/login`
- JWT token is required for protected student/admin routes.

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Student (student role required)

- `GET /api/student/attendance`
- `GET /api/student/results`
- `GET /api/student/timetable`
- `GET /api/student/announcements`

### Admin (admin role required)

- `POST /api/admin/student`
- `POST /api/admin/attendance`
- `POST /api/admin/result`
- `POST /api/admin/timetable`
- `POST /api/admin/announcement`

## Default Admin Seed

If `SEED_ADMIN_ON_START=true`, backend creates admin automatically from:

- `SEED_ADMIN_NAME`
- `SEED_ADMIN_EMAIL`
- `SEED_ADMIN_PASSWORD`

## PWA Notes

- Manifest is configured in `frontend/public/manifest.json`
- Service worker is generated during build by `vite-plugin-pwa`
- Install button appears in the top bar when browser allows install prompt

## Database Schema

- SQL schema file: `backend/database/schema.sql`
- Sequelize models auto-sync on backend startup.

## Build Verification

- Frontend build verified with `npm run build`
- Backend JS syntax verified with `node --check`

## Extra UX Features

- Toast notifications for success/error flows
- Loading states in auth and data pages
- Responsive dark-themed layout with sidebar and cards

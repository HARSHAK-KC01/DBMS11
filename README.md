# Socilytix v1.1

Smart Insights. Smarter Growth.

Socilytix is a full-stack social media analytics platform with a premium UI and real-time-like dashboard updates.

## What Is Included

### Frontend (React + Tailwind + Framer Motion + Recharts)
- Premium responsive dashboard UI
- Dark and light themes with persistent preference memory
- Animated auth screens (login/register)
- Sidebar navigation (desktop) + tab navigation (mobile)
- Dashboard modules:
  - Overview panel
  - Growth analytics chart (daily/weekly/monthly)
  - Post insights ranking
  - Notifications panel
  - Profile management panel

### Backend (Spring Boot + MySQL + JWT)
- JWT authentication:
  - `POST /api/auth/register`
  - `POST /api/auth/login`
  - `POST /api/auth/logout` (records logout time and session status)
  - `GET /api/auth/activity?limit=20` (login/logout history)
  - placeholder endpoints for reset flow:
    - `POST /api/auth/forgot-password`
    - `POST /api/auth/reset-password`
- Analytics APIs:
  - `GET /api/analytics/overview`
  - `GET /api/analytics/growth?range=weekly`
  - `GET /api/analytics/posts?limit=5`
- User/profile APIs:
  - `GET /api/user/profile`
  - `PUT /api/user/update`
- Notifications API:
  - `GET /api/notifications`
- Health endpoint:
  - `GET /api/health`
- Background scheduler for periodic analytics snapshot updates
- Demo seed data for instant dashboard usage
- Auth session audit persistence in MySQL (`user_sessions`) with email, username snapshot, login/logout timestamps, and IP details

## Project Structure

- `backend/` Spring Boot API
- `frontend/` React application (Vite)

## Environment Setup

### Backend Environment Variables

You can provide these via system env vars or defaults in `backend/src/main/resources/application.yml`:

- `DB_URL` (default: `jdbc:mysql://localhost:3306/socilytix?...`)
- `DB_USERNAME` (default: `root`)
- `DB_PASSWORD` (default: `Hh123`)
- `JWT_SECRET` (base64 secret)
- `JWT_EXPIRATION_MS` (default: `86400000`)
- `SYNC_FIXED_RATE_MS` (default: `60000`)

### Frontend Environment Variables

Copy `frontend/.env.example` to `.env` and adjust if needed:

- `VITE_API_BASE_URL` (default expected: `http://localhost:8080/api`)

## Run Instructions

### 0. Start Full Stack Concurrently (Recommended)

From workspace root:

```bash
npm install
npm run dev
```

This starts both services together:
- Backend: `http://localhost:8080`
- Frontend: `http://localhost:5173`

### 1. Start Backend

Requirements:
- Java 17+
- Maven 3.9+
- MySQL 8+

Commands:

```bash
cd backend
../.tools/apache-maven-3.9.9/bin/mvn spring-boot:run
```

### 2. Start Frontend

Requirements:
- Node.js 18+
- npm 9+

Commands:

```bash
cd frontend
npm install
npm run dev
```

Then open `http://localhost:5173`.

## Demo Credentials

Seeded user:
- Email: `demo@socilytix.com`
- Password: `Password@123`

## Notes

- OAuth integrations (Google/Meta) and direct Instagram/Twitter API wiring are left as a next phase extension.
- Password reset endpoints are implemented as placeholders for phase-based expansion.
- Frontend build currently reports a large chunk warning due to charting and icon libraries; functionality is unaffected.

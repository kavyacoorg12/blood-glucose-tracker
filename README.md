# Sweety – Blood Glucose Tracker

A full-stack blood glucose tracking application that allows users to manage their readings and monitor glucose levels through daily and monthly reports.

---

## Features

- User registration and login with JWT authentication using HttpOnly cookies.
- Create, view, update and delete glucose readings.
- Four reading slots per day: Morning (Fasting), After Breakfast, After Lunch and After Dinner.
- Daily, month-to-date and previous-month reports.
- Reading summaries: highest, lowest, average and total readings.
- User-specific reading access.

## Tech Stack

| Area | Technologies |
|---|---|
| **Frontend** | React, TypeScript, Vite, Tailwind CSS |
| **Backend** | Node.js, Express, TypeScript |
| **Database** | PostgreSQL, Prisma |
| **Authentication** | JWT, bcrypt, HttpOnly cookies |
| **Development** | Docker, Docker Compose |

---

## Getting Started

### Prerequisites

- Node.js 24 and npm
- PostgreSQL 17 (for local setup)
- Docker and Docker Compose (for Docker setup)

### Option 1: Docker Setup (Recommended)

**1. Clone the repository**

```bash
git clone https://github.com/kavyacoorg12/blood-glucose-tracker.git
cd blood-glucose-tracker
```

**2. Configure the environment**

```powershell
Copy-Item .env.docker.example .env.docker
```

Update the database password and access token secret in `.env.docker`.

**3. Start the application**

```bash
docker compose --env-file .env.docker up --build -d
```

**4. Access the application**

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:3030 |

**5. Seed demo data**

Run the following command to create the demo user and sample glucose readings:

```bash
docker compose --env-file .env.docker exec server npm run seed
```

**Demo login credentials**

| Field | Value |
|---|---|
| Email | `demo@sweety.com` |
| Password | `Demo@123` |

The seed script creates 16 sample readings across two dates in the previous month and two dates in the current month. Running it again updates the existing demo records.

**Stop the containers**

```bash
docker compose --env-file .env.docker down
```

Database data is stored in a Docker volume and is preserved when containers are stopped.

### Option 2: Local Setup

**1. Install dependencies**

Backend:

```bash
cd server
npm ci
```

Frontend (in a separate terminal):

```bash
cd client
npm ci
```

**2. Configure the database**

Create a PostgreSQL database and configure the backend environment variables in `server/.env`.

**3. Generate Prisma Client and apply migrations**

Run from the `server` directory:

```bash
npm exec -- prisma generate
npm exec -- prisma migrate deploy
```

**4. Start the backend**

```bash
npm run dev
```

**5. Start the frontend**

From the `client` directory:

```bash
npm run dev
```

**6. Seed demo data**

From the `server` directory:

```bash
npm run seed
```

> **Note:** The current Vite API proxy targets the Docker service hostname `server`. For local development outside Docker, change the proxy target to `http://localhost:3030`.

---

## Environment Variables

### Backend

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `ACCESS_TOKEN_SECRET` | Secret used to sign access tokens |
| `ACCESS_TOKEN_EXPIRETIME` | Access token expiration duration (e.g. `1d` for one day) |
| `COOKIE_EXPIRE_DAYS` | Authentication cookie lifetime in days |
| `FRONTEND_URL` | Frontend application URL |
| `PORT` | Backend port (default: `3030`) |

### Docker Compose

| Variable | Description |
|---|---|
| `POSTGRES_DB` | PostgreSQL database name |
| `POSTGRES_USER` | PostgreSQL username |
| `POSTGRES_PASSWORD` | PostgreSQL password |

The frontend does not require environment variables.

---

## API Overview

All API endpoints are mounted under `/api`.

| Module | Functionality |
|---|---|
| **Authentication** | Signup, login, logout and current user |
| **Readings** | Create, list, get by date or ID, update and delete |
| **Reports** | Daily, month-to-date and previous-month summaries |

Reading and report endpoints require authentication.

---

## Available Scripts

**Backend (`server/`)**

| Command | Purpose |
|---|---|
| `npm run dev` | Start development server |
| `npm start` | Start server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check TypeScript types |
| `npm run seed` | Create demo user and sample readings |

**Frontend (`client/`)**

| Command | Purpose |
|---|---|
| `npm run dev` | Start Vite development server |
| `npm run build` | Create production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

Automated tests are not currently configured.

---

## Notes

- PostgreSQL was new to me, and I used this project as an opportunity to learn relational database design, Prisma and database migrations.
- I initially implemented Clean Architecture and later migrated to a layered architecture (Controller → Service → Repository) to make the code structure familiar, maintainable and easy to understand.
- I followed Clean Code and SOLID principles, applying abstractions where appropriate.
- I used the Repository Pattern to separate database operations from business logic.
- Docker Compose was added to simplify setup and run the frontend, backend and database together.
- With more time, I would have completed one or two optional assignment tasks, spent additional time improving the frontend UI and explored PostgreSQL in greater depth.
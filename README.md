# MyBrandPackage Portal

A full-stack reference implementation for the MyBrandPackage subscription portal. It provides a React + TypeScript web client that mirrors a mobile-friendly component system and a Node.js API powered by Express and TypeORM. The platform is designed around tiered roles, a robust media library, and a service request workflow for both DIY and premium clients.

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 18 + TypeScript, Vite, TailwindCSS, React Router, React Query |
| Backend | Node.js 20, Express, TypeORM, PostgreSQL, JWT auth |
| Tooling | Docker Compose for local orchestration |

## Project structure

```
apps/
  api/        # Express + TypeORM REST API
  web/        # React web client
```

## Getting started

1. **Install dependencies**

   ```bash
   npm install
   npm --workspace apps/api install
   npm --workspace apps/web install
   ```

2. **Environment configuration**

   Copy `.env.example` to `.env` in `apps/api` and set secrets.

   ```env
   DATABASE_URL=postgres://postgres:postgres@db:5432/mybrandpackage
   JWT_ACCESS_SECRET=change-me
   JWT_REFRESH_SECRET=change-me
   STORAGE_DIR=storage
   ```

3. **Docker (recommended for local dev)**

   ```bash
   docker-compose up --build
   ```

   Services:

   - `db`: PostgreSQL 15 with persistent volume
   - `api`: Node/Express service on `http://localhost:4000`
   - `web`: React dev server on `http://localhost:5173`

4. **Database**

   TypeORM is configured with `synchronize: true` for rapid iteration. For production create migrations with `npm run typeorm -- migration:generate src/migrations/Init`.

   To seed baseline data (owner, admin, sample clients, subscriptions, media placeholders) run:

   ```bash
   npm run prisma:seed
   ```

5. **Running without Docker**

   ```bash
   # Terminal 1
   cd apps/api
   npm run dev

   # Terminal 2
   cd apps/web
   npm run dev
   ```

6. **Testing auth**

   The seed script provisions default accounts. Sign in through the UI using:

   - Email: `owner@mybrandpackage.com`
   - Password: `password123`

## Frontend highlights

- Responsive layout with shared components (buttons, cards, tables, nav) structured for React Native re-use.
- Feature-oriented folders (`features/auth`, `features/dashboard`, `features/media`, etc.).
- React Query wrappers around the REST API with automatic token injection.
- Media library grid/list toggle, request board columns, role-aware team overview, and reporting snapshot.

## Backend highlights

- Feature-based services/controllers with Express routers.
- TypeORM entities covering all required models (users, subscriptions, requests, media artifacts, comments, notifications, reports).
- JWT-based auth with refresh token endpoint and role gate middleware.
- Local disk media storage abstraction and seed script for quick demo data.

## Security and compliance

- No PHI or medical data is stored. Only business requests, media metadata, and numeric summaries are persisted.
- Role-based authorization ensures each tier only accesses their permitted data scopes.

## Next steps

- Add full CRUD validation (Zod schemas) and audit logging.
- Implement background workers for media processing & notification delivery.
- Expand automated tests for API routes and React components.

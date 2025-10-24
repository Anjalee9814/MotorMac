# MotorMac

MotorMac — modern workshop / garage management platform (MVP scaffold).

This repository contains architecture notes, Prisma schema, a local docker-compose for development (Postgres, Redis, MinIO), an API outline, and RBAC matrix to get started building a multi-tenant MotorMac app.

Quick start (local dev - requires Docker):

1. Start services:

```powershell
docker-compose up -d
```

2. (Optional) Install Node and Prisma client when you create backend code:

```powershell
# from a backend folder (to be created)
npm install
npx prisma generate
npx prisma db push
# or run migrations if you use migrations
```

Notes
- This repo currently contains scaffolding and design artifacts. Next steps: scaffold backend (NestJS + Prisma) and frontend (Next.js + TypeScript).
- If you want I can scaffold a NestJS API and Next.js app in this workspace next.

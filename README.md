# MotorMac

MotorMac — modern workshop / garage management platform (MVP scaffold).

MotorMac is an opinionated MVP scaffold for a multi-tenant workshop / garage management system. It provides a starting point to build features such as organizations, branches, users, customers, vehicles, appointments, work orders, parts and purchase orders. The goal is to give a runnable developer experience (local Docker + Prisma) and a small, testable API surface so you can iterate quickly.

Key repository contents:
- Architecture and design notes (domain model and RBAC)
- Prisma schema and example seed data
- Local `docker-compose.yml` to run Postgres, Redis and MinIO for development
- A minimal NestJS-style backend scaffold (API endpoints for customers and vehicles) and an opinionated dev workflow
- CI smoke-test workflow and health checks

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

Helpful links
- Backend: `backend/` — NestJS-style scaffold, Prisma integration, seed script and local smoke-test
- Prisma schema: `prisma/schema.prisma` — canonical domain model for MotorMac
- Docker compose: `docker-compose.yml` — local Postgres/Redis/MinIO for development
- CI: `.github/workflows/ci.yml` — runs migrations, seeds and smoke-test

If you want, I can:
- Add more API endpoints and frontend scaffolding (Next.js + Tailwind)
- Harden CI (tests, linting, production build)
- Add containerized development scripts and Makefile helpers

Enjoy — tell me which area you'd like me to work on next and I will continue.

CI and repository badges

![CI](https://github.com/Anjalee9814/MotorMac/actions/workflows/ci.yml/badge.svg)

Push & usage (quick)

1. Create a GitHub repo (you already did) and add it as a remote:

```powershell
git remote add origin https://github.com/Anjalee9814/MotorMac.git
git branch -M main
git push -u origin main
```

2. To create a Pull Request for changes pushed on a branch `ci-improvements`, open:

https://github.com/Anjalee9814/MotorMac/compare/main...Anjalee9814:ci-improvements?expand=1

Release

To create a release from a tag (example):

```powershell
git tag v0.1.0
git push origin v0.1.0
```

Then create a release in GitHub Releases UI.

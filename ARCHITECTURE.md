# Architecture Overview

MotorMac (MVP) - suggested architecture

- Frontend: Next.js + TypeScript, Tailwind CSS, React Query, React Hook Form + Zod
- Backend: NestJS (TypeScript) with Prisma ORM connecting to PostgreSQL
- Cache / Queue: Redis (BullMQ for job queues, caching, rate-limit)
- Object Storage: S3-compatible (MinIO for local dev, AWS S3 in prod)
- Auth: Auth0 / Keycloak (JWT access + refresh) and tenant-aware claims
- Observability: OpenTelemetry + Grafana; Sentry for error tracking
- CI/CD: GitHub Actions. Containerized with Docker; deploy to ECS/Fargate, Render, or Fly.io.

Data flow (high level)
1. Frontend (Next.js) calls backend REST/tRPC endpoints, sending org-scoped JWT.
2. Backend validates JWT, enforces RBAC and row-level org scoping.
3. Backend persists to Postgres via Prisma; stores files to MinIO/S3; pushes jobs to Redis/BullMQ.
4. Background workers process notification sends, receipts, and scheduled maintenance reminders.

Multi-tenancy
- Row-level tenancy: every tenant-bound table includes `orgId`.
- Optionally use schemas per tenant if strict isolation required (advanced).

Security
- Encrypt PII at rest where needed and secure S3 buckets per tenant prefix.
- Audit log every financial and work-order state change.

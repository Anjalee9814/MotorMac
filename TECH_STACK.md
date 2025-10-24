# Recommended Tech Stack (MotorMac)

Frontend
- Next.js (React) + TypeScript
- Tailwind CSS + Headless UI / shadcn
- React Query (TanStack Query)
- React Hook Form + Zod
- Charting: Recharts or Chart.js

Backend
- NestJS (TypeScript)
- Prisma ORM + PostgreSQL
- Redis (cache, queue)
- BullMQ for background jobs
- Auth: Auth0 or Keycloak (JWT)
- Storage: AWS S3 or MinIO

DevOps
- Docker, docker-compose for local dev
- GitHub Actions for CI
- Deploy: AWS ECS/Fargate or Render/Fly.io
- Observability: OpenTelemetry + Grafana, Sentry

Payments & Messaging
- Stripe for payments
- Resend / SendGrid for email
- Twilio / MessageBird for SMS/WhatsApp

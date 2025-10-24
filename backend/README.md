# MotorMac Backend (scaffold)

This is a minimal NestJS-style scaffold configured to use Prisma and the root Docker Compose services.

Quick start (after creating `backend` dependencies):

1. Install dependencies

```powershell
cd backend
npm install
```

2. Generate Prisma client (uses the schema in `backend/prisma/schema.prisma`)

```powershell
npx prisma generate
npx prisma migrate dev --name init
npm run seed
```

3. Start in development

```powershell
npm run dev
```

Notes
- This scaffold assumes you will run `docker-compose up -d` from the repo root first to start Postgres/Redis/MinIO.
- If you prefer Nest CLI, you can replace this scaffold with an app created by `nest new`.

## Local smoke test

A tiny dependency-free smoke test is included to verify the running backend and the `/api/customers` endpoint.

1. Start the dev server in one terminal (visible logs):

```powershell
Set-Location -Path "C:\Users\Anjalee Himalki\Desktop\MotorMac\backend"
npm run dev
```

2. In a second terminal run the smoke test (exits 0 on success):

```powershell
Set-Location -Path "C:\Users\Anjalee Himalki\Desktop\MotorMac\backend"
node .\scripts\smoke-test.js
```

Expected output:

- Status: 200
- Body: a JSON array of seeded customers

This script is intentionally small so it can be used in CI or quick local checks.

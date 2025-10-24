# API Outline (REST)

Auth
- POST /auth/login -> { email, password } -> { accessToken, refreshToken }
- POST /auth/refresh -> { refreshToken }
- POST /auth/invite -> invite user (email)

Users
- GET /users (org-scoped)
- GET /users/:id
- POST /users
- PATCH /users/:id
- DELETE /users/:id

Customers
- GET /customers
- POST /customers
- GET /customers/:id
- PATCH /customers/:id

Vehicles
- GET /vehicles
- POST /vehicles
- GET /vehicles/:id
- PATCH /vehicles/:id

Appointments
- GET /appointments
- POST /appointments
- GET /appointments/:id
- PATCH /appointments/:id

Work Orders
- GET /work-orders
- POST /work-orders
- GET /work-orders/:id
- PATCH /work-orders/:id
- POST /work-orders/:id/tasks
- POST /work-orders/:id/parts
- POST /work-orders/:id/submit-for-approval
- POST /work-orders/:id/complete

Estimates
- POST /estimates
- POST /estimates/:id/approve

Invoices
- POST /invoices
- POST /invoices/:id/pay

Parts & Suppliers
- GET /parts
- POST /parts
- GET /suppliers
- POST /suppliers
- GET /purchase-orders
- POST /purchase-orders

Reports
- GET /reports/sales
- GET /reports/technician-util
- GET /reports/inventory-turns

Webhooks
- POST /webhooks/stripe
- POST /webhooks/sms-status

Notes
- All tenant-bound endpoints must require org-scoped JWT and validate `orgId`.
- Use standard pagination for list endpoints and filtering by branch, date ranges.

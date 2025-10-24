# RBAC Matrix (summary)

Roles:
- Super Admin (platform)
- Org Owner (garage owner)
- Service Manager
- Front Desk / Reception
- Technician / Mechanic
- Parts/Inventory Manager
- Accountant
- Customer (Owner)
- Fleet Manager (Customer Org)
- Auditor (Read-only)

Key points
- Use role-based permissions stored in DB and enforced in backend guards.
- Include row-level checks by `orgId` and optional `branchId`.
- Create a permission seeder to map role -> granular permissions (e.g., `workorder.create`, `invoice.refund`).

Example permissions to implement early
- tenant.manage
- branch.manage
- user.manage
- customer.* (CRUD)
- vehicle.* (CRUD)
- appointment.* (CRUD)
- workorder.* (create, update, submit, approve, complete)
- estimate.* (create, approve)
- invoice.* (create, pay, refund)
- parts.* (read, manage-stock, purchase-order)
- reports.view
- audit.read

Implement these as a Permission table and Role -> Permission many-to-many mapping.

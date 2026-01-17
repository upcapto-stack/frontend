# Tenant (Company) Creation — Flow & Backend Requirements

_Last updated: 2026-01-16_

This document explains the full tenant (company) creation flow: what the frontend (Admin MFE / shell) sends, what the backend should do, and the expected responses and post-creation steps (initial tenant admin user creation, default settings, modules, billing setup, and notifications).

## Goals
- Allow platform Super-Admins to create new tenants (companies).
- Ensure a newly created tenant has at minimum: tenant record, default settings, at least one tenant-admin user (seeded or invited), and modules if pre-selected.
- Ensure tenant creation is audit-logged and safe (validation, rate-limiting, idempotency where appropriate).

## High-level sequence

1. Super-Admin (platform) navigates to Admin MFE → Create Company page (`/platform/companies/new`).
2. Admin fills company information: name, primary email, default plan, modules, optional initial tenant-admin user info (name, email, password or invite email).
3. Admin MFE sends request to shell/admin proxy which forwards to the backend admin endpoint for creating tenants.
4. Backend creates tenant record, provisions default settings, optionally creates the initial tenant-admin (or sends invitation), and returns the tenant object (id included).
5. Frontend redirects to the new company's overview page `/platform/companies/:id/overview`.

## Proxy & frontend endpoint
- Frontend (Admin MFE) calls shell proxy: `POST /api/admin/tenants` (or `/api/admin/tenants` in admin-mfe depending on routing)
- Shell proxies to backend admin endpoints (try order):
  - `${ADMIN_API_URL}/tenants`
  - `${BACKEND_API_URL}/admin/tenants`
  - `${API_BASE_URL}/api/admin/tenants`

- Request headers: include `Authorization: Bearer <token>` or cookie-based session (HttpOnly cookies set by login). Admin proxy should forward auth header or credentials.

## Expected request body (recommended)
```json
{
  "name": "Acme Corp",
  "email": "owner@acme.com",
  "domain": "acme.etelios.com",
  "plan": "enterprise",
  "modules": ["hr", "crm", "inventory"],
  "billing": {
    "plan": "enterprise",
    "currency": "INR"
  },
  "initialAdmin": {
    "name": "Alice Owner",
    "email": "alice@acme.com",
    // Preferred: do NOT collect password in tenant-creation UI. Use an invite token/email flow
    // to allow the tenant-admin to set their own password securely. If the frontend does
    // send a password, backend MUST require a forced password change on first login.
  }
}
```

- Partial creation allowed: backend should validate and return 400 for invalid input.

## Backend responsibilities
1. Validate payload (unique tenant name/domain/email, valid plan and modules).
2. Generate tenant id and create tenant record in DB.
3. Provision default settings and features (branding, security defaults, storage quota, default modules enabled).
4. If `initialAdmin` provided:
   - Create a tenant-admin user scoped to the new tenant (role `tenant-admin`).
   - Preferred behaviour: do NOT accept passwords from the platform UI. Instead create an
     invitation token and send an invite email that allows the tenant-admin to set their password.
   - If the frontend still provides a password (legacy behavior), the backend must:
     1. Enforce password policy
     2. Create the account in a locked/temporary state, and force a password change on first login
        (or return a response that instructs the frontend to force a change).
5. If modules (e.g., hr, crm, inventory) are specified, attach them to the tenant record. Create any required tenant resources for modules (e.g., default departments, ledger records, default roles mapping).
6. If billing plan requires setup, create billing record and return billing info or a redirect URL for payment setup.
7. Return 201 with the tenant object including `id`, `name`, `status`, createdAt, `initialAdmin` (id/email) when created.

## Recommended response
```json
HTTP/1.1 201 Created
{
  "success": true,
  "data": {
    "id": "tenant_1234",
    "name": "Acme Corp",
    "email": "owner@acme.com",
    "domain": "acme.etelios.com",
    "status": "active",
    "modules": ["hr","crm"],
    "initialAdmin": { "id": "user_987", "email": "alice@acme.com" }
  },
  "message": "Tenant created successfully"
}
```

## Post-creation steps (backend actions)
- Send welcome email and/or tenant-admin invite link (secure token, expiration).
- Initialize default roles and permissions for the tenant (tenant-admin role with appropriate permissions).
- Initialize required module resources: default departments, stores, ledgers, or sample data if requested.
- Record an audit log entry for tenant creation (who created it, timestamp, IP, request metadata).

## Error handling & codes
- 400 Bad Request — validation errors (explain which fields failed)
- 401 Unauthorized — caller is not authenticated
- 403 Forbidden — caller not permitted to create tenants
- 409 Conflict — domain or email already exists
- 429 Too Many Requests — rate limiting applied
- 500 Internal Server Error — backend failure (retryable for admins)

## Idempotency (optional but recommended)
- Support an `Idempotency-Key` header for tenant creation to avoid duplicate tenants when network retries occur.
- If `Idempotency-Key` provided, backend should return the previous result if the same key is used.

## Security notes
- Ensure `initialAdmin` password policy is enforced.
 - Frontend SHOULD NOT collect or transmit tenant-admin passwords during tenant creation. Use an
   invite-token workflow so tenant-admins set their own passwords.
 - If a password is accepted by the backend (legacy), enforce policy and require forced change on first login.
- Store invite tokens hashed and expire after configurable TTL.

## Example curl (create tenant with initial admin)
```bash
curl -X POST "${SHELL_URL:-http://localhost:3000}/api/admin/tenants" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <SUPER_ADMIN_TOKEN>" \
  -d '{
    "name": "Acme Corp",
    "email": "owner@acme.com",
    "domain": "acme.etelios.com",
    "plan": "enterprise",
    "modules": ["hr","crm"],
    "initialAdmin": { "name": "Alice Owner", "email": "alice@acme.com" }
  }'
```

## Frontend integration pointers
- Admin MFE will call proxy `/api/admin/tenants` and expect 201 with tenant object.
- After success, redirect to `/platform/companies/:id/overview` on admin-mfe.
- For invited admins, provide an invite link to the tenant admin to set password and login.

## Audit and monitoring
- Backend must emit audit logs and optionally metrics to help platform admins track tenant creation activity.

---

If you want, I can also produce a minimal OpenAPI (YAML) stub for these tenant APIs so the backend team can import it into Swagger or Postman. Want me to generate that next?a
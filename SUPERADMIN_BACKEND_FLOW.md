# Super-Admin — End-to-end Flow (Backend & Frontend)

_Last updated: 2026-01-16_

Quick Hindi summary: "Yeh document bataata hai ki Super-Admin (platform owner) kaise create hota hai, frontend/backend ko kya chahiye, and kaunse endpoints aur headers use karne hain. Super-admin sirf seed/controlled flow se banega — UI se nahi."

This document is a single canonical reference for backend engineers and frontend integrators describing the Super-Admin (platform owner) flow across the system (shell + admin-mfe + backend). It contains the expected API contract, cookies/tokens, middleware behavior, security rules, and operational notes for seeding and lifecycle operations.

## Overview

- The Super-Admin is the platform owner. They can view and manage all tenants (companies), platform settings, and cross-tenant metrics.
- The Super-Admin dashboard lives in `admin-mfe` at route `/super-admin` (admin MFE main dashboard).
- Super-Admin accounts MUST NOT be creatable from tenant UIs or tenant-admin APIs. They are created via a controlled seed process.
- The repo contains a seed script `scripts/seed-superadmin.js` and server-side guards that enforce this behavior. The server guards check:
  - `process.env.ALLOW_SEED_SUPERADMIN === 'true'` OR
  - request header `x-seed-creation: true` (or `1`).

## High-level sequence (login/usage)

1. Admin (super-admin) navigates to platform login (shell) and authenticates against backend via server-side login proxy (`/api/auth/login`).
2. Backend returns tokens (accessToken, refreshToken) and sets HttpOnly cookies (preferred) or the server proxy sets cookies based on backend response.
3. The shell middleware validates cookie-based session on server-side. For `super-admin`, the shell will route (or redirect) to the Admin MFE root `/super-admin` (or admin-mfe secure-login flow will be used to accept validated tokens and land the super-admin in the admin-mfe dashboard).
4. Admin MFE (`/super-admin`) uses the verified token (HttpOnly cookie + server-verified session) and makes API calls to backend admin endpoints (`/api/admin/*`) with Authorization headers when required.

## API contracts and important endpoints

Note: shell and admin-mfe expose Next.js API routes that proxy to the backend. The definitive backend endpoints used by the proxies are shown with the expected request/response shapes.

### 1) Seed create Super-Admin (controlled)
- Proxy URL (shell): POST `/api/admin/users`
- Backend endpoints tried by proxy (examples):
  - `${ADMIN_API_URL}/users`
  - `${BACKEND_API_URL}/admin/users`
  - `${API_BASE_URL}/api/admin/users`

- Required to allow creation of `role: 'super-admin'`:
  - Either POST must contain header `x-seed-creation: true` OR server must run with `ALLOW_SEED_SUPERADMIN=true`.

- Request body (example):
```json
{
  "name": "Platform Super Admin",
  "email": "admin@yourdomain.com",
  "password": "SecurePass!23",
  "role": "super-admin"
}
```

- Expected successful response (201):
```json
{
  "success": true,
  "data": {
    "id": "...",
    "email": "admin@yourdomain.com",
    "role": "super-admin",
    "createdAt": "..."
  },
  "message": "Admin user created successfully"
}
```

- If header/env not present: 403 FORBIDDEN with message explaining seed-only creation.

### 2) Login (server-side proxy)
- Proxy URL (shell): POST `/api/auth/login`
- Backend endpoint(s): `/api/auth/login` on backend

- Request: JSON { emailOrEmployeeId, password }
- Response: backend returns accessToken & refreshToken and (ideally) sets cookies. The shell proxy should set HttpOnly cookies:
  - `access_token` (HttpOnly, Secure, SameSite=Strict|Lax depending on domain)
  - `refresh_token` (HttpOnly)
  - Optional dev-only cookie `access_token_check` (non-HttpOnly) for client debug but not required in production.

- The shell proxy also returns a JSON body with the accessToken (non-HttpOnly) for client storage if the architecture requires it (but security guidance: prefer authoritative cookie-only flows).

### 3) Change password (first-login flow)
- Proxy URL (shell): POST `/api/auth/change-password`
- Important: Backend must return new tokens (access & refresh) when a password change triggers a session rotation.
- If backend does not return tokens, server-side must set cookies or return a clear instruction so middleware will not re-enforce force-change in a loop.

- Recommended response: after successful change-password, return
```json
{ "success": true, "data": { "accessToken": "...", "refreshToken": "...", "user": { ... } } }
```
and set HttpOnly `access_token`/`refresh_token` cookies in the proxy.

### 4) Admin verification (admin-mfe secure acceptance)
- Admin MFE exposes a server route `/api/auth/verify-token` that accepts a token (often the cookie or query param) and verifies it against backend `/auth/me` (or `/auth/verify-token`).
- If valid, it returns normalized user object and status 200. Admin MFE then persists a client-side token (or relies on cookie) and redirects to `/super-admin`.

### 5) Tenant creation / management endpoints (used by super-admin)
- The admin-mfe exposes services for tenant (company) management — proxies call backend admin endpoints like:
  - `POST ${ADMIN_API_URL}/tenants` or `POST ${BACKEND_API_URL}/admin/tenants`
  - `GET ${ADMIN_API_URL}/tenants`
  - `GET ${ADMIN_API_URL}/tenants/:id`

- Frontend (admin-mfe) will call the shell/admin proxy, which attaches Authorization header or uses cookie-based auth. Super Admin can create/view/suspend/delete tenants.

## Cookies, tokens, and storage rules

- Cookies (server authoritative):
  - `access_token` — HttpOnly, Secure, path=/, domain as configured, expires per token TTL.
  - `refresh_token` — HttpOnly, Secure.
  - `userRole` — optional, non-HttpOnly for client display (but server should always be authoritative via token).

- Client storage (frontend):
  - The client may store a non-HttpOnly accessToken transiently for cross-MFE token transfer but should not be relied upon as source-of-truth. Use the HttpOnly cookie for server-validated requests.
  - Shared auth store (Zustand) used across MFEs for UI state; it should rehydrate from cookie-validated server routes.

## Middleware behavior (shell)
- Shell middleware inspects HttpOnly cookies and validates tokens with backend.
- If token invalid/expired: redirect to `/auth/login`.
- If user has `must_change_password` flag: redirect to `/auth/change-password` until password updated and new tokens set.
- Role-based routing:
  - If role is `super-admin`, shell will ensure navigation/redirect points to Admin-MFE `/super-admin` dashboard (or use admin-mfe secure-login to accept token and land the user).

## Security and operational notes for backend team

1. Enforce seed-only creation of `super-admin`. Options:
   - Check `x-seed-creation` header OR
   - Check server env `ALLOW_SEED_SUPERADMIN=true` (use only for one-time provisioning or secure CI jobs).
2. Always set HttpOnly cookies when returning tokens via proxy. Cookie flags: Secure, HttpOnly, SameSite appropriately; set cookie Domain per deployment (docs list `COOKIE_DOMAIN` config in repo).
3. When changing password (first login forced change), backend MUST return a fresh accessToken and refreshToken (or rotate session cookies) on success. Otherwise frontend will be redirected again by middleware.
4. Provide clear error codes and messages for frontend to display (e.g. 401 Unauthorized, 403 Forbidden, 400 Bad Request with validation details).
5. Log attempts to create super-admins (audit) and record the request metadata: timestamp, source IP, requesting principal, and whether seed header or env allowed it.
6. Rate-limit auth endpoints and protect sensitive endpoints by RBAC checks on the backend as a second line of defense (not relying solely on frontend validation).

## Developer checklist for integration

- Backend must: 
  - Support endpoints used by proxies: `/api/auth/login`, `/api/auth/change-password`, `/admin/users`, `/admin/tenants`, `/auth/me`.
  - Return tokens (access & refresh) in JSON when appropriate.
  - Set secure HttpOnly cookies when tokens are provided.
  - Provide 403 for forbidden operations if attempted from UI without proper seed header or server env.

- Frontend responsibilities (already implemented in repo):
  - Do not expose "super-admin" options in tenant creation or onboarding forms (we removed such options).
  - Provide seed script for ops: `scripts/seed-superadmin.js` and `pnpm run seed:superadmin`.
  - Use `/api/auth/login` and `/api/auth/change-password` proxies in shell to mediate tokens/cookies.
  - Admin-MFE uses `/app/secure-login` and `/api/auth/verify-token` to accept backend-verified tokens and land the user on `/super-admin`.

## Sample curl commands (examples)

- Seed super-admin (header required):

```bash
curl -k -X POST "${SHELL_URL:-http://localhost:3000}/api/admin/users" \
  -H "Content-Type: application/json" \
  -H "x-seed-creation: true" \
  -d '{"name":"Platform Admin","email":"admin@local","password":"Admin@123","role":"super-admin"}'
```

- Admin login (proxy):

```bash
curl -k -X POST "${SHELL_URL:-http://localhost:3000}/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"emailOrEmployeeId":"admin@local","password":"Admin@123"}' \
  -i
```

## Where the frontend wiring exists (useful for backend devs)

- Shell login proxy: `packages/shell/app/api/auth/login/route.ts`
- Shell change-password proxy: `packages/shell/app/api/auth/change-password/route.ts`
- Middleware: `packages/shell/middleware.ts`
- Admin secure-login: `packages/admin-mfe/app/secure-login/page.tsx` and `packages/admin-mfe/app/api/auth/verify-token/route.ts`
- Tenant creation UI (Admin MFE): `packages/admin-mfe/app/platform/companies/new` (redirects/legacy routes exist)
- Seed script: `scripts/seed-superadmin.js`

## Quick troubleshooting

- If login returns 400 "Invalid email or password": verify you are talking to the correct backend environment and that the test user exists. Provide backend logs for the attempted timestamp and request headers (proxy sets dev-friendly cookies sometimes).
- If change-password flow redirects back to change-password after success: confirm backend returned and/or proxy set fresh tokens (cookies) on success.

---

If you want, I can now create a compact API reference (separate file) that lists all endpoints, payload shapes and example responses for backend teams in a machine-friendly format (OpenAPI/Swagger-lite). Would you like that next?
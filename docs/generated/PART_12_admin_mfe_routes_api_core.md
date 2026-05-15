# Part 12 — `packages/admin-mfe` (Admin / platform application)

**Manifests:** `MANIFEST_packages_admin_mfe.txt` (154 `.ts`/`.tsx`), `MANIFEST_admin_mfe_pages.txt` (74 pages), `MANIFEST_admin_mfe_api_relative_paths.txt` (30 API handlers).

---

## 1. Counts (machine)

| Metric | Value |
|--------|------:|
| `page.tsx` under `packages/admin-mfe/app` | 74 |
| `route.ts` under `packages/admin-mfe/app/api` | 30 |
| `lib/**/*.ts` (excluding tests) | 11 | Includes `lib/services/{tenants,billing,system,metrics}.service.ts`, `api-route-helpers.ts`, `api.ts`, etc. |

---

## 2. `middleware.ts` (observed)

- Extends base pattern with **`userMayAccessAdminMfe`** async gate: allows **`super-admin`** / **`superadmin`** role **or** platform identity permissions via `hasAnyPermission` + `PLATFORM_SUPER_ADMIN_IDENTITY_CODES` from `@etelios/shared` dynamic import.
- **Admin MFE is explicitly super-admin / platform identity gated** in middleware (unlike generic MFes that only check JWT presence).

---

## 3. Same-origin API (`app/api/*`) — complete list

Relative to `packages/admin-mfe/app/api/` (30 files — see `MANIFEST_admin_mfe_api_relative_paths.txt`). First-segment histogram:

| Segment | Count |
|---------|------:|
| `users` | 5 |
| `tenants` | 4 |
| `settings` | 3 |
| `system` | 2 |
| `roles` | 2 |
| `organizations` | 2 |
| `notifications` | 2 |
| `branches` | 2 |
| `platform` | 1 |
| `metrics` | 1 |
| `integrations` | 1 |
| `health` | 1 |
| `auth` | 1 |
| `audit-logs` | 1 |
| `analytics` | 1 |
| `activities` | 1 |

**Code-truth:** `tenants` GET uses **`tenantsService`** + `NEXT_PUBLIC_API_BASE_URL` / `API_BASE_URL` with auth header (see `app/api/tenants/route.ts`); many other routes are **BFF-style** to platform backend — **per-route** mock vs proxy must be read from handler.

---

## 4. `lib/` service layer (selected)

- `lib/api.ts`, `lib/api-config.ts`, `lib/api-route-helpers.ts` — HTTP helpers for route handlers.
- `lib/services/tenants.service.ts`, `billing.service.ts`, `system.service.ts`, `metrics.service.ts` — **server-side** service calls from API routes.

---

## 5. Page inventory

**File:** `MANIFEST_admin_mfe_pages.txt` — **74** lines.

---

## 6. Coupling

- **`@etelios/shared`:** super-admin permission codes, auth redirect.
- **Financial / HRMS:** concept overlap for **tenant billing** vs finance invoices — **not** unified in this package’s imports alone.

---

*End of planned MFE parts 08–12. Extend with per-page classification scripts if needed.*

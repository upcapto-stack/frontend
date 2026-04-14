# Permission service — backend fixes (HRMS / gateway)

**Audience:** Backend & platform team owning `api.etelios.com` (or equivalent gateway) and the permission / RBAC microservice.

**Context:** Shell (`/api/permission/*` proxy) and HRMS permission matrix call these routes with `Authorization: Bearer <accessToken>` and `X-Tenant-Id: <tenantSlug>` (lowercase). Frontend issues described here were ruled out or mitigated (timeouts, fallbacks, parsing); remaining problems require **server-side** fixes.

---

## 1. `GET /api/permission/users` — hangs or no timely response

### Symptom

- Browser / curl waits **tens of seconds** and often **times out** with **0 bytes** or no completion.
- Shell proxy uses up to **45s** upstream timeout; the route still frequently does not return in time.
- Tenant admin UI falls back to `/api/tenant/users` or the logged-in user only — **not** a substitute for a healthy permission user index.

### Impact

- Permission matrix user picker stays empty or incomplete.
- Operators cannot reliably select users for overrides from the permission service.

### Ask

1. **Profile** the handler (DB queries, N+1, missing indexes, external calls).
2. Ensure response within a **predictable SLA** (e.g. &lt; 3s for `limit=20` under normal load).
3. Return **200** with `success: true` and `data: [...]` per contract (see `docs/PERMISSION_API_BACKEND_CONTRACT.md`).
4. If the service is optional for some tenants, return **fast** **4xx/503** with JSON — do not hang.

---

## 2. `PATCH /api/permission/user/:userId/overrides` — 502 / bad gateway

### Symptom

- Valid JWT and `If-Match` headers; **GET user** and **POST escalation-preview** succeed.
- **PATCH overrides** often returns **502** or non-JSON error bodies via gateway.

### Impact

- Cannot persist `custom_permissions` / `permission_denials` from the shell or HRMS matrix.

### Ask

1. Confirm **ALB / API gateway** timeouts are **≥** app timeout (frontend proxy allows **60s** for writes).
2. Fix upstream **5xx** — inspect permission service logs for stack traces, validation, or downstream HR/user service failures.
3. Return consistent **JSON** errors (`success`, `message`, optional `code`) instead of HTML error pages through the gateway.

---

## 3. Revision contract — `If-Match` / `permissionsRevision`

### Symptom

- **POST** `.../reset` sometimes returns **412** `Permission revision mismatch` when the client sends a stale `If-Match` (e.g. after a failed PATCH or without re-reading).

### Expected behaviour (contract)

- **GET** `/api/permission/user/:userId` returns current **`permissionsRevision`** (and optional **ETag**).
- **PATCH** / **POST reset** require **`If-Match: W/"permrev-<n>"`** (or documented ETag) matching the **current** revision.
- After a successful **PATCH**, revision increments; clients **must** re-fetch before another mutating call — **backend behaviour is correct** if 412 is returned for stale headers.

### Ask

1. Document whether **ETag** and **`W/"permrev-n"`** are always both supported.
2. On **502** from PATCH, clarify whether partial writes can occur (clients will re-fetch before retry).

---

## 4. Consistency across routes (same token / tenant)

### Observation

- **GET** `/api/permission/catalog` and **GET** `/api/permission/user/:id` often succeed with the same token.
- **GET** `/api/permission/users` and **PATCH** overrides fail or hang — suggests **route-specific** issues, not generic auth misconfiguration.

### Ask

- Verify routing, service mesh, and **per-route timeouts** so one slow route does not mask auth problems.
- Ensure **`X-Tenant-Id`** is enforced consistently (same tenant as JWT `tenantId`).

---

## 5. Reference — API contract doc

- **`docs/PERMISSION_API_BACKEND_CONTRACT.md`** — request/response shapes for catalog, users, user state, overrides, escalation-preview, reset.

---

## 6. Optional — operational checklist

| Check | Owner |
|--------|--------|
| DB indexes for tenant-scoped user listing used by `GET /permission/users` | Backend |
| P95 latency & error rate for each permission route | Observability |
| Gateway timeout ≥ app upstream timeout for writes | Platform |
| Load test `GET /users` with realistic tenant size | QA / Backend |

---

**Last updated:** From shell + gateway smoke tests (permission proxy, tenant `lenstrack`). Update this doc when routes are fixed or contracts change.

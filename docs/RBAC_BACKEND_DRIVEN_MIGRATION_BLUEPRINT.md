# Backend-Driven RBAC — Migration Blueprint & Repo Alignment

**Document version:** 2.0  
**Last updated:** 2026-04-10  
**Scope:** Etelios monorepo (`packages/shell`, `packages/shared`, `packages/hrms-mfe`, CRM / Financial / Inventory / Admin MFEs)

**Backend API contract (paths, headers, JWT, QA checklist):** [PERMISSION_API_BACKEND_CONTRACT.md](./PERMISSION_API_BACKEND_CONTRACT.md)

This document is the **single reference** for backend-driven RBAC. **Section 2** is kept **aligned with the current repository**. Sections **1**, **9–15**, and appendices describe the **target contract**, **patterns**, and **rollout**; where they differ from strict “no role anywhere,” **§2.3** lists optional hardening.

---

## Table of contents

1. [Target system (contract)](#1-target-system-contract)
2. [Implementation status (repo-aligned)](#2-implementation-status-repo-aligned)
3. [Overall alignment score](#3-overall-alignment-score)
4. [Residual architecture notes](#4-residual-architecture-notes)
5. [Inventory: where role-based logic lives](#5-inventory-where-role-based-logic-lives)
6. [File-level plan & status](#6-file-level-plan--status)
7. [Phased global refactor](#7-phased-global-refactor)
8. [New / changed modules](#8-new--changed-modules)
9. [UI migration patterns](#9-ui-migration-patterns)
10. [API & proxy checklist](#10-api--proxy-checklist)
11. [JWT & headers](#11-jwt--headers)
12. [Permission matrix save flow](#12-permission-matrix-save-flow)
13. [Middleware redesign options](#13-middleware-redesign-options)
14. [Risks & rollout](#14-risks--rollout)
15. [Verification commands](#15-verification-commands)
16. [Effort estimate](#16-effort-estimate)
17. [Appendices](#appendix-a--related-repo-files-reference)

---

## 1. Target system (contract)

### 1.1 Principles (non-negotiable long-term)

| # | Rule |
|---|------|
| 1 | **Backend** is the **only** source of truth for **what** a user may do. |
| 2 | The frontend **must not** compute effective permissions from **client** role→permission matrices. |
| 3 | **Ideal:** no **role-based authorization** gates (`if (role === 'admin')`); use **`hasPermission` / `hasAny`**. |
| 4 | **Authorization** checks use **permission codes** from JWT and/or **GET /api/permission/user/:id**. |
| 5 | **Role** may remain as a **display** attribute (label, filters, analytics). |

### 1.2 Permission sources

- **JWT:** `permissions[]` / `effectivePermissions` (and agreed aliases); **`permRev`** when issued.
- **Refresh:** `GET /api/permission/user/:id` — `ensureEffectivePermissionsLoaded` / `refreshEffectivePermissionsFromBackend`.

### 1.3 Required HTTP APIs (backend)

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/permission/catalog` | Catalog |
| GET | `/api/permission/user/:id` | Effective state + revision |
| GET | `/api/permission/users` | Matrix picker |

| POST | `/api/permission/user/:id/escalation-preview` | Validate before save |
| PATCH | `/api/permission/user/:id/overrides` | Apply overrides + **If-Match** |
| POST | `/api/permission/user/:id/reset` | Reset overrides |

**Save order:** preview → PATCH (If-Match) → on **412** refetch → retry; reset when requested.

### 1.4 Frontend building blocks

| Piece | Responsibility |
|-------|----------------|
| **PermissionProvider** | **Shell**, **HRMS**, **CRM**, **Financial**, **Sales**, **Admin**, **Inventory** roots; works with **authStore** + permission sync. |
| **usePermissions** | `hasPermission`, `hasAny`, `refresh()`; optional fetch if permissions empty. |
| **API clients** | **Authorization** + **X-Tenant-Id** (lowercased) on privileged calls. |

### 1.5 Must eventually remove for *strict* FE authorization

- **Edge** role path allowlists (✅ removed — see §2).
- **Client** `roleRoutes` **as sole** source of truth (⚠️ still present as **fallback** — see §2.2).
- Primary gates on **`canAccess(role, resource, action)`** without codes (⚠️ legacy **`PermissionWrapper`** branch still exists).

---

## 2. Implementation status (repo-aligned)

**Aligned snapshot:** 2026-04-10.

### 2.1 Implemented

| Area | Implementation |
|------|----------------|
| **Shell `middleware.ts`** | **Auth-only** (token / session, profile identity, must-change-password). **No `roleRoutes` ACL.** |
| **`routeAccess.ts`** | `canAccessRouteForUser` → shared `canAccessRouteWithUserPermissions` (**`route:*` / wildcard first**, else **`canAccessRoute` role map**). **Strict mode:** `NEXT_PUBLIC_DISABLE_ROLE_ROUTE_FALLBACK=true` → **`userCanAccessRouteByPermissions` only** (no role map). |
| **Shared `permissions.ts`** | `effectivePermissionSet`, `hasPermission`, `hasAnyPermission`, `mergePermissionsFromJwtPayload`, `userCanAccessRouteByPermissions`, `canAccessRouteWithUserPermissions`, `resolvePostLoginShellPath`, `canAccessTenantAdminArea`, `TENANT_ADMIN_AREA_PERMISSION_CODES`, etc. |
| **`permission-sync.ts`** | `ensureEffectivePermissionsLoaded`, `refreshEffectivePermissionsFromBackend`. |
| **`PermissionProvider` + `usePermissions`** | Shell `ShellProviders.tsx`; HRMS / CRM / Financial / Sales / Admin `app/layout.tsx`; Inventory `components/InventoryClientLayout.tsx`. |
| **`ProtectedByPermissions`** | `@etelios/shared` canonical page gate; local **`ProtectedComponent`** wrappers delegate to it (auth store + JWT-merged permissions). |
| **`syncAuthFromBrowserStorageIfNeeded`** | Called from **PermissionProvider** on mount so late-written `user_data` still hydrates the store. |
| **Login API `app/api/auth/login/route.ts`** | Merges JWT permissions; **`resolvePostLoginShellPath`** for default; **explicit** admin shell + **HR → HRMS** URL preserved. |
| **`LoginForm.tsx`** | `ensureEffectivePermissionsLoaded`; post-login path via **`resolvePostLoginShellPath`**; super-admin MFE handling retained. |
| **`PermissionWrapper`** | **`codes[]` primary**; legacy `resource` + `action` optional. Shell **companies / notifications / documents** use **`codes`**. |
| **`hrms-nav-access.ts`** | **`getNavTier(roleOrUser)`** — **permissions first**, then role string fallback. |
| **Admin chrome** | **`canAccessTenantAdminArea`**; sidebars use **`getNavTier(user)`**. |
| **Matrix** | `postUserPermissionReset` in **`permission-matrix-api.ts`**; UI reset + **412** refetch/retry; proxies: `shell` + `hrms-mfe` **`app/api/permission/[[...path]]`**. |
| **`authStore` User** | **`permRev?: number`**; permissions merged from JWT on login/refresh. |
| **`api-client` (shared)** | Interceptors; **`X-Tenant-Id`** normalized lowercase. |
| **HRMS** | Tasks create/board, attendance: **permission hint codes** + **`getNavTier`** + role fallback. |
| **`DynamicDashboard.tsx`** | Employee widget path when **`getNavTier({ role, permissions }) === 'employee'`** (coalesced strings). |
| **ProtectedComponent (shell, crm, inventory, hrms)** | Gate on **`requiredPermissions`** + effective set; **no “Your role”** in denial UI; **`userRole`** deprecated / display-only where noted. |
| **Financial `expenses/page.tsx`** | JWT merge + **`resolvePostLoginShellPath`** for back-to-shell; tier/permission hints for employee expense view. |
| **Admin `secure-login`** | Persists **`userRole`** (replaces legacy **`user_role`** write). **`super-admin/page.tsx`**: JWT **wildcard / platform codes** + role for gate. |

### 2.2 Transitional (by design)

| Item | Behavior |
|------|----------|
| **`roleRoutes` in `routeAccess.ts`** | Menu / client route **fallback** when JWT has **no `route:`** codes. Disable with env when backend is ready. |
| **`canAccessRouteWithUserPermissions`** | Still accepts **role fallback** function; shell’s **`canAccessRouteForUser`** is the switchable boundary. |
| **`getNavTier`** | Used for nav / JTS / dashboard; **not** Edge ACL. |
| **Login special cases** | Admin + HR **role** strings for **known redirects** alongside permission-based default. |
| **`useRoleAccess.canManageUser`** | **`manage_users` / wildcard** first, then **role hierarchy**. |
| **`shell/lib/rbac.ts`** | **`RBACService.hasPermission`** checks **effective string codes** first; structured permissions + **approval limits** remain **role-typed** business data. |

### 2.3 Optional hardening (strict target)

| Step | When |
|------|------|
| Delete **`roleRoutes` + `canAccessRoute`** | Backend emits **`route:`** for every navigable path; turn on **`NEXT_PUBLIC_DISABLE_ROLE_ROUTE_FALLBACK`** in staging first. |
| Sidebars: explicit **`codes[]` per link | Replace remaining **`getNavTier`**-driven grouping. |
| Middleware **Option B** | JWT **`route:`** checks at Edge (not implemented). |
| Rename **`useRoleAccess`** | To a permission-first name; narrow **`UserRole`** usage to display. |

---

## 3. Overall alignment score

| Score | Meaning |
|-------|---------|
| **~82 / 100** | **Edge + primary client gates** match “backend-driven”; **navigation** still allows a **documented role fallback** until **`route:`** is universal. |

---

## 4. Residual architecture notes

1. **Authorization** on **APIs** must remain authoritative; **FE** gates are UX + deep-link smoothing.
2. **Alias expansion** (`legacyResourceActionPermissionAliases`, `routePermissionAliasesForPath`) bridges legacy UI until the backend emits **canonical codes** everywhere.
3. **Remote modules** should still receive tokens via existing **NavigationContextHandler** flows; **PermissionProvider** picks up **`user_data`** once written.

---

## 5. Inventory: where role-based logic lives

```bash
rg -n "user\\.role|getNavTier|roleRoutes|canAccessRoute\\(|PermissionWrapper|useRoleAccess|mapJwtRole|inferAclRole" packages --glob '*.{ts,tsx}'
```

Expect hits for **`getNavTier`**, **`canAccessRoute`**, **`user.role`** — many are **fallback or display**. **Middleware** should **not** match **`roleRoutes`**.

| Area | Files |
|------|--------|
| Shell | `middleware.ts`, `utils/routeAccess.ts`, `lib/rbac.ts`, `hooks/useRoleAccess.ts`, `components/layout/*Sidebar*.tsx`, `AdminLayout.tsx`, `app/api/auth/login/route.ts`, `app/auth/login/LoginForm.tsx` |
| Shared | `src/lib/permissions.ts`, `src/lib/rbac.ts`, `src/lib/hrms-nav-access.ts`, `PermissionWrapper.tsx`, `usePermissions.ts`, `authStore.ts`, `permission-sync.ts`, `providers/PermissionProvider.tsx` |
| HRMS | `permission-matrix-api.ts`, `settings/permission-matrix/page.tsx`, `AppLayout.tsx`, `tasks/create`, `tasks/board`, `attendance`, `ProtectedComponent.tsx` |
| Other MFEs | `ProtectedComponent.tsx`, `financial-mfe/.../expenses`, `admin-mfe/secure-login`, `super-admin` |

---

## 6. File-level plan & status

Legend: **Done** | **Partial** | **Pending** (strict-only)

### 6.1 `packages/shell/middleware.ts` — **Done**

Auth-only; no path allowlist by role.

### 6.2 `packages/shell/utils/routeAccess.ts` — **Partial**

Role map retained; **`NEXT_PUBLIC_DISABLE_ROLE_ROUTE_FALLBACK`** enables permission-only mode.

### 6.3 `packages/shared/src/lib/permissions.ts` — **Partial**

Role fallback **inside** `canAccessRouteWithUserPermissions`; consumers can enforce permissions-only at call site (shell does via env).

### 6.4 `PermissionWrapper.tsx` — **Partial**

**`codes`** primary; legacy **`resource`/`action`** retained.

### 6.5 `hrms-nav-access.ts` — **Partial**

Permission-first **`getNavTier`**; role heuristics as fallback.

### 6.6 `packages/shell/lib/rbac.ts` — **Partial**

Effective-code checks in **`hasPermission`**; role types used for limits / typing.

### 6.7 `useRoleAccess.ts` — **Partial**

Permission-aware **`canManageUser`**; hierarchy remains.

### 6.8 Shell layout & dashboard — **Partial**

**AdminLayout / sidebars:** permission-aware helpers (`canAccessTenantAdminArea`, `getNavTier(user)`). **DynamicDashboard:** tier-based employee widgets.

### 6.9 Shell login — **Partial**

Permission merge + **`resolvePostLoginShellPath`**; admin/HR role branches for URLs.

### 6.10 HRMS — **Done** (matrix + proxies + reset client); **Partial** (JTS/attendance still mix tier + hints + role)

### 6.11 Other MFEs — **Partial**

ProtectedComponent permission gates; financial/admin aligned per §2.1.

---

## 7. Phased global refactor

| Phase | Status |
|-------|--------|
| **1 — API integration** | **Largely done** — proxies, sync, `permRev`, JWT merge. |
| **2 — Permission matrix** | **Done** — preview, PATCH, If-Match, 412 retry, **reset** client + UI. |
| **3 — Remove role-based RBAC** | **Partial** — **Edge** done; **client** fallback behind env; login HR/admin specials remain. |
| **4 — Global permission system** | **Largely done** — Provider on shell + HRMS; **`usePermissions.refresh`**. |
| **5 — Cleanup** | **Ongoing** — remove legacy wrappers when all call sites use **`codes[]`**; E2E per tenant. |

---

## 8. New / changed modules

| Path | Status |
|------|--------|
| `packages/shared/src/providers/PermissionProvider.tsx` | **In use** |
| `packages/shared/src/hooks/usePermissions.ts` | **In use** (`refresh`, optional fetch) |
| `packages/shared/src/stores/authStore.ts` | **`permRev`**, merged permissions |
| `packages/hrms-mfe/lib/permission-matrix-api.ts` | Includes **`postUserPermissionReset`** |

Optional later: dedicated **`usePermissionContext`** if Provider gains state beyond the store.

---

## 9. UI migration patterns

| Old pattern | New pattern |
|-------------|-------------|
| `if (user.role === 'admin')` | `hasPermission('catalog_code')` / `canAccessTenantAdminArea(user)` |
| `getNavTier(user.role)` | `getNavTier(user)` (permissions first) or explicit **`codes[]`** per section |
| Role-only route menu | `userCanAccessRouteByPermissions` + backend **`route:`**; or env to drop fallback |
| `<PermissionWrapper resource action>` | `<PermissionWrapper codes={[...]}>` |
| Middleware role allowlist | **Auth-only** (current) |

---

## 10. API & proxy checklist

Authoritative request/response shapes, headers, and QA acceptance: **[PERMISSION_API_BACKEND_CONTRACT.md](./PERMISSION_API_BACKEND_CONTRACT.md)**.

| API | Client | Shell proxy | HRMS proxy |
|-----|--------|-------------|------------|
| GET catalog | ✓ | ✓ | ✓ |
| GET users | ✓ | ✓ | ✓ |
| GET user/:id | ✓ | ✓ | ✓ |
| POST escalation-preview | ✓ | ✓ | ✓ |
| PATCH overrides | ✓ | ✓ | ✓ |
| POST reset | ✓ **`postUserPermissionReset`** | ✓ | ✓ |

---

## 11. JWT & headers

| Concern | Expected |
|---------|----------|
| **Authorization** | Bearer token on privileged requests |
| **X-Tenant-Id** | Lowercase; from resolver / store |
| **permissions[]** | Merged into `user.permissions` |
| **permRev** | On user; matrix uses **If-Match** / revision |

---

## 12. Permission matrix save flow

Unchanged contract:

1. GET user → state + revision  
2. Edit locally  
3. POST escalation-preview  
4. PATCH overrides + If-Match  
5. On **412** → refetch → retry  
6. POST reset when needed  
7. `refreshEffectivePermissionsFromBackend()` / re-login if JWT stale  

---

## 13. Middleware redesign options

**Chosen for shell:** **Option A — Auth-only** (see `middleware.ts` header).

| Option | Notes |
|--------|--------|
| **A. Auth-only** | **Current** — APIs must enforce authorization. |
| **B. JWT `route:` at Edge** | Future; not implemented. |
| **C. Edge permission service** | Future; latency/caching tradeoffs. |

---

## 14. Risks & rollout

| Risk | Mitigation |
|------|------------|
| Empty permissions | Backend defaults; optional `*` break-glass |
| **`DISABLE_ROLE_ROUTE_FALLBACK`** too early | Staged rollout; monitor 403/blank nav |
| Stale JWT after matrix save | Refresh permissions API + docs for re-login |

---

## 15. Verification commands

```bash
# Middleware must NOT reference roleRoutes:
rg -n "roleRoutes" packages/shell/middleware.ts

# Fallback map (expected until backend emits route: everywhere):
rg -n "roleRoutes" packages/shell/utils/routeAccess.ts

# Permission surfaces
rg -n "/api/permission" packages --glob '*.{ts,tsx}'
rg -n "PermissionWrapper|usePermissions|PermissionProvider" packages --glob '*.tsx'
```

---

## 16. Effort estimate

| Metric | Estimate |
|--------|----------|
| **Current vs strict “no role fallback”** | **~82%** of blueprint intent delivered |
| **Remaining** | Backend **`route:`** coverage + delete **`roleRoutes`** + sidebar code map |
| **Calendar** | **~1–3 engineer-weeks** after backend readiness (narrower than v1.0 estimate) |

---

## Appendix A — Related repo files (reference)

- `packages/shared/src/lib/permissions.ts` — core helpers  
- `packages/shared/src/lib/permission-sync.ts` — GET user sync  
- `packages/hrms-mfe/lib/permission-matrix-api.ts` — matrix + **reset**  
- `packages/hrms-mfe/app/settings/permission-matrix/page.tsx` — matrix UI  
- `packages/shell/middleware.ts` — **auth-only Edge**  
- `packages/shell/utils/routeAccess.ts` — menu + **`canAccessRouteForUser`** + env strict mode  
- `packages/shell/components/ShellProviders.tsx` — **PermissionProvider**  
- `packages/shell/app/api/auth/login/route.ts` — login + redirect merge  

---

## Appendix B — Environment variables & strict rollout

| Variable | Effect |
|----------|--------|
| **`NEXT_PUBLIC_DISABLE_ROLE_ROUTE_FALLBACK=true`** | Shell **`canAccessRouteForUser`** / **`filterMenuItems`** use **only** wildcard + **`route:`** prefixes (see `userCanAccessRouteByPermissions`). **`roleRoutes`** is ignored. |

**Rollout (staging → prod):**

1. Backend issues **`route:`** codes (or `*`) for every shell path each role should see (match `normalizeRoutePathForRbac` / prefix rules in `packages/shared/src/lib/permissions.ts`).
2. In **staging**, set **`NEXT_PUBLIC_DISABLE_ROLE_ROUTE_FALLBACK=true`** on the shell (see `packages/shell/.env.local.example` and repo root `.env.example`).
3. Smoke-test: login as each persona — sidebar links and direct URL entry; expect **empty or reduced menus** if codes are missing (fix backend grants).
4. When stable, enable in **production** and monitor support tickets / analytics for “blank menu.”
5. **Later (optional):** delete **`roleRoutes`** / **`canAccessRoute`** from `routeAccess.ts` when no environment needs the fallback.

**Code:** `isShellStrictPermissionRoutesEnabled()` in `packages/shell/utils/routeAccess.ts` mirrors the env flag for UI or diagnostics.

---

## Appendix C — Glossary

| Term | Meaning |
|------|---------|
| **Permission code** | Stable string from backend (e.g. `manage_employees`). |
| **permRev** | Revision for If-Match / invalidation. |
| **route: code** | e.g. `route:/dashboard` — path capability. |
| **Effective permissions** | Backend-computed final set (JWT + overrides). |

---

*End of document.*

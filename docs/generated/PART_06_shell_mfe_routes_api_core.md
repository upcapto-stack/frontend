# Part 06 — `packages/shell` (Shell host application)

**Manifests:** `MANIFEST_packages_shell.txt` (530 `.ts`/`.tsx`), `MANIFEST_shell_api_relative_paths.txt` (107 API `route.ts` tails).

**Counts (machine):**

| Metric | Value |
|--------|------:|
| `page.tsx` under `packages/shell/app` | 202 |
| `layout.tsx` under `packages/shell/app` | 2 |
| `route.ts` (Next Route Handlers) | 107 |

---

## 1. Runtime role (from code)

- **Next.js App Router** application at `packages/shell/app`.
- **Primary responsibility:** authentication shell, dashboards, tenant-admin surfaces, notifications hub, monitoring pages, and **cross-origin redirects** into domain MFes (HRMS, Financial, Inventory, Sales, CRM, POS, etc.) using env-derived base URLs (`lib/microservice-urls.ts`, `lib/*-redirect.tsx`, `lib/append-shell-auth-cross-origin.ts`).
- **`middleware.ts`:** implements **JWT decode helpers** and **authentication gating**; file header states **no permission/role ACL in middleware** — *“Route and feature access is enforced client-side via hasPermission() + backend APIs.”*

---

## 2. `next.config.js` (observed behavior)

- **Security headers** on `/(.*)` (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, …).
- **Redirect:** `/login` → `/auth/login` (permanent).
- **Production-only:** `output: 'standalone'`.
- **Build policy:** `eslint.ignoreDuringBuilds: true`, `typescript.ignoreBuildErrors: true` (both **explicitly** relax CI strictness).
- **Webpack:** resolves `@shared` and `@etelios/shared` to `../shared/src` (and hook subpaths); server-side OpenTelemetry browser alias workaround; client fallbacks disable Node core modules.
- **No** `ModuleFederation` string in `next.config.js` (grep) — **MF loading is not webpack-federation-defined in this file** (may live elsewhere or use full navigation to remote origins).

---

## 3. `app/` route topology (high level)

### 3.1 Root and global files

| Path | Role |
|------|------|
| `app/layout.tsx` | Root layout |
| `app/page.tsx` | Shell home |
| `app/loading.tsx` / `app/error.tsx` / `app/not-found.tsx` / `app/global-error.tsx` | Next conventions |
| `app/globals.css` | Global styles |
| `app/favicon.ico` | Asset |

### 3.2 Catch-all **microservice bridge** pages (`useEffect` redirect pattern)

These routes exist in Shell and **forward** the browser to another deployed app (pattern verified in `financial/[...path]/page.tsx`, `hrms/[[...path]]/page.tsx` uses `HRMSRedirect`):

| App-relative segment | Pattern |
|----------------------|---------|
| `attendance/[...path]` | `[...path]` |
| `audit/[...path]` | `[...path]` |
| `benefits/[...path]` | `[...path]` |
| `compliance/[...path]` | `[...path]` |
| `crm/[...path]` | `[...path]` |
| `employees/[...path]` | `[...path]` |
| `financial/[...path]` | `[...path]` |
| `fnf/[...path]` | `[...path]` |
| `hr/[...path]` | `[...path]` |
| `hrms/[[...path]]` | optional catch-all |
| `inventory/[...path]` | `[...path]` |
| `leaves/[...path]` | `[...path]` |
| `letters/[...path]` | `[...path]` |
| `orders/[...path]` | `[...path]` |
| `payroll/[...path]` | `[...path]` |
| `performance/[...path]` | `[...path]` |
| `pos/[...path]` | `[...path]` |
| `purchase/[...path]` | `[...path]` |
| `recruitment/[...path]` | `[...path]` |
| `roster/[...path]` | `[...path]` |
| `sales/[...path]` | `[...path]` |
| `statutory/[...path]` | `[...path]` |
| `stores/[...path]` | `[...path]` |
| `training/[...path]` | `[...path]` |
| `transfers/[...path]` | `[...path]` |

**Execution path (typical):** `page.tsx` (client) → `usePathname()` → `get<Domain>Url()` → `buildMicroserviceUrl()` → `appendShellAuthToCrossOriginUrl()` → `window.location` assign (or `router`).

### 3.3 Other top-level `app/` segments (alphabetical sample from `ls`)

Includes: `access-denied`, `activity`, `admin`, `analytics`, `api`, `api-health`, `api-tester`, `auth`, `catalog`, `company-overview`, `customer`, `customer-dashboard`, `dashboard` (+ many role dashboards), `documents`, `employee-dashboard`, `finance`, `grocery`, `hr`, `hr-test`, `medical`, `modules`, `monitoring`, `my-account`, `notifications`, `optical`, `procurement`, `profile`, `providers`, `reports`, `reset-password`, `smart-analytics`, `store-dashboard`, `storefront`, `super-admin`, `tenant-admin`, …

**Classification:** each `page.tsx` is ✅ **ROUTE ENTRY**; **whether** page is redirect-only vs rich UI requires **opening that file** (not batch-read in this chunk).

---

## 4. Shell same-origin API (`app/api/*`)

**Complete list:** `docs/generated/MANIFEST_shell_api_relative_paths.txt` (107 lines, sorted).

**First segments (histogram, reproducible):** see Part 03 shell table (`dashboard`, `tenant`, `admin`, `auth`, `attendance`, …).

**Runtime role:** each `route.ts` is ✅ **HTTP entry**; implementation varies (proxy to upstream, local aggregation, auth helpers — **read individual handler**).

---

## 5. `packages/shell/core/api/*` (typed client modules)

**28 files** (glob `packages/shell/core/api/**/*.ts`), including:

`shellAdminCompaniesReadsApi.ts`, `shellAdminCompaniesMutationsApi.ts`, `shellAdminTenantsReadsApi.ts`, `shellAdminTenantsMutationsApi.ts`, `shellAdminModulesAssignMutationsApi.ts`, `shellAuthFormsApi.ts`, `shellDocumentsReadsApi.ts`, `shellNotificationInboxReadsApi.ts`, `shellNotificationInboxWritesApi.ts`, `shellPermissionsReadsApi.ts`, `shellPermissionsWritesApi.ts`, `shellPermissionsModel.ts`, `shellProfileReadsApi.ts`, `shellStoreDashboardReadsApi.ts`, `shellTenantWidgetConfigReadsApi.ts`, `shellUniversalSearchReadsApi.ts`, `shellUsersMutationsApi.ts`, `shellWorkforceTasksReadsApi.ts`, `shellPayrollDeductionsReadsApi.ts`, `shellPayrollDeductionsModel.ts`, `tenantDashboardReadsApi.ts`, `tenantDashboardModel.ts`, `shellApiDevProbeApi.ts`, `shellDocumentsModel.ts`, `shellUniversalSearchModel.ts`, `shellAdminCompaniesModel.ts`, `queryKeys.ts`.

**Mark:** ⚠️ **LIBRARY** modules (dead exports possible per symbol).

---

## 6. Coupling

- **Depends on** `@etelios/shared` (auth, tenant, permissions, navigation helpers) — widespread.
- **Depends on** environment variables for microservice URLs (`NEXT_PUBLIC_*` read in `lib/microservice-urls.ts` and related).
- **Exposes** large `/api/*` surface that other UIs may call when same-origin.

---

## 7. Page route inventory (machine)

**File:** `MANIFEST_shell_pages.txt` — **202** lines, each a `app/.../page.tsx` path relative to `packages/shell/`.

## 8. Supplement (machine)

**`PART_06b_shell_pages_redirect_vs_native.md`** — full `page.tsx` inventory with heuristic buckets (HRMS redirect wrapper, cross-origin microservice handoff, catch-all bridge hint, native shell UI). Regenerate with `node tools/generate-shell-page-classification.mjs` (or `pnpm run docs:generated`).

---

*Next: `PART_07_hrms_mfe_routes_api_core.md`.*

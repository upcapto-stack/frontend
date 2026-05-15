# Part 08 — `packages/financial-mfe` (Financial application)

**Manifests:** `MANIFEST_packages_financial_mfe.txt` (230 `.ts`/`.tsx`), `MANIFEST_financial_mfe_pages.txt` (135 pages), `MANIFEST_financial_mfe_api_relative_paths.txt` (9 API handlers).

---

## 1. Counts (machine)

| Metric | Value |
|--------|------:|
| `page.tsx` under `packages/financial-mfe/app` | 135 |
| `route.ts` under `packages/financial-mfe/app/api` | 9 |
| `core/api/*.ts` | 7 |

---

## 2. `middleware.ts` (observed)

- Uses `@etelios/shared/lib/auth-redirect` (`getShellLoginUrl`).
- **Production gate:** `shouldEnforceMiddlewareAuth()` — in `NODE_ENV === 'production'`, middleware auth runs only when env key **`FINANCIAL_ENFORCE_MIDDLEWARE_AUTH`** (name built from `['FINANCIAL','ENFORCE','MIDDLEWARE','AUTH'].join('_')`) is **`'1'`**; avoids auth during static generation unless runner sets flag (see file header comment).

---

## 3. Same-origin API (`app/api/*`) — complete list

Relative to `packages/financial-mfe/app/api/` (see `MANIFEST_financial_mfe_api_relative_paths.txt`):

| Relative path | Role (structural) |
|----------------|-------------------|
| `analytics/[[...path]]/route.ts` | Catch-all proxy pattern |
| `auth/refresh/route.ts` | Auth refresh handler |
| `budgets/route.ts` | Budgets endpoint |
| `financial/[[...path]]/route.ts` | **Primary finance BFF** catch-all |
| `forecasting/route.ts` | Forecasting |
| `health/route.ts` | Health |
| `hr/[[...path]]/route.ts` | HR namespace proxy |
| `jts/[[...path]]/route.ts` | JTS namespace proxy |
| `v1/[[...path]]/route.ts` | Versioned API proxy |

**Histogram (first segment):** each of `analytics`, `auth`, `budgets`, `financial`, `forecasting`, `health`, `hr`, `jts`, `v1` → count **1** (nine independent roots).

---

## 4. `core/api/*` (typed clients)

Files: `queryKeys.ts`, `reportsTypes.ts`, `reportsReadsApi.ts`, `reportsMutationsApi.ts`, `reportsStoresApi.ts`, `financialRevenueReadsApi.ts`, `financialEmployeeExpensesReadsApi.ts`.

**Mark:** ⚠️ **LIBRARY** — consumed by report/finance pages; per-export unused requires tooling.

---

## 5. Page inventory

**File:** `MANIFEST_financial_mfe_pages.txt` — **135** `app/.../page.tsx` paths (relative to package).

---

## 6. Coupling

- **`@etelios/shared`:** auth redirect, tenant, fetch helpers (same pattern as other MFes).
- **Upstream:** BFF routes forward to gateway (`financial`, `hr`, `jts`, `v1`, `analytics` tails — read each `route.ts` for URL builder).

---

*Next: `PART_09_inventory_mfe_routes_api_core.md`.*

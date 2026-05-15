# Part 10 — `packages/sales-mfe` (Sales application)

**Manifests:** `MANIFEST_packages_sales_mfe.txt` (169 `.ts`/`.tsx`), `MANIFEST_sales_mfe_pages.txt` (89 pages), `MANIFEST_sales_mfe_api_relative_paths.txt` (12 API handlers).

---

## 1. Counts (machine)

| Metric | Value |
|--------|------:|
| `page.tsx` under `packages/sales-mfe/app` | 89 |
| `route.ts` under `packages/sales-mfe/app/api` | 12 |
| `core/api/*.ts` | 6 |

---

## 2. `middleware.ts` (observed)

- Same shared pattern: JWT validation, mock-token rejection, shell login redirect; `/api` excluded from auth gate (see file).

---

## 3. Same-origin API (`app/api/*`) — complete list

Relative to `packages/sales-mfe/app/api/`:

| Relative path |
|----------------|
| `contracts/[id]/route.ts` |
| `contracts/route.ts` |
| `financial/[[...path]]/route.ts` |
| `health/route.ts` |
| `leads/[id]/convert/route.ts` |
| `leads/[id]/route.ts` |
| `leads/route.ts` |
| `orders/route.ts` |
| `payments/route.ts` |
| `sales/[[...path]]/route.ts` |
| `territories/[id]/route.ts` |
| `territories/route.ts` |

**First-segment histogram:** `leads`×3, `territories`×2, `contracts`×2, singletons `financial`, `health`, `orders`, `payments`, `sales`.

**Code-truth note:** `leads`, `orders`, `territories` handlers are largely **mock or hybrid** patterns in source (verify per file); **`sales/[[...path]]`** is the **BFF proxy** to upstream sales-service; **`financial/[[...path]]`** mirrors finance BFF used for P&amp;L-backed reports.

---

## 4. `core/api/*`

`salesOpticalOrdersApi.ts`, `salesTerritoriesReadsApi.ts`, `salesTerritoriesMutationsApi.ts`, `salesFinancialReportsApi.ts`, `reportsTypes.ts`, `queryKeys.ts`.

**Optical orders** use `salesMfeApiUrl('/api/sales/...')` → same-origin **`sales`** BFF (see source).

---

## 5. Page inventory

**File:** `MANIFEST_sales_mfe_pages.txt` — **89** lines.

---

## 6. `next.config.js` (structural)

- **Redirects:** `/optical/orders` → `/pos/optical/orders` (permanent).
- **basePath:** derived from `NEXT_PUBLIC_SALES_URL` / production default `/sales` (read file for exact `getBasePath()`).

---

*Next: `PART_11_crm_mfe_routes_api_core.md`.*

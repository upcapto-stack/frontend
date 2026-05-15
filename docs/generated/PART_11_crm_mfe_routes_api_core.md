# Part 11 — `packages/crm-mfe` (CRM application)

**Manifests:** `MANIFEST_packages_crm_mfe.txt` (111 `.ts`/`.tsx`), `MANIFEST_crm_mfe_pages.txt` (64 pages), `MANIFEST_crm_mfe_api_relative_paths.txt` (7 API handlers).

---

## 1. Counts (machine)

| Metric | Value |
|--------|------:|
| `page.tsx` under `packages/crm-mfe/app` | 64 |
| `route.ts` under `packages/crm-mfe/app/api` | 7 |
| `core/api/*.ts` | 4 |

---

## 2. `middleware.ts` (observed)

- Same **PRODUCTION-SAFE** shell-login redirect + JWT validation family as Sales/Inventory.

---

## 3. Same-origin API (`app/api/*`) — complete list

Relative to `packages/crm-mfe/app/api/`:

| Relative path |
|----------------|
| `customers/[id]/360/route.ts` |
| `customers/[id]/route.ts` |
| `health/route.ts` |
| `leads/[id]/convert/route.ts` |
| `leads/[id]/route.ts` |
| `leads/route.ts` |
| `opportunities/route.ts` |

**Histogram:** `leads`×3, `customers`×2, `opportunities`×1, `health`×1.

**Code-truth:** handlers for `customers`, `leads`, `opportunities` contain **inline mock arrays** and comments indicating mock data (open each `route.ts` — pattern verified in prior repo analysis).

---

## 4. `core/api/*`

`crmCustomersReadsApi.ts`, `crmCustomersMutationsApi.ts`, `crmEngagementContactsApi.ts`, `queryKeys.ts` — **call same-origin `/api/customers` etc.** against the mock handlers unless rewired.

---

## 5. Page inventory

**File:** `MANIFEST_crm_mfe_pages.txt` — **64** lines.

---

## 6. Coupling / overlap (structural)

- **Sales MFE** also implements CRM-ish entities (customers, leads, orders) — **duplicate domain** surfaces across packages (no shared single CRM service enforced in frontend imports).

---

*Next: `PART_12_admin_mfe_routes_api_core.md`.*

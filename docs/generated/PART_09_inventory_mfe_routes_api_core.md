# Part 09 — `packages/inventory-mfe` (Inventory application)

**Manifests:** `MANIFEST_packages_inventory_mfe.txt` (205 `.ts`/`.tsx`), `MANIFEST_inventory_mfe_pages.txt` (128 pages), `MANIFEST_inventory_mfe_api_relative_paths.txt` (15 API handlers).

---

## 1. Counts (machine)

| Metric | Value |
|--------|------:|
| `page.tsx` under `packages/inventory-mfe/app` | 128 |
| `route.ts` under `packages/inventory-mfe/app/api` | 15 |
| `core/api/*.ts` | 4 |

---

## 2. `middleware.ts` (observed)

- Same **“PRODUCTION-SAFE”** JWT validation + shell login redirect pattern as sibling MFes (Sales/CRM/etc.) — see `middleware.ts` header comments.
- Rejects mock token prefixes consistent with sibling MFes (read file for exact branches).

---

## 3. Same-origin API (`app/api/*`) — complete list

Relative to `packages/inventory-mfe/app/api/`:

| Relative path |
|----------------|
| `asset-assignments/route.ts` |
| `asset-register/[assetId]/return/route.ts` |
| `assets/[id]/route.ts` |
| `assets/reports/route.ts` |
| `assets/route.ts` |
| `auth/refresh/route.ts` |
| `health/route.ts` |
| `hr/stores/route.ts` |
| `inventory/analytics/route.ts` |
| `inventory/items/route.ts` |
| `inventory/low-stock/route.ts` |
| `inventory/product-masters/route.ts` |
| `inventory/reports/route.ts` |
| `inventory/summary/route.ts` |
| `maintenance-records/route.ts` |

**First-segment histogram:** `inventory`×6, `assets`×3, singletons `asset-assignments`, `asset-register`, `auth`, `health`, `hr`, `maintenance-records`.

---

## 4. `core/api/*`

- `inventoryItemsReadsApi.ts`, `inventoryItemsMutationsApi.ts`, `reportStoresReadsApi.ts`, `queryKeys.ts` — **typed** list/delete/read paths via `apiRequest` / config (see source).

---

## 5. Page inventory

**File:** `MANIFEST_inventory_mfe_pages.txt` — **128** lines.

---

## 6. Proven dead symbol (cross-reference Part 04)

- **`inventoryApiService`** exported from `lib/api/inventory.ts` — **no importers** elsewhere in `packages/` (grep). The **`InventoryApiService` class** may still be referenced; the **singleton export** is ❌ **dead** as of this scan.

---

*Next: `PART_10_sales_mfe_routes_api_core.md`.*

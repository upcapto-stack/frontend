# Part 04 — Workspace dependencies, coupling, duplication, dead code (proven)

## 1. Workspace graph (machine truth)

- **Workspace definition:** `pnpm-workspace.yaml` → glob `packages/*`.
- **Packages present:** `admin-mfe`, `crm-mfe`, `financial-mfe`, `hrms-mfe`, `inventory-mfe`, `sales-mfe`, `shared`, `shell`.
- **Turbo orchestration:** `turbo.json` tasks: `build` dependsOn `^build` (build shared before dependents **when** turbo respects package graph — verify with `pnpm why` for exact edges).

---

## 2. Cross-package dependency: `@etelios/shared`

**Mechanism:** each MFE `package.json` lists `@etelios/shared` as dependency; TypeScript imports use `@etelios/shared/...` subpaths from `exports` map in `packages/shared/package.json`.

**Runtime coupling:** **not** in-process calls between MFes — **shared library code is bundled** into each app. **True cross-MFE** interaction is via **HTTP** (`/api/...` same-origin or gateway) and **navigation** (`buildModuleUrl`, remoteEntry loading in shell).

---

## 3. Cross-MFE HTTP coupling (representative, not exhaustive)

| Client package | Same-origin prefix | Upstream intent (read each `route.ts`) |
|----------------|-------------------|------------------------------------------|
| `financial-mfe` | `/api/financial/...` | Gateway `/api/financial/*` |
| `sales-mfe` | `/api/financial/...`, `/api/sales/...` | Finance + sales-service |
| `hrms-mfe` | `/api/financial/...`, `/api/hr/...`, `/api/payroll/...`, `/api/jts/...`, … | Multiple backends |
| `inventory-mfe` | `/api/inventory/...`, `/api/hr/...`, `/api/auth/...` | Inventory + HR + auth |
| `shell` | broad `/api/*` set (107 handlers) | Shell BFF aggregation |

**Duplication pattern:** multiple packages implement **`/api/financial/[[...path]]`** style proxies — **same upstream contract**, separate **deployable** copies of forwarding logic.

---

## 4. Proven dead / unused (strong evidence)

### ❌ `inventoryApiService` export (unused singleton)

- **Definition:** `packages/inventory-mfe/lib/api/inventory.ts` exports `inventoryApiService`.
- **Evidence:** ripgrep for `inventoryApiService` across `packages/` returns **only** the defining file line.
- **Classification:** ❌ **DEAD EXPORT** (the class may still be used via `new InventoryApiService()` elsewhere — **separate check** for `InventoryApiService` symbol).

---

## 5. Placeholder / mock systems (structural signals, not per-page proof)

| Location | Signal in code |
|----------|------------------|
| `crm-mfe/app/api/**` | Handlers contain inline arrays and comments like **“Mock data”** (`customers`, `leads`, `opportunities` routes). |
| `sales-mfe/app/api/orders`, `territories`, parts of `payments` | Mock or hybrid patterns (env switches) — **read each handler**. |
| `inventory-mfe/app/api/inventory/items` | Generated deterministic arrays in `GET` — **mock inventory** unless replaced by upstream. |
| Large UI pages with `useState([...])` only | **Local demo state** — common across MFes; detect with `rg "useState\\(\\[" packages/<mfe>` sampling. |

These are **⚠️ non-authoritative data paths** until wired to real services.

---

## 6. “Missing system parts” (structural, code-based)

- **No monorepo-wide single `Order` module** — orders exist as **POS optical**, **CRM mocks**, **inventory orphan client**, **shell** pages — **fragmentation**.
- **No single customer master import graph** — CRM mock customers vs sales customers vs HR employees are **separate** surfaces.
- **JTS** exists in **hrms** (`src/app/api/jts`, shared JTS libs) and **financial** proxy — **distributed**; full task lifecycle requires **reading** both sides.

---

## 7. Next chunks (per-MFE deep dives)

Each remaining package should get a part file that:

1. Ingests `docs/generated/MANIFEST_packages_<pkg>.txt`.
2. Marks **✅ ENTRY** for every `app/**/page.tsx` / `src/app/**/page.tsx` / `layout.tsx` / `middleware.ts`.
3. For each `route.ts`, copy the **first ~40 lines** into an appendix **or** link to Git path (automatable).

Suggested filenames:

- `PART_05_shell_routes_and_api.md`
- `PART_06_hrms_mfe_routes_and_api.md`
- `PART_07_financial_mfe_routes_and_api.md`
- `PART_08_inventory_mfe_routes_and_api.md`
- `PART_09_sales_mfe_routes_and_api.md`
- `PART_10_crm_mfe_routes_and_api.md`
- `PART_11_admin_mfe_routes_and_api.md`

---

*End of parts 00–04. Regenerate manifests before extending parts 05+.*

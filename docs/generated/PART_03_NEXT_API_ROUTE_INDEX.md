# Part 03 — Next.js `app/api/**/route.ts` index (all packages)

**Manifest:** `MANIFEST_all_next_api_routes.txt`  
**Count:** **363** `route.ts` files (excluding `node_modules`, `.next`, `dist`).

**Marking:** every listed file is ✅ **HTTP server entrypoint** (Next Route Handler). Whether **upstream** is mock vs proxy is **per-file implementation** (read the handler source).

---

## 1. Counts by owning package

| Package | `#route.ts` |
|---------|------------:|
| `hrms-mfe` | 183 |
| `shell` | 107 |
| `admin-mfe` | 30 |
| `inventory-mfe` | 15 |
| `sales-mfe` | 12 |
| `financial-mfe` | 9 |
| `crm-mfe` | 7 |
| **Total** | **363** |

*(Recount locally: `wc -l docs/generated/MANIFEST_all_next_api_routes.txt`.)*

---

## 2. First URL segment under `/api/...` (aggregated)

### `packages/hrms-mfe/src/app/api/*` (183 files)

| Segment | Count |
|---------|------:|
| `hr` | 59 |
| `payroll` | 20 |
| `attendance` | 16 |
| `jts` | 14 |
| `training` | 9 |
| `benefits` | 7 |
| `letters` | 6 |
| `employees` | 6 |
| `time-tracking` | 5 |
| `transfers` | 4 |
| `statutory` | 4 |
| `roster` | 4 |
| `compliance` | 4 |
| `hrms` | 3 |
| `auth` | 3 |
| `workday` | 2 |
| `leaves` | 2 |
| `admin` | 2 |
| `v1` | 1 |
| `tenants` | 1 |
| `stores` | 1 |
| `settings` | 1 |
| `reports` | 1 |
| `real-users` | 1 |
| `permission` | 1 |
| `payroll-workflow` | 1 |
| `health` | 1 |
| `geocode` | 1 |
| `financial` | 1 |
| `documents` | 1 |
| `analytics` | 1 |

**Computation command (reproducible):**

```bash
grep '^packages/hrms-mfe/' docs/generated/MANIFEST_all_next_api_routes.txt \
  | sed 's|packages/hrms-mfe/src/app/api/||' | cut -d/ -f1 | sort | uniq -c | sort -rn
```

---

### `packages/shell/app/api/*` (107 files)

| Segment | Count |
|---------|------:|
| `dashboard` | 22 |
| `tenant` | 21 |
| `admin` | 16 |
| `auth` | 14 |
| `attendance` | 11 |
| `time-tracking` | 3 |
| `tasks` | 2 |
| `leaves` | 2 |
| `v1` | 1 |
| `user` | 1 |
| `tenants` | 1 |
| `sales` | 1 |
| `roster` | 1 |
| `reports` | 1 |
| `real-users` | 1 |
| `permission` | 1 |
| `performance` | 1 |
| `payroll` | 1 |
| `hrms` | 1 |
| `hr` | 1 |
| `health` | 1 |
| `chat` | 1 |
| `audit` | 1 |
| `analytics` | 1 |

---

### `packages/admin-mfe/app/api/*` (30 files)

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

---

### `packages/inventory-mfe/app/api/*` (15 files)

| Segment | Count |
|---------|------:|
| `inventory` | 6 |
| `assets` | 3 |
| `maintenance-records` | 1 |
| `hr` | 1 |
| `health` | 1 |
| `auth` | 1 |
| `asset-register` | 1 |
| `asset-assignments` | 1 |

---

### `packages/sales-mfe/app/api/*` (12 files)

| Segment | Count |
|---------|------:|
| `leads` | 3 |
| `territories` | 2 |
| `contracts` | 2 |
| `sales` | 1 |
| `payments` | 1 |
| `orders` | 1 |
| `health` | 1 |
| `financial` | 1 |

---

### `packages/financial-mfe/app/api/*` (9 files)

| Path tail | Count |
|-----------|------:|
| `analytics/[[...path]]/route.ts` | 1 |
| `auth/refresh/route.ts` | 1 |
| `budgets/route.ts` | 1 |
| `financial/[[...path]]/route.ts` | 1 |
| `forecasting/route.ts` | 1 |
| `health/route.ts` | 1 |
| `hr/[[...path]]/route.ts` | 1 |
| `jts/[[...path]]/route.ts` | 1 |
| `v1/[[...path]]/route.ts` | 1 |

**Note:** several are **catch-all proxies** (`[[...path]]`) — one file covers **many upstream URLs**.

---

### `packages/crm-mfe/app/api/*` (7 files)

| Segment | Count |
|---------|------:|
| `leads` | 3 |
| `customers` | 2 |
| `opportunities` | 1 |
| `health` | 1 |

---

## 3. “Full API usage map” (caller → endpoint)

**Not inlined here** — it is **strictly larger** than route handlers (every `fetchWithBrowserAuth('/api/...')` in components).  
**Mechanical extraction command:**

```bash
rg "fetchWithBrowserAuth\\(\s*['\`]/api/|fetch\\(\s*['\`]/api/" packages -g'*.tsx' -g'*.ts' -n
```

Store output next to manifests as `docs/generated/EXTRACT_API_STRING_HITS.txt` when you run extraction in CI.

---

*Next: `PART_04_WORKSPACE_DEPENDENCIES_DUPLICATION_DEAD.md`.*

# Part 05 — Roadmap: per-MFE “full file” chunks (remaining work)

Parts **00–04** establish **machine-complete inventories** and **honest classification rules**.

What remains to approach your “every file / every import / every path” bar **without lying**:

---

## 1. Inputs already frozen (regenerate on demand)

| Input | Path |
|-------|------|
| All TS/TSX per package | `MANIFEST_packages_<pkg>.txt` (`shared`, `shell`, `hrms_mfe`, …) |
| All Next API routes | `MANIFEST_all_next_api_routes.txt` |
| Broad source manifest | `SOURCE_FILE_MANIFEST.txt` |

---

## 2. Recommended generator (CI job)

Implement a small Node script (committed outside `docs/` if you prefer `tools/`) that:

1. Reads each `MANIFEST_packages_*.txt` line.
2. Uses TypeScript compiler API **or** `ts-morph` to list:
   - imports (resolved paths)
   - exports
3. Marks:
   - ✅ if file path matches route entry patterns OR is imported by one
   - ❌ if **no importers** and not a route entry (true unused)
4. Emits `docs/generated/PART_XX_<pkg>_IMPORT_GRAPH.jsonl`

This is the only scalable way to satisfy your original **strict** UNUSED rules.

---

## 3. Manual chunk templates (human + IDE)

For each package `<pkg>`:

### A) Route surface

```bash
find packages/<pkg> \( -path '*/node_modules/*' -o -path '*/.next/*' \) -prune -o \( -name 'page.tsx' -o -name 'layout.tsx' -o -name 'route.ts' -o -name 'middleware.ts' \) -print | sort
```

### B) API handlers

```bash
grep '^packages/<pkg>/' docs/generated/MANIFEST_all_next_api_routes.txt
```

### C) “Execution path” stub (per `page.tsx`)

For each page file:

1. Record `import` lines verbatim (first-order).
2. Record `use client` vs server component boundary.
3. Record hooks (`use*` imports) and local `useState`/`useEffect`.

This is tedious but **mechanical** — split across multiple PRs/chunks.

---

## 4. Planned part filenames

| Part | Target | Status |
|------|--------|--------|
| 06 | `shell` — 530 TS/TSX + 107 API routes | **Done** → `PART_06_shell_mfe_routes_api_core.md` + `MANIFEST_shell_api_relative_paths.txt` + `MANIFEST_shell_pages.txt` |
| 07 | `hrms-mfe` — 637 TS/TSX + 183 API routes | **Done** → `PART_07_hrms_mfe_routes_api_core.md` + `MANIFEST_hrms_api_relative_paths.txt` + `MANIFEST_hrms_pages.txt` |
| 08 | `financial-mfe` | **Done** → `PART_08_financial_mfe_routes_api_core.md` + manifests |
| 09 | `inventory-mfe` | **Done** → `PART_09_inventory_mfe_routes_api_core.md` + manifests |
| 10 | `sales-mfe` | **Done** → `PART_10_sales_mfe_routes_api_core.md` + manifests |
| 11 | `crm-mfe` | **Done** → `PART_11_crm_mfe_routes_api_core.md` + manifests |
| 12 | `admin-mfe` | **Done** → `PART_12_admin_mfe_routes_api_core.md` + manifests |

---

*This file intentionally contains **no unverified claims** beyond file counts already in manifests.*

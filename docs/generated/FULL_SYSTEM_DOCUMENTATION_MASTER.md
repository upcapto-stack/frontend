# Full system documentation (code-only) — master index

**Generated:** machine-backed manifests under `docs/generated/`.  
**Source of truth:** executable/config code in the repo — **not** `README.md`, not narrative `docs/*.md`, not TODO text as specification.

**Epistemic position:** This documentation **does not** claim human line-by-line review of every file. It claims:

1. **Complete file inventory** for selected extensions (see `SOURCE_FILE_MANIFEST.txt`).
2. **Per-package TypeScript inventories** (`MANIFEST_packages_*.txt`).
3. **Complete Next.js Route Handler inventory** (`MANIFEST_all_next_api_routes.txt`).
4. **Chunked narrative** where each chunk states verification method (list, count, grep, or manual read).

**Single-file merge:** `FULL_SYSTEM_DOCUMENTATION_COMPLETE.md` concatenates this master index and every `PART_*.md` in reading order (including **06b** / **07b**). Regenerate with `pnpm run docs:merge` (also runs as the last step of `pnpm run docs:generated`).

---

## Artifacts (always regenerate after large refactors)

| Artifact | Path | Lines (approx.) | Contents |
|----------|------|-----------------|----------|
| Global source manifest | `SOURCE_FILE_MANIFEST.txt` | ~2309 | `.ts`, `.tsx`, `.js`, `.jsx`, `.mjs`, `.cjs`, `.json`, `.css`, `.yml/.yaml` under repo excluding `node_modules`, `.git`, `.next`, `dist`, `.turbo` |
| Next API routes | `MANIFEST_all_next_api_routes.txt` | **363** | Every `**/app/api/**/route.ts` and `**/src/app/api/**/route.ts` (excluding `.next`) |
| Per-package TS | `MANIFEST_packages_<name>.txt` | see files | `*.ts` / `*.tsx` only, per workspace package |
| Drift dashboard (JSON) | `CODE_MANIFEST_DASHBOARD.json` | small | Line counts from `pnpm run docs:manifests` |
| **Complete merge (one file)** | `FULL_SYSTEM_DOCUMENTATION_COMPLETE.md` | large | Master + all parts; **do not edit by hand** — run `pnpm run docs:merge` |
| **Repo-wide single file** | `../REPO_DOCUMENTATION_COMPLETE.md` | very large | Part **A:** generated merge; Part **B:** every `docs/*.md` except this output (A–Z); Part **C:** `FLOW_LEVEL_SYSTEM_BEHAVIOR_CODE_TRUTH.md` when present — `pnpm run docs:repo-complete` |

---

## Documentation parts (chunks)

| Part | File | Scope |
|------|------|--------|
| 00 | `PART_00_EPISTEMOLOGY_AND_CLASSIFICATION.md` | Rules for ✅ / ⚠️ / ❌, tooling gap, how to extend |
| 01 | `PART_01_ROOT_AND_NON_PACKAGE_TREE.md` | Repository root, `scripts/`, `e2e/`, `infra/`, `public/`, `certs/`, `tools/` |
| 02 | `PART_02_PACKAGE_SHARED_FILE_INVENTORY.md` | `packages/shared` — file list + classification |
| 03 | `PART_03_NEXT_API_ROUTE_INDEX.md` | All **363** `route.ts` grouped by owning package + counts |
| 04 | `PART_04_WORKSPACE_DEPENDENCIES_DUPLICATION_DEAD.md` | `pnpm` graph, `@etelios/shared` coupling, proven dead symbol example, duplication patterns |
| 05 | `PART_05_CHUNK_ROADMAP_MFE_DEEP_DIVES.md` | How to finish per-MFE file/import chunks **without** false completeness claims |
| 06 | `PART_06_shell_mfe_routes_api_core.md` | Shell: pages/layout counts, catch-all MF bridges, `next.config`, `core/api`, 107 API tails |
| 06b | `PART_06b_shell_pages_redirect_vs_native.md` | Shell: every `app/.../page.tsx` bucketed (HRMS redirect vs cross-origin nav vs native) — **regen:** `tools/generate-shell-page-classification.mjs` |
| 07 | `PART_07_hrms_mfe_routes_api_core.md` | HRMS: `src/app` counts, `core/api` list, 183 API tails + segment histogram |
| 07b | `PART_07b_hrms_attendance_payroll_api_verbs.md` | HRMS: exported HTTP verbs for `api/attendance` + `api/payroll` route handlers — **regen:** `tools/generate-hrms-attendance-payroll-api-verbs.mjs` |
| 08 | `PART_08_financial_mfe_routes_api_core.md` | Financial: middleware gate, 9 API tails, `core/api` |
| 09 | `PART_09_inventory_mfe_routes_api_core.md` | Inventory: 15 API tails, `core/api`, dead singleton note |
| 10 | `PART_10_sales_mfe_routes_api_core.md` | Sales: 12 API tails, optical + financial BFF, `core/api` |
| 11 | `PART_11_crm_mfe_routes_api_core.md` | CRM: 7 API tails (mock-heavy), `core/api` |
| 12 | `PART_12_admin_mfe_routes_api_core.md` | Admin: 30 API tails, super-admin middleware gate, `lib/services` |

### Supplemental manifests (this folder)

| File | Description |
|------|-------------|
| `MANIFEST_shell_api_relative_paths.txt` | 107 lines — `app/api/...` relative to shell |
| `MANIFEST_hrms_api_relative_paths.txt` | 183 lines — `src/app/api/...` relative to hrms |
| `MANIFEST_shell_pages.txt` | All `app/**/page.tsx` paths under shell |
| `MANIFEST_hrms_pages.txt` | All `src/app/**/page.tsx` paths under hrms |
| `MANIFEST_financial_mfe_api_relative_paths.txt` / `_pages.txt` | Financial API + pages |
| `MANIFEST_inventory_mfe_api_relative_paths.txt` / `_pages.txt` | Inventory API + pages |
| `MANIFEST_sales_mfe_api_relative_paths.txt` / `_pages.txt` | Sales API + pages |
| `MANIFEST_crm_mfe_api_relative_paths.txt` / `_pages.txt` | CRM API + pages |
| `MANIFEST_admin_mfe_api_relative_paths.txt` / `_pages.txt` | Admin API + pages |

---

## Workspace packages (from `pnpm-workspace.yaml` + `packages/`)

| Package directory | Role |
|-------------------|------|
| `packages/shared` | Library `@etelios/shared` |
| `packages/shell` | Host / shell Next app + MF orchestration |
| `packages/hrms-mfe` | HRMS Next app (`src/app`) |
| `packages/financial-mfe` | Financial Next app |
| `packages/inventory-mfe` | Inventory Next app |
| `packages/sales-mfe` | Sales Next app |
| `packages/crm-mfe` | CRM Next app |
| `packages/admin-mfe` | Admin Next app |

There is **no** `apps/` directory; applications live **only** under `packages/*`.

---

## Regeneration commands (from repo root)

**Preferred (manifests + machine parts 06b / 07b):**

```bash
pnpm run docs:generated
```

**Manifests only:**

```bash
pnpm run docs:manifests
```

**CI parity (fail if `docs/generated` drifts):**

```bash
pnpm run docs:generated:check
```

**If `PART_*.md` chunks are missing** but `FULL_SYSTEM_DOCUMENTATION_COMPLETE.md` is intact, recover segment files with:

```bash
pnpm run docs:recover-segments
```

Then re-run `pnpm run docs:merge` (or `pnpm run docs:generated`).

---

*Continue reading parts 00–12, then supplements **06b** and **07b**, in this folder.*

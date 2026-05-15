# Part 00 — Epistemology, classification, and tooling limits

## 1. What “code-only truth” means here

- **Trusted:** TypeScript/JavaScript modules, Next config, middleware, `route.ts` handlers, `package.json`, CI YAML that runs commands, shell scripts that mutate workspace.
- **Not trusted as specification of behavior:** Markdown prose (including this file’s *intent* language), comments, `TODO`, roadmap text.

This generated set **uses** Markdown only as a **container** for facts that point back to **paths and commands**.

---

## 2. Classification legend (per file)

Because **full import-graph UNUSED detection** is not executed in this pass, every symbol uses one of:

| Mark | Meaning | Verification level |
|------|---------|---------------------|
| ✅ **ENTRY** | Next.js **route surface** (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `template.tsx`, `default.tsx`), **`route.ts`**, **`middleware.ts`**, or **package entry** (`package.json` `main`/`exports`). | **Structural:** file participates in routing or export graph root. |
| ✅ **CONFIG** | Build/runtime config consumed by tooling (`package.json`, `tsconfig.json`, `next.config.js`, `eslint.config.mjs`, `tailwind.config.*`, `vitest.config.ts`, Docker/CI files). | **Structural.** |
| ⚠️ **LIBRARY** | Module consumed **transitively** from an ENTRY or from a published export path; **individual export may still be dead** without `knip`/`ts-prune`. | **Partial:** directory/barrel membership + heuristics. |
| ⚠️ **TEST** | `*.test.ts`, `*.spec.ts`, `__tests__/**` — executed only under test runner. | **Structural.** |
| ❌ **PROVEN DEAD** | Only when **repository-wide import search** shows **no** importers outside defining file for a **concrete export** (example recorded in Part 04). | **Strong for that symbol only.** |

**Anything not falling into PROVEN DEAD** should be treated as **⚠️ until analyzed by static dead-code tooling**.

---

## 3. Why “every file USED/UNUSED” is not completed in prose

The workspace contains **2309** tracked source-like files (see `SOURCE_FILE_MANIFEST.txt`) and **2167** `.ts/.tsx` files across packages (sum of per-package manifests in `CODE_MANIFEST_DASHBOARD.json`).

Computing UNUSED for each file requires:

1. **Module graph** from each MFE’s entry (`next build` graph or `madge`/`dependency-cruiser`).
2. **TypeScript `references` / path aliases** respected.
3. **Dynamic import** and **string-based** route loading (Next) — conservative classification.

**Recommended tooling (not run in doc generation):**

- `knip` — unused files/exports/deps.
- `ts-prune` — unused exports.
- `madge` — circular deps + orphan clusters.

---

## 4. “Full execution paths” truth

Complete dynamic execution paths require **instrumented runs** (Playwright, runtime logging) per route. Static documentation can list:

- **Route entries** (filesystem-based).
- **API entries** (`route.ts` list).
- **Known fetch wrappers** (e.g. `fetchWithBrowserAuth`) — see future **API string extraction** job (grep to CSV).

---

## 5. Chunk roadmap (honest scope)

| Chunk | Package | Files (ts/tsx) | Strategy |
|-------|---------|----------------|----------|
| Done | `shared` | 131 | Part 02 — enumerated |
| Planned | `shell` | 530 | Sub-split by `app/`, `components/`, `lib/`, `core/api/` |
| Planned | `hrms-mfe` | 637 | Sub-split by `src/app/api` domains |
| Planned | `financial-mfe` | 230 | Route + `core/api` |
| Planned | `inventory-mfe` | 205 | Route + `core/api` + known orphan |
| Planned | `sales-mfe` | 169 | Route + optical API |
| Planned | `crm-mfe` | 111 | Mostly mock API handlers + pages |
| Planned | `admin-mfe` | 154 | Service-backed routes + scaffold pages |

---

*Next: `PART_01_ROOT_AND_NON_PACKAGE_TREE.md`.*

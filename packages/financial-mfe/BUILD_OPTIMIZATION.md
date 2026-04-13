# Financial MFE — build-time memory optimization (phases 1–6)

This document completes the analysis and remediation plan for **JavaScript heap OOM** during `next build` in Docker / CodeBuild (~7 GB RAM class).

---

## Phase 1 — Heavy pages / patterns (detect)

### Monorepo scan (financial-mfe)

| Check | Result |
|-------|--------|
| `getStaticProps` / `generateStaticParams` | **Not used** in this package |
| Async server `page.tsx` + live `fetch()` | **None**; fetches in pages are commented or client-only |
| Build-time API storms | **Not observed** — OOM is not from downloading huge JSON at build |

### Top routes by **source file size** (proxy for compile weight)

Run: `pnpm run analyze:routes`

Typical leaders:

1. `app/financial/chart-of-accounts/page.tsx` — largest
2. `app/financial/accounts-receivable/page.tsx`
3. `app/financial/balance-sheet/page.tsx`
4. `app/financial/settings/gst-configuration/page.tsx`
5. `app/financial/trial-balance/page.tsx`

**Note:** The build log’s **“Generating static pages (0/5)”** refers to a **small set of framework outputs**, not “five API-heavy dashboards.” Memory spikes come from the **webpack/RSC module graph** and **V8 heap** during that phase, not from five parallel data loads.

---

## Phase 2 — Build-time debugging (instrument)

### Official Next.js flags (recommended)

```bash
pnpm run build:debug-memory    # --experimental-debug-memory-usage
pnpm run build:debug-prerender # --debug-prerender (non-production diagnostics)
```

### Optional project instrumentation

When `NEXT_BUILD_INSTRUMENT=1`:

1. **`instrumentation.ts`** — logs memory if the runtime loads it (mainly useful for `next start` / dev).
2. **Webpack `done` hook** in `next.config.js` — logs **one** line after the first webpack completion during `next build`:

```text
[financial-mfe webpack:done] {"rssMB":...,"heapUsedMB":...,"heapTotalMB":...}
```

Enable locally or in Docker:

```bash
NEXT_BUILD_INSTRUMENT=1 pnpm run build
```

Docker:

```bash
docker build --build-arg NEXT_BUILD_INSTRUMENT=1 -f packages/financial-mfe/Dockerfile.prod ...
```

---

## Phase 3 — Root cause (identify)

| Factor | Role |
|--------|------|
| **Large client route modules** | Bloat **server/client webpack graphs** even for `'use client'` pages |
| **`lucide-react` barrel imports** | Pulls a **huge** icon surface unless **tree-shaken** |
| **Shared layout** (`@etelios/shared` providers) | Fat **shared subtree** for every prerender pass |
| **V8 old-space limit** | CI sets `NODE_OPTIONS=--max-old-space-size=6144` in `Dockerfile.prod` |
| **CodeBuild memory class** | `BUILD_GENERAL1_MEDIUM` (~7 GB) — total **RSS** (heap + native + workers) must fit |

---

## Phase 4 — Fixes applied (safe, build-focused)

| Change | Purpose |
|--------|---------|
| `modularizeImports` for `lucide-react` in `next.config.js` | Per-icon modules instead of full barrel → **smaller webpack graph** |
| `experimental.webpackMemoryOptimizations: true` | Next 15 webpack RSS tweaks |
| `staticGenerationMaxConcurrency: 1` | Serialize static generation |
| `experimental.cpus: 1` | Cap parallel CPU use in constrained CI |
| Root `app/layout.tsx` — `export const dynamic = 'force-dynamic'` | Avoid treating the app as fully static |
| `Dockerfile.prod` — `NODE_OPTIONS=--max-old-space-size=6144`, `FINANCIAL_ENFORCE_MIDDLEWARE_AUTH=0` in **builder** | Enough V8 headroom; no auth redirect during build |
| `package.json` — `build` is plain `npx next build` | Dockerfile `ENV NODE_OPTIONS` is **not** overridden by a script prefix |

### Not done (intentionally)

- **8192 MB heap** on a ~5.5–7 GB host — **unsafe** (OOM killer / thrashing).
- **Per-page `console.log` + `JSON.stringify(data)`** on every route — noisy and can **increase** memory; use flags + hooks above instead.

---

## Phase 5 — Infra + safety

| Recommendation | When |
|----------------|------|
| Keep **6144** MB old-space in Docker **builder** | Matches observed SSG heap needs |
| **Upgrade CodeBuild** to `BUILD_GENERAL1_LARGE` | If **SIGKILL** with **no** JS heap stack (host OOM) |
| **Do not** set heap to 8 GB on MEDIUM | Exceeds real RAM |

Optional: pass `NEXT_BUILD_INSTRUMENT=1` once to correlate webpack vs later phases in logs.

---

## Phase 6 — Summary & static vs dynamic

### Static vs dynamic (financial MFE)

- **Internal ERP / MFE** — **not SEO-critical**. Prefer **dynamic** delivery; root layout already uses `force-dynamic`.
- **Do not** add `getStaticProps` / large `generateStaticParams` for dashboards without a strong reason.

### Commands reference

| Script | Use |
|--------|-----|
| `pnpm run build` | Production build |
| `pnpm run analyze:routes` | Rank `page.tsx` by bytes on disk |
| `pnpm run build:debug-memory` | Next memory profiling |
| `pnpm run build:instrument` | `NEXT_BUILD_INSTRUMENT=1` + `next build` |

### Ongoing improvements (if OOM returns)

1. Split the largest pages (e.g. chart-of-accounts) into **smaller components / sub-routes**.
2. Prefer **direct icon imports** or keep **`modularizeImports`** (already on).
3. Raise **CodeBuild** compute class before raising heap further.

---

*Last updated as part of the “complete all phases” build-memory workstream.*

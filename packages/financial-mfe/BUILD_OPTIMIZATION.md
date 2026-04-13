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

## Phase 3 — Root cause identification (complete)

### 3.1 Executive summary

Build-time OOM in this MFE is **not** caused by loading large API payloads or thousands of static routes during `next build`. The dominant cost is **JavaScript heap + native RSS** while Next.js **compiles**, **collects page data**, and runs the **static generation** phase for a **small number of internal routes** — with the **entire webpack/RSC module graph** already resident.

**Primary cause:** **Large compiled module graph** (many `'use client'` pages, shared package, UI/icons) held in V8 during the **“Generating static pages”** step, exceeding the configured **old-space limit** or the **container’s total RAM**.

**Ruled out as primary:** infinite loops in app code (separate review), **live `fetch()` to backends during SSG** for financial `app/**/page.tsx` (no async server data loaders found), **`generateStaticParams` explosion** (not used in this package).

---

### 3.2 Issue classification (what applies?)

Legend: **●** = significant contributor · **○** = minor / not applicable · **—** = ruled out

| Hypothesis | Financial MFE evidence |
|------------|-------------------------|
| **A. Large dataset in memory at build** | **—** No server-side `fetch` in `page.tsx` files driving SSG; data is mock/client-side. |
| **B. Too many API calls during build** | **—** No build-time API storm; commented fetches only in spots checked. |
| **C. Unnecessary static generation surface** | **○** Root `layout` uses `dynamic = 'force-dynamic'`; build still emits a **few** static outputs (framework + `pages/` bridge). Not thousands of SEO pages. |
| **D. Duplicated fetching across MFEs** | **—** Not applicable to **single-package** `next build`; duplication would be **bundle-level** (shared deps), not duplicate HTTP during one build. |
| **E. Heavy computation during prerender** | **○** No tight `while` loops found in route code; cost is **framework work** + **serialization**, not business logic crunching huge arrays at build. |
| **F. Large webpack / RSC dependency graph** | **●** Very large `page.tsx` files + `@etelios/shared` + **lucide** (mitigated via `modularizeImports`) + Radix UI. |
| **G. V8 heap cap vs RSS cap** | **●** `NODE_OPTIONS=--max-old-space-size=6144` → **V8 “heap limit”** errors if graph + SSG need more old-space. **SIGKILL** without JS stack → **host/cgroup OOM** (heap + native + workers > ~7 GB). |

---

### 3.3 Per-area root cause (ranked by compile / graph impact)

#### 1) `app/financial/chart-of-accounts/page.tsx` (largest module)

| Question | Answer |
|----------|--------|
| **Why heavy?** | Single file contains **massive** UI + state + table/tree logic. Webpack/SWC must **parse, transform, and retain** this module in the server and client graphs. |
| **Build-time data?** | **No** live API hydration for SSG identified; data is in-component mock/state. |
| **Static vs dynamic?** | Page is **`'use client'`**; still participates in **bundling** and **RSC pipeline metadata** for the route segment. |
| **Impact type** | **(F)** bundle graph size · **(E)** minor (in-memory structures only when route code is evaluated during prerender, not “big data” from network). |

#### 2) `app/financial/accounts-receivable/page.tsx` · 3) `app/financial/balance-sheet/page.tsx` · 4) `app/financial/trial-balance/page.tsx` · 5) `app/financial/settings/gst-configuration/page.tsx`

| Question | Answer |
|----------|--------|
| **Why heavy?** | Same pattern: **large client dashboards** → large transpiled output and dependency closure (components, icons, tables). |
| **API / dataset at build?** | **Not** as server-driven static data loading for build; typical pattern is client-side or commented `fetch`. |
| **Impact type** | **(F)** primarily; occasional **(E)** when prerender executes component subtrees. |

#### 6) `app/layout.tsx` + `@etelios/shared` (TenantProvider, PermissionProvider, theme, nav handler)

| Question | Answer |
|----------|--------|
| **Why heavy?** | **Shared** across all routes: imported once but contributes a **large shared chunk** and **provider tree** for any prerender that includes the root layout. |
| **Impact type** | **(F)** shared graph · **(G)** increases baseline heap during SSG. |

#### 7) `pages/_app.js` + `pages/_error.js` (Pages Router bridge)

| Question | Answer |
|----------|--------|
| **Why it matters?** | Small surface, but **`_error.getInitialProps`** participates in **Pages Router** build behavior; keeps a **hybrid** `pages` + `app` graph (intentional fix for historical Next issues). |
| **Impact type** | **(C)** small extra static/error path — **not** the main multi-GB cost. |

#### 8) `lucide-react` (before `modularizeImports`)

| Question | Answer |
|----------|--------|
| **Why heavy?** | Default **barrel** `import { X } from 'lucide-react'` encourages resolving a **very large** export surface during bundling. |
| **Impact type** | **(F)** — addressed by **`modularizeImports`** in `next.config.js`. |

---

### 3.4 Why “only ~5 static pages” still uses multi‑GB heap

1. **Count ≠ cost.** Those outputs are **Next.js internal / framework** steps (plus hybrid `pages`), not “5 × small HTML files.”
2. **The process already holds** the **full compile result** (webpack chunks, module cache, React Flight/RSC machinery) **before** the static step finishes.
3. **“Generating static pages”** runs the **prerender pipeline** against that graph; **peak heap** reflects **whole process RSS**, not “5 pages × N MB of HTML.”
4. Therefore the OOM is explained by **(F) + (G)**, not **(A)** or **(B)**.

---

### 3.5 Failure-mode cheat sheet

| Symptom | Likely cause |
|---------|----------------|
| `FATAL ERROR: Reached heap limit` + GC near `--max-old-space-size` | **(G)** V8 old-space too low for graph + SSG → raise cap **only if** host RAM allows, or **reduce graph** (splits, imports). |
| Process dies with **no** JS stack / exit **137** | **(G)** **Linux OOM killer** — total RSS > cgroup; increase **CodeBuild RAM** or **lower heap** + **reduce parallelism** (already `staticGenerationMaxConcurrency: 1`, `cpus: 1`). |
| Slow build but success locally | Local machine has **more RAM**; CI hits **(G)** sooner. |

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

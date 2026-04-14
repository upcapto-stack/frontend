# Financial MFE — build-time memory optimization (phases 1–6)

This document completes the analysis and remediation plan for **JavaScript heap OOM** during `next build` in Docker / CodeBuild (~7 GB RAM class).

| Phase | Topic |
|-------|--------|
| [1](#phase-1--heavy-pages--patterns-detect) | Detect heavy pages / patterns |
| [2](#phase-2--build-time-debugging-instrument) | Build-time debugging |
| [3](#phase-3--root-cause-identification-complete) | Root cause identification |
| [4](#phase-4--fixes-applied-safe-build-focused-complete) | Fixes applied (full) |
| [5](#phase-5--infra--safety-complete) | Infra & safety (full) |
| [6](#phase-6--summary-recommendations--verification-complete) | Summary & closure (full) |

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

## Phase 4 — Fixes applied (safe, build-focused) (complete)

Phase 4 documents **every build-focused change** that landed in financial-mfe: **smaller webpack graph**, **lower peak RSS during SSG**, **correct heap / env in Docker**, and **no auth work during `next build`**. Nothing here replaces Phase 3’s root-cause analysis — these are the **remediations** tied to hypotheses **(F)** and **(G)**.

### 4.1 Remediation map (what we changed vs what we avoided)

| Category | Action taken | File(s) / mechanism |
|----------|----------------|----------------------|
| **A. Reduce static-generation load** | Root layout **`dynamic = 'force-dynamic'`**; **`staticGenerationMaxConcurrency: 1`**; **`experimental.cpus: 1`**; **`staticPageGenerationTimeout: 300`** | `app/layout.tsx`, `next.config.js` |
| **B. Optimize “data” at build** | **N/A** — no build-time server `fetch` driving SSG for route pages | — |
| **C. Move work build → runtime** | App is already **client-heavy**; no server data layer to strip from SSG | — |
| **D. Eliminate redundant bundling work** | **`modularizeImports`** for `lucide-react` (per-icon resolve) | `next.config.js` |
| **E. Micro-frontend / monorepo deps** | **`@etelios/shared`** (pnpm workspace); **`experimental.webpackMemoryOptimizations: true`** | `pnpm-workspace.yaml`, `next.config.js` |
| **F. CI / Docker correctness** | **`package.json` `build`** = `npx next build` only (Dockerfile **`ENV NODE_OPTIONS`** not overridden) | `package.json`, `Dockerfile.prod` |
| **G. Middleware vs build** | Builder: **`FINANCIAL_ENFORCE_MIDDLEWARE_AUTH=0`**; code: **`NEXT_PHASE === PHASE_PRODUCTION_BUILD`** bypass | `Dockerfile.prod`, `middleware.ts` |
| **H. Optional diagnostics** | **`instrumentation.ts`**; webpack **`done`** hook when **`NEXT_BUILD_INSTRUMENT=1`** | `instrumentation.ts`, `next.config.js` |

### 4.2 Implementation detail (source of truth in repo)

Use this section when auditing a branch or onboarding: each item matches **current** financial-mfe sources.

#### `next.config.js`

| Setting | Role |
|---------|------|
| **`modularizeImports['lucide-react']`** | Maps `import { Foo } from 'lucide-react'` → `lucide-react/dist/esm/icons/{{kebabCase member}}` — **shrinks** webpack’s resolved icon surface vs the full barrel. |
| **`experimental.staticGenerationMaxConcurrency: 1`** | One static page at a time → **lower peak heap** during “Generating static pages”. |
| **`experimental.cpus: 1`** | Caps parallel worker usage on memory-bound CI. |
| **`experimental.webpackMemoryOptimizations: true`** | Next 15 compile-phase RSS tuning. |
| **`staticPageGenerationTimeout: 300`** | Avoids default **60s** per-page timeout when the machine is **CPU/RAM starved** (does not reduce heap by itself; prevents misleading timeouts). |

#### `app/layout.tsx`

- **`export const dynamic = 'force-dynamic'`** — App Router treats the tree as **dynamic**; aligns with internal ERP (no need to pre-render full HTML for SEO).

#### `package.json`

- **`"build": "npx next build"`** — No inline `NODE_OPTIONS=…` in the script string, so **`ENV NODE_OPTIONS`** from Docker/CodeBuild applies to the **same** Node process that runs `next build`.

#### `Dockerfile.prod` (builder stage)

| Env | Purpose |
|-----|---------|
| **`NODE_OPTIONS=--max-old-space-size=6144`** | V8 old-space cap; tuned after **5632** still hit “Reached heap limit” during SSG. |
| **`UV_THREADPOOL_SIZE=2`** | Slightly smaller libuv pool (marginal RSS). |
| **`CI=true`** | Lets Next/tooling use CI-appropriate defaults where applicable. |
| **`FINANCIAL_ENFORCE_MIDDLEWARE_AUTH=0`** | Middleware auth must not be “on” during build-time evaluation paths. |
| **`RUN pnpm run build`** in `packages/financial-mfe` | Invokes the plain **`npx next build`** script above. |

**Runner stage:** `ENV FINANCIAL_ENFORCE_MIDDLEWARE_AUTH=1` — production containers enforce JWT checks; **not** set during image build.

#### `middleware.ts`

1. **`process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD`** (`next/constants`) → **`NextResponse.next()`** immediately — no redirects / token work during **`next build`**.
2. **`shouldEnforceMiddlewareAuth()`** — when **`FINANCIAL_ENFORCE_MIDDLEWARE_AUTH` ≠ `1`** in production, middleware is a no-op (used in builder; also a safety valve if misconfigured).

#### Diagnostics (optional)

- **`instrumentation.ts`** — registers when runtime loads (mainly **`next start`**).
- **Webpack `done` plugin** (guarded by **`NEXT_BUILD_INSTRUMENT=1`**) — logs **`[financial-mfe webpack:done]`** with **rssMB / heapUsedMB / heapTotalMB** once after first compile completes — useful to separate **compile** vs **SSG** OOM in logs.

### 4.3 Before → after (conceptual)

| Before | After |
|--------|--------|
| `lucide-react` resolved as **full barrel** in many files | **`modularizeImports`** → per-icon files under `dist/esm/icons/…` |
| `pnpm run build` **prefixed** `NODE_OPTIONS=6144`, **ignoring** Docker `ENV` | Plain **`npx next build`** → Dockerfile **`ENV NODE_OPTIONS=--max-old-space-size=6144`** applies in CI |
| Middleware could run auth during prerender | **`NEXT_PHASE === phase-production-build`** early return + builder **`FINANCIAL_ENFORCE_MIDDLEWARE_AUTH=0`** |
| Unclear which routes weigh most | **`pnpm run analyze:routes`** → `scripts/list-route-sizes.cjs` |

### 4.4 Explicitly not done (and why)

| Item | Reason |
|------|--------|
| **`NODE_OPTIONS=8192`** in Docker on **MEDIUM** (~7 GB) | Exceeds safe RSS; risks **OOM killer** without fixing graph size |
| **Per-page `JSON.stringify` logging** in production paths | Increases memory and may log sensitive shapes |
| **`generateStaticParams` with huge lists** | Not needed for internal dashboards; would **worsen** build memory |
| **Removing `pages/_error.js` bridge** | Would regress **Next issue #82366** class bugs unless retested across Next upgrades |
| **Lowering `staticPageGenerationTimeout` back to 60** on slow CI | Would surface **timeouts** before **OOM** — misleading when the real limit is RAM |

### 4.5 Future-safe improvements (if OOM returns)

1. **Split** `app/financial/chart-of-accounts/page.tsx` into multiple files / sub-routes (largest compile unit).
2. **Audit** remaining `lucide-react` imports after `modularizeImports` (ensure no dynamic icon names that defeat tree-shaking).
3. **Consider** `next build --experimental-build-mode compile` only for debugging (not default CI) — behavior differs by Next version; validate before adopting.

### 4.6 Verification checklist (Phase 4 complete = all true)

| # | Check | How |
|---|--------|-----|
| 1 | Lucide modularization active | Open `next.config.js` — **`modularizeImports`** block present for **`lucide-react`**. |
| 2 | SSG concurrency capped | **`experimental.staticGenerationMaxConcurrency`** is **`1`**; **`experimental.cpus`** is **`1`**. |
| 3 | Layout is dynamic | **`app/layout.tsx`** exports **`dynamic = 'force-dynamic'`**. |
| 4 | Build script does not override heap | **`package.json`** → **`"build": "npx next build"`** with **no** `NODE_OPTIONS=` prefix. |
| 5 | Docker builder sets heap + auth off | **`Dockerfile.prod`** builder has **`NODE_OPTIONS=--max-old-space-size=6144`** and **`FINANCIAL_ENFORCE_MIDDLEWARE_AUTH=0`**; runner sets auth **`1`**. |
| 6 | Middleware skips build | **`middleware.ts`** returns **`next()`** when **`NEXT_PHASE === PHASE_PRODUCTION_BUILD`**. |
| 7 | Optional memory line in logs | With **`NEXT_BUILD_INSTRUMENT=1`**, build log contains **`[financial-mfe webpack:done]`** once. |

---

## Phase 5 — Infra & safety (complete)

Phase 5 is **where the app meets AWS**: CodeBuild **compute class**, **Docker** on the build host, and **safe** env wiring. Application fixes (Phase 4) shrink the graph; infra choices determine whether **6144 MB V8 heap + native RSS** fits without the **OOM killer** or **thrashing**.

### 5.1 Memory budget (why “7 GB host” ≠ “7 GB for Node”)

On CodeBuild **`docker build`**:

1. The **build container** shares the host’s RAM with the **Docker daemon**, filesystem caches, and (if any) side processes.
2. **`NODE_OPTIONS=--max-old-space-size=6144`** sets a **V8 old-space ceiling**, not total process size — **native allocations**, **code space**, **ArrayBuffers**, and **worker threads** add **RSS** beyond “heap used.”
3. Linux **cgroup** limit ≈ host RAM for the build job. If **RSS** exceeds it, the kernel may **SIGKILL** the process (**often exit 137**) with **no** JavaScript stack — easy to confuse with “random” CI failures.

**Practical rule:** On **~7 GB** hosts, **6144 MB old-space is already aggressive**; the fix for **host OOM** is usually **larger CodeBuild** or **smaller webpack/SSG work** (Phase 4), not **8192 MB heap**.

### 5.2 CodeBuild compute vs financial-mfe build

| `computeType` (Linux) | Approx. RAM | When to use for this MFE |
|------------------------|-------------|---------------------------|
| `BUILD_GENERAL1_MEDIUM` | ~7 GB | Default; works with **Phase 4** + **6144** old-space if graph stays bounded |
| `BUILD_GENERAL1_LARGE` | ~15 GB | Prefer when logs show **SIGKILL / 137** during **`next build`** / “Generating static pages” **without** a V8 “Reached heap limit” message |

**Do not** assume upgrading heap alone fixes **137** — that pattern is **total RSS vs cgroup**, not only V8 old-space.

### 5.3 Repo integration: `buildspec.yml` and financial image

Monorepo root **`buildspec.yml`** builds **seven** images sequentially; **financial-mfe** is one `docker build` step:

- **Context** is **repository root** (`.`): required for `COPY packages/shared`, `COPY packages/financial-mfe`, etc. (`Dockerfile.prod` comments).
- **`DOCKER_BUILD_ARGS`** passes **`NEXT_PUBLIC_*`** URLs and **`NEXT_PUBLIC_API_BASE_URL`** into the builder so Next can **bake** public config (same pattern as other MFEs).
- **`CODEBUILD_BUILD_ID`** is passed as **`--build-arg`** for traceability in **`Dockerfile.prod`** (optional logging/debug).

**Optional diagnostics:** append to the financial line (or temporarily to **`DOCKER_BUILD_ARGS`**):

```bash
--build-arg NEXT_BUILD_INSTRUMENT=1
```

See comment in **`buildspec.yml`** near the financial-mfe `docker build` step. Revert after debugging — extra logging is not needed every pipeline run.

**Related docs:** `infra/CODEBUILD_TRIGGERS.md` (avoid duplicate builds), `infra/README.md` / Parameter Store for **`NEXT_PUBLIC_*`**.

### 5.4 Builder environment reference (Docker / CodeBuild)

Values below are set in **`packages/financial-mfe/Dockerfile.prod`** unless noted.

| Variable / flag | Role |
|-----------------|------|
| `NODE_OPTIONS=--max-old-space-size=6144` | V8 **old generation** cap; must leave headroom for **non-heap RSS** |
| `UV_THREADPOOL_SIZE=2` | Slightly smaller libuv pool (marginal savings) |
| `CI=true` | Next/tooling CI behavior |
| `FINANCIAL_ENFORCE_MIDDLEWARE_AUTH=0` | **Builder only** — no JWT enforcement during `next build` |
| `NEXT_BUILD_INSTRUMENT=1` | Enables webpack **`done`** memory log + `instrumentation` hook path |
| `ARG NEXT_BUILD_INSTRUMENT` / `ENV` | **`docker build --build-arg NEXT_BUILD_INSTRUMENT=1`** from CodeBuild or local |
| `CODEBUILD_BUILD_ID` | Passed from CodeBuild for correlation in logs / image labels |

### 5.5 Failure modes & triage (order matters)

| Observation | First check | Likely next step |
|-------------|-------------|------------------|
| **`FATAL ERROR: Reached heap limit`** + GC near limit | `package.json` **`build`** must be plain **`npx next build`**; Dockerfile **`ENV NODE_OPTIONS`** visible in builder | Reduce graph (Phase 4) or **LARGE** if host allows **and** V8 truly needs more |
| **Exit 137 / SIGKILL**, **no** JS heap message | **Host/cgroup OOM** | **LARGE** CodeBuild; do **not** only raise heap to 8192 on MEDIUM |
| Failure **after** `[financial-mfe webpack:done]` | Compile finished; pressure during **SSG / trace** | **`staticGenerationMaxConcurrency`** / route splits; consider LARGE |
| Failure **before** webpack done line | **Compile** phase heavy | **`modularizeImports`**, shared imports, LARGE |
| **Intermittent** | Thermal / noisy neighbor / cache | One clean rebuild with **`NEXT_BUILD_INSTRUMENT=1`**; compare line position in CloudWatch |

### 5.6 Security & log hygiene

| Topic | Guidance |
|-------|----------|
| **Secrets** | Do not print **tokens**, **cookies**, or **Parameter Store** values in **`docker build`** logs. **`NEXT_PUBLIC_*`** are public by design — still avoid leaking internal URLs in public artifacts if policy requires. |
| **`FINANCIAL_ENFORCE_MIDDLEWARE_AUTH`** | **Boolean policy flag**, not a credential. **0** in builder, **1** in runner (`Dockerfile.prod`). |
| **Debug builds** | **`NEXT_BUILD_INSTRUMENT=1`** is for **short investigations**; turn off in steady-state CI to reduce noise. |

### 5.7 Verification checklist (Phase 5)

| # | Check | How |
|---|--------|-----|
| 1 | CodeBuild compute matches symptom class | **MEDIUM** for normal; **LARGE** if **137** without V8 heap error |
| 2 | Financial image built from **repo root** | **`buildspec.yml`** uses `docker build ... -f packages/financial-mfe/Dockerfile.prod ... .` |
| 3 | **`NEXT_PUBLIC_*`** passed when required | **`DOCKER_BUILD_ARGS`** in **`buildspec.yml`** includes financial URLs + API base |
| 4 | Builder heap not overridden | **`package.json`** build script has **no** inline `NODE_OPTIONS` (Phase 4 §4.6) |
| 5 | Optional instrument | **`--build-arg NEXT_BUILD_INSTRUMENT=1`** → log contains **`[financial-mfe webpack:done]`** |
| 6 | No duplicate builds | Follow **`infra/CODEBUILD_TRIGGERS.md`** (one push → one pipeline) |

---

## Phase 6 — Summary, recommendations & verification (complete)

Phase 6 **closes the loop**: what the six phases **delivered**, how **app**, **Docker**, and **CodeBuild** fit together, and a **single** pre-merge / pre-release checklist. Use **§6.8** if you need “which phase answers my question?”

### 6.1 Executive summary (read this first)

| Question | Answer (financial-mfe) |
|----------|-------------------------|
| What was failing? | **`next build`** OOM / **ELIFECYCLE** during **compile + “Generating static pages”** on **~7 GB** class CI. |
| Root cause class? | **Large webpack/RSC graph + V8 heap** (**Phase 3** hypotheses **F** + **G**), not “five API calls” or thousands of SSG routes. |
| What fixed it? | **Smaller graph** (lucide **`modularizeImports`**, Next **memory** flags), **serialized SSG**, **correct `NODE_OPTIONS` in Docker**, **no middleware auth during build** (**Phase 4**). |
| What if CI still kills the process? | **Infra** (**Phase 5**): **LARGE** when **137** without V8 stack; don’t only raise heap on MEDIUM. |

### 6.2 End-to-end map (phases 1 → 6)

| Phase | Outcome you can point to |
|-------|---------------------------|
| **1** | List of **heavy routes** (`analyze:routes`) + confirmation **no** build-time API storm |
| **2** | Flags + **`NEXT_BUILD_INSTRUMENT`** for **where** memory spikes (compile vs SSG) |
| **3** | **Classification** (F/G vs A/B) + **per-area** notes — why “5 static pages” ≠ small heap |
| **4** | **Concrete code/Docker** changes + **§4.6** verification |
| **5** | **CodeBuild** RAM model + **`buildspec.yml`** + **§5.7** infra verification |
| **6** | This section — **closure**, **matrix**, **master checklist** |

### 6.3 Consolidated impact (what we reduced or controlled)

| Lever | Effect |
|-------|--------|
| **`modularizeImports` for `lucide-react`** | Smaller **webpack** resolve surface → less compile + SSG pressure |
| **`experimental.webpackMemoryOptimizations`** | Next 15 **compile-phase** RSS tuning |
| **`staticGenerationMaxConcurrency: 1`** + **`experimental.cpus: 1`** | Lower **peak** during **“Generating static pages”** |
| **`staticPageGenerationTimeout: 300`** | Fewer **false timeouts** on slow, memory-bound CI (does not shrink heap) |
| **Plain `npx next build` + Dockerfile `NODE_OPTIONS=6144`** | **Predictable** V8 cap in CI (no script override) |
| **`NEXT_PHASE` + builder `FINANCIAL_ENFORCE_MIDDLEWARE_AUTH=0`** | No **auth redirect / JWT work** during **`next build`** |
| **Optional `NEXT_BUILD_INSTRUMENT=1`** | **`[financial-mfe webpack:done]`** line for log correlation |

### 6.4 Static vs dynamic — recommendation matrix (financial MFE)

| Surface | Recommendation | Rationale |
|---------|------------------|-----------|
| Financial **dashboards**, settings, reports | **Dynamic** (root **`force-dynamic`**) | Internal ERP — **no** public SEO requirement |
| **Root `/`** or thin entry routes | **Dynamic** | Redirect / shell handoff — not marketing landing pages |
| **`not-found` / error** | Keep **minimal**; framework defaults | Avoid extra SSG surface unless product needs it |
| Hypothetical **public marketing** site in same app | **ISR** or **SSG** only with **explicit** SEO/product need | Would **change** build profile — **not** current scope |

**Do not** add **`generateStaticParams`** with large lists for internal tools — it **increases** build-time work without business value here.

### 6.5 Master verification checklist (local → Docker → CI)

Use this before merging a change that touches **Next config**, **Dockerfile**, **middleware**, or **heavy pages**.

| # | Gate | Command / check |
|---|------|-----------------|
| 1 | **Local build** | From **`packages/financial-mfe`**: `pnpm run build` (set **`NODE_OPTIONS=--max-old-space-size=6144`** if matching CI). |
| 2 | **Route weight** | `pnpm run analyze:routes` — largest **`page.tsx`** files are **expected** (e.g. chart-of-accounts). |
| 3 | **Config invariants** | **`next.config.js`**: **`modularizeImports`**, **`staticGenerationMaxConcurrency: 1`**, **`cpus: 1`**, **`webpackMemoryOptimizations`**. |
| 4 | **Build script** | **`package.json`**: **`"build": "npx next build"`** — **no** `NODE_OPTIONS=` prefix on the script. |
| 5 | **Docker image** | From **monorepo root**: `docker build -f packages/financial-mfe/Dockerfile.prod … .` with required **`--build-arg NEXT_PUBLIC_*`** (see **`buildspec.yml`**). |
| 6 | **CodeBuild sizing** | **MEDIUM** OK for green builds; if **137** / no JS stack → **LARGE** (**Phase 5**). |
| 7 | **CloudWatch** (optional debug) | With **`NEXT_BUILD_INSTRUMENT=1`**, confirm **`[financial-mfe webpack:done]`** once; compare failure line **before/after** that log. |

**Duplicate builds:** follow **`infra/CODEBUILD_TRIGGERS.md`** so one push does not spawn overlapping CodeBuild runs.

### 6.6 Long-term roadmap (if memory pressure returns)

1. **Split** the largest **`page.tsx`** files (see **`analyze:routes`**) into **components + hooks** — smaller **compile units**.
2. **Audit** **`@etelios/shared`** imports — prefer **named** imports; avoid **`import *`** from wide barrels where possible.
3. After **Next major** upgrades, re-run **`build:debug-memory`** once and compare **Phase 3** classification (framework changes can shift **F** vs **G**).
4. Prefer **larger CodeBuild** or **graph reduction** before pushing **heap > 6144** on **MEDIUM**.

### 6.7 Commands reference

| Script | Use |
|--------|-----|
| `pnpm run build` | Production **`next build`** |
| `pnpm run analyze:routes` | Rank **`app/**/page.tsx`** by file size |
| `pnpm run build:debug-memory` | **`--experimental-debug-memory-usage`** |
| `pnpm run build:debug-prerender` | **`--debug-prerender`** (non-production diagnostics) |
| `pnpm run build:instrument` | **`NEXT_BUILD_INSTRUMENT=1`** + **`next build`** |

### 6.8 Document map (quick navigation)

| I need to… | Go to |
|------------|--------|
| See **which pages** are largest | **Phase 1**, `analyze:routes` |
| **Instrument** a build | **Phase 2**, **`NEXT_BUILD_INSTRUMENT`**, **`build:debug-memory`** |
| Understand **why OOM** (not “5 pages”) | **Phase 3** |
| See **exact code/Docker** fixes | **Phase 4**, especially **§4.2** |
| **CodeBuild / Docker / 137** vs heap | **Phase 5** |
| **Pre-release checklist** | **Phase 6 §6.5** (this phase) |

---

*Phases 1–6 documented for the financial-mfe build-memory workstream.*

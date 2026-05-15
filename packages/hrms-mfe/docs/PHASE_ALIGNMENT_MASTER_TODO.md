# Four-phase architecture — master alignment checklist

This document maps your **phase template** to **this repository** and defines what “100% complete” means for **`packages/hrms-mfe`**.

**Monorepo-wide “100%” (every package end — shell, all MFes, shared):**  
[`docs/ARCHITECTURE_PHASES_MONOREPO_100_COMPLETION.md`](../../../docs/ARCHITECTURE_PHASES_MONOREPO_100_COMPLETION.md)  
(path from repo root: `docs/ARCHITECTURE_PHASES_MONOREPO_100_COMPLETION.md`)

Other apps (`inventory-mfe`, `crm-mfe`, `shell`, …) use the **same principles**; their detailed checklists can be added beside this file **per package** as you roll the playbook out.

---

## How to read “100%” (important)

| Template assumption | Reality in this monorepo |
|---------------------|-------------------------|
| One `src/` tree containing **orders, inventory, optical, hrms, crm** | Those domains are **split across packages** (`inventory-mfe`, `crm-mfe`, `hrms-mfe`, …). **`hrms-mfe` is HRMS-only.** |
| `modules/auth/` inside the MFE | **Auth, tenant, and permission context** live in **`@etelios/shared`** and **`shell`** — do **not** duplicate a full auth module inside `hrms-mfe`. |
| CRA → Vite | **Not applicable.** `hrms-mfe` is **Next.js** — do **not** run a Vite migration unless product drops Next. |

**Definition of “100%” for `hrms-mfe`:** all **applicable** template items for this package are done (Phase 1 layout + facades, Phase 2 reads in `core/api` + React Query where agreed, Phase 3 services for extracted logic, Phase 4 agreed perf passes). Items marked **N/A** do not block completion.

---

## Monorepo quick map (where template folders “live”)

| Template area | Package(s) |
|----------------|-------------|
| **hrms** | `packages/hrms-mfe` |
| **inventory** (and related) | `packages/inventory-mfe` |
| **crm** | `packages/crm-mfe` |
| **sales** | `packages/sales-mfe` |
| **financial** | `packages/financial-mfe` |
| **admin** | `packages/admin-mfe` |
| **shell / auth entry** | `packages/shell` + `packages/shared` |
| **orders / optical** | No dedicated `orders-mfe` / `optical-mfe` in this workspace; treat as **product-specific** or folded into domain MFes above. |

---

## PHASE 1 — Restructure (no logic change)

### Goals (template)

Move to `src/core`, `src/config`, `src/hooks`, `src/modules/...`, `src/shared`, `src/components`, `src/utils`, `src/constants`; fix imports; **do not** change behavior; app compiles.

### `packages/hrms-mfe` — status

| Task | Status | Notes |
|------|--------|--------|
| `src/app/` App Router (routing) | **Done** | Next.js requires `app/` under `src/` for this setup. |
| `src/core/api/` | **Done** | Central GET fetchers + mutations helpers where migrated. |
| `src/core/hooks/` | **Done** | Payroll and other bundle hooks live here. |
| `src/hooks/` | **Done** | e.g. `useEmployeesList`, `useStoresList`, … |
| `src/components/` | **Done** | |
| `src/modules/hrms/` (+ `services/`) | **Done** | HRMS module boundary; not “all domains” in one folder. |
| `src/config/` | **Done (facade)** | Re-exports from `lib/api-config` — acceptable “no logic move” pattern. |
| `src/utils/` | **Done (facade)** | Re-exports from `lib/api-utils`. |
| `src/constants/` | **Done** | Query defaults, etc. |
| `src/shared/` | **Done** | Package-local barrel. |
| `src/lib/` legacy | **Partial** | Intentional staging area; shrink over time by moving callers to `@/core/api` / `@/modules/hrms`. |
| `src/features/` | **Partial** | e.g. `features/dashboard/` — **optional** later fold into `modules/hrms` or keep as feature slices. |
| `src/pages/` | **Verify** | If unused, remove in a dedicated PR; if used by MF, keep. |
| `modules/orders`, `inventory`, `optical`, `crm` **inside hrms-mfe** | **N/A** | Wrong package; see monorepo map. |
| `modules/auth` **inside hrms-mfe** | **N/A** | Use `@etelios/shared` + `shell`. |

### Phase 1 — remaining / optional tasks

- [ ] **P1-O1:** Document or merge `src/features/*` into `src/modules/hrms/*` (only if you want one mental model; not required for correctness).
- [ ] **P1-O2:** Audit `src/pages/` — delete or migrate if dead.
- [ ] **P1-O3:** Update any **external docs** that still say `packages/hrms-mfe/app/` → **`packages/hrms-mfe/src/app/`**.

### Phase 1 — risks

- Moving large folders without running **`pnpm exec tsc --noEmit -p packages/hrms-mfe/tsconfig.json`** and **`pnpm run build`** in `hrms-mfe` risks broken `@/` imports.
- Stale **`.next`** types after path moves — delete `.next` once if TypeScript points at old paths.

### Phase 1 — verify

```bash
pnpm exec tsc --noEmit -p packages/hrms-mfe/tsconfig.json
cd packages/hrms-mfe && pnpm run build
```

---

## PHASE 2 — State management (React Query + global state)

### Goals (template)

React Query for API data; Zustand or RTK for global state; central API layer; replace `useEffect`+fetch with React Query where appropriate; **no UI or API contract change**.

### `packages/hrms-mfe` — done

- [x] **QueryProvider** with defaults from `@/constants` (stale/gc, refetch policy).
- [x] **`src/core/api/`** — many `fetch*` readers + **`coreQueryKeys`**.
- [x] **No `apiClient.get` in `src/app/**/*.tsx`** for reads (verified); reads go through `core/api` + `useQuery` / hooks.
- [x] **Examples:** payroll dashboard page, multiple HR/payroll/benefits list pages using `useQuery`, shared list hooks.
- [x] **Global auth/user/tenant/permissions:** **`@etelios/shared`** (Zustand/RTK **not required** inside `hrms-mfe` if shared already owns stores).

### Phase 2 — backlog (incremental)

Priority is **mutations + legacy services**, without changing URLs or payloads.

- [ ] **P2-B1:** `src/lib/services/payroll-api.ts` — move remaining **non-dashboard** calls into `src/core/api/*` + **`useMutation`** / invalidation where those screens are touched.
- [ ] **P2-B2:** `src/lib/services/payroll-workflow-api.ts` — same pattern.
- [ ] **P2-B3:** `src/lib/services/financial-api.ts` — same pattern.
- [ ] **P2-B4:** `src/lib/services/onboarding-api.ts` — start with **`uploadDocument`** + highest-traffic reads; avoid big-bang.
- [ ] **P2-B5:** **`src/app/**`** — many **`apiClient.post|put|patch|delete`** calls remain (roster, compliance, transfers, settings, payroll mutations, etc.). For each route: add **`core/api/*Mutation*.ts`** (thin wrapper) + **`useMutation`** + **`invalidateQueries`**; **no UI change**.
- [ ] **P2-B6:** **Permission matrix** — `core/api/permissionMatrixApi.ts` is centralized; optional: swap **`useEffect`** loads on settings / employee detail to **`useQuery`** using `coreQueryKeys.permission*` (behavior must match, including ETag / 412 flows).
- [ ] **P2-B7 (optional):** If product wants **local** client-only global state not in shared, introduce **Zustand** in `hrms-mfe` under `src/core/store/` — otherwise **document “deferred / not needed”**.

### Phase 2 — inventory (current signals)

| Signal | Approx. state |
|--------|----------------|
| `src/lib/services/*.ts` | **4** files (`payroll-api`, `payroll-workflow-api`, `financial-api`, `onboarding-api`). |
| `useQuery(` in `src/app/**/*.tsx` | **~15** files (many routes still use `useEffect` + `core/api` fetchers or legacy paths). |
| `useEffect(` in `src/app/**/*.tsx` | **~90+** files (not all are data-fetch; audit per file). |

### Phase 2 — risks

- Refetch loops if `queryKey` omits stable params.
- Missing **`invalidateQueries`** after mutations → stale UI (behavior change users notice).

### Phase 2 — verify

```bash
rg "apiClient\\.(get|post|put|patch|delete)" packages/hrms-mfe/src/app --glob "*.tsx"
rg "apiClient\\." packages/hrms-mfe/src/lib/services
```

---

## PHASE 3 — Separate business logic

### Goals (template)

`modules/<domain>/services/` — calculations, validations, transformations; components mostly UI.

### `packages/hrms-mfe` — done (examples)

- [x] `src/modules/hrms/services/accessTokenValidation.ts`
- [x] `src/modules/hrms/services/employeeOptionsMapper.ts`
- [x] `src/modules/hrms/services/hrFilterOptionsMapper.ts`

### Phase 3 — backlog

- [ ] **P3-B1:** Large employee / permission / onboarding pages — extract **pure** mappers + validators into `src/modules/hrms/services/` (or `services/<subdomain>/`).
- [ ] **P3-B2:** Payroll / compliance / roster pages — extract **domain calculations** (not JSX) when editing those files.
- [ ] **P3-B3:** Add **unit tests** next to new services for non-trivial transforms (optional but recommended).

### Phase 3 — risks

- Over-abstracting one-off UI glue into “services” hurts readability — extract when logic is reused or hard to test inline.

---

## PHASE 4 — Performance

### Goals (template)

Lazy routes, `React.memo`, fewer re-renders, loading + caching; **no UX break / flicker**.

### `packages/hrms-mfe` — done

- [x] **`/performance/me`** — Recharts via **`next/dynamic`** (`ssr: false`) + skeleton.
- [x] **Dashboard** — `HrManagementModulesGrid` memoized.
- [x] **Onboarding steps** — some `next/dynamic` usage present.

### Phase 4 — backlog

- [ ] **P4-B1:** Identify other **Recharts / heavy chart** routes → same **`next/dynamic`** + skeleton pattern.
- [ ] **P4-B2:** Large **data tables** — memo row components / stable columns where profiling shows benefit.
- [ ] **P4-B3:** Add **`loading.tsx`** only where UX already expects a spinner (avoid new flicker).
- [ ] **P4-B4:** Align **React Query** `staleTime` per domain for read-heavy dashboards (after Phase 2 consolidation).

### Phase 4 — risks

- Dynamic import of the **wrong** default export → runtime blank panel.
- Aggressive memo without profiling → complexity for no gain.

---

## Roll-up: honest completion vs template

| Phase | Template “strict” match in one repo | **`hrms-mfe` applicable completion** |
|-------|--------------------------------------|--------------------------------------|
| 1 | All domains under `src/modules/*` | **~95%** (facades + `lib/` staging + optional `features/`). |
| 2 | Every API via RQ + local global store | **~55–65%** (reads strong; mutations + legacy services remain). |
| 3 | All logic out of components | **~15–25%** (started; most work per-route). |
| 4 | All heavy routes lazy + memo everywhere | **~20–30%** (pattern proven; not rolled out everywhere). |

---

## Suggested execution order (next 2–4 weeks)

1. **P2-B5** — Pick **one vertical** (e.g. roster **or** compliance **or** transfers): mutations → `core/api` + `useMutation` + invalidation.
2. **P2-B1–B4** — Shrink **`lib/services`** in the same vertical to avoid duplication.
3. **P3-B1** — Extract transforms touched in step 1–2.
4. **P4-B1** — Dynamic-import the heaviest chart in that vertical.

Repeat per vertical until backlog is empty.

---

## Single-command smoke (after any batch)

```bash
pnpm exec tsc --noEmit -p packages/hrms-mfe/tsconfig.json
cd packages/hrms-mfe && pnpm run lint && pnpm run build
```

---

## Related docs

- **[`ARCHITECTURE_PHASES_MONOREPO_100_COMPLETION.md`](../../../docs/ARCHITECTURE_PHASES_MONOREPO_100_COMPLETION.md)** — monorepo matrix + pilot progress (e.g. **admin-mfe**).
- **`ARCHITECTURE_PHASES.md`** — shorter HRMS status + verification commands; keep in sync when you close checklist items.

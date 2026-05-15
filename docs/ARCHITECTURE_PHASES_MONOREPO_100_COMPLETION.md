# Architecture phases — **100% monorepo completion**

Your criterion: **100% is achieved only when the phase playbook is implemented across every relevant “end” of the codebase** — not only `hrms-mfe`.

This document is the **canonical alignment spec** for monorepo-wide architecture work: **package layout**, **roll-up status**, **verification commands**, and **how to keep the doc truthful** when code changes.

**100% completion** = every row in **§4 Roll-up matrix** is **Done** (or explicitly **N/A** with rationale), *and* this file’s **§2.1** / **§3** tables match the repo.

**Terminology — “aligned” vs “100% complete”:** **Aligned with this document** (day-to-day) means: **§2.1** / **§3** inventory matches the repo, **§4.1** monorepo quality gate is **Done**, **`pnpm run verify`** succeeds (**§5**), and **§8** / **§9** governance is followed when you ship. **“100% completion”** (previous sentence) is the **stricter** bar — **all §4 phase columns** **Done** or **N/A** — and is **not** implied by **`verify`** alone.

**Practical “all green” gate (before merge or release):** run **`pnpm run verify`** at the repo root ([`package.json`](../package.json)) — it executes **§5** in order: **`type-check:packages`**, **`lint`**, **`build:prod`**. Passing **`verify`** confirms types, ESLint **errors** (not warnings), and production builds for the current tree; it **does** satisfy **§4.1**; it does **not** by itself mean every **§4** phase cell is **Done**. **Gate red / green** (CI shorthand) is spelled out in **§5.1**.

---

## 1. What is an “end”?

| End | Packages | Meaning |
|-----|----------|--------|
| **Host shell** | `packages/shell` | Login, layout, federation host, cross-MFE navigation. |
| **Domain MFes** | `hrms-mfe`, `crm-mfe`, `sales-mfe`, `inventory-mfe`, `financial-mfe`, `admin-mfe` | Each deployable Next app with its own `app/` (or `src/app/`), API usage, and UI. |
| **Shared library** | `packages/shared` (`@etelios/shared`) | Auth client, stores, hooks, RBAC helpers, UI primitives — consumed by all apps. |
| **Root automation** | `turbo`, root `package.json`, `scripts/` | **`pnpm run verify`** (typecheck + lint + `build:prod`) and per-task scripts must pass for the **matrix** you declare “done”. |

---

## 2. Phase template vs package type

The original template assumes **one** large `src/` app. Here we use **the same rules**, adapted:

| Phase | Next.js MFE (`*-mfe`, `shell`) | `@etelios/shared` (library) |
|-------|-------------------------------|-----------------------------|
| **1 Restructure** | Prefer `src/app`, `src/components`, `src/lib` → optional `src/core`, `src/modules/<domain>`; fix imports; no behavior change. *Apps without `src/` today may stay flat until migrated.* | Prefer clear `src/services`, `src/stores`, `src/hooks`, `src/lib` boundaries; stable `package.json` exports. |
| **2 State** | React Query for server state; mutations with invalidation; **do not** duplicate auth store if shared already owns it. | Document/cache patterns around `apiClient`; optional small query helpers **only if** you add RQ to apps that import them. |
| **3 Business logic** | `modules/<domain>/services` or `lib/services` + pure functions tested where heavy. | Pure RBAC/auth/utils in dedicated modules; no UI. |
| **4 Performance** | `next/dynamic`, `React.memo`, segment `loading.tsx`, sensible query `staleTime`. | Tree-shakable exports; avoid heavy side effects in barrel files. |

**CRA → Vite:** **N/A** for all current packages (Next + library).

### 2.1 Canonical Phase 2 layout (React Query + centralized reads)

**Rule:** New pilot work in **flat** Next apps (`shell`, `*-mfe` without `src/`) should follow the **same paths** so reviewers do not hunt for one-off patterns. **`hrms-mfe`** already uses the same *ideas* under `src/` (see table).

| Package | `package.json`: `@tanstack/react-query` | Query time defaults | `QueryProvider` | Central reads / keys | Pilot hooks / routes (non-exhaustive) |
|---------|-------------------------------------------|----------------------|-----------------|-------------------------|----------------------------------------|
| **shell** | Yes | `constants/queryDefaults.ts` (+ **`QUERY_STALE_TIME_TENANT_ADMIN_DASHBOARD_MS`**, **`QUERY_STALE_TIME_PAYROLL_DEDUCTIONS_MS`**, **`QUERY_REFETCH_INTERVAL_PAYROLL_DEDUCTIONS_MS`**) | `app/providers/QueryProvider.tsx` | `core/api/queryKeys.ts`, `shellProfileReadsApi.ts`, `shellAuthFormsApi.ts`, `shellApiDevProbeApi.ts`, `shellTenantWidgetConfigReadsApi.ts`, `tenantDashboard*`, `shellStoreDashboard*`, `shellDocuments*`, `shellAdminCompanies*`, **`shellAdminTenants{Reads,Mutations}Api`**, **`shellUsersMutationsApi`**, **`shellAdminModulesAssignMutationsApi`**, **`shellPayrollDeductions{Model,ReadsApi}`**, `shellPermissions*`, `shellNotificationInboxReadsApi.ts`, `shellNotificationInboxWritesApi.ts`, `shellWorkforceTasksReadsApi.ts`, **`shellUniversalSearch{Model,ReadsApi}`** | `useShellAuthMeProfile` → **`/profile`**, **`/dashboard`** (conditional hydrate); `useTenantAdminDashboard`, `useShellStoreDashboard`, `useShellDocumentsList`, admin companies / permissions hooks; **`useTenantManagement`** (admin tenants + users + module assign/remove); **`useShellPayrollDeductionsQuery`** → **`RealTimeDeductions`**; **`UserManagement`** / **`ModuleManagement`** via those hooks + **`useMutation`**; `useShellNotificationInboxQuery` + inbox **mutations**; `useShellWorkforceTasksQuery`; **`useShellUniversalSearchQuery`** → **`AdminNavbar`**; `useShellTenantWidgetConfigQuery` → **`useWidgetConfig`**; `useShellApiTesterMutation` → **`/api-tester`**; **`shellAuthFormsApi`** → **`LoginForm`**, **`RoleBasedLogin`**, **`/register`**, **`/auth/change-password`**; other dashboard **`useQuery`** inline |
| **admin-mfe** | Yes | `constants/queryDefaults.ts` | `app/providers/QueryProvider.tsx` | `core/api/*` | `hooks/useAdminReads`, `hooks/useTenants`, … |
| **crm-mfe** | Yes | `constants/queryDefaults.ts` | `app/providers/QueryProvider.tsx` (root `app/layout.tsx`) | `core/api/*` | Customers, contacts, mutations (see §8) |
| **sales-mfe** | Yes | `constants/queryDefaults.ts` | `app/providers/QueryProvider.tsx` | `core/api/*` | Territories list + delete |
| **inventory-mfe** | Yes | `constants/queryDefaults.ts` | `app/providers/QueryProvider.tsx` (wired in `components/InventoryClientLayout.tsx`) | `core/api/*` | Main `/inventory` list + delete |
| **financial-mfe** | Yes | `constants/queryDefaults.ts` | `app/providers/QueryProvider.tsx` (root `app/layout.tsx`) | `core/api/*` | Employee `/expenses` |
| **hrms-mfe** | Yes | `src/constants/index.ts` (`QUERY_STALE_TIME_MS`, `QUERY_GC_TIME_MS`) | `src/app/providers/QueryProvider.tsx` | `src/core/api/queryKeys.ts` + domain APIs under `src/core/` / modules | Broadest app coverage; not required to mirror `core/api` at package root |
| **shared** | N/A (library) | N/A | N/A | `apiClient`, stores | Consumed by apps; no app-level `QueryProvider` here |

**Query key convention (recommended):** `[<area>, <domain>, ...]` where `<area>` is `shell`, `crm`, `sales`, `inventory`, `financial`, `admin`, or `hrms`-style keys already in `hrms-mfe` — **stay consistent within each package**.

**Lint scripts (aligned repo-wide):** Each shipping Next app and **`@etelios/shared`** use **`pnpm run lint` → `eslint .`** (flat `eslint.config.mjs`), **not** deprecated `next lint` (apps only; shared is a library). On `**/*.{ts,tsx}` the apps share a pragmatic **`@typescript-eslint/no-explicit-any`: `warn`** (shared uses the same rule on `src/**`); **`pnpm run lint` exits 0** while many **warnings** (unused imports, legacy `any`, etc.) may remain until vertical cleanups. **Shared** ignores **`tailwind.config.base.js`** (CJS).

---

## 3. Package roots — layout inventory (high level)

| Package | Top-level app code | Phase 2 artifacts (see §2.1) |
|---------|-------------------|-------------------------------|
| **shell** | `app/`, `components/`, `lib/`, `hooks/`, `widgets/`, `constants/`, `core/api/` | `QueryProvider` in root `app/layout.tsx`; **Phase 2:** **`AdminNavbar`** **`useShellUniversalSearchQuery`**; **`useTenantManagement`** + **`UserManagement`** / **`ModuleManagement`**; **`RealTimeDeductions`** + **`useShellPayrollDeductionsQuery`**; **Phase 3:** **`lib/shell-auth-me-proxy.ts`** (**`GET /api/auth/me`**); **`lib/shell-bff-json-relay.ts`** for identical two-candidate **GET** JSON relays (**`reports`**, **`analytics`**, **`audit`**, **`admin/{activities,analytics,backup,companies,audit,modules}`**); **Phase 4:** segment **`loading.tsx`**, **`next/dynamic`** on **`/dashboard`** + **`/tenant-admin`** **`AdminLayout`**, tenant-admin **RQ** stale tuning; pilots: profile, tenant-admin, **store-dashboard**, **documents**, **admin/companies**, **admin/permissions**, **notification inbox**, **Today tasks widget**, dashboard (`useQuery`) |
| **hrms-mfe** | `src/app/`, `src/core/`, `src/modules/hrms/`, … | **Furthest along** on Phases 1–2; `QueryProvider` + `src/core/api`; see [`PHASE_ALIGNMENT_MASTER_TODO.md`](../packages/hrms-mfe/docs/PHASE_ALIGNMENT_MASTER_TODO.md) |
| **crm-mfe** | `app/`, `components/`, `lib/`, legacy `pages/` | `QueryProvider` in layout; `core/api` pilots |
| **sales-mfe** | `app/`, `components/`, `lib/`, legacy `pages/` | Same |
| **inventory-mfe** | Same | `QueryProvider` in `InventoryClientLayout` |
| **financial-mfe** | Same | `QueryProvider` in root layout |
| **admin-mfe** | Same + `hooks/`, `config/` | `QueryProvider` in layout |
| **shared** | `src/*` only | No RQ; source of auth + API client + stores; **`eslint.config.mjs`** + **`lint`** (included in root `turbo run lint`); **`pnpm run test`** (**`vitest`**, `src/lib/*.test.ts`) for permission / RBAC / error-classifier / tenant helpers; see [`packages/shared/docs/API_CLIENT_AND_INVALIDATION.md`](../packages/shared/docs/API_CLIENT_AND_INVALIDATION.md), [`EXPORTS_AND_PUBLIC_API.md`](../packages/shared/docs/EXPORTS_AND_PUBLIC_API.md) |

---

## 4. Roll-up matrix — “100%” checklist per package

Use this as the **definition of done** for monorepo-wide architecture work.

Legend: **Done** | **Partial** | **Not started** | **N/A**

**Note:** **Phase 2 “Partial”** here means *pilot routes / APIs use RQ + centralized fetchers + query keys; most other routes may still use raw `fetch` / `useEffect`.* It does **not** mean the whole app is migrated. **§4.1** tracks **`pnpm run verify`** / **§5** (types + lint errors + prod build) — **orthogonal** to these phase cells.

| Package | Phase 1 (structure + imports) | Phase 2 (RQ / central API / mutations) | Phase 3 (logic out of UI) | Phase 4 (lazy / memo / caching) |
|---------|----------------------------|----------------------------------------|---------------------------|----------------------------------|
| **shared** | **Done** — `src/` + **`package.json` `exports`** audited ([`EXPORTS_AND_PUBLIC_API.md`](../packages/shared/docs/EXPORTS_AND_PUBLIC_API.md)); root barrel **mitigated** via subpaths; **narrowing** deferred to **semver-major** (same doc) | **Done** — library **N/A** for in-package RQ; **`API_CLIENT_AND_INVALIDATION.md`** + **§9** process when shared surfaces affect app caches | **Done** — **`src/lib`** UI-free; **Vitest** on **`permissions`**, **`rbac`**, **`api-error-classifier`**, **`tenant-resolver`** (`packages/shared`: **`pnpm run test`**) | **Done** — import / barrel guidance + tests (same docs + **`pnpm run test`**) |
| **shell** | **N/A** — canonical **flat** layout **`app/` + `core/api` + `hooks/` + `widgets/`**; **no `src/app` migration** planned (**§10.2** freeze). | **Done** — every **`app/**`** page, **`components/`**, **`hooks/`**, and **`widgets/`** server-state **`fetch`** goes through **`@tanstack/react-query`** + **`core/api`** + **`shellQueryKeys`** + invalidation (**`useTenantManagement`**, **`UserManagement`**, **`ModuleManagement`**, **`RealTimeDeductions`**, prior pilots); **out of scope for this cell:** **`lib/auth-service`**, **`lib/microservice-registry`**, **`lib/api-client`** (transport / probes) and **BFF** **`app/api/*`** (server-side **`fetch`** by design); **ESLint:** zero **errors** (`eslint . --quiet`); **`pnpm run lint`** passes (warnings per §2.1 / §5) | **Partial** — **`GET /api/auth/me`** + nine simple **GET** JSON relays → **`lib/`**; most other **`app/api/*`** handlers still inline | **Done** — segment **`loading.tsx`**; **`next/dynamic`** on **`/dashboard`** heavy panels + **`/tenant-admin`** **`AdminLayout`**; tenant-admin dashboard **RQ** stale tuning + defaults elsewhere |
| **hrms-mfe** | **~Done** — `src/app` + `src/core` + modules per checklist; optional **`src/lib`** / **`src/features`** shrink remains ([`PHASE_ALIGNMENT_MASTER_TODO.md`](../packages/hrms-mfe/docs/PHASE_ALIGNMENT_MASTER_TODO.md)) | **Partial** — reads strong; many `apiClient` mutations in `app` + `lib/services` | **Started** | **Started** |
| **crm-mfe** | **N/A** — canonical **flat** **`app/`** + **`core/api`** + **`hooks/`**; **no `src/app` migration** (same program as **shell** Phase 1). | **Partial** — `QueryProvider`, `core/api` (`/customers`, `/contacts`, mutations) | Not started | Not started |
| **sales-mfe** | **N/A** — canonical **flat** **`app/`** + **`core/api`** + **`hooks/`**; **no `src/app` migration**. | **Partial** — `QueryProvider`, `core/api` territories list + delete mutation (`/sales/territories`) | Not started | Not started |
| **inventory-mfe** | **N/A** — canonical **flat** **`app/`** + **`core/api`** + **`hooks/`**; **no `src/app` migration**. | **Partial** — `QueryProvider`, `core/api` items list + delete mutation, `hooks/useInventoryItemsList` + `useInventoryItemMutations`; main `/inventory` page uses RQ | Not started | Not started |
| **financial-mfe** | **N/A** — canonical **flat** **`app/`** + **`core/api`** + **`hooks/`**; **no `src/app` migration**. | **Partial** — `QueryProvider`, `core/api/financialEmployeeExpensesReadsApi`, `hooks/useFinancialEmployeeExpenses`; employee `/expenses` view uses RQ (`enabled` when `employeeId` present) | Not started | Not started |
| **admin-mfe** | **N/A** — canonical **flat** **`app/`** + **`core/api`** + **`hooks/`** + **`config/`**; **no `src/app` migration**. | **Partial** — `QueryProvider`, `core/api` reads + `useAdminReads` / `useTenants` (React Query) | Not started | Not started |

### 4.1 Monorepo quality gate (**§5**) — orthogonal to phase depth

These rows track **what `pnpm run verify` enforces**, independent of **§4** phase migration (which can stay **Partial** for a long time).

| Gate | Command / scope | Status (current tree) |
|------|------------------|-------------------------|
| **Types** | **`pnpm run type-check:packages`** — **`@etelios/shared`** + every shipping Next app listed in root [`package.json`](../package.json) | **Done** |
| **Lint (errors)** | **`pnpm run lint`** — turbo runs **`lint` in 8 packages** (`@etelios/shared`, **shell**, **hrms-mfe**, **admin-mfe**, **crm-mfe**, **sales-mfe**, **inventory-mfe**, **financial-mfe**); exit **0**; warnings allowed per §2.1 | **Done** |
| **Production build** | **`pnpm run build:prod`** — turbo runs **`build` in the same 8 packages** (**shared** = `tsc` emit; apps = `next build`) | **Done** |

**Honest status:** **`@etelios/shared`** — **§4** row **Done** (all columns). **Domain MFes** — **Phase 1** is **N/A** (flat **`app/`** + **`core/api`**). **`hrms-mfe` Phase 1** stays **~Done** (optional shrink in package doc). **`shell` Phase 4** is **Done**. **`shell` Phase 2** is **Done** for **`app/`** + **`components/`** + **`hooks/`** + **`widgets/`** per **§10.3** (transport under **`lib/`** + BFF **`app/api/*`** excluded as above). **`shell` Phase 3** still **Partial** (**`lib/shell-auth-me-proxy.ts`**, **`lib/shell-bff-json-relay.ts`**; most BFF routes still inline). **`hrms-mfe`** / **MFes** Phase 2+ still **Partial** / **Not started** / **Started**. **§4.1** remains **Done** when **`pnpm run verify`** is green.

---

## 5. Minimum cross-repo verification (when claiming 100%)

Commands are defined in the **root** [`package.json`](../package.json).

```bash
# Types — explicit package list (must match shipping apps)
pnpm run type-check:packages
# Alias:
pnpm run type-check

# Lint — every package that defines `lint` in turbo
pnpm run lint

# Build — production
pnpm run build:prod

# One-shot (types + lint + production build) — same three commands, sequential
pnpm run verify
```

**Current gates (repo state):**

- **`pnpm run type-check:packages`** — **passes** (strict types on the explicit package list in root `package.json`).
- **`pnpm run lint`** (turbo across **`@etelios/shared`**, **shell**, **hrms-mfe**, and every **\*-mfe** with a `lint` script) — **passes** (exit **0**). **Warnings** are still large in places (legacy `any`, unused imports, hooks deps, etc.); **`no-explicit-any` is `warn`** on app `**/*.{ts,tsx}` per package `eslint.config.mjs` until typing passes. Do **not** equate “lint green” with “zero warnings” until you tighten rules or clean surfaces. **Stricter gate (optional in CI):** in each package, `pnpm exec eslint . --quiet` = **zero errors** only.
- **`pnpm run build:prod`** — **passes** on the current tree (`NODE_ENV=production turbo run build`; **8** packages: **`@etelios/shared`** + seven Next apps — see **§4.1**). Re-run after large changes before release. Add **per-package** `pnpm run build` smoke if a package is not in the default turbo pipeline or has divergent scripts.

### 5.1 Gate **red** vs **green** (what people mean in PR / CI)

| Term | Meaning |
|------|--------|
| **Green** (for **§4.1**) | **`pnpm run verify`** exits **0**: **`type-check:packages`** reports no TS errors; **`pnpm run lint`** exits **0** in all turbo **`lint`** tasks (ESLint **warnings** alone do **not** fail this gate); **`pnpm run build:prod`** completes all turbo **`build`** tasks successfully. |
| **Red** (for **§4.1**) | **`pnpm run verify`** exits **non‑zero** because **any** step failed — e.g. **`tsc`** error, an ESLint **error** (severity that fails the run), **`next build`** failure, or **`@etelios/shared`** **`tsc`** build failure. |

**Important:** **Red** here is **not** “we still have thousands of lint warnings” or “§4 phase cells are still Partial.” You can be **green** on **§4.1** while **§4** migration is far from **100%**. Conversely, **100% §4** (every phase cell **Done** or **N/A**) still implies **green** **§4.1** whenever you ship, but requires far more than verify.

---

## 6. Execution order (recommended)

**Current state (aligned with repo):**

1. **`@etelios/shared`** — stable API surface, auth, RBAC helpers (everything else depends on it).
2. **`shell`** — host behavior, login, token handoff; **Phase 2** coverage per §2.1 / **§4** (**`/profile`**, **`/dashboard`**, **`/tenant-admin`**, **`/store-dashboard`**, **`/documents`**, **`/admin/companies`**, **`/admin/permissions`**, auth forms, **`/api-tester`**, notifications, **Today tasks**, **`useTenantManagement`** / **`UserManagement`** / **`ModuleManagement`**, **`RealTimeDeductions`**); **Phase 1** frozen as **N/A** (flat **`app/` + `core/api` + `hooks/`**). **Phase 3:** keep peeling **`app/api/*`** into **`lib/`** when routes are touched.
3. **Domain MFes** — each has **Phase 2 pilot** per §2.1; extend reads/mutations and invalidate in vertical slices.
4. **`hrms-mfe`** — continue vertical slices (see package `PHASE_ALIGNMENT_MASTER_TODO.md`).

**Convention for new MFE work:** Prefer **`core/api/`** + **`hooks/use*.ts`** + **`constants/queryDefaults.ts`** at the package root (same as **crm-mfe** pilot). **`hrms-mfe`** remains the **`src/`** exception until a deliberate migration.

---

## 7. Related documents

| Doc | Scope |
|-----|--------|
| [`packages/hrms-mfe/docs/PHASE_ALIGNMENT_MASTER_TODO.md`](../packages/hrms-mfe/docs/PHASE_ALIGNMENT_MASTER_TODO.md) | Detailed **hrms-mfe** backlog + honest % |
| [`packages/hrms-mfe/docs/ARCHITECTURE_PHASES.md`](../packages/hrms-mfe/docs/ARCHITECTURE_PHASES.md) | HRMS short status + links |
| [`packages/shared/docs/API_CLIENT_AND_INVALIDATION.md`](../packages/shared/docs/API_CLIENT_AND_INVALIDATION.md) | **`@etelios/shared`**: `apiClient` / stores vs app **RQ** invalidation |
| [`packages/shared/docs/EXPORTS_AND_PUBLIC_API.md`](../packages/shared/docs/EXPORTS_AND_PUBLIC_API.md) | **`@etelios/shared`**: `package.json` **`exports`** map, import guidance, **`lib/`** vs UI boundaries (**§10.3** shared) |
| [`MONOREPO_ARCHITECTURE_100_EXECUTION_CHECKLIST.md`](./MONOREPO_ARCHITECTURE_100_EXECUTION_CHECKLIST.md) | **Working backlog** — checkbox program toward **§4** 100% (aligned vs strict bar); shell **fetch** inventory |

---

## 8. Change log

| Date | Change |
|------|--------|
| 2026-05-01 | Initial monorepo-wide 100% definition and matrix. |
| 2026-05-01 | Shell: ESLint error-only clean; `no-explicit-any` warn policy documented in §5. |
| 2026-05-01 | **admin-mfe:** pilot — `@tanstack/react-query`, `app/providers/QueryProvider`, `constants/queryDefaults`, `core/api/{queryKeys,adminTenantsReadsApi}`, `hooks/useTenants`; `/platform/companies` + `/super-admin` use RQ for tenants list. |
| 2026-05-01 | **admin-mfe:** extended pilot — `core/api/adminReadsApi.ts`, `hooks/useAdminReads.ts` (platform metrics, alerts, activities, health, analytics, billing, security, settings, users); removed `hooks/useApi.ts`; super-admin + analytics tabs import from `useAdminReads`. |
| 2026-05-01 | **crm-mfe:** pilot — `@tanstack/react-query`, `app/providers/QueryProvider`, `constants/queryDefaults`, `core/api/{queryKeys,crmCustomersReadsApi}`, `lib/crmMockCustomers.ts`, `hooks/useCrmCustomersList`; `app/customers/page.tsx` uses RQ (same fetch + mock fallback + load error UX). |
| 2026-05-01 | **crm-mfe:** customer create/delete — `core/api/crmCustomersMutationsApi.ts`, `hooks/useCrmCustomerMutations.ts` (`useMutation` + `invalidateQueries` on `crmQueryKeys.customersList()`); customers page uses mutations + disabled/loading UX. |
| 2026-05-01 | **crm-mfe:** `/contacts` — `core/api/crmEngagementContactsApi.ts`, `hooks/useEngagementContactsQueries.ts` (stats + list `useQuery` with 30s `refetchInterval`, create `useMutation` + invalidation); fixes stuck initial `isLoading`; replaces `setInterval` with RQ polling. |
| 2026-05-01 | **sales-mfe:** pilot — `@tanstack/react-query`, `app/providers/QueryProvider`, `constants/queryDefaults`, `core/api/{queryKeys,salesTerritoriesReadsApi,salesTerritoriesMutationsApi}`, `hooks/useSalesTerritoriesList`, `hooks/useSalesTerritoryMutations`; `app/sales/territories/page.tsx` uses RQ + delete `invalidateQueries` (debounced search + flush on status/region change). |
| 2026-05-01 | **inventory-mfe:** pilot — `@tanstack/react-query`, `QueryProvider` inside `components/InventoryClientLayout.tsx`, `constants/queryDefaults`, `core/api/{queryKeys,inventoryItemsReadsApi,inventoryItemsMutationsApi}`, `hooks/useInventoryItemsList`, `hooks/useInventoryItemMutations`; `app/inventory/page.tsx` uses RQ for list + refetch; single/bulk delete invalidate `['inventory','items','list']`. |
| 2026-05-01 | **financial-mfe:** pilot — `@tanstack/react-query`, `app/providers/QueryProvider` in root `app/layout.tsx`, `constants/queryDefaults`, `core/api/{queryKeys,financialEmployeeExpensesReadsApi}`, `hooks/useFinancialEmployeeExpenses`; `app/expenses/page.tsx` employee view uses `useQuery` (key `['financial','expenses','employee', employeeId]`); stats derived via `deriveEmployeeExpenseStats`; loading when `employeeId` resolved and fetch pending (avoids stuck spinner when ID missing). |
| 2026-05-01 | **shell:** Phase 2 alignment — explicit `@tanstack/react-query` in `package.json`, `constants/queryDefaults.ts`, `QueryProvider` uses shared stale/gc times; `core/api/{queryKeys,shellProfileReadsApi}`, `hooks/useShellAuthMeProfile`; `app/profile/page.tsx` uses RQ for `/api/auth/me`. **Lint:** same-day follow-up cleared ESLint **errors** (`eslint . --quiet`); warnings (e.g. legacy `any` at **warn**) remain per §5. |
| 2026-05-01 | **shell:** `app/api-tester/page.tsx` — replace `any` with typed user shape and `unknown` in catch (ESLint errors reduced on that file). |
| 2026-05-01 | **shell:** `/tenant-admin` — replace monolithic `useEffect` dashboard fetch with `useTenantAdminDashboard()` (four `useQuery` calls, `enabled` when `NEXT_PUBLIC_API_BASE_URL` set); `core/api/tenantDashboardModel.ts`, `tenantDashboardReadsApi.ts`, query keys under `['shell','tenant-admin','dashboard',…]`; `QuickAction.icon` typed as `LucideIcon`. |
| 2026-05-01 | **Doc (this file):** canonical **§2.1** Phase 2 layout table for all apps; **§3** inventory tied to §2.1; **§4** footnote on meaning of “Partial”; **§5** verification + lint gap callout; **§6** execution order reflects current pilots; **governance** in intro + §4 honest status — doc is single source of truth for alignment. |
| 2026-05-01 | **shell:** hygiene — JSX `no-unescaped-entities`, `prefer-const`, `TextareaProps` type alias; removed unused `currentRegistry` from `lib/microservice-registry.ts`. **Doc:** §4 shell row, §4 honest-status paragraph, §6 shell bullet, §9 “Done” note, and §8 shell Phase-2 row reconciled with §5 (error-only ESLint vs warn backlog). |
| 2026-05-01 | **Monorepo lint + ESLint parity:** **admin-mfe**, **crm-mfe**, **sales-mfe**, **inventory-mfe**, **financial-mfe** — `package.json` **`lint`** → **`eslint .`** (replacing deprecated `next lint`); **`eslint.config.mjs`** — ignore CJS entrypoints, **`@typescript-eslint/no-explicit-any`: `warn`** on TS/TSX (same policy as **shell**). **financial-mfe:** ignore **`scripts/**`**; JSX entities / `prefer-const` / empty UI prop types / proxy route `tid`; **`classifyError`** static import in `lib/api-route-helpers.ts`. **inventory-mfe:** aging page quotes, **TextareaProps** type alias, **`redirectToShellLogin`** ESM import in `lib/api/api-client.ts`. **sales-mfe:** POS copy + orders coupon string + products **`prefer-const`**, **Input/Textarea** type aliases. **admin/crm/sales/inventory/financial** middleware + **admin** `lib/api.ts` / `lib/utils/auth.ts` — **`require()` → ESM** for `@etelios/shared` helpers. Root **`pnpm run lint`** + **`pnpm run type-check:packages`** **green**. |
| 2026-05-01 | **Doc:** §2.1 lint footnote; §4 shell ESLint note; §4 honest-status paragraph + §5 gates reflect turbo lint + typecheck green (warnings remain). |
| 2026-05-01 | **Verification:** root **`pnpm run build:prod`** completed successfully (all turbo **build** tasks **8/8**). **Doc:** §4 honest-status + §5 — `build:prod` recorded green; optional **`eslint . --quiet`** per-package gate noted. |
| 2026-05-01 | **Root `package.json`:** **`pnpm run verify`** — runs **`type-check:packages`**, **`lint`**, then **`build:prod`** in order (release / CI parity with §5). **Doc:** §5 bash block documents `verify`. |
| 2026-05-01 | **Root `package.json`:** **`engines`** — `node >=20`, `pnpm >=9.12` (matches `packageManager`). **Doc:** intro **“all green”** blurb points to **`pnpm run verify`** before merge/release. |
| 2026-05-01 | **`@etelios/shared`:** **`eslint.config.mjs`** (`typescript-eslint` recommended + pragmatic **`no-explicit-any`/`no-unused-vars` warn**), **`lint`** script, **`tailwind.config.base.js`** ignored; ESM cleanup (`api-client` → **`redirectToShellLogin`**, **`auth-redirect`** → **`useAuthStore`**, **`authStore`** → dynamic `import()` for **`getShellLoginUrl`** to avoid cycles), small fixes (**`no-useless-catch`**, **`no-empty`**, regex escapes, **`prefer-const`**, **`no-async-promise-executor`**, **`no-useless-escape`**). **hrms-mfe:** **`src/middleware.ts`** — **`getShellLoginUrl`** static import (no **`require`**). **Doc:** §1, §2.1 lint footnote, §3 (**shell** paths + **shared** lint), §5 turbo lint scope, §8. |
| 2026-05-01 | **Doc:** intro **“aligned vs 100% complete”** terminology; new **§4.1** monorepo quality-gate table (**8** packages for lint + build, matching turbo); **§4** matrix footnote + **§4** honest-status paragraph + **§5** build bullet + **§9** governance (§4.1 + renumber) — doc matches **`verify`** without falsely claiming **§4** phase **Done**. |
| 2026-05-02 | **Doc hygiene:** §8 changelog entries that referred to **§88** (typo) now cite the **§4** honest-status paragraph after **§4.1**. **Verification:** root **`pnpm run verify`** green (**`type-check:packages`**, turbo **`lint`** 8/8 exit **0**, **`build:prod`** 8/8); **shell** **`pnpm exec eslint . --quiet`** exit **0** (error-only gate per §4 / §5). **§4** phase matrix unchanged — still **Partial** / **Not started** where migration is incomplete. |
| 2026-05-02 | **Doc:** new **§5.1** — **gate red vs green** (failure vs success of **`pnpm run verify`** / **§4.1**; warnings ≠ red). New **§10** — ordered roadmap toward literal **§4** 100% (every matrix cell **Done** or **N/A**); intro blurb links **§5.1**. |
| 2026-05-02 | **Doc:** **§10** expanded — **§10.1** half‑alignment blunder vs honest **Partial**; **§10.2** program order; **§10.3** per‑package **Done** contract table; **§10.4** tracking protocol. Clarifies that **green §4.1** + truthful **Partial** rows is not the blunder; lying or abandoning vertical completion is. |
| 2026-05-02 | **`@etelios/shared`:** new [`packages/shared/docs/API_CLIENT_AND_INVALIDATION.md`](../packages/shared/docs/API_CLIENT_AND_INVALIDATION.md) — apiClient/stores vs app **React Query** invalidation. **shell:** **`/store-dashboard`** — replace **`useEffect` + `fetch`** with **`useShellStoreDashboard`**, **`core/api/shellStoreDashboardModel.ts`**, **`shellStoreDashboardReadsApi.ts`**, query key **`shellQueryKeys.storeDashboard`**. **Doc:** §2.1 / §3 / §4 shell row, §6 shell bullet, §7 related link, §8. |
| 2026-05-03 | **Alignment pass:** **§3** shell row updated so **§2.1** / **§3** both list **store-dashboard** as a shell pilot. **shell** `widgets/TodayTasksWidget.tsx` — ESLint cleanup (unused icons; **`any`** → **`unknown`** + narrow; **`getPriorityColor`** on priority **Badge**). Root **`pnpm run verify`** **green** (**`type-check:packages`**, turbo **`lint`** 8/8, **`build:prod`** 8/8). **§4.1** / **“aligned”** bar per intro satisfied. |
| 2026-05-03 | **shell:** **`/documents`** — **`useShellDocumentsList`** + **`core/api/shellDocumentsModel.ts`**, **`shellDocumentsReadsApi.ts`** (same-origin **`/api/documents`**, empty until BFF); **`shellQueryKeys.documentsList()`**; page uses **RQ** + client filters. **Doc:** §2.1 / §3 / §4 shell Phase 2 row, §6. |
| 2026-05-03 | **Doc:** new [`MONOREPO_ARCHITECTURE_100_EXECUTION_CHECKLIST.md`](./MONOREPO_ARCHITECTURE_100_EXECUTION_CHECKLIST.md) — **§4** 100% working backlog (two-bar clarity, **`verify`** gate, **shared** / **shell** / **hrms** / MFes, shell **`fetch`** inventory). **§7** related link; **§10** + **§10.4** point to checklist. |
| 2026-05-03 | **shell:** **`/admin/companies`** — **`useShellAdminCompaniesList`**, **`useShellAdminCompanyMutations`** (`POST` invalidates **`shellQueryKeys.adminCompaniesList()`**); **`core/api/shellAdminCompanies{Model,ReadsApi,MutationsApi}`**. **Checklist:** admin companies item **done**. **Doc:** §2.1 / §3 / §4 shell Phase 2, §6, [`MONOREPO_ARCHITECTURE_100_EXECUTION_CHECKLIST.md`](./MONOREPO_ARCHITECTURE_100_EXECUTION_CHECKLIST.md). |
| 2026-05-01 | **shell:** **`useNotifications`** — merged inbox **`fetch`** moved to **`core/api/shellNotificationInboxReadsApi.ts`**; **`useShellNotificationInboxQuery`** (**`refetchInterval`** 120s, **`shellQueryKeys.notificationInbox(max)`**). **`TodayTasksWidget`** — **`shellWorkforceTasksReadsApi.ts`**, **`useShellWorkforceTasksQuery`**, **`shellQueryKeys.workforceTasks`**; socket + accept **`invalidateQueries`**; complete uses **`setQueryData`**. **Doc / checklist:** §2.1, §3, §4 shell Phase 2, [`MONOREPO_ARCHITECTURE_100_EXECUTION_CHECKLIST.md`](./MONOREPO_ARCHITECTURE_100_EXECUTION_CHECKLIST.md). |
| 2026-05-01 | **shell (alignment sweep):** **`shellAuthFormsApi`** (login / register / change-password BFF calls); **`shellApiDevProbeApi`** + **`useShellApiTesterMutation`**; **`shellNotificationInboxWritesApi`** + inbox **`notificationInboxRoot`** query key; **`useShellAuthMeProfile({ enabled })`** on **`/dashboard`** for `/auth/me` hydration; checklist shell Phase 1 **N/A** + Phase 2 inventory **done** for listed routes. **§4** **shell** Phase 1 → **N/A**; Phase 2–4 stay **Partial** until whole-package contracts (**§10.3**) are met. |
| 2026-05-01 | **shell:** **`shellTenantWidgetConfigReadsApi`** + **`useShellTenantWidgetConfigQuery`**; **`useWidgetConfig`** uses **RQ** when localStorage has no layout snapshot. **`RoleBasedLogin`** uses **`postShellAuthLoginForm`**. **Doc:** §2.1 shell row, checklist note. |
| 2026-05-02 | **`@etelios/shared`:** [`EXPORTS_AND_PUBLIC_API.md`](../packages/shared/docs/EXPORTS_AND_PUBLIC_API.md) (**`exports`**, subpaths, **`lib/`** UI-free, root-barrel **defer** to semver-major). **Vitest** — **`pnpm run test`** / **`test:watch`**, **`src/lib/{permissions,api-error-classifier,tenant-resolver,rbac}.test.ts`** (31 tests). **ESLint** ignores **`*.test.ts`**, **`vitest.config.ts`**. **`MONOREPO_ARCHITECTURE_100_EXECUTION_CHECKLIST.md` §1** all **[x]**. **§4** **shared** → **Done** (all phase columns); **§3** shared row, **honest-status** paragraph, **§7** link updated. |
| 2026-05-02 | **Domain MFes §4 Phase 1** → **N/A** (flat **`app/`** + **`core/api`**, no **`src/app`** program). **`shell` Phase 4:** **`ShellRouteLoading`** + segment **`loading.tsx`** under **`app/dashboard`**, **`tenant-admin`**, **`profile`**, **`documents`**, **`store-dashboard`**, **`admin/companies`**, **`admin/permissions`**, **`api-tester`**. **§3** shell row, **§4** shell Phase 4 + MFE Phase 1 cells, **honest-status**, execution checklist **§2** / **§4** Phase 1 + shell Phase 4 (loaders) updated. |
| 2026-05-02 | **`shell` Phase 4 → Done:** **`constants/queryDefaults.ts`** — **`QUERY_STALE_TIME_TENANT_ADMIN_DASHBOARD_MS`** (**90s**) applied in **`useTenantAdminDashboard`**. **`/dashboard`**: **`next/dynamic`** for **`GeofenceWarning`**, **`GeofenceStatusBadge`**, **`SessionsTimeline`**, **`SessionsSummary`**, **`SalesEntryForm`**. **`/tenant-admin`**: dynamic **`AdminLayout`** + **`ShellRouteLoading`**. **§2.1** / **§3** / **§4** / **honest-status**; checklist **§2** Phase 4 all **[x]**. |
| 2026-05-02 | **`shell` Phase 2 (increment):** **`AdminNavbar`** universal search → **`core/api/shellUniversalSearch{Model,ReadsApi}`**, **`hooks/useShellUniversalSearchQuery`**, **`shellQueryKeys.universalSearch`**. **`shell` Phase 3 (increment):** **`app/api/auth/me/route.ts`** → **`lib/shell-auth-me-proxy.ts`**. **§2.1** / **§4** / **honest-status**; checklist **§2** Phase 2 + Phase 3 bullets updated. |
| 2026-05-02 | **`shell` Phase 2:** **`useTenantManagement`** → **`useQuery`** + **`useMutation`** on **`shellAdminTenants{Reads,Mutations}Api`**, **`shellUsersMutationsApi`**, **`shellAdminModulesAssignMutationsApi`** + **`shellQueryKeys.adminTenantsList()`**; **`UserManagement`** / **`ModuleManagement`** no duplicate **`fetch`**; **`RealTimeDeductions`** → **`useShellPayrollDeductionsQuery`** + **`shellPayrollDeductionsReadsApi`** (WebSocket merges via **`setQueryData`**). **`shell` Phase 3:** **`lib/shell-bff-json-relay.ts`** + thin **GET** handlers for **`reports`**, **`analytics`**, **`audit`**, **`admin/{activities,analytics,backup,companies,audit,modules}`**. **`constants/queryDefaults.ts`** — payroll deductions **`staleTime`** / **`refetchInterval`**. **§2.1** / **§3** / **§4** (**shell** Phase **2 → Done**, Phase **3** still **Partial**); **§8**; **checklist** shell Phase 2 inventory + Phase 3 relay batch. **Verify:** **`packages/shell`** **`eslint . --quiet`** + **`tsc --noEmit`** green. |

---

## 9. Keeping this document aligned (governance)

When you ship architecture work:

1. Update **§2.1** if you add a new package or change where `QueryProvider` / defaults live.
2. Update **§3** one-liner for that package.
3. Update **§4** only when the **phase** meaningfully moves (e.g. Partial → Done for a column); use **N/A** with one-line rationale if a phase does not apply.
4. Update **§4.1** when **`pnpm run verify`** gains/loses steps or the set of packages in root **typecheck** / turbo **lint** / **build** changes (keep counts truthful).
5. Append a row to **§8** with date and a factual summary (package + files + behavior).
6. After **`@etelios/shared`** export or **auth / redirect** changes, run root **`pnpm run lint`** + **`pnpm run type-check:packages`**. Keep **`authStore` ↔ `auth-redirect`** acyclic: **`auth-redirect`** may **`import`** **`useAuthStore`**; **`authStore`** must not static-import **`auth-redirect`** (use **dynamic `import()`** for **`getShellLoginUrl`**, as in the tenant-mismatch branch).
7. Keep **[`MONOREPO_ARCHITECTURE_100_EXECUTION_CHECKLIST.md`](./MONOREPO_ARCHITECTURE_100_EXECUTION_CHECKLIST.md)** in sync: check off completed work; add rows when new **`fetch`** / **`useEffect`** data surfaces appear.

**Do not** mark **Done** for Phase 2 in §4 for an app unless **types** and **lint at the severity you enforce** match your bar (see §5). Example: **shell** may have **zero ESLint errors** while **`no-explicit-any` is `warn`**—that is **not** “lint Done” if your bar is zero warnings, but it **does** satisfy an **error-only** CI gate.

---

## 10. Roadmap toward literal **§4** “100%” (every cell **Done** or **N/A**)

**Operational checklist:** use [`MONOREPO_ARCHITECTURE_100_EXECUTION_CHECKLIST.md`](./MONOREPO_ARCHITECTURE_100_EXECUTION_CHECKLIST.md) for package-by-package **`- [ ]` / `[x]`** tasks, shell **`fetch`** inventory, and merge gates.

This is **separate** from **§4.1** / **`verify`**: you are done only when **every** package row in **§4** has **no** **Partial** / **Not started** left (unless replaced by **N/A** with a one-line rationale in the matrix).

### 10.1 Why “half alignment” is worse than honest **Partial**

**Half alignment** (the blunder) is not “§4 cells still Partial while **`verify`** is green” — that combination is **honest**: pilots exist, the monorepo gate is real, and the matrix tells the truth.

The blunder is **behavioral / process**:

- **Claiming** architecture **Done** (to stakeholders or in the matrix) when only pilots or **`verify`** exist — i.e. conflating **§4.1** with **§4** **100%**.
- **Stopping** after one pilot per app while **fetch** / **useEffect** patterns remain the default elsewhere **without** a written plan, owners, and ordering — so every new route copies the old pattern.
- **Inconsistent** patterns (different folders, ad-hoc keys, duplicate auth state) because no one finishes a **vertical** (one package, one phase column) to the **§2** bar before moving on.

**Mitigation:** Treat **§4** as a **program** with **ordered milestones** (below), keep **`pnpm run verify`** **green** on every merge, and move **§4** cells only when the **completion contract** for that cell is met (then log in **§8**).

### 10.2 Suggested program order (dependencies first)

1. **`@etelios/shared`** — Nothing else should be marked **Done** on shared concerns if shared is still **Partial** on the same phase.
2. **`shell`** — Host, auth, navigation; extend **Phase 2** beyond pilots; **Phase 1** either migrate to **`src/`** layout per §2 or add **N/A** in **§4** with rationale (e.g. “canonical flat layout: `app/` + `core/api` + `hooks/` only”).
3. **`hrms-mfe`** — Use [`PHASE_ALIGNMENT_MASTER_TODO.md`](../packages/hrms-mfe/docs/PHASE_ALIGNMENT_MASTER_TODO.md) until the **hrms-mfe** row can move column by column.
4. **Domain MFes** (**admin**, **crm**, **sales**, **inventory**, **financial**) — Same column discipline; **Phase 1** either **`src/`** restructure or **N/A** + rationale in **§4**.

### 10.3 Completion contract (what “**Done**” means per cell)

Use this before editing the **§4** matrix. If a cell is not true end‑to‑end for that package, keep **Partial** / **Not started**.

| Package | Phase 1 **Done** when | Phase 2 **Done** when | Phase 3 **Done** when | Phase 4 **Done** when |
|---------|------------------------|-------------------------|-------------------------|-------------------------|
| **shared** | `src/` boundaries and **`package.json` `exports`** match the public API you intend; barrel files reviewed (no accidental mega‑re‑exports of heavy UI). | `apiClient` + store usage patterns documented; invalidation expectations for apps written (README or `docs/` in package). | RBAC/auth/token helpers live in **`lib/`** with **no** React UI in those modules; heavy logic has tests where justified. | Root **`src/index.ts`** (and barrels) avoid side effects at import time; consumers can tree‑shake; documented import paths for large surfaces. |
| **shell** | Either **`src/app`** + §2 layout **or** **N/A** documented in **§4** with the flat convention locked. | **All** meaningful server‑state reads/writes in **`app/`** (and client widgets that fetch) go through **RQ** + **`core/api`** + **query keys** + **invalidation** (not only `/profile`, `/tenant-admin`, dashboard). **Practical carve‑out:** shared transport under **`lib/`** (e.g. **`auth-service`**, **registry** probes) may stay imperative until wrapped; **BFF** **`app/api/*`** server **`fetch`** is not “client Phase 2.” | **`app/api`** + **`lib`** thin: validation/orchestration only; domain rules in testable modules. | **`next/dynamic`**, **`React.memo`**, route **`loading.tsx`**, tuned **`staleTime`** where it matters. |
| **hrms-mfe** | Package checklist in **PHASE_ALIGNMENT_MASTER_TODO** satisfied for structure. | No remaining “reads” on raw **`fetch`** in pages where RQ is appropriate; mutations centralized with invalidation. | Services / pure functions out of large page components per package doc. | Lazy routes, memo, segment loaders, query defaults applied per §2. |
| **Each domain MFE** | **`src/app`** … layout per §2 **or** **N/A** + one‑line rationale in **§4**. | Same bar as **shell**: **RQ** + **`core/api`** + keys + invalidation are the default for server state across the app (not only pilot routes). | **`lib/services`** or **`modules/.../services`** for non‑trivial rules; UI stays thin. | **`loading.tsx`**, **`dynamic`**, memo, **`staleTime`** / **`gcTime`** per §2. |

**N/A:** Only when the phase truly does not apply (see **CRA → Vite** row in §2). Put the rationale **in the §4 table cell** so future readers do not guess.

### 10.4 Tracking protocol (no silent drift)

- **Every merge** that touches architecture: **`pnpm run verify`** (**§4.1** stays **green**).
- **When a whole column** for a package meets **§10.3**: edit **§4**, append **§8**, tick items in [`MONOREPO_ARCHITECTURE_100_EXECUTION_CHECKLIST.md`](./MONOREPO_ARCHITECTURE_100_EXECUTION_CHECKLIST.md), optionally mirror on your issue board.
- **Do not** mark a column **Done** for “pilot only” — pilots stay **Partial** until the **whole package** meets that phase’s contract.

**Scope reality:** **100% §4** is **many PRs** over time. The contract above is how you avoid a **bigger blunder**: lying to the matrix or to the team about how finished the migration is.

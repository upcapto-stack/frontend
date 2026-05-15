# `core/` — shared client API + React Query hooks

**Phase checklist & monorepo mapping:** see [`docs/ARCHITECTURE_PHASES.md`](../../docs/ARCHITECTURE_PHASES.md).

## `core/api/`

Thin adapters around existing HTTP clients (`apiClient` from `@etelios/shared`). **Do not** change paths or payloads here—only centralize calls for caching and reuse.

## `core/hooks/`

TanStack Query hooks (`useQuery` / future `useMutation`) that call `core/api`. Prefer importing hooks from pages instead of calling `apiClient` directly in `useEffect`.

## Migration status

**Architecture phases (HRMS MFE)** — `src/app` GET reads use **`core/api` + TanStack `useQuery`** where migrated; shared list hooks (`useEmployeesList`, `useStoresList`, `useDepartmentsList`, `useHrFilterOptions`) also use **`core/api` + `useQuery`** with the same URLs/params and equivalent error handling. Mutations stay imperative; use `invalidateQueries` / `refetch` after writes.

Phase 3 (historical label below) converts **`useEffect` + client GET reads** to **`core/api` + TanStack `useQuery`** (mutations stay imperative; use `invalidateQueries` / `refetch` where needed).

**`core/api` fetchers added (URLs unchanged):** HRMS dashboard (`/api/hrms/dashboard/*`), roster + attendance + time tracking (`/api/roster`, `/api/attendance/*`, `/api/hr/time-tracking`, `/api/leaves`, `/api/performance`), reports + letters + payroll reports, app settings + branches, HR departments + store-by-id, compliance (stats / assignments / policies), performance (admin bundle helpers + me metrics/trends/peers), benefits home bundle + analytics + enrollment, statutory HR paths, audit logs + verify, transfers, training reports/programs, HR assets, extra leave endpoints (reports / workflow / notifications / leave-request / balances), workday config, payroll salary preview reads, FnF + incentive claim reads, my-workday self bundle, unified roster employee profile, workday oversight parallel reads.

**Also wired to `useQuery`:** benefits home dashboard, audit logs + consistency check, FnF list (refetch after approve/payout), incentive claims list (refetch after approve), HR assets list, statutory **HR** my-documents (same demo fallback as before).

**`src/app/` GET migration complete:** all `packages/hrms-mfe/src/app/**/*.tsx` reads that previously called `apiClient.get` now go through `core/api` fetchers (or existing query hooks). Grep for `apiClient.get` under `packages/hrms-mfe/src/app` should return zero; keep future app reads on `fetch*` + TanStack Query (`coreQueryKeys`) unless the GET is strictly button-triggered.

**On React Query today (from earlier work):** leave policies, payroll salaries + employee salary + employees list, **statutory** shell my-documents API (`/api/statutory/my-documents` via `fetchMyDocuments`), HR stores, payslips (self), attendance history, review queue + reviews, payroll employees + approvals, leaves list + holiday calendar + HR leave dashboard, incentive my-claims, training progress, benefits **list** page, HR recruitment, leave bulk-approve, payroll review/process, payroll salary deductions manage, plus the surfaces listed in the previous paragraph.

**Still on `apiClient` / `safeFetch` (by design for now):** `src/lib/services/payroll-api.ts` for non-dashboard payroll writes and reports; **dashboard reads** (`getPayrollStats` / `getRecentActivity` / `getPendingTasks`) are implemented in **`core/api/payrollDashboardServiceReadsApi.ts`** and re-exported as aliases from `payroll-api` for backward compatibility. Migrate remaining payroll helpers into `core/api` + mutations/`invalidateQueries` when touching those flows.

**Phases 3–4 (module + perf):** HRMS-specific transforms live under `src/modules/hrms/services/` (e.g. employee filter mappers, access-token checks). Heavy **Recharts** usage on `/performance/me` is split into a **client-only dynamic** chunk (`PerformanceMeTrendsChart.tsx`) to reduce initial JS for that route.

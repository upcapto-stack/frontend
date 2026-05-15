# Part 07 — `packages/hrms-mfe` (HRMS application)

**Manifests:** `MANIFEST_packages_hrms_mfe.txt` (637 `.ts`/`.tsx`), `MANIFEST_hrms_api_relative_paths.txt` (183 API `route.ts` tails under `src/app/api/`).

**Counts (machine):**

| Metric | Value |
|--------|------:|
| `page.tsx` under `packages/hrms-mfe/src/app` | 225 |
| `layout.tsx` under `packages/hrms-mfe/src/app` | 2 |
| `route.ts` | 183 |

**Source layout note:** application router lives under **`src/app/`** (not `app/` at package root).

---

## 1. Runtime role (from code)

- Large **HR domain** surface: employees, departments, stores, leave, attendance, roster, payroll, statutory, benefits, compliance, recruitment, training, performance, letters, FNF, incentive, tasks/JTS, time-tracking, documents, settings, reports, etc.
- **BFF-heavy:** `src/app/api/**` contains **183** Next route handlers forwarding to gateway paths (`/api/hr/*`, `/api/payroll/*`, `/api/jts/*`, `/api/financial/*`, …) — see histogram below.
- **Middleware:** `packages/hrms-mfe/src/middleware.ts` exists (imported by Next runtime) — **open file** for exact matcher rules (not duplicated here).

---

## 2. `src/core/api/*` (typed read/mutation clients)

**49 `.ts` files** in `packages/hrms-mfe/src/core/api` (directory listing from workspace):

`queryKeys.ts`, `index.ts`, `permissionMatrixApi.ts`, `payrollDashboardServiceReadsApi.ts`, `dashboardHrmsApi.ts`, `performanceReadsApi.ts`, `attendanceRosterTimeApi.ts`, `rosterUnifiedProfileApi.ts`, `attendanceLeaveListApi.ts`, `myWorkdaySelfBundleApi.ts`, `workdayOversightBundleApi.ts`, `complianceReadsApi.ts`, `benefitsHomeReadsApi.ts`, `hrEmployeesListApi.ts`, `settingsBranchesApi.ts`, `fnfIncentiveReadsApi.ts`, `payrollSalaryPreviewReadsApi.ts`, `workdayConfigReadsApi.ts`, `hrLeaveExtraReadsApi.ts`, `hrAssetsReadsApi.ts`, `trainingReadsApi.ts`, `transfersReadsApi.ts`, `auditReadsApi.ts`, `statutoryHrReadsApi.ts`, `hrStoreByIdApi.ts`, `hrDepartmentsClientApi.ts`, `reportsLettersPayrollReportsApi.ts`, `payrollProcessPageApi.ts`, `payrollReviewPageApi.ts`, `hrStoresApi.ts`, `payrollSalaryDeductionsApi.ts`, `hrLeavesListApi.ts`, `hrRecruitmentApi.ts`, `payrollWorkflowCycleApi.ts`, `payrollMonthSummaryApi.ts`, `hrLeaveDashboardApi.ts`, `trainingProgressApi.ts`, `payrollEmployeesPageApi.ts`, `benefitsListApi.ts`, `hrLeaveHolidayCalendarApi.ts`, `incentiveMyClaimsApi.ts`, `payrollApprovalsApi.ts`, `hrManagerTeamApi.ts`, `payrollPayslipsApi.ts`, `attendanceApi.ts`, `statutoryApi.ts`, `payrollSalaryApi.ts`, `hrEmployeesApi.ts`, `hrPoliciesApi.ts`.

**Mark:** ⚠️ **LIBRARY** — each wraps `fetchWithBrowserAuth` / internal helpers toward same-origin `/api/...` (verify per file).

---

## 3. Same-origin API surface (`src/app/api/*`)

### 3.1 Complete path list

**File:** `docs/generated/MANIFEST_hrms_api_relative_paths.txt` — **183** lines, sorted, paths relative to `packages/hrms-mfe/src/app/api/`.

### 3.2 First path segment histogram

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

**Reproduce:**

```bash
cut -d/ -f1 docs/generated/MANIFEST_hrms_api_relative_paths.txt | sort | uniq -c | sort -rn
```

---

## 4. Cross-package coupling (observed)

- **`@etelios/shared`:** auth, tenant, permissions, `fetchWithBrowserAuth`, navigation helpers (same pattern as other MFes).
- **Financial upstream:** `src/app/api/financial/[[...path]]/route.ts` exists — HRMS can call finance APIs through same-origin proxy (mirrors other MFes).
- **JTS:** `jts` segment **14** route files + `src/lib/api/jts-client.ts` (multiple imports from app) — **execution engine is present in-repo**, not absent; **integration completeness** is per-endpoint.

---

## 5. Relationship to Shell

Shell route `hrms/[[...path]]` renders `HRMSRedirect` (`packages/shell/app/hrms/[[...path]]/page.tsx`) which **navigates** to `NEXT_PUBLIC_HRMS_URL` with auth append — HRMS MFE is typically a **separate deployment** reached by redirect, while HRMS package also runs **standalone** with its own `src/app` routes.

---

## 6. Page route inventory (machine)

**File:** `MANIFEST_hrms_pages.txt` — **225** lines, each a `src/app/.../page.tsx` path relative to `packages/hrms-mfe/`.

## 7. Supplement (machine)

**`PART_07b_hrms_attendance_payroll_api_verbs.md`** — exported `GET` / `POST` / `PUT` / `PATCH` / `DELETE` per `src/app/api/attendance/**` and `src/app/api/payroll/**` route handler. Regenerate with `node tools/generate-hrms-attendance-payroll-api-verbs.mjs` (or `pnpm run docs:generated`).

---

*Next planned parts: `PART_08_financial_mfe…`, `PART_09_inventory_mfe…`, etc., mirroring this structure.*

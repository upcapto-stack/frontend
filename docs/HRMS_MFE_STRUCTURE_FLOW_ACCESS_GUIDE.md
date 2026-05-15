# HRMS MFE — structure, flow, access, and module catalogue

## Document purpose

**Single source of truth for HRMS frontend “true status”:** (1) narrative for **structure, auth, sidebar tiers**; (2) **§5–§7 auto-generated** tables — every **`page.tsx`**, every **`app/api/**/route.ts`**, every **`src/core/api`** module with **line counts** and **quick implementation signals** (default export name, `metadata.title` when detectable, `use client`, React Query, `fetch`/BFF calls, `alert()`, TODO count). Regenerate after code changes: **`pnpm run docs:hrms-structure`**.

**Also useful:** `pnpm run docs:generated` refreshes `docs/generated/MANIFEST_hrms_pages.txt`, `MANIFEST_hrms_api_relative_paths.txt`, `PART_07_hrms_mfe_routes_api_core.md`, `PART_07b_hrms_attendance_payroll_api_verbs.md` (cross-repo manifests).

---

## 1) Package location and runtime URLs

| Item | Detail |
|------|--------|
| **Package** | `packages/hrms-mfe` |
| **Dev server** | `pnpm run dev:hrms` from monorepo root → **http://localhost:3002** (`next dev -p 3002`) |
| **`basePath` / `assetPrefix`** | From `next.config.js`: `NEXT_PUBLIC_BASE_PATH` **or** pathname of `NEXT_PUBLIC_HRMS_URL`; production default **`/hrms`** when URL has no path (ALB path routing). See `getBasePath()` / `getAssetPrefix()` in that file. |
| **Shell login redirect** | Middleware uses `getShellLoginUrl` from `@etelios/shared/lib/auth-redirect` (fallback `NEXT_PUBLIC_SHELL_URL` + `/auth/login`). |

---

## 2) High-level architecture

### 2.1 Core folders

| Area | Role |
|------|------|
| `src/app/` | App Router **pages** — one folder per **module** (attendance, payroll, `hr`, `tasks`, …) plus `page.tsx` home. |
| `src/app/api/` | Same-origin **BFF**: proxies to gateway (HR, payroll, attendance, JTS, benefits, …) and HRMS-local aggregators (`hrms/dashboard/*`, etc.). |
| `src/core/api/` | Browser-oriented **fetch** helpers + TanStack **query keys**; call `/api/...` on this app’s origin (respects `basePath`). |
| `src/components/` | `AppLayout`, `Sidebar`, `Navbar`, providers, JTS/attendance UI pieces. |
| `src/lib/` | API route helpers (`api-config-helper`, `api-route-helpers`), JTS proxy helpers, HRMS base path, etc. |
| `src/app/(hrms)/` | **Route group** (no URL segment): shared HRMS provider wiring; contains **`.backup`** page copies only — **not** live duplicate routes. |
| `middleware.ts` | Auth gate, duplicate path normalization (`/hrms/hrms` → `/hrms`), production block for a small set of test paths. |

### 2.2 Root layout

`src/app/layout.tsx` wraps the tree in **`HrmsAppProviders`** (`@/components/app-providers`): theme, auth, query client, navigation context, etc. Metadata title: **“HRMS - Human Resource Management System”**.

### 2.3 App chrome (sidebar + navbar)

Most authenticated pages use **`AppLayout`** → **`Sidebar`** + **`Navbar`**. Sidebar items are defined in **`Sidebar.tsx`** as `SIDEBAR_SOURCE` and filtered by **`getNavTierForUser`** / **`canSeeNavItem`** from `@etelios/shared/lib/hrms-nav-access` (`NavTier`: `employee` | `manager` | `hr` | `admin`).

---

## 3) Access, auth, and navigation tiers

### 3.1 Middleware (`middleware.ts`) — behaviour summary

- **Skips** auth logic for: `/_next/*`, `/api/*`, `favicon.ico`, `sw.js`, `manifest.json`, common static extensions.
- **Token sources:** `access_token` / `auth-token` cookies, or `Authorization` header.
- **URL token / code:** Can persist `token` or OAuth-style `code` (via `exchangeCodeForToken`) into **HttpOnly** cookies, then continue.
- **Development:** If **no** token in cookies/headers, middleware **allows** access (warns in logs) — avoids redirect loops when token only exists in `localStorage`.
- **Production:** No valid token → redirect to **Shell login** with `returnUrl`. **Mock** tokens (`mock_access_token_*`, `mock_*`) rejected.
- **Path normalizer:** duplicate segment collapse (e.g. `/hrms/hrms/...` → `/hrms/...`).
- **Production block:** paths starting with `/test-css`, `/test-login` return **404** JSON (not full list of `test-*` app folders — those remain subject to same auth as other pages unless added here).

### 3.2 Sidebar vs “everything in the repo”

The **sidebar lists primary entry points**, not every `page.tsx`. Many routes are **deep links** from workflows, tables, or cross-links (e.g. payroll process preview, leave approve `[id]`, performance admin subpages). The **module tables below** are the inventory of **all** top-level route segments and their pages.

---

## 4) Sidebar navigation catalogue (source: `SIDEBAR_SOURCE`)

These entries come from `packages/hrms-mfe/src/components/Sidebar.tsx` (`SIDEBAR_SOURCE`, lines 84–284). **`minTier`** controls visibility via `hrms-nav-access`.

| Label | Type | Href / children | `minTier` |
|-------|------|-----------------|-----------|
| Dashboard | link | `/` | employee |
| Employee Management | link | `/employees` | manager |
| JTS - Jobs & Performance | section | See child rows | employee (section); children vary |
| → My Tasks | child | `/tasks` | employee |
| → Create Task | child | `/tasks/create` | manager |
| → Task Board | child | `/tasks/board` | employee |
| → My Workday | child | `/my-workday` | employee |
| → Performance Reviews | child | `/tasks/reviews` | employee |
| → Review Queue | child | `/tasks/review-queue` | manager |
| → Task Approvals | child | `/tasks/approvals` | manager |
| → SLA Alerts | child | `/sla/alerts` | employee |
| → Performance Analytics | child | `/tasks/analytics` | manager |
| → Unified Workforce | child | `/workforce/workday` | manager |
| → SLA Configuration | child | `/sla/config` | hr |
| → JTS Policy | child | `/tasks/policy` | manager |
| → Founder Console | child | `/tasks/founder-console` | admin |
| Departments | link | `/hr/departments` | hr |
| Org Chart | link | `/hr/org-chart` | manager |
| Attendance | section | Overview `/attendance`, History `/attendance/history` | employee |
| Time Tracking | link | `/hr/time-tracking` | employee |
| Leave Management | link | `/hr/leave/dashboard` | employee |
| Payroll | link | `/payroll` | employee |
| Deductions | link | `/payroll/deductions/manage` | hr |
| Benefits | link | `/benefits` | employee |
| Performance | link | `/performance` | employee |
| Recruitment | link | `/recruitment` | hr |
| Onboarding | link | `/employees/onboarding` | hr |
| Training | link | `/training` | employee |
| Stores | link | `/stores` | manager |
| Transfers | link | `/transfers` | hr |
| Roster | link | `/roster` | manager |
| F&F (Full & Final) | link | `/fnf` | hr |
| Incentive | link | `/incentive` | hr |
| Statutory | link | `/statutory` | employee |
| Compliance | link | `/compliance` | hr |
| HR Letters | link | `/letters` | hr |
| Reports | link | `/reports` | manager |
| Settings | link | `/settings` | employee |
| Permission matrix | link | `/settings/permission-matrix` | hr |

**Note:** Employee tier opens `/tasks*` links with `?view=employee` when applicable (`withEmployeeTaskView` in the same file).

**True status (pages + APIs + client modules):** Everything in **§5–§7** below is **machine-generated**. After any route or API change, run:

```bash
pnpm run docs:hrms-structure
```

Production URLs: prefix paths with **`basePath`** (often `/hrms`) when deployed behind the ALB — see `packages/hrms-mfe/next.config.js`.

---

<!-- HRMS_GUIDE_AUTOGEN_START -->

## 5) Auto-generated UI page catalogue

**Generated:** `2026-05-11 06:50:16 UTC` · **Command:** `pnpm run docs:hrms-structure`

This section is the **single source of truth** for how many pages exist, which file backs each URL, and quick **implementation signals** (client component, data fetching, TODOs). Regenerate after adding or changing routes.

### 5.0 Totals

| Metric | Value |
|--------|-------|
| `page.tsx` count (excl. `api/`) | **225** |
| Sum of line counts (all those files) | **102174** |
| `app/api/**/route.ts` count | **183** |
| `src/core/api/**/*.ts` (excl. `__tests__`) | **49** |

### 5.0.1 Summary by module (first URL segment)

| Module | Pages | Total lines |
|--------|------:|------------:|
| `/` (home) | 1 | 6 |
| `attendance` | 10 | 5778 |
| `audit` | 1 | 325 |
| `benefits` | 8 | 3076 |
| `compliance` | 10 | 5478 |
| `employees` | 12 | 11769 |
| `fnf` | 3 | 636 |
| `hr` | 43 | 11980 |
| `incentive` | 8 | 2571 |
| `leaves` | 7 | 3524 |
| `letters` | 3 | 992 |
| `my-workday` | 1 | 1069 |
| `payroll` | 28 | 14766 |
| `performance` | 30 | 8938 |
| `recruitment` | 12 | 6956 |
| `reports` | 2 | 393 |
| `roster` | 4 | 3722 |
| `settings` | 2 | 2373 |
| `sla` | 2 | 1563 |
| `statutory` | 5 | 1524 |
| `stores` | 3 | 1864 |
| `tasks` | 12 | 7728 |
| `test-api` | 1 | 125 |
| `test-css` | 1 | 35 |
| `test-routes` | 1 | 252 |
| `training` | 13 | 3613 |
| `transfers` | 1 | 710 |
| `workforce` | 1 | 408 |

### 5.home: Root URL / (dashboard home) (1 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/` | `src/app/page.tsx` | 6 | `—` | — | use client; minimal UI |

### 5.attendance: Module: attendance (10 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/attendance` | `src/app/attendance/page.tsx` | 1872 | `AttendanceDashboardPage` | My Attendance | use client; alert() |
| `/attendance/[id]` | `src/app/attendance/[id]/page.tsx` | 822 | `AttendanceDetailPage` | Record not found | use client |
| `/attendance/[id]/edit` | `src/app/attendance/[id]/edit/page.tsx` | 311 | `AttendanceEditPage` | Edit Attendance | use client; alert() |
| `/attendance/approvals` | `src/app/attendance/approvals/page.tsx` | 424 | `LeaveApprovalsPage` | Leave Approvals | use client; alert() |
| `/attendance/bulk` | `src/app/attendance/bulk/page.tsx` | 356 | `BulkAttendancePage` | Bulk Attendance Marking | use client; alert() |
| `/attendance/history` | `src/app/attendance/history/page.tsx` | 155 | `AttendanceHistoryPage` | Attendance history | use client; fetch/API |
| `/attendance/list` | `src/app/attendance/list/page.tsx` | 655 | `AttendanceListPage` | Attendance Management | use client; alert() |
| `/attendance/mark` | `src/app/attendance/mark/page.tsx` | 626 | `MarkAttendancePage` | Mark Attendance | use client |
| `/attendance/reports` | `src/app/attendance/reports/page.tsx` | 423 | `AttendanceReportsPage` | — | use client; fetch/API; alert() |
| `/attendance/settings` | `src/app/attendance/settings/page.tsx` | 134 | `AttendanceSettingsPage` | — | use client; alert() |

### 5.audit: Module: audit (1 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/audit` | `src/app/audit/page.tsx` | 325 | `AuditPage` | Audit & Controls | use client; React Query; fetch/API |

### 5.benefits: Module: benefits (8 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/benefits` | `src/app/benefits/page.tsx` | 365 | `BenefitsDashboardPage` | — | use client; React Query |
| `/benefits/add` | `src/app/benefits/add/page.tsx` | 313 | `AddBenefitPage` | Add New Benefit | use client |
| `/benefits/analytics` | `src/app/benefits/analytics/page.tsx` | 450 | `BenefitsAnalyticsPage` | Benefits Analytics Dashboard | use client; React Query; alert() |
| `/benefits/edit/[id]` | `src/app/benefits/edit/[id]/page.tsx` | 365 | `EditBenefitPage` | Edit Benefit | use client; fetch/API |
| `/benefits/enroll` | `src/app/benefits/enroll/page.tsx` | 558 | `EmployeeBenefitsEnrollmentPage` | Employee Benefits Enrollment | use client |
| `/benefits/list` | `src/app/benefits/list/page.tsx` | 555 | `BenefitsManagementPage` | Benefits List | use client; alert() |
| `/benefits/self-service` | `src/app/benefits/self-service/page.tsx` | 226 | `EmployeeBenefitsSelfServicePage` | — | use client; alert() |
| `/benefits/view/[id]` | `src/app/benefits/view/[id]/page.tsx` | 244 | `ViewBenefitPage` | {benefit.name} | use client; fetch/API |

### 5.compliance: Module: compliance (10 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/compliance` | `src/app/compliance/page.tsx` | 497 | `CompliancePage` | ⚖️ Compliance Management Dashboard | use client |
| `/compliance/assign` | `src/app/compliance/assign/page.tsx` | 607 | `ComplianceAssignmentPage` | 👥 Compliance Assignment Management | use client; alert() |
| `/compliance/audit` | `src/app/compliance/audit/page.tsx` | 588 | `ComplianceAuditPage` | 🔍 Compliance Audit Trail | use client; alert() |
| `/compliance/policies` | `src/app/compliance/policies/page.tsx` | 737 | `CompliancePoliciesPage` | 📋 Compliance Policies Management | use client; alert() |
| `/compliance/policies/[id]` | `src/app/compliance/policies/[id]/page.tsx` | 351 | `PolicyDetailPage` | {policy.name \|\| 'Policy Details'} | use client; alert() |
| `/compliance/policies/[id]/edit` | `src/app/compliance/policies/[id]/edit/page.tsx` | 404 | `EditPolicyPage` | Edit Compliance Policy | use client; alert() |
| `/compliance/policies/create` | `src/app/compliance/policies/create/page.tsx` | 517 | `CreateCompliancePolicyPage` | 📋 Create Compliance Policy | use client; alert() |
| `/compliance/reports` | `src/app/compliance/reports/page.tsx` | 552 | `ComplianceReportsPage` | 📊 Compliance Reports | use client; alert() |
| `/compliance/settings` | `src/app/compliance/settings/page.tsx` | 594 | `ComplianceSettingsPage` | ⚙️ Compliance Settings | use client; alert() |
| `/compliance/tracking` | `src/app/compliance/tracking/page.tsx` | 631 | `ComplianceTrackingPage` | 📊 Compliance Tracking | use client; alert() |

### 5.employees: Module: employees (12 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/employees` | `src/app/employees/page.tsx` | 1419 | `EmployeeManagementPage` | Employee Management | use client; fetch/API; alert() |
| `/employees/[id]` | `src/app/employees/[id]/page.tsx` | 1299 | `EmployeeDetailPage` | Employee Details | use client |
| `/employees/[id]/edit` | `src/app/employees/[id]/edit/page.tsx` | 1971 | `EmployeeEditPage` | — | use client; fetch/API; alert(); TODO×1 |
| `/employees/add` | `src/app/employees/add/page.tsx` | 68 | `AddEmployeePage` | — | use client; alert() |
| `/employees/new` | `src/app/employees/new/page.tsx` | 452 | `NewEmployeePage` | Add New Employee | use client |
| `/employees/onboarding` | `src/app/employees/onboarding/page.tsx` | 370 | `EmployeeOnboardingPage` | — | use client |
| `/employees/onboarding/bulk` | `src/app/employees/onboarding/bulk/page.tsx` | 616 | `BulkOnboardingPage` | Bulk Employee Import | use client; fetch/API |
| `/employees/onboarding/step1` | `src/app/employees/onboarding/step1/page.tsx` | 1201 | `OnboardingStep1Page` | Step 1: Basic Information | use client; fetch/API; alert(); TODO×1 |
| `/employees/onboarding/step2` | `src/app/employees/onboarding/step2/page.tsx` | 1665 | `OnboardingStep2Page` | Step 2: Work Details | use client; alert() |
| `/employees/onboarding/step3` | `src/app/employees/onboarding/step3/page.tsx` | 736 | `OnboardingStep3Page` | Step 3: Statutory Information | use client; alert() |
| `/employees/onboarding/step4` | `src/app/employees/onboarding/step4/page.tsx` | 697 | `OnboardingStep4Page` | Step 4: Document Upload | use client; alert() |
| `/employees/onboarding/step5` | `src/app/employees/onboarding/step5/page.tsx` | 1275 | `OnboardingStep5Page` | Step 5: Review & Submit | use client; alert() |

### 5.fnf: Module: fnf (3 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/fnf` | `src/app/fnf/page.tsx` | 328 | `FnFPage` | Full & Final Settlement | use client; React Query; fetch/API |
| `/fnf/[id]` | `src/app/fnf/[id]/page.tsx` | 142 | `FnFDetailPage` | F&F Case Details | use client; React Query |
| `/fnf/create` | `src/app/fnf/create/page.tsx` | 166 | `CreateFnFPage` | Initiate F&F Case | use client; alert() |

### 5.hr: Module: hr (43 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/hr/assets` | `src/app/hr/assets/page.tsx` | 119 | `AssetManagementPage` | Asset Management | use client; React Query |
| `/hr/attendance` | `src/app/hr/attendance/page.tsx` | 132 | `AttendanceManagementPage` | Attendance Management | use client; React Query |
| `/hr/attendance/check-in` | `src/app/hr/attendance/check-in/page.tsx` | 233 | `CheckInOutPage` | {isCheckingIn ? 'Check In' : 'Check Out'} | use client |
| `/hr/benefits` | `src/app/hr/benefits/page.tsx` | 46 | `BenefitsPage` | Benefits | use client |
| `/hr/compensation` | `src/app/hr/compensation/page.tsx` | 193 | `CompensationManagementPage` | Compensation Management | use client |
| `/hr/compliance` | `src/app/hr/compliance/page.tsx` | 161 | `ComplianceManagementPage` | Compliance Management | use client |
| `/hr/config/workday` | `src/app/hr/config/workday/page.tsx` | 569 | `WorkdayConfigPage` | Workday Configuration | use client; alert() |
| `/hr/departments` | `src/app/hr/departments/page.tsx` | 608 | `DepartmentsPage` | Total Departments | use client; fetch/API; alert(); TODO×1 |
| `/hr/departments/[id]` | `src/app/hr/departments/[id]/page.tsx` | 230 | `DepartmentDetailPage` | {department.name} | use client |
| `/hr/departments/[id]/edit` | `src/app/hr/departments/[id]/edit/page.tsx` | 485 | `EditDepartmentPage` | Edit Department | use client |
| `/hr/departments/create` | `src/app/hr/departments/create/page.tsx` | 400 | `CreateDepartmentPage` | Create Department | use client |
| `/hr/documents` | `src/app/hr/documents/page.tsx` | 285 | `DocumentManagementPage` | My Documents | use client; React Query |
| `/hr/employee-self-service` | `src/app/hr/employee-self-service/page.tsx` | 193 | `EmployeeSelfServicePage` | Employee Self Service | use client |
| `/hr/employees` | `src/app/hr/employees/page.tsx` | 621 | `EmployeeManagementPage` | Employee Management | use client; React Query; alert() |
| `/hr/leave/approve/[id]` | `src/app/hr/leave/approve/[id]/page.tsx` | 368 | `HRApprovalPage` | — | use client |
| `/hr/leave/approved` | `src/app/hr/leave/approved/page.tsx` | 242 | `HRApprovedLeavesPage` | Approved Leaves | use client |
| `/hr/leave/bulk-approve` | `src/app/hr/leave/bulk-approve/page.tsx` | 265 | `BulkApprovalPage` | — | use client; fetch/API |
| `/hr/leave/calendar` | `src/app/hr/leave/calendar/page.tsx` | 298 | `HRLeaveCalendarPage` | Leave Calendar | use client |
| `/hr/leave/dashboard` | `src/app/hr/leave/dashboard/page.tsx` | 420 | `HRLeaveDashboard` | HR Leave Management | use client; fetch/API |
| `/hr/leave/expiring-balance` | `src/app/hr/leave/expiring-balance/page.tsx` | 311 | `HRExpiringBalancePage` | Expiring Leave Balance | use client |
| `/hr/leave/holidays` | `src/app/hr/leave/holidays/page.tsx` | 343 | `HolidayCalendarPage` | Holiday Calendar | use client |
| `/hr/leave/holidays/new` | `src/app/hr/leave/holidays/new/page.tsx` | 130 | `NewHolidayPage` | — | use client; alert() |
| `/hr/leave/notifications` | `src/app/hr/leave/notifications/page.tsx` | 281 | `NotificationSettingsPage` | — | use client |
| `/hr/leave/on-leave` | `src/app/hr/leave/on-leave/page.tsx` | 291 | `HROnLeavePage` | Employees On Leave | use client |
| `/hr/leave/pending` | `src/app/hr/leave/pending/page.tsx` | 415 | `HRPendingApprovalsPage` | Pending Approvals | use client |
| `/hr/leave/policies` | `src/app/hr/leave/policies/page.tsx` | 309 | `LeavePoliciesPage` | ⚙️ Leave Policy Settings | use client |
| `/hr/leave/policies/types/[id]/edit` | `src/app/hr/leave/policies/types/[id]/edit/page.tsx` | 264 | `LeaveTypeEditPage` | — | use client |
| `/hr/leave/policies/types/new` | `src/app/hr/leave/policies/types/new/page.tsx` | 7 | `LeaveTypeNewPage` | — | minimal UI |
| `/hr/leave/rejected` | `src/app/hr/leave/rejected/page.tsx` | 245 | `HRRejectedLeavesPage` | Rejected Leaves | use client |
| `/hr/leave/reports` | `src/app/hr/leave/reports/page.tsx` | 238 | `LeaveReportsPage` | Leave Reports | use client |
| `/hr/leave/workflow` | `src/app/hr/leave/workflow/page.tsx` | 213 | `WorkflowConfigurationPage` | — | use client |
| `/hr/manager-self-service` | `src/app/hr/manager-self-service/page.tsx` | 193 | `ManagerSelfServicePage` | Manager Self Service | use client |
| `/hr/onboarding` | `src/app/hr/onboarding/page.tsx` | 23 | `OnboardingPage` | Onboarding | use client; minimal UI |
| `/hr/org-chart` | `src/app/hr/org-chart/page.tsx` | 724 | `OrganizationChartPage` | Organization Chart | use client |
| `/hr/performance` | `src/app/hr/performance/page.tsx` | 46 | `PerformancePage` | Performance | use client |
| `/hr/recruitment` | `src/app/hr/recruitment/page.tsx` | 128 | `RecruitmentManagementPage` | Recruitment Management | use client; React Query |
| `/hr/reports` | `src/app/hr/reports/page.tsx` | 34 | `ReportsPage` | Reports | use client; minimal UI |
| `/hr/stores` | `src/app/hr/stores/page.tsx` | 300 | `StoreManagementPage` | Store Management | use client; React Query; fetch/API; alert() |
| `/hr/succession` | `src/app/hr/succession/page.tsx` | 193 | `SuccessionPlanningPage` | Succession Planning | use client |
| `/hr/supervision/workday` | `src/app/hr/supervision/workday/page.tsx` | 449 | `WorkdaySupervisionPage` | Workday Supervision | use client |
| `/hr/time-tracking` | `src/app/hr/time-tracking/page.tsx` | 800 | `TimeTrackingPage` | Time Tracking | use client; fetch/API |
| `/hr/training` | `src/app/hr/training/page.tsx` | 28 | `TrainingPage` | Training | use client; minimal UI |
| `/hr/transfers` | `src/app/hr/transfers/page.tsx` | 147 | `TransferManagementPage` | Transfer Management | use client; fetch/API |

### 5.incentive: Module: incentive (8 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/incentive` | `src/app/incentive/page.tsx` | 341 | `IncentiveClaimsPage` | Incentive Management (HR/Admin) | use client; React Query; fetch/API |
| `/incentive/[id]` | `src/app/incentive/[id]/page.tsx` | 137 | `IncentiveClaimDetailPage` | Incentive Claim Details | use client; React Query |
| `/incentive/claim` | `src/app/incentive/claim/page.tsx` | 295 | `SubmitIncentiveClaimPage` | Submit Incentive Claim | use client; alert() |
| `/incentive/clawback` | `src/app/incentive/clawback/page.tsx` | 191 | `ClawbackPage` | Apply Claw-back | use client; alert() |
| `/incentive/create` | `src/app/incentive/create/page.tsx` | 179 | `CreateIncentiveClaimPage` | Create Incentive Claim | use client |
| `/incentive/create-department` | `src/app/incentive/create-department/page.tsx` | 372 | `CreateDepartmentIncentivePage` | Create Department Incentive | use client; alert() |
| `/incentive/create-performance` | `src/app/incentive/create-performance/page.tsx` | 763 | `CreatePerformanceIncentivePage` | Create Performance Incentive (Daily) | use client; alert() |
| `/incentive/my-claims` | `src/app/incentive/my-claims/page.tsx` | 293 | `MyIncentiveClaimsPage` | My Incentive Claims | use client |

### 5.leaves: Module: leaves (7 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/leaves` | `src/app/leaves/page.tsx` | 1033 | `LeavesPage` | — | use client; React Query; fetch/API |
| `/leaves/[id]` | `src/app/leaves/[id]/page.tsx` | 415 | `LeaveDetailsPage` | — | use client |
| `/leaves/applications` | `src/app/leaves/applications/page.tsx` | 359 | `MyApplicationsPage` | My Applications | use client |
| `/leaves/apply` | `src/app/leaves/apply/page.tsx` | 743 | `ApplyLeavePage` | Apply for Leave | use client |
| `/leaves/balance` | `src/app/leaves/balance/page.tsx` | 342 | `LeaveBalancePage` | 🏖️ My Leave Balance | use client |
| `/leaves/calendar` | `src/app/leaves/calendar/page.tsx` | 274 | `LeaveCalendarPage` | — | use client |
| `/leaves/dashboard` | `src/app/leaves/dashboard/page.tsx` | 358 | `LeaveDashboard` | 🏖️ Leave Dashboard | use client |

### 5.letters: Module: letters (3 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/letters` | `src/app/letters/page.tsx` | 485 | `HRLettersPage` | HR Letters | use client; alert() |
| `/letters/[id]` | `src/app/letters/[id]/page.tsx` | 248 | `LetterViewPage` | {getTypeLabel(letter.type)} | use client; alert() |
| `/letters/[id]/edit` | `src/app/letters/[id]/edit/page.tsx` | 259 | `LetterEditPage` | Edit {getTypeLabel(letter.type)} | use client; alert() |

### 5.my-workday: Module: my-workday (1 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/my-workday` | `src/app/my-workday/page.tsx` | 1069 | `MyWorkdayPage` | My Workday | use client; alert() |

### 5.payroll: Module: payroll (28 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/payroll` | `src/app/payroll/page.tsx` | 771 | `PayrollDashboardPage` | My Payroll | use client; React Query |
| `/payroll/analytics` | `src/app/payroll/analytics/page.tsx` | 457 | `PayrollAnalyticsPage` | Payroll Analytics | use client |
| `/payroll/analytics/compare` | `src/app/payroll/analytics/compare/page.tsx` | 524 | `PayrollComparePage` | Compare Periods | use client |
| `/payroll/approvals` | `src/app/payroll/approvals/page.tsx` | 680 | `PayrollApprovalsPage` | Payroll Approvals | use client; fetch/API |
| `/payroll/deductions/manage` | `src/app/payroll/deductions/manage/page.tsx` | 892 | `DeductionManagementPage` | — | use client; React Query |
| `/payroll/employees` | `src/app/payroll/employees/page.tsx` | 165 | `EmployeeSalaryManagementPage` | Employee Salary Management | use client; alert() |
| `/payroll/employees/[id]/salary` | `src/app/payroll/employees/[id]/salary/page.tsx` | 641 | `EmployeeSalaryDetailPage` | {employee.name} | use client |
| `/payroll/locked` | `src/app/payroll/locked/page.tsx` | 314 | `LockedPayrollsPage` | Locked Payrolls | use client; fetch/API |
| `/payroll/payslips` | `src/app/payroll/payslips/page.tsx` | 1060 | `PayslipGenerationPage` | My Payslips | use client |
| `/payroll/payslips/[id]/preview` | `src/app/payroll/payslips/[id]/preview/page.tsx` | 509 | `PayslipPreviewPage` | Payslip Preview | use client |
| `/payroll/payslips/preview` | `src/app/payroll/payslips/preview/page.tsx` | 517 | `PayslipPreviewPage` | Payslip Preview | use client; alert() |
| `/payroll/payslips/print/all` | `src/app/payroll/payslips/print/all/page.tsx` | 726 | `PrintAllPayslipsPage` | Print All Payslips | use client; alert() |
| `/payroll/payslips/send` | `src/app/payroll/payslips/send/page.tsx` | 188 | `SendPayslipsPage` | Send Payslips | use client; alert() |
| `/payroll/payslips/send/all` | `src/app/payroll/payslips/send/all/page.tsx` | 547 | `SendAllPayslipsPage` | Send All Payslips | use client; alert() |
| `/payroll/performance/preview` | `src/app/payroll/performance/preview/page.tsx` | 418 | `PerformancePreviewPage` | Performance Preview | use client |
| `/payroll/process` | `src/app/payroll/process/page.tsx` | 860 | `MonthlyPayrollProcessingPage` | Process Payroll | use client |
| `/payroll/process/[id]` | `src/app/payroll/process/[id]/page.tsx` | 716 | `IndividualEmployeePayrollCalculationPage` | {employee.name} - {employee.period} | use client |
| `/payroll/process/preview` | `src/app/payroll/process/preview/page.tsx` | 596 | `PayrollProcessPreviewPage` | Payroll workflow | use client |
| `/payroll/reports` | `src/app/payroll/reports/page.tsx` | 985 | `PayrollReportsPage` | Payroll Summary | use client; fetch/API |
| `/payroll/review` | `src/app/payroll/review/page.tsx` | 544 | `PayrollReviewPage` | Payroll Review | use client; alert() |
| `/payroll/salaries` | `src/app/payroll/salaries/page.tsx` | 503 | `EmployeeSalaryManagementPage` | Employee Salary Management | use client; alert() |
| `/payroll/salaries/add` | `src/app/payroll/salaries/add/page.tsx` | 476 | `AddSalaryPage` | Add Salary | use client |
| `/payroll/salaries/preview/adjustments` | `src/app/payroll/salaries/preview/adjustments/page.tsx` | 313 | `SalaryAdjustmentsPage` | Salary Adjustments | use client |
| `/payroll/salaries/preview/deductions` | `src/app/payroll/salaries/preview/deductions/page.tsx` | 320 | `SalaryDeductionsPage` | Salary Deductions | use client |
| `/payroll/salaries/preview/deductions/add` | `src/app/payroll/salaries/preview/deductions/add/page.tsx` | 277 | `AddDeductionPage` | Add Deduction | use client |
| `/payroll/salaries/preview/edit` | `src/app/payroll/salaries/preview/edit/page.tsx` | 472 | `SalaryPreviewEditPage` | Edit Salary Preview | use client |
| `/payroll/self-service` | `src/app/payroll/self-service/page.tsx` | 199 | `EmployeeSelfServicePage` | Employee Self Service | use client; alert() |
| `/payroll/settings` | `src/app/payroll/settings/page.tsx` | 96 | `PayrollSettingsPage` | Payroll Settings | use client; alert() |

### 5.performance: Module: performance (30 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/performance` | `src/app/performance/page.tsx` | 927 | `PerformanceManagementPage` | — | use client; alert() |
| `/performance/admin` | `src/app/performance/admin/page.tsx` | 524 | `AdminPerformanceDashboard` | — | use client; alert() |
| `/performance/admin/employees/[id]` | `src/app/performance/admin/employees/[id]/page.tsx` | 171 | `EmployeeDetailPage` | — | use client |
| `/performance/admin/incentive-structure` | `src/app/performance/admin/incentive-structure/page.tsx` | 180 | `IncentiveStructurePage` | — | use client; alert() |
| `/performance/admin/notifications` | `src/app/performance/admin/notifications/page.tsx` | 108 | `NotificationsPage` | Performance Review Completed | use client |
| `/performance/admin/reporting` | `src/app/performance/admin/reporting/page.tsx` | 191 | `ReportingPage` | — | use client; alert() |
| `/performance/admin/review-cycles` | `src/app/performance/admin/review-cycles/page.tsx` | 182 | `ReviewCyclesPage` | — | use client; alert() |
| `/performance/admin/rules` | `src/app/performance/admin/rules/page.tsx` | 174 | `PerformanceRulesPage` | — | use client; alert() |
| `/performance/admin/settings` | `src/app/performance/admin/settings/page.tsx` | 174 | `AdminSettingsPage` | — | use client; alert() |
| `/performance/admin/stores/[id]` | `src/app/performance/admin/stores/[id]/page.tsx` | 151 | `StoreDetailPage` | — | use client |
| `/performance/analytics` | `src/app/performance/analytics/page.tsx` | 473 | `PerformanceAnalytics` | Performance Analytics & Reporting | use client; alert() |
| `/performance/calibration` | `src/app/performance/calibration/page.tsx` | 193 | `PerformanceCalibrationPage` | Performance Calibration | use client |
| `/performance/coaching` | `src/app/performance/coaching/page.tsx` | 193 | `CoachingPage` | Coaching | use client |
| `/performance/dashboard` | `src/app/performance/dashboard/page.tsx` | 392 | `PerformanceDashboard` | — | use client; alert() |
| `/performance/development` | `src/app/performance/development/page.tsx` | 193 | `DevelopmentPlansPage` | Development Plans | use client |
| `/performance/employee` | `src/app/performance/employee/page.tsx` | 770 | `EmployeePerformanceDashboard` | Top Performer | use client; fetch/API; alert() |
| `/performance/feedback` | `src/app/performance/feedback/page.tsx` | 193 | `Feedback360Page` | 360 Feedback | use client |
| `/performance/goals` | `src/app/performance/goals/page.tsx` | 507 | `GoalManagement` | — | use client |
| `/performance/hr` | `src/app/performance/hr/page.tsx` | 413 | `HRPerformanceDashboard` | — | use client |
| `/performance/improvement` | `src/app/performance/improvement/page.tsx` | 193 | `PerformanceImprovementPage` | Performance Improvement | use client |
| `/performance/incentives` | `src/app/performance/incentives/page.tsx` | 383 | `IncentiveManagement` | — | use client |
| `/performance/kpis` | `src/app/performance/kpis/page.tsx` | 193 | `KPITrackingPage` | KPI Tracking | use client |
| `/performance/me` | `src/app/performance/me/page.tsx` | 343 | `MyPerformancePage` | My Performance | use client; React Query |
| `/performance/mentoring` | `src/app/performance/mentoring/page.tsx` | 193 | `MentoringPage` | Mentoring | use client |
| `/performance/recognition` | `src/app/performance/recognition/page.tsx` | 193 | `RecognitionPage` | Recognition | use client |
| `/performance/reports` | `src/app/performance/reports/page.tsx` | 193 | `PerformanceReportsPage` | Performance Reports | use client |
| `/performance/reviews` | `src/app/performance/reviews/page.tsx` | 382 | `PerformanceReviews` | Performance Reviews | use client |
| `/performance/role-selector` | `src/app/performance/role-selector/page.tsx` | 370 | `RoleSelector` | Performance Management System | use client |
| `/performance/succession` | `src/app/performance/succession/page.tsx` | 193 | `SuccessionPlanningPage` | Succession Planning | use client |
| `/performance/trends` | `src/app/performance/trends/page.tsx` | 193 | `PerformanceTrendsPage` | Performance Trends | use client |

### 5.recruitment: Module: recruitment (12 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/recruitment` | `src/app/recruitment/page.tsx` | 498 | `RecruitmentDashboard` | Senior Optometrist | use client; alert() |
| `/recruitment/analytics` | `src/app/recruitment/analytics/page.tsx` | 567 | `RecruitmentAnalyticsPage` | Recruitment Analytics | use client |
| `/recruitment/applications` | `src/app/recruitment/applications/page.tsx` | 524 | `ApplicationsPage` | Candidate Applications | use client; alert() |
| `/recruitment/applications/[id]` | `src/app/recruitment/applications/[id]/page.tsx` | 603 | `CandidateProfilePage` | {candidate.name} | use client; alert() |
| `/recruitment/candidates/search` | `src/app/recruitment/candidates/search/page.tsx` | 701 | `CandidateSearchPage` | Candidate Search | use client; alert() |
| `/recruitment/decisions` | `src/app/recruitment/decisions/page.tsx` | 528 | `HiringDecisionsPage` | Hiring Decisions | use client; alert() |
| `/recruitment/interviews` | `src/app/recruitment/interviews/page.tsx` | 586 | `InterviewsPage` | Interview Management | use client; alert() |
| `/recruitment/interviews/schedule` | `src/app/recruitment/interviews/schedule/page.tsx` | 673 | `ScheduleInterviewPage` | Schedule Interview | use client; alert() |
| `/recruitment/jobs` | `src/app/recruitment/jobs/page.tsx` | 461 | `JobPostingsPage` | Senior Optometrist | use client; alert() |
| `/recruitment/jobs/create` | `src/app/recruitment/jobs/create/page.tsx` | 646 | `CreateJobPostingPage` | Create Job Posting | use client; alert() |
| `/recruitment/offers` | `src/app/recruitment/offers/page.tsx` | 459 | `OfferLettersPage` | Offer Letters | use client; alert() |
| `/recruitment/settings` | `src/app/recruitment/settings/page.tsx` | 710 | `RecruitmentSettingsPage` | Recruitment Settings | use client; alert() |

### 5.reports: Module: reports (2 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/reports` | `src/app/reports/page.tsx` | 6 | `ReportsIndexPage` | — | minimal UI |
| `/reports/hr-jts` | `src/app/reports/hr-jts/page.tsx` | 387 | `HrJtsReportsPage` | HR &amp; JTS reports | use client; fetch/API |

### 5.roster: Module: roster (4 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/roster` | `src/app/roster/page.tsx` | 1058 | `RosterManagementPage` | View Attendance | use client; fetch/API |
| `/roster/settings` | `src/app/roster/settings/page.tsx` | 584 | `RosterSettingsPage` | Roster Settings | use client |
| `/roster/unified` | `src/app/roster/unified/page.tsx` | 1456 | `UnifiedRosterPage` | Unified Roster Management | use client; fetch/API |
| `/roster/workforce` | `src/app/roster/workforce/page.tsx` | 624 | `UnifiedWorkforcePage` | Etelios Workforce Engine | use client |

### 5.settings: Module: settings (2 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/settings` | `src/app/settings/page.tsx` | 1837 | `HRSettingsPage` | HR Settings | use client; alert() |
| `/settings/permission-matrix` | `src/app/settings/permission-matrix/page.tsx` | 536 | `PermissionMatrixPage` | — | use client |

### 5.sla: Module: sla (2 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/sla/alerts` | `src/app/sla/alerts/page.tsx` | 1170 | `SLAAlertsPage` | My SLA Alerts | use client; alert() |
| `/sla/config` | `src/app/sla/config/page.tsx` | 393 | `SLAConfigPage` | SLA Configuration | use client; alert() |

### 5.statutory: Module: statutory (5 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/statutory` | `src/app/statutory/page.tsx` | 426 | `StatutoryExportsPage` | Statutory Management | use client; React Query; fetch/API |
| `/statutory/deductions` | `src/app/statutory/deductions/page.tsx` | 337 | `StatutoryDeductionsPage` | Statutory Deductions | use client |
| `/statutory/form-16` | `src/app/statutory/form-16/page.tsx` | 281 | `Form16Page` | Form-16 | use client; alert() |
| `/statutory/generate/[type]` | `src/app/statutory/generate/[type]/page.tsx` | 151 | `GenerateStatutoryExportPage` | Generate {getTypeLabel(exportType)} | use client; alert() |
| `/statutory/my-documents` | `src/app/statutory/my-documents/page.tsx` | 329 | `MyStatutoryDocumentsPage` | Form-16 for FY 2023-24 | use client; React Query; alert() |

### 5.stores: Module: stores (3 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/stores` | `src/app/stores/page.tsx` | 1022 | `StoreManagementPage` | Total Stores | use client; alert() |
| `/stores/[id]` | `src/app/stores/[id]/page.tsx` | 267 | `StoreViewPage` | Store Details | use client; alert() |
| `/stores/[id]/edit` | `src/app/stores/[id]/edit/page.tsx` | 575 | `StoreEditPage` | Edit Store | use client; alert() |

### 5.tasks: Module: tasks (12 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/tasks` | `src/app/tasks/page.tsx` | 585 | `MyTasksPage` | My Tasks | use client |
| `/tasks/[id]` | `src/app/tasks/[id]/page.tsx` | 932 | `TaskDetailPage` | {task.title} | use client |
| `/tasks/analytics` | `src/app/tasks/analytics/page.tsx` | 569 | `JTSPerformanceAnalyticsPage` | Performance analytics | use client |
| `/tasks/approvals` | `src/app/tasks/approvals/page.tsx` | 776 | `TaskApprovalsPage` | Task Approvals | use client |
| `/tasks/board` | `src/app/tasks/board/page.tsx` | 2012 | `TaskBoardPage` | To Do | use client; TODO×1 |
| `/tasks/create` | `src/app/tasks/create/page.tsx` | 767 | `CreateTaskPage` | — | use client; fetch/API |
| `/tasks/founder-console` | `src/app/tasks/founder-console/page.tsx` | 262 | `FounderConsolePage` | — | use client |
| `/tasks/policy` | `src/app/tasks/policy/page.tsx` | 138 | `JtsPolicyPage` | — | use client |
| `/tasks/review-queue` | `src/app/tasks/review-queue/page.tsx` | 374 | `ReviewQueuePage` | Review queue | use client |
| `/tasks/review/[id]` | `src/app/tasks/review/[id]/page.tsx` | 388 | `ReviewTaskPage` | — | use client |
| `/tasks/reviews` | `src/app/tasks/reviews/page.tsx` | 649 | `JTSPerformanceReviewsPage` | My Performance Reviews | use client |
| `/tasks/self` | `src/app/tasks/self/page.tsx` | 276 | `CreateSelfTaskPage` | — | use client; React Query |

### 5.test-api: Module: test-api (1 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/test-api` | `src/app/test-api/page.tsx` | 125 | `TestAPIPage` | API Test Page | use client |

### 5.test-css: Module: test-css (1 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/test-css` | `src/app/test-css/page.tsx` | 35 | `TestCSSPage` | CSS Test Page | use client; minimal UI |

### 5.test-routes: Module: test-routes (1 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/test-routes` | `src/app/test-routes/page.tsx` | 252 | `TestRoutesPage` | Route Testing Dashboard | use client; fetch/API |

### 5.training: Module: training (13 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/training` | `src/app/training/page.tsx` | 514 | `TrainerDashboard` | — | use client |
| `/training/assign` | `src/app/training/assign/page.tsx` | 325 | `AssignmentsPage` | Assignments | use client |
| `/training/certifications` | `src/app/training/certifications/page.tsx` | 71 | `CertificationsPage` | Certifications | use client |
| `/training/create` | `src/app/training/create/page.tsx` | 925 | `CreateLessonPage` | Create Lesson | use client; alert() |
| `/training/learner` | `src/app/training/learner/page.tsx` | 155 | `LearnerDashboard` | BlueCut Pitch 101 | use client |
| `/training/learner/[id]` | `src/app/training/learner/[id]/page.tsx` | 288 | `TrainingDetailPage` | BlueCut Pitch 101 | use client |
| `/training/learner/[id]/certificate` | `src/app/training/learner/[id]/certificate/page.tsx` | 159 | `CertificatePage` | Training Certificate | use client; alert() |
| `/training/learner/[id]/quiz` | `src/app/training/learner/[id]/quiz/page.tsx` | 245 | `QuizPage` | — | use client |
| `/training/programs` | `src/app/training/programs/page.tsx` | 187 | `TrainingProgramsPage` | Training Programs | use client; alert() |
| `/training/progress` | `src/app/training/progress/page.tsx` | 134 | `TrainingProgressPage` | Training Progress | use client; alert() |
| `/training/reports` | `src/app/training/reports/page.tsx` | 115 | `TrainingReportsPage` | Training Reports | use client; alert() |
| `/training/settings` | `src/app/training/settings/page.tsx` | 68 | `SettingsPage` | Settings | use client |
| `/training/track` | `src/app/training/track/page.tsx` | 427 | `TrackProgressPage` | Track Progress | use client; alert() |

### 5.transfers: Module: transfers (1 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/transfers` | `src/app/transfers/page.tsx` | 710 | `TransferManagementPage` | Pending | use client |

### 5.workforce: Module: workforce (1 pages)

| URL | File | Lines | `export default` | Title / hint | Signals |
|-----|------|------:|--------------------|----------------|---------|
| `/workforce/workday` | `src/app/workforce/workday/page.tsx` | 408 | `UnifiedWorkforcePage` | Unified Workforce | use client; alert() |

---

## 6) Auto-generated BFF / API route catalogue (`src/app/api`)

Each row is one `route.ts`. **HTTP verbs** are parsed from `export async function GET` / `POST` / etc.

### 6.0 API totals by first segment

| Segment | `route.ts` files | Total lines |
|---------|-----------------:|------------:|
| `admin` | 2 | 127 |
| `analytics` | 1 | 92 |
| `attendance` | 16 | 3161 |
| `auth` | 3 | 647 |
| `benefits` | 7 | 777 |
| `compliance` | 4 | 632 |
| `documents` | 1 | 195 |
| `employees` | 6 | 1256 |
| `financial` | 1 | 143 |
| `geocode` | 1 | 97 |
| `health` | 1 | 34 |
| `hr` | 59 | 7381 |
| `hrms` | 3 | 705 |
| `jts` | 14 | 1539 |
| `leaves` | 2 | 139 |
| `letters` | 6 | 637 |
| `payroll` | 20 | 2564 |
| `payroll-workflow` | 1 | 148 |
| `permission` | 1 | 141 |
| `real-users` | 1 | 78 |
| `reports` | 1 | 227 |
| `roster` | 4 | 1131 |
| `settings` | 1 | 266 |
| `statutory` | 4 | 244 |
| `stores` | 1 | 170 |
| `tenants` | 1 | 41 |
| `time-tracking` | 5 | 539 |
| `training` | 9 | 979 |
| `transfers` | 4 | 419 |
| `v1` | 1 | 134 |
| `workday` | 2 | 287 |

### 6.admin: `admin` (2 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/admin/permissions/assign/route.ts` | 78 | POST |
| `api/admin/permissions/route.ts` | 49 | GET |

### 6.analytics: `analytics` (1 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/analytics/[...path]/route.ts` | 92 | DELETE, GET, PATCH, POST, PUT |

### 6.attendance: `attendance` (16 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/attendance/[id]/route.ts` | 474 | DELETE, GET, PUT |
| `api/attendance/bulk/route.ts` | 124 | POST |
| `api/attendance/check-in/route.ts` | 106 | POST |
| `api/attendance/check-out/route.ts` | 207 | POST |
| `api/attendance/clock-in/route.ts` | 97 | POST |
| `api/attendance/history/route.ts` | 83 | GET |
| `api/attendance/leave/approve/route.ts` | 121 | POST |
| `api/attendance/leave/balances/route.ts` | 71 | GET |
| `api/attendance/leave/route.ts` | 338 | GET, POST |
| `api/attendance/reports/route.ts` | 247 | GET, POST |
| `api/attendance/route.ts` | 387 | GET, POST |
| `api/attendance/selfie-image/route.ts` | 220 | GET |
| `api/attendance/settings/route.ts` | 160 | GET, POST, PUT |
| `api/attendance/stats/route.ts` | 225 | GET |
| `api/attendance/summary/route.ts` | 115 | GET |
| `api/attendance/today/route.ts` | 186 | GET |

### 6.auth: `auth` (3 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/auth/refresh/route.ts` | 138 | POST |
| `api/auth/register/route.ts` | 435 | POST |
| `api/auth/sync-token/route.ts` | 74 | POST |

### 6.benefits: `benefits` (7 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/benefits/[id]/route.ts` | 198 | DELETE, GET, PUT |
| `api/benefits/activity/route.ts` | 66 | GET |
| `api/benefits/analytics/route.ts` | 52 | GET |
| `api/benefits/enrollment/route.ts` | 182 | GET, POST |
| `api/benefits/pending-tasks/route.ts` | 53 | GET |
| `api/benefits/route.ts` | 170 | GET, POST |
| `api/benefits/stats/route.ts` | 56 | GET |

### 6.compliance: `compliance` (4 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/compliance/assignments/route.ts` | 152 | GET, POST |
| `api/compliance/policies/[id]/route.ts` | 199 | DELETE, GET, PUT |
| `api/compliance/policies/route.ts` | 136 | GET, POST |
| `api/compliance/stats/route.ts` | 145 | GET |

### 6.documents: `documents` (1 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/documents/upload/route.ts` | 195 | POST |

### 6.employees: `employees` (6 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/employees/[id]/assign-role/route.ts` | 98 | POST |
| `api/employees/[id]/route.ts` | 318 | DELETE, GET, PUT |
| `api/employees/[id]/status/route.ts` | 98 | PATCH |
| `api/employees/bulk-import/process/route.ts` | 169 | POST |
| `api/employees/bulk-import/route.ts` | 301 | POST |
| `api/employees/route.ts` | 272 | GET, POST |

### 6.financial: `financial` (1 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/financial/[[...path]]/route.ts` | 143 | DELETE, GET, PATCH, POST, PUT |

### 6.geocode: `geocode` (1 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/geocode/reverse/route.ts` | 97 | GET |

### 6.health: `health` (1 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/health/route.ts` | 34 | GET |

### 6.hr: `hr` (59 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/hr/[[...path]]/route.ts` | 71 | DELETE, GET, PATCH, POST, PUT |
| `api/hr/departments/[id]/route.ts` | 343 | DELETE, GET, PUT |
| `api/hr/departments/route.ts` | 373 | GET, POST |
| `api/hr/employees/[id]/assign-role/route.ts` | 114 | POST |
| `api/hr/employees/[id]/profile/route.ts` | 107 | GET |
| `api/hr/employees/[id]/route.ts` | 259 | GET, PUT |
| `api/hr/employees/[id]/status/route.ts` | 111 | PATCH |
| `api/hr/employees/bulk-actions/route.ts` | 128 | POST |
| `api/hr/employees/bulk-import/process/route.ts` | 178 | POST |
| `api/hr/employees/bulk-import/route.ts` | 299 | POST |
| `api/hr/employees/email/route.ts` | 114 | POST |
| `api/hr/employees/export/route.ts` | 123 | POST |
| `api/hr/employees/hierarchy/route.ts` | 89 | GET |
| `api/hr/employees/org-chart/route.ts` | 127 | GET |
| `api/hr/employees/route.ts` | 276 | GET, POST |
| `api/hr/gates/[[...path]]/route.ts` | 124 | GET, POST |
| `api/hr/holidays/route.ts` | 121 | GET, POST |
| `api/hr/incentive/claims/[id]/approve/route.ts` | 67 | POST |
| `api/hr/incentive/claims/[id]/reject/route.ts` | 67 | POST |
| `api/hr/incentive/claims/[id]/route.ts` | 65 | GET |
| `api/hr/incentive/claims/route.ts` | 119 | GET, POST |
| `api/hr/incentive/my-claims/route.ts` | 60 | GET |
| `api/hr/leave-ledger/route.ts` | 93 | GET |
| `api/hr/leave-requests/[id]/cancel/route.ts` | 107 | POST |
| `api/hr/leave-requests/[id]/route.ts` | 105 | GET |
| `api/hr/leave/blackout/route.ts` | 70 | GET |
| `api/hr/leave/mark-today/route.ts` | 78 | POST |
| `api/hr/leave/notification-settings/route.ts` | 112 | GET, PUT |
| `api/hr/leave/reports/route.ts` | 70 | GET |
| `api/hr/leave/workflow/route.ts` | 113 | GET, PUT |
| `api/hr/leaves/[id]/approve/route.ts` | 100 | POST |
| `api/hr/leaves/[id]/reject/route.ts` | 100 | POST |
| `api/hr/leaves/bulk-action/route.ts` | 88 | POST |
| `api/hr/leaves/route.ts` | 297 | GET, POST |
| `api/hr/onboarding/draft/route.ts` | 115 | GET, POST |
| `api/hr/onboarding/work-details/route.ts` | 70 | POST |
| `api/hr/payroll-runs/[id]/lock/route.ts` | 105 | POST |
| `api/hr/payroll-runs/[id]/override/route.ts` | 122 | POST |
| `api/hr/payroll-runs/[id]/post/route.ts` | 115 | POST |
| `api/hr/performance/analytics/route.ts` | 93 | GET |
| `api/hr/performance/data/route.ts` | 90 | GET |
| `api/hr/performance/me/metrics/route.ts` | 88 | GET |
| `api/hr/performance/me/peers/route.ts` | 88 | GET |
| `api/hr/performance/me/trends/route.ts` | 88 | GET |
| `api/hr/performance/reviews/route.ts` | 100 | GET |
| `api/hr/policies/leave/route.ts` | 101 | GET |
| `api/hr/policies/leave/types/[id]/route.ts` | 89 | PUT |
| `api/hr/policies/leave/types/route.ts` | 78 | POST |
| `api/hr/recruitment/jobs/route.ts` | 100 | GET |
| `api/hr/statutory/esi/route.ts` | 64 | POST |
| `api/hr/statutory/exports/route.ts` | 61 | GET |
| `api/hr/statutory/lwf/route.ts` | 64 | POST |
| `api/hr/statutory/pf/route.ts` | 64 | POST |
| `api/hr/statutory/tds/route.ts` | 64 | POST |
| `api/hr/statutory/validate/route.ts` | 64 | POST |
| `api/hr/stores/[id]/route.ts` | 302 | DELETE, GET, PUT |
| `api/hr/stores/route.ts` | 426 | GET, POST |
| `api/hr/work-details/route.ts` | 69 | POST |
| `api/hr/workforce/route.ts` | 93 | GET |

### 6.hrms: `hrms` (3 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/hrms/dashboard/departments/route.ts` | 203 | GET |
| `api/hrms/dashboard/recent-activities/route.ts` | 184 | GET |
| `api/hrms/dashboard/stats/route.ts` | 318 | GET |

### 6.jts: `jts` (14 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/jts/[[...path]]/route.ts` | 258 | DELETE, GET, PATCH, POST, PUT |
| `api/jts/escalations/console/route.ts` | 82 | GET |
| `api/jts/self-tasks/route.ts` | 9 | POST |
| `api/jts/tasks/[id]/attachments/[attachmentId]/presign-download/route.ts` | 70 | GET |
| `api/jts/tasks/[id]/route.ts` | 104 | GET |
| `api/jts/tasks/[id]/status/route.ts` | 160 | PATCH |
| `api/jts/tasks/[id]/subtasks/[subtaskId]/status/route.ts` | 73 | PATCH |
| `api/jts/tasks/[id]/subtasks/route.ts` | 97 | GET, POST |
| `api/jts/tasks/[id]/timer/route.ts` | 104 | GET |
| `api/jts/tasks/[id]/timer/start/route.ts` | 104 | POST |
| `api/jts/tasks/[id]/timer/stop/route.ts` | 104 | POST |
| `api/jts/tasks/route.ts` | 356 | GET, POST |
| `api/jts/tasks/self-tasks/route.ts` | 9 | POST |
| `api/jts/tasks/self/route.ts` | 9 | POST |

### 6.leaves: `leaves` (2 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/leaves/balance/route.ts` | 55 | GET |
| `api/leaves/route.ts` | 84 | GET |

### 6.letters: `letters` (6 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/letters/[id]/approve/route.ts` | 83 | POST |
| `api/letters/[id]/preview/route.ts` | 81 | GET |
| `api/letters/[id]/reject/route.ts` | 83 | POST |
| `api/letters/[id]/route.ts` | 160 | GET, PUT |
| `api/letters/[id]/submit/route.ts` | 83 | POST |
| `api/letters/route.ts` | 147 | GET, POST |

### 6.payroll: `payroll` (20 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/payroll/activity/route.ts` | 72 | GET |
| `api/payroll/analytics/route.ts` | 104 | GET, POST |
| `api/payroll/approvals/route.ts` | 139 | GET, POST |
| `api/payroll/employees/route.ts` | 144 | DELETE, GET, POST, PUT |
| `api/payroll/generate-payslips/route.ts` | 96 | POST |
| `api/payroll/locked/route.ts` | 56 | GET |
| `api/payroll/monthly/route.ts` | 96 | POST |
| `api/payroll/payslips/route.ts` | 185 | GET, POST, PUT |
| `api/payroll/pending-tasks/route.ts` | 72 | GET |
| `api/payroll/process/individual/route.ts` | 77 | POST |
| `api/payroll/process/route.ts` | 199 | GET, POST, PUT |
| `api/payroll/reports/route.ts` | 176 | GET, POST |
| `api/payroll/salary/adjustments/route.ts` | 125 | GET, POST |
| `api/payroll/salary/calculate/route.ts` | 96 | POST |
| `api/payroll/salary/deductions/route.ts` | 336 | DELETE, GET, POST, PUT |
| `api/payroll/salary/employee/[employeeId]/route.ts` | 106 | GET |
| `api/payroll/salary/preview/route.ts` | 182 | GET, POST, PUT |
| `api/payroll/stats/route.ts` | 125 | GET |
| `api/payroll/summary/[month]/[year]/route.ts` | 106 | GET |
| `api/payroll/validation/route.ts` | 72 | GET |

### 6.payroll-workflow: `payroll-workflow` (1 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/payroll-workflow/[[...path]]/route.ts` | 148 | DELETE, GET, PATCH, POST, PUT |

### 6.permission: `permission` (1 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/permission/[[...path]]/route.ts` | 141 | DELETE, GET, PATCH, POST, PUT |

### 6.real-users: `real-users` (1 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/real-users/[[...path]]/route.ts` | 78 | DELETE, GET, PATCH, POST, PUT |

### 6.reports: `reports` (1 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/reports/route.ts` | 227 | GET |

### 6.roster: `roster` (4 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/roster/route.ts` | 577 | DELETE, GET, POST, PUT |
| `api/roster/settings/route.ts` | 320 | GET, POST, PUT |
| `api/roster/sync-attendance/route.ts` | 102 | POST |
| `api/roster/upload/route.ts` | 132 | POST |

### 6.settings: `settings` (1 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/settings/route.ts` | 266 | GET, POST, PUT |

### 6.statutory: `statutory` (4 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/statutory/deductions/route.ts` | 58 | GET |
| `api/statutory/form-16/[year]/route.ts` | 65 | GET |
| `api/statutory/form-16/route.ts` | 60 | GET |
| `api/statutory/my-documents/route.ts` | 61 | GET |

### 6.stores: `stores` (1 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/stores/route.ts` | 170 | GET |

### 6.tenants: `tenants` (1 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/tenants/company/route.ts` | 41 | GET |

### 6.time-tracking: `time-tracking` (5 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/time-tracking/[id]/route.ts` | 123 | DELETE, GET |
| `api/time-tracking/[id]/stop/route.ts` | 94 | POST |
| `api/time-tracking/route.ts` | 160 | GET, POST |
| `api/time-tracking/start/route.ts` | 90 | POST |
| `api/time-tracking/stats/route.ts` | 72 | GET |

### 6.training: `training` (9 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/training/activity/route.ts` | 47 | GET |
| `api/training/assignments/route.ts` | 131 | GET, POST |
| `api/training/leaderboard/route.ts` | 39 | GET |
| `api/training/programs/route.ts` | 217 | GET, POST |
| `api/training/progress/route.ts` | 179 | GET |
| `api/training/progress/stats/route.ts` | 45 | GET |
| `api/training/reports/route.ts` | 78 | GET |
| `api/training/settings/route.ts` | 81 | GET, POST |
| `api/training/stats/route.ts` | 162 | GET |

### 6.transfers: `transfers` (4 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/transfers/[id]/approve/route.ts` | 83 | POST |
| `api/transfers/[id]/cancel/route.ts` | 81 | POST |
| `api/transfers/[id]/reject/route.ts` | 84 | POST |
| `api/transfers/route.ts` | 171 | GET, POST |

### 6.v1: `v1` (1 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/v1/notifications/[[...path]]/route.ts` | 134 | DELETE, GET, PATCH, POST, PUT |

### 6.workday: `workday` (2 handlers)

| Relative path | Lines | Exported verbs |
|-----------------|------:|----------------|
| `api/workday/config/route.ts` | 88 | GET, POST |
| `api/workday/unified/route.ts` | 199 | GET, POST |

---

## 7) Auto-generated client API files (`src/core/api`)

| File | Lines |
|------|------:|
| `src/core/api/attendanceApi.ts` | 65 |
| `src/core/api/attendanceLeaveListApi.ts` | 26 |
| `src/core/api/attendanceRosterTimeApi.ts` | 58 |
| `src/core/api/auditReadsApi.ts` | 12 |
| `src/core/api/benefitsHomeReadsApi.ts` | 44 |
| `src/core/api/benefitsListApi.ts` | 59 |
| `src/core/api/complianceReadsApi.ts` | 38 |
| `src/core/api/dashboardHrmsApi.ts` | 39 |
| `src/core/api/fnfIncentiveReadsApi.ts` | 22 |
| `src/core/api/hrAssetsReadsApi.ts` | 7 |
| `src/core/api/hrDepartmentsClientApi.ts` | 17 |
| `src/core/api/hrEmployeesApi.ts` | 32 |
| `src/core/api/hrEmployeesListApi.ts` | 18 |
| `src/core/api/hrLeaveDashboardApi.ts` | 189 |
| `src/core/api/hrLeaveExtraReadsApi.ts` | 27 |
| `src/core/api/hrLeaveHolidayCalendarApi.ts` | 128 |
| `src/core/api/hrLeavesListApi.ts` | 11 |
| `src/core/api/hrManagerTeamApi.ts` | 53 |
| `src/core/api/hrPoliciesApi.ts` | 36 |
| `src/core/api/hrRecruitmentApi.ts` | 30 |
| `src/core/api/hrStoreByIdApi.ts` | 7 |
| `src/core/api/hrStoresApi.ts` | 27 |
| `src/core/api/incentiveMyClaimsApi.ts` | 13 |
| `src/core/api/index.ts` | 158 |
| `src/core/api/myWorkdaySelfBundleApi.ts` | 215 |
| `src/core/api/payrollApprovalsApi.ts` | 13 |
| `src/core/api/payrollDashboardServiceReadsApi.ts` | 62 |
| `src/core/api/payrollEmployeesPageApi.ts` | 67 |
| `src/core/api/payrollMonthSummaryApi.ts` | 8 |
| `src/core/api/payrollPayslipsApi.ts` | 15 |
| `src/core/api/payrollProcessPageApi.ts` | 197 |
| `src/core/api/payrollReviewPageApi.ts` | 134 |
| `src/core/api/payrollSalaryApi.ts` | 86 |
| `src/core/api/payrollSalaryDeductionsApi.ts` | 13 |
| `src/core/api/payrollSalaryPreviewReadsApi.ts` | 12 |
| `src/core/api/payrollWorkflowCycleApi.ts` | 11 |
| `src/core/api/performanceReadsApi.ts` | 61 |
| `src/core/api/permissionMatrixApi.ts` | 236 |
| `src/core/api/queryKeys.ts` | 105 |
| `src/core/api/reportsLettersPayrollReportsApi.ts` | 22 |
| `src/core/api/rosterUnifiedProfileApi.ts` | 20 |
| `src/core/api/settingsBranchesApi.ts` | 17 |
| `src/core/api/statutoryApi.ts` | 7 |
| `src/core/api/statutoryHrReadsApi.ts` | 27 |
| `src/core/api/trainingProgressApi.ts` | 49 |
| `src/core/api/trainingReadsApi.ts` | 12 |
| `src/core/api/transfersReadsApi.ts` | 7 |
| `src/core/api/workdayConfigReadsApi.ts` | 7 |
| `src/core/api/workdayOversightBundleApi.ts` | 29 |


<!-- HRMS_GUIDE_AUTOGEN_END -->

---

## 8) Related documents

| Doc | Use when |
|-----|----------|
| `docs/ETELIOS_FRONTEND_REALITY_AUDIT.md` | **Proxy vs mock** reality for Shell, HRMS JTS/HR samples, other MFEs — not a full HRMS page list. |
| `docs/LOGIN_ATTENDANCE_FRONTEND_GUIDE.md` | Auth + attendance flows from a QA perspective. |
| `docs/ONBOARDING_ROSTER_ATTENDANCE_FRONTEND.md` | Onboarding / roster / attendance cross-links. |
| `docs/generated/PART_07_hrms_mfe_routes_api_core.md` | Machine counts and histograms. |

---

## 9) Maintaining this guide

1. **After any page, API route, or `src/core/api` change:** run **`pnpm run docs:hrms-structure`** so **§5–§7** stay accurate (counts, paths, signals).
2. When **sidebar** entries or tiers change, manually edit **§4** to match `SIDEBAR_SOURCE` in `packages/hrms-mfe/src/components/Sidebar.tsx`.
3. Optionally run **`pnpm run docs:generated`** for monorepo-wide manifests and attendance/payroll verb histograms.

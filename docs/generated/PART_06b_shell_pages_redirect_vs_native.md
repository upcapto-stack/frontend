# Part 06b — Shell `page.tsx`: redirect vs native (heuristic)

**Method:** Node scan of `packages/shell/app/**/page.tsx` via `tools/generate-shell-page-classification.mjs`.
**Epistemic mark:** heuristics only — open the file when behavior must be legally exact (same-origin `router.push` vs hard navigation).

**Generated at:** 2026-05-09T23:42:17.741Z
**Total pages:** 202

## Histogram

| Bucket | Count |
|--------|------:|
| `hrms_redirect` | 40 |
| `cross_origin_microservice_nav` | 22 |
| `likely_catch_all_bridge` | 16 |
| `native_shell_ui` | 124 |

## Tables by bucket

### hrms_redirect

| App-relative path | Note |
|-------------------|------|
| `app/attendance/list/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/attendance/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/attendance/reports/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/audit/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/benefits/list/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/benefits/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/compliance/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/compliance/policies/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/compliance/reports/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/employees/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/fnf/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/hrms/[[...path]]/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/incentive/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/leaves/applications/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/leaves/calendar/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/leaves/dashboard/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/leaves/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/letters/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/payroll/payslips/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/payroll/process/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/payroll/reports/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/payroll/salaries/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/performance/admin/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/performance/goals/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/performance/hr/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/performance/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/performance/reviews/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/recruitment/applications/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/recruitment/interviews/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/recruitment/jobs/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/recruitment/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/roster/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/settings/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/statutory/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/stores/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/training/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/training/programs/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/training/progress/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/training/reports/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |
| `app/transfers/page.tsx` | Uses `HRMSRedirect` (client handoff to HRMS MFE). |

### cross_origin_microservice_nav

| App-relative path | Note |
|-------------------|------|
| `app/admin/backup/page.tsx` | Hard navigation (`window.location` / `location.*`) plus microservice URL builders or auth append. |
| `app/admin/page.tsx` | Hard navigation with `get*Url` helpers from `microservice-urls` (typical MFE handoff). |
| `app/admin/users/page.tsx` | Hard navigation (`window.location` / `location.*`) plus microservice URL builders or auth append. |
| `app/attendance/[...path]/page.tsx` | Hard navigation (`window.location` / `location.*`) plus microservice URL builders or auth append. |
| `app/crm/[...path]/page.tsx` | Hard navigation (`window.location` / `location.*`) plus microservice URL builders or auth append. |
| `app/crm/page.tsx` | Hard navigation with `get*Url` helpers from `microservice-urls` (typical MFE handoff). |
| `app/dashboard/page.tsx` | Hard navigation (`window.location` / `location.*`) plus microservice URL builders or auth append. |
| `app/employees/[...path]/page.tsx` | Hard navigation (`window.location` / `location.*`) plus microservice URL builders or auth append. |
| `app/financial/[...path]/page.tsx` | Hard navigation (`window.location` / `location.*`) plus microservice URL builders or auth append. |
| `app/financial/page.tsx` | Hard navigation (`window.location` / `location.*`) plus microservice URL builders or auth append. |
| `app/hr/[...path]/page.tsx` | Hard navigation (`window.location` / `location.*`) plus microservice URL builders or auth append. |
| `app/hr/page.tsx` | Hard navigation (`window.location` / `location.*`) plus microservice URL builders or auth append. |
| `app/inventory/[...path]/page.tsx` | Hard navigation (`window.location` / `location.*`) plus microservice URL builders or auth append. |
| `app/inventory/page.tsx` | Hard navigation with `get*Url` helpers from `microservice-urls` (typical MFE handoff). |
| `app/leaves/[...path]/page.tsx` | Hard navigation (`window.location` / `location.*`) plus microservice URL builders or auth append. |
| `app/page.tsx` | Hard navigation with `get*Url` helpers from `microservice-urls` (typical MFE handoff). |
| `app/payroll/page.tsx` | Hard navigation (`window.location` / `location.*`) plus microservice URL builders or auth append. |
| `app/purchase/[...path]/page.tsx` | Hard navigation (`window.location` / `location.*`) plus microservice URL builders or auth append. |
| `app/reports/page.tsx` | Hard navigation (`window.location` / `location.*`) plus microservice URL builders or auth append. |
| `app/sales/[...path]/page.tsx` | Hard navigation (`window.location` / `location.*`) plus microservice URL builders or auth append. |
| `app/sales/page.tsx` | Hard navigation with `get*Url` helpers from `microservice-urls` (typical MFE handoff). |
| `app/tenant-admin/page.tsx` | Hard navigation (`window.location` / `location.*`) plus microservice URL builders or auth append. |

### likely_catch_all_bridge

| App-relative path | Note |
|-------------------|------|
| `app/audit/[...path]/page.tsx` | Catch-all route segment; if not matched above, treat as bridge-like and verify file. |
| `app/benefits/[...path]/page.tsx` | Catch-all route segment; if not matched above, treat as bridge-like and verify file. |
| `app/compliance/[...path]/page.tsx` | Catch-all route segment; if not matched above, treat as bridge-like and verify file. |
| `app/fnf/[...path]/page.tsx` | Catch-all route segment; if not matched above, treat as bridge-like and verify file. |
| `app/incentive/[...path]/page.tsx` | Catch-all route segment; if not matched above, treat as bridge-like and verify file. |
| `app/letters/[...path]/page.tsx` | Catch-all route segment; if not matched above, treat as bridge-like and verify file. |
| `app/orders/[...path]/page.tsx` | Catch-all route segment; if not matched above, treat as bridge-like and verify file. |
| `app/payroll/[...path]/page.tsx` | Catch-all route segment; if not matched above, treat as bridge-like and verify file. |
| `app/performance/[...path]/page.tsx` | Catch-all route segment; if not matched above, treat as bridge-like and verify file. |
| `app/pos/[...path]/page.tsx` | Catch-all route segment; if not matched above, treat as bridge-like and verify file. |
| `app/recruitment/[...path]/page.tsx` | Catch-all route segment; if not matched above, treat as bridge-like and verify file. |
| `app/roster/[...path]/page.tsx` | Catch-all route segment; if not matched above, treat as bridge-like and verify file. |
| `app/statutory/[...path]/page.tsx` | Catch-all route segment; if not matched above, treat as bridge-like and verify file. |
| `app/stores/[...path]/page.tsx` | Catch-all route segment; if not matched above, treat as bridge-like and verify file. |
| `app/training/[...path]/page.tsx` | Catch-all route segment; if not matched above, treat as bridge-like and verify file. |
| `app/transfers/[...path]/page.tsx` | Catch-all route segment; if not matched above, treat as bridge-like and verify file. |

### native_shell_ui

| App-relative path | Note |
|-------------------|------|
| `app/access-denied/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/activity/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/admin/activities/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/admin/analytics/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/admin/audit/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/admin/companies/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/admin/modules/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/admin/permissions/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/admin/settings/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/admin/super-admin/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/analytics/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/api-health/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/api-tester/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/auth/2fa/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/auth/activity/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/auth/analytics/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/auth/change-password/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/auth/forgot-password/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/auth/login/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/auth/profile/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/auth/register/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/auth/roles/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/auth/security/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/auth/users/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/catalog/products/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/company-overview/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/crm/appointments/calendar/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/customer-dashboard/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/customer/orders/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/customer/wallet/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/dashboard-overview/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/dashboard/admin/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/dashboard/employee/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/dashboard/finance-head/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/dashboard/finance-manager/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/dashboard/finance-staff/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/dashboard/finance/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/dashboard/hr-head/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/dashboard/hr-manager/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/dashboard/hr-staff/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/dashboard/hr/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/dashboard/inventory-head/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/dashboard/manager/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/dashboard/sales-manager/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/dashboard/sales-staff/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/dashboard/store-manager/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/dashboard/store-staff/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/dashboard/superadmin/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/documents/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/employee-dashboard/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/finance/invoices/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/finance/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/forgot-password/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/grocery/batch-expiry/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/grocery/weighted-items/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/hr-test/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/medical/doctors/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/medical/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/medical/patients/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/modules/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/monitoring/alerts/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/monitoring/applications/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/monitoring/dashboard/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/monitoring/database/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/monitoring/infrastructure/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/monitoring/logs/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/monitoring/metrics/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/monitoring/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/monitoring/performance/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/monitoring/reports/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/monitoring/settings/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/my-account/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/notifications/analytics/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/notifications/history/[id]/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/notifications/history/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/notifications/integration/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/notifications/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/notifications/reports/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/notifications/scheduling/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/notifications/send/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/notifications/settings/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/notifications/templates/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/optical/lens-wizard/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/optical/lims/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/optical/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/optical/rx-capture/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/orders/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/prescriptions/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/procurement/purchase-orders/create/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/procurement/purchase-orders/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/profile/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/qsr/combos/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/qsr/kitchen-display/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/qsr/table-service/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/register/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/reports/hub/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/reset-password/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/sales/prescriptions/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/smart-analytics/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/store-dashboard/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/storefront/cart/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/storefront/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/storefront/products/[id]/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/storefront/products/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/super-admin/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/tenant-admin/settings/analytics/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/tenant-admin/settings/backup/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/tenant-admin/settings/billing/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/tenant-admin/settings/branches/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/tenant-admin/settings/branding/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/tenant-admin/settings/company/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/tenant-admin/settings/compliance/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/tenant-admin/settings/isolation/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/tenant-admin/settings/migration/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/tenant-admin/settings/onboarding/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/tenant-admin/settings/organizations/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/tenant-admin/settings/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/tenant-admin/settings/restore/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/tenant-admin/settings/roles/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/tenant-admin/settings/scaling/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/tenant-admin/settings/security/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/tenant-admin/settings/usage/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/tenant-admin/settings/users/new/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |
| `app/tenant-admin/settings/users/page.tsx` | No HRMS redirect wrapper and no detected hard-off-origin handoff heuristics — shell-rendered UI (may still link out via `<Link>`). |

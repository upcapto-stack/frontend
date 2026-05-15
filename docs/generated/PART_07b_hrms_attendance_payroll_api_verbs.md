# Part 07b — HRMS attendance + payroll API verbs

**Method:** `tools/generate-hrms-attendance-payroll-api-verbs.mjs` scans `packages/hrms-mfe/src/app/api/{attendance,payroll}/**/route.ts` and lists exported `GET` / `POST` / `PUT` / `PATCH` / `DELETE` handlers (regex on source).
**Gap:** dynamic re-exports, barrel files, or non-standard handler shapes are not modeled.

**Generated at:** 2026-05-09T23:42:17.779Z
**Routes scanned:** 36

## Verb map

| Area | API tail (`src/app/api/…`) | Verbs |
|------|------------------------------|-------|
| `attendance` | `attendance` | GET, POST |
| `attendance` | `attendance/[id]` | DELETE, GET, PUT |
| `attendance` | `attendance/bulk` | POST |
| `attendance` | `attendance/check-in` | POST |
| `attendance` | `attendance/check-out` | POST |
| `attendance` | `attendance/clock-in` | POST |
| `attendance` | `attendance/history` | GET |
| `attendance` | `attendance/leave` | GET, POST |
| `attendance` | `attendance/leave/approve` | POST |
| `attendance` | `attendance/leave/balances` | GET |
| `attendance` | `attendance/reports` | GET, POST |
| `attendance` | `attendance/selfie-image` | GET |
| `attendance` | `attendance/settings` | GET, POST, PUT |
| `attendance` | `attendance/stats` | GET |
| `attendance` | `attendance/summary` | GET |
| `attendance` | `attendance/today` | GET |
| `payroll` | `payroll/activity` | GET |
| `payroll` | `payroll/analytics` | GET, POST |
| `payroll` | `payroll/approvals` | GET, POST |
| `payroll` | `payroll/employees` | DELETE, GET, POST, PUT |
| `payroll` | `payroll/generate-payslips` | POST |
| `payroll` | `payroll/locked` | GET |
| `payroll` | `payroll/monthly` | POST |
| `payroll` | `payroll/payslips` | GET, POST, PUT |
| `payroll` | `payroll/pending-tasks` | GET |
| `payroll` | `payroll/process` | GET, POST, PUT |
| `payroll` | `payroll/process/individual` | POST |
| `payroll` | `payroll/reports` | GET, POST |
| `payroll` | `payroll/salary/adjustments` | GET, POST |
| `payroll` | `payroll/salary/calculate` | POST |
| `payroll` | `payroll/salary/deductions` | DELETE, GET, POST, PUT |
| `payroll` | `payroll/salary/employee/[employeeId]` | GET |
| `payroll` | `payroll/salary/preview` | GET, POST, PUT |
| `payroll` | `payroll/stats` | GET |
| `payroll` | `payroll/summary/[month]/[year]` | GET |
| `payroll` | `payroll/validation` | GET |

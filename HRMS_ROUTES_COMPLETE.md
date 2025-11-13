# Complete HRMS Routes Reference

**Last Updated:** January 2025  
**HRMS Micro Frontend:** All available routes

---

## Table of Contents

1. [Dashboard & Main](#dashboard--main)
2. [Employee Management](#employee-management)
3. [Attendance Management](#attendance-management)
4. [Leave Management](#leave-management)
5. [Payroll Management](#payroll-management)
6. [Performance Management](#performance-management)
7. [Recruitment](#recruitment)
8. [Training & Development](#training--development)
9. [Benefits Management](#benefits-management)
10. [Compliance](#compliance)
11. [HR Module Routes](#hr-module-routes)
12. [Store Management](#store-management)
13. [Transfers](#transfers)
14. [Reports & Settings](#reports--settings)
15. [Letters](#letters)

---

## Dashboard & Main

| Route | Description |
|-------|-------------|
| `/` | Main HRMS Dashboard |
| `/dashboard` | Dashboard (alternative) |

---

## Employee Management

| Route | Description |
|-------|-------------|
| `/employees` | Employee List |
| `/employees/add` | Add New Employee |
| `/employees/new` | New Employee Form (alternative) |
| `/employees/[id]` | Employee Details |
| `/employees/[id]/edit` | Edit Employee |
| `/employees/onboarding` | Employee Onboarding |
| `/employees/onboarding/step1` | Onboarding Step 1 |
| `/employees/onboarding/step2` | Onboarding Step 2 |
| `/employees/onboarding/step3` | Onboarding Step 3 |
| `/employees/onboarding/step4` | Onboarding Step 4 |
| `/employees/onboarding/step5` | Onboarding Step 5 |
| `/employees/onboarding/bulk` | Bulk Onboarding |

---

## Attendance Management

| Route | Description |
|-------|-------------|
| `/attendance` | Attendance Dashboard |
| `/attendance/list` | Attendance List |
| `/attendance/[id]` | Attendance Record Details |
| `/attendance/[id]/edit` | Edit Attendance Record |
| `/attendance/mark` | Mark Attendance |
| `/attendance/approvals` | Attendance Approvals |
| `/attendance/bulk` | Bulk Attendance Operations |
| `/attendance/reports` | Attendance Reports |
| `/attendance/settings` | Attendance Settings |
| `/attendance/analytics` | Attendance Analytics |
| `/attendance/check-in-out` | Check In/Out |
| `/attendance/clock-in` | Clock In |
| `/attendance/clock-out` | Clock Out |
| `/attendance/daily-records` | Daily Records |
| `/attendance/history` | Attendance History |
| `/attendance/leaves` | Attendance Leaves |
| `/attendance/timesheets` | Timesheets |

---

## Leave Management

| Route | Description |
|-------|-------------|
| `/leaves` | Leave Management Dashboard |
| `/leaves/dashboard` | Leave Dashboard |
| `/leaves/apply` | Apply for Leave |
| `/leaves/apply 2` | Apply for Leave (alternative) |
| `/leaves/applications` | Leave Applications |
| `/leaves/[id]` | Leave Request Details |
| `/leaves/[id] 2` | Leave Request Details (alternative) |
| `/leaves/balance` | Leave Balance |
| `/leaves/calendar` | Leave Calendar |

### HR Leave Management Routes

| Route | Description |
|-------|-------------|
| `/hr/leave/dashboard` | HR Leave Dashboard |
| `/hr/leave/pending` | Pending Leave Requests |
| `/hr/leave/approved` | Approved Leaves |
| `/hr/leave/rejected` | Rejected Leaves |
| `/hr/leave/on-leave` | Employees On Leave |
| `/hr/leave/calendar` | Leave Calendar |
| `/hr/leave/expiring-balance` | Expiring Leave Balance |
| `/hr/leave/policies` | Leave Policies |
| `/hr/leave/policies/types/[id]/edit` | Edit Leave Policy Type |
| `/hr/leave/holidays` | Holiday Management |
| `/hr/leave/workflow` | Leave Workflow |
| `/hr/leave/reports` | Leave Reports |
| `/hr/leave/notifications` | Leave Notifications |
| `/hr/leave/approve/[id]` | Approve Leave Request |
| `/hr/leave/bulk-approve` | Bulk Approve Leaves |

---

## Payroll Management

| Route | Description |
|-------|-------------|
| `/payroll` | Payroll Dashboard |
| `/payroll/process` | Process Payroll |
| `/payroll/process/[id]` | Process Specific Payroll Run |
| `/payroll/process/preview` | Preview Payroll Processing |
| `/payroll/review` | Review Payroll |
| `/payroll/locked` | Locked Payroll Runs |
| `/payroll/approvals` | Payroll Approvals |
| `/payroll/analytics` | Payroll Analytics |
| `/payroll/analytics/compare` | Compare Payroll Analytics |
| `/payroll/reports` | Payroll Reports |
| `/payroll/settings` | Payroll Settings |
| `/payroll/self-service` | Employee Self-Service Payroll |

### Salary Management

| Route | Description |
|-------|-------------|
| `/payroll/salaries` | Salary Management |
| `/payroll/salaries/add` | Add Salary |
| `/payroll/salaries/preview/edit` | Edit Salary Preview |
| `/payroll/salaries/preview/adjustments` | Salary Adjustments |
| `/payroll/salaries/preview/deductions` | Salary Deductions |
| `/payroll/salaries/preview/deductions/add` | Add Deduction |

### Payslips

| Route | Description |
|-------|-------------|
| `/payroll/payslips` | Payslips List |
| `/payroll/payslips/[id]/preview` | Preview Payslip |
| `/payroll/payslips/preview` | Payslip Preview (general) |
| `/payroll/payslips/send` | Send Payslip |
| `/payroll/payslips/send/all` | Send All Payslips |
| `/payroll/payslips/print/all` | Print All Payslips |

### Payroll Employees

| Route | Description |
|-------|-------------|
| `/payroll/employees` | Payroll Employees List |
| `/payroll/employees/[id]/salary` | Employee Salary Details |

### Payroll Performance

| Route | Description |
|-------|-------------|
| `/payroll/performance/preview` | Performance-Based Payroll Preview |

### Deductions

| Route | Description |
|-------|-------------|
| `/payroll/deductions/manage` | Manage Deductions |

---

## Performance Management

| Route | Description |
|-------|-------------|
| `/performance` | Performance Dashboard |
| `/performance/dashboard` | Performance Dashboard (detailed) |
| `/performance/role-selector` | Select Performance Role |
| `/performance/admin` | Admin Performance View |
| `/performance/hr` | HR Performance View |
| `/performance/employee` | Employee Performance View |
| `/performance/reviews` | Performance Reviews |
| `/performance/goals` | Performance Goals |
| `/performance/kpis` | Key Performance Indicators |
| `/performance/analytics` | Performance Analytics |
| `/performance/reports` | Performance Reports |
| `/performance/trends` | Performance Trends |
| `/performance/feedback` | Performance Feedback |
| `/performance/coaching` | Performance Coaching |
| `/performance/mentoring` | Mentoring Programs |
| `/performance/development` | Development Plans |
| `/performance/recognition` | Recognition & Rewards |
| `/performance/incentives` | Incentive Management |
| `/performance/calibration` | Performance Calibration |
| `/performance/improvement` | Performance Improvement Plans |
| `/performance/succession` | Succession Planning |

---

## Recruitment

| Route | Description |
|-------|-------------|
| `/recruitment` | Recruitment Dashboard |
| `/recruitment/jobs` | Job Postings |
| `/recruitment/jobs 2` | Job Postings (alternative) |
| `/recruitment/jobs/create` | Create Job Posting |
| `/recruitment/candidates/search` | Search Candidates |
| `/recruitment/candidates 2` | Candidates (alternative) |
| `/recruitment/applications` | Job Applications |
| `/recruitment/applications 2` | Applications (alternative) |
| `/recruitment/applications/[id]` | Application Details |
| `/recruitment/interviews` | Interviews |
| `/recruitment/interviews 2` | Interviews (alternative) |
| `/recruitment/interviews/schedule` | Schedule Interview |
| `/recruitment/offers` | Job Offers |
| `/recruitment/offers 2` | Offers (alternative) |
| `/recruitment/decisions` | Hiring Decisions |
| `/recruitment/decisions 2` | Decisions (alternative) |
| `/recruitment/analytics` | Recruitment Analytics |
| `/recruitment/analytics 2` | Analytics (alternative) |
| `/recruitment/settings` | Recruitment Settings |
| `/recruitment/settings 2` | Settings (alternative) |

---

## Training & Development

| Route | Description |
|-------|-------------|
| `/training` | Training Dashboard |
| `/training/programs` | Training Programs |
| `/training/create` | Create Training Program |
| `/training/assign` | Assign Training |
| `/training/progress` | Training Progress |
| `/training/track` | Track Training |
| `/training/certifications` | Certifications |
| `/training/learner` | Learner View |
| `/training/reports` | Training Reports |
| `/training/settings` | Training Settings |

---

## Benefits Management

| Route | Description |
|-------|-------------|
| `/benefits` | Benefits Dashboard |
| `/benefits/list` | Benefits List |
| `/benefits/add` | Add Benefit |
| `/benefits/edit/[id]` | Edit Benefit |
| `/benefits/view/[id]` | View Benefit Details |
| `/benefits/enroll` | Enroll in Benefits |
| `/benefits/self-service` | Employee Self-Service Benefits |
| `/benefits/analytics` | Benefits Analytics |

---

## Compliance

| Route | Description |
|-------|-------------|
| `/compliance` | Compliance Dashboard |
| `/compliance/policies` | Compliance Policies |
| `/compliance/policies 2` | Policies (alternative) |
| `/compliance/policies/create` | Create Policy |
| `/compliance/assign` | Assign Compliance |
| `/compliance/assign 2` | Assign (alternative) |
| `/compliance/tracking` | Compliance Tracking |
| `/compliance/tracking 2` | Tracking (alternative) |
| `/compliance/audit` | Compliance Audit |
| `/compliance/audit 2` | Audit (alternative) |
| `/compliance/reports` | Compliance Reports |
| `/compliance/reports 2` | Reports (alternative) |
| `/compliance/settings` | Compliance Settings |
| `/compliance/settings 2` | Settings (alternative) |

---

## HR Module Routes

These routes are under the `/hr` prefix and provide HR-specific views:

### HR Core

| Route | Description |
|-------|-------------|
| `/hr/dashboard` | HR Dashboard |
| `/hr/employees` | HR Employee Management |
| `/hr/stores` | Store Management |
| `/hr/transfers` | Transfer Management |
| `/hr/reports` | HR Reports |

### HR Operations

| Route | Description |
|-------|-------------|
| `/hr/attendance` | HR Attendance View |
| `/hr/attendance/check-in` | Attendance Check-In |
| `/hr/benefits` | HR Benefits Management |
| `/hr/compensation` | Compensation Management |
| `/hr/compliance` | HR Compliance |
| `/hr/documents` | Document Management |
| `/hr/assets` | Asset Management |
| `/hr/recruitment` | HR Recruitment |
| `/hr/training` | HR Training Management |
| `/hr/performance` | HR Performance Management |
| `/hr/time-tracking` | Time Tracking |
| `/hr/onboarding` | HR Onboarding |

### HR Organization

| Route | Description |
|-------|-------------|
| `/hr/org-chart` | Organization Chart |
| `/hr/hierarchy` | Organization Hierarchy |
| `/hr/departments` | Department Management |
| `/hr/positions` | Position Management |
| `/hr/succession` | Succession Planning |

### HR Self-Service

| Route | Description |
|-------|-------------|
| `/hr/employee-self-service` | Employee Self-Service Portal |
| `/hr/manager-self-service` | Manager Self-Service Portal |

### HR Attendance & Leave

| Route | Description |
|-------|-------------|
| `/hr/attendance-approval` | Attendance Approval |
| `/hr/attendance-reports` | Attendance Reports |

---

## Store Management

| Route | Description |
|-------|-------------|
| `/stores` | Store Management Dashboard |

---

## Transfers

| Route | Description |
|-------|-------------|
| `/transfers` | Transfer Management |

---

## Reports & Settings

| Route | Description |
|-------|-------------|
| `/reports` | Reports Dashboard |
| `/settings` | Settings |

---

## Letters

| Route | Description |
|-------|-------------|
| `/letters` | HR Letters Management |

---

## Additional Routes

### Test & Debug Routes

| Route | Description |
|-------|-------------|
| `/test-routes` | Test Routes Page |
| `/test-api` | API Testing |
| `/test-css` | CSS Testing |

---

## Route Statistics

- **Total Routes:** ~200+ routes
- **Main Modules:** 10
- **HR Sub-modules:** 15+
- **Dynamic Routes:** 20+ (using `[id]` parameters)

---

## Route Patterns

### Static Routes
- `/employees` - List view
- `/employees/add` - Create form
- `/payroll/process` - Action page

### Dynamic Routes
- `/employees/[id]` - Detail view
- `/employees/[id]/edit` - Edit form
- `/payroll/process/[id]` - Specific process

### Nested Routes
- `/hr/leave/dashboard` - HR module > Leave submodule
- `/payroll/salaries/preview/deductions` - Deep nesting

---

## Notes

1. **Alternative Routes**: Some routes have numbered alternatives (e.g., `/recruitment/jobs 2`). These may be duplicates or different versions.

2. **HR Module Routes**: Routes under `/hr` prefix provide HR-specific views and may have different functionality than their base routes.

3. **Dynamic Parameters**: Routes with `[id]` are dynamic and accept employee IDs, leave request IDs, payroll run IDs, etc.

4. **Route Organization**: Routes are organized by feature/module for better maintainability.

---

**Last Updated:** January 2025  
**Maintained By:** HRMS Development Team


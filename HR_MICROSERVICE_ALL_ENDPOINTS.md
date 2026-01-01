# HR Microservice - Complete Endpoints List

## 📋 Overview
This document lists ALL endpoints in the HR microservice:
- **Internal Endpoints**: Next.js API routes (`/app/api/**/route.ts`)
- **External Endpoints**: Backend API calls (what frontend calls)
- **Inconsistencies**: Endpoints that need fixing

---

## 🔴 INCONSISTENT ENDPOINTS (Need Fixing)

### 1. **Stores Endpoints** ⚠️
- ❌ `/api/stores` → Should be `/api/hr/stores`
- ✅ `/api/hr/stores` (Correct)
- **Status**: Fixed in frontend, but `/api/stores` route handler still exists for backward compatibility

### 2. **Employees Endpoints** ⚠️
- ❌ `/api/employees` → Should be `/api/hr/employees`
- ✅ `/api/hr/employees` (Correct)
- **Status**: Both exist - `/api/employees` should redirect to `/api/hr/employees`

### 3. **Performance Endpoints** ⚠️
- ❌ `/api/performance/me/metrics` → Should be `/api/hr/performance/me/metrics`
- ❌ `/api/performance/performance-data` → Should be `/api/hr/performance/data`
- ✅ `/api/hr/performance/analytics` (Correct)
- ✅ `/api/hr/performance/reviews` (Correct)

---

## 📁 INTERNAL ENDPOINTS (Next.js API Routes)

### **Employee Management**

#### `/api/hr/employees`
- `GET /api/hr/employees` - List employees
- `POST /api/hr/employees` - Create employee
- **Backend**: `GET/POST https://98.70.245.87/api/hr/employees`

#### `/api/hr/employees/[id]`
- `GET /api/hr/employees/[id]` - Get employee by ID
- `PUT /api/hr/employees/[id]` - Update employee
- **Backend**: `GET/PUT https://98.70.245.87/api/hr/employees/{id}`

#### `/api/hr/employees/[id]/status`
- `PATCH /api/hr/employees/[id]/status` - Update employee status
- **Backend**: `PATCH https://98.70.245.87/api/hr/employees/{id}/status`

#### `/api/hr/employees/[id]/assign-role`
- `POST /api/hr/employees/[id]/assign-role` - Assign role to employee
- **Backend**: `POST https://98.70.245.87/api/hr/employees/{id}/assign-role`

#### `/api/hr/employees/[id]/profile`
- `GET /api/hr/employees/[id]/profile` - Get employee profile
- **Backend**: `GET https://98.70.245.87/api/hr/employees/{id}/profile`

#### `/api/hr/employees/[id]/hierarchy`
- `GET /api/hr/employees/hierarchy` - Get employee hierarchy
- **Backend**: `GET https://98.70.245.87/api/hr/employees/hierarchy`

#### `/api/hr/employees/org-chart`
- `GET /api/hr/employees/org-chart` - Get organization chart
- **Backend**: `GET https://98.70.245.87/api/hr/employees/org-chart`

#### `/api/hr/employees/bulk-import`
- `POST /api/hr/employees/bulk-import` - Upload bulk import file
- **Backend**: `POST https://98.70.245.87/api/hr/employees/bulk-import`

#### `/api/hr/employees/bulk-import/process`
- `POST /api/hr/employees/bulk-import/process` - Process bulk import
- **Backend**: `POST https://98.70.245.87/api/hr/employees/bulk-import/process`

#### `/api/employees` (Legacy - Should redirect)
- `GET /api/employees` - Legacy endpoint
- **Status**: Should redirect to `/api/hr/employees`

#### `/api/employees/[id]` (Legacy - Should redirect)
- `GET /api/employees/[id]` - Legacy endpoint
- **Status**: Should redirect to `/api/hr/employees/[id]`

#### `/api/employees/[id]/status` (Legacy - Should redirect)
- `PATCH /api/employees/[id]/status` - Legacy endpoint
- **Status**: Should redirect to `/api/hr/employees/[id]/status`

#### `/api/employees/[id]/assign-role` (Legacy - Should redirect)
- `POST /api/employees/[id]/assign-role` - Legacy endpoint
- **Status**: Should redirect to `/api/hr/employees/[id]/assign-role`

#### `/api/employees/bulk-import` (Legacy - Should redirect)
- `POST /api/employees/bulk-import` - Legacy endpoint
- **Status**: Should redirect to `/api/hr/employees/bulk-import`

#### `/api/employees/bulk-import/process` (Legacy - Should redirect)
- `POST /api/employees/bulk-import/process` - Legacy endpoint
- **Status**: Should redirect to `/api/hr/employees/bulk-import/process`

---

### **Department Management**

#### `/api/hr/departments`
- `GET /api/hr/departments` - List departments
- `POST /api/hr/departments` - Create department
- **Backend**: `GET/POST https://98.70.245.87/api/hr/departments`

#### `/api/hr/departments/[id]`
- `GET /api/hr/departments/[id]` - Get department by ID
- `PUT /api/hr/departments/[id]` - Update department
- `DELETE /api/hr/departments/[id]` - Delete department
- **Backend**: `GET/PUT/DELETE https://98.70.245.87/api/hr/departments/{id}`

---

### **Store Management**

#### `/api/hr/stores`
- `GET /api/hr/stores` - List stores
- `POST /api/hr/stores` - Create store
- **Backend**: `GET/POST https://98.70.245.87/api/hr/stores`

#### `/api/hr/stores/[id]`
- `GET /api/hr/stores/[id]` - Get store by ID
- `PUT /api/hr/stores/[id]` - Update store
- `DELETE /api/hr/stores/[id]` - Delete store
- **Backend**: `GET/PUT/DELETE https://98.70.245.87/api/hr/stores/{id}`

#### `/api/stores` (Legacy - Should redirect)
- `GET /api/stores` - Legacy endpoint
- **Status**: Should redirect to `/api/hr/stores` (Fixed in frontend)

---

### **Leave Management**

#### `/api/hr/leaves`
- `GET /api/hr/leaves` - List leaves
- `POST /api/hr/leaves` - Create leave request
- **Backend**: `GET/POST https://98.70.245.87/api/hr/leaves`

#### `/api/hr/leaves/[id]/approve`
- `POST /api/hr/leaves/[id]/approve` - Approve leave
- **Backend**: `POST https://98.70.245.87/api/hr/leaves/{id}/approve`

#### `/api/hr/leaves/[id]/reject`
- `POST /api/hr/leaves/[id]/reject` - Reject leave
- **Backend**: `POST https://98.70.245.87/api/hr/leaves/{id}/reject`

#### `/api/hr/leave-requests/[id]`
- `GET /api/hr/leave-requests/[id]` - Get leave request
- `PUT /api/hr/leave-requests/[id]` - Update leave request
- **Backend**: `GET/PUT https://98.70.245.87/api/hr/leave-requests/{id}`

#### `/api/hr/leave-requests/[id]/cancel`
- `POST /api/hr/leave-requests/[id]/cancel` - Cancel leave request
- **Backend**: `POST https://98.70.245.87/api/hr/leave-requests/{id}/cancel`

#### `/api/hr/leave-ledger`
- `GET /api/hr/leave-ledger` - Get leave ledger
- **Backend**: `GET https://98.70.245.87/api/hr/leave-ledger`

#### `/api/hr/policies/leave`
- `GET /api/hr/policies/leave` - Get leave policies
- `POST /api/hr/policies/leave` - Create leave policy
- **Backend**: `GET/POST https://98.70.245.87/api/hr/policies/leave`

#### `/api/attendance/leave`
- `GET /api/attendance/leave` - Get leave requests (attendance service)
- `POST /api/attendance/leave` - Create leave request
- **Backend**: `GET/POST https://98.70.245.87/api/attendance/leave`

#### `/api/attendance/leave/approve`
- `POST /api/attendance/leave/approve` - Approve leave
- **Backend**: `POST https://98.70.245.87/api/attendance/leave/approve`

---

### **Attendance Management**

#### `/api/attendance`
- `GET /api/attendance` - List attendance records
- `POST /api/attendance` - Create attendance record
- **Backend**: `GET/POST https://98.70.245.87/api/attendance`

#### `/api/attendance/today`
- `GET /api/attendance/today` - Get today's attendance
- **Backend**: `GET https://98.70.245.87/api/attendance/today`

#### `/api/attendance/check-in`
- `POST /api/attendance/check-in` - Check in
- **Backend**: `POST https://98.70.245.87/api/attendance/check-in`

#### `/api/attendance/check-out`
- `POST /api/attendance/check-out` - Check out
- **Backend**: `POST https://98.70.245.87/api/attendance/check-out`

#### `/api/attendance/bulk`
- `POST /api/attendance/bulk` - Bulk attendance upload
- **Backend**: `POST https://98.70.245.87/api/attendance/bulk`

#### `/api/attendance/stats`
- `GET /api/attendance/stats` - Get attendance statistics
- **Backend**: `GET https://98.70.245.87/api/attendance/stats`

#### `/api/attendance/reports`
- `GET /api/attendance/reports` - Get attendance reports
- **Backend**: `GET https://98.70.245.87/api/attendance/reports`

#### `/api/attendance/settings`
- `GET /api/attendance/settings` - Get attendance settings
- `POST /api/attendance/settings` - Update attendance settings
- **Backend**: `GET/POST https://98.70.245.87/api/attendance/settings`

---

### **Performance Management**

#### `/api/hr/performance/analytics`
- `GET /api/hr/performance/analytics` - Get performance analytics
- **Backend**: `GET https://98.70.245.87/api/hr/performance/analytics`

#### `/api/hr/performance/reviews`
- `GET /api/hr/performance/reviews` - Get performance reviews
- **Backend**: `GET https://98.70.245.87/api/hr/performance/reviews`

#### `/api/performance/me/metrics` (Inconsistent)
- `GET /api/performance/me/metrics` - Get my performance metrics
- **Status**: Should be `/api/hr/performance/me/metrics`
- **Backend**: `GET https://98.70.245.87/api/hr/performance/me/metrics`

#### `/api/performance/performance-data` (Inconsistent)
- `GET /api/performance/performance-data` - Get performance data
- **Status**: Should be `/api/hr/performance/data`
- **Backend**: `GET https://98.70.245.87/api/hr/performance/data`

---

### **Payroll Management**

#### `/api/payroll/process`
- `POST /api/payroll/process` - Process payroll
- **Backend**: `POST https://98.70.245.87/api/payroll/process`

#### `/api/payroll/process/individual`
- `POST /api/payroll/process/individual` - Process individual payroll
- **Backend**: `POST https://98.70.245.87/api/payroll/process/individual`

#### `/api/payroll/monthly`
- `POST /api/payroll/monthly` - Process monthly payroll
- **Backend**: `POST https://98.70.245.87/api/payroll/monthly`

#### `/api/payroll/generate-payslips`
- `POST /api/payroll/generate-payslips` - Generate payslips
- **Backend**: `POST https://98.70.245.87/api/payroll/generate-payslips`

#### `/api/payroll/locked`
- `GET /api/payroll/locked` - Get locked payrolls
- **Backend**: `GET https://98.70.245.87/api/payroll/locked`

#### `/api/payroll/approvals`
- `GET /api/payroll/approvals` - Get payroll approvals
- `POST /api/payroll/approvals` - Create payroll approval
- **Backend**: `GET/POST https://98.70.245.87/api/payroll/approvals`

#### `/api/payroll/reports`
- `GET /api/payroll/reports` - Get payroll reports
- **Backend**: `GET https://98.70.245.87/api/payroll/reports`

#### `/api/payroll/stats`
- `GET /api/payroll/stats` - Get payroll statistics
- **Backend**: `GET https://98.70.245.87/api/payroll/stats`

#### `/api/payroll/analytics`
- `GET /api/payroll/analytics` - Get payroll analytics
- **Backend**: `GET https://98.70.245.87/api/payroll/analytics`

#### `/api/payroll/employees`
- `GET /api/payroll/employees` - Get payroll employees
- **Backend**: `GET https://98.70.245.87/api/payroll/employees`

#### `/api/payroll/payslips`
- `GET /api/payroll/payslips` - Get payslips
- **Backend**: `GET https://98.70.245.87/api/payroll/payslips`

#### `/api/payroll/salary/calculate`
- `POST /api/payroll/salary/calculate` - Calculate salary
- **Backend**: `POST https://98.70.245.87/api/payroll/salary/calculate`

#### `/api/payroll/salary/preview`
- `GET /api/payroll/salary/preview` - Get salary preview
- **Backend**: `GET https://98.70.245.87/api/payroll/salary/preview`

#### `/api/payroll/salary/deductions`
- `GET /api/payroll/salary/deductions` - Get salary deductions
- `POST /api/payroll/salary/deductions` - Create deduction
- `PUT /api/payroll/salary/deductions` - Update deduction
- `DELETE /api/payroll/salary/deductions` - Delete deduction
- **Backend**: `GET/POST/PUT/DELETE https://98.70.245.87/api/payroll/salary/deductions`

#### `/api/payroll/salary/adjustments`
- `GET /api/payroll/salary/adjustments` - Get salary adjustments
- `POST /api/payroll/salary/adjustments` - Create adjustment
- **Backend**: `GET/POST https://98.70.245.87/api/payroll/salary/adjustments`

#### `/api/payroll/salary/employee/[employeeId]`
- `GET /api/payroll/salary/employee/[employeeId]` - Get employee salary
- **Backend**: `GET https://98.70.245.87/api/payroll/salary/employee/{employeeId}`

#### `/api/payroll/summary/[month]/[year]`
- `GET /api/payroll/summary/[month]/[year]` - Get payroll summary
- **Backend**: `GET https://98.70.245.87/api/payroll/summary/{month}/{year}`

#### `/api/hr/payroll-runs/[id]/lock`
- `POST /api/hr/payroll-runs/[id]/lock` - Lock payroll run
- **Backend**: `POST https://98.70.245.87/api/hr/payroll-runs/{id}/lock`

#### `/api/hr/payroll-runs/[id]/override`
- `POST /api/hr/payroll-runs/[id]/override` - Override payroll run
- **Backend**: `POST https://98.70.245.87/api/hr/payroll-runs/{id}/override`

#### `/api/hr/payroll-runs/[id]/post`
- `POST /api/hr/payroll-runs/[id]/post` - Post payroll run
- **Backend**: `POST https://98.70.245.87/api/hr/payroll-runs/{id}/post`

---

### **Benefits Management**

#### `/api/benefits`
- `GET /api/benefits` - List benefits
- `POST /api/benefits` - Create benefit
- **Backend**: `GET/POST https://98.70.245.87/api/benefits`

#### `/api/benefits/[id]`
- `GET /api/benefits/[id]` - Get benefit by ID
- `PUT /api/benefits/[id]` - Update benefit
- `DELETE /api/benefits/[id]` - Delete benefit
- **Backend**: `GET/PUT/DELETE https://98.70.245.87/api/benefits/{id}`

#### `/api/benefits/enrollment`
- `GET /api/benefits/enrollment` - Get enrollments
- `POST /api/benefits/enrollment` - Enroll in benefit
- **Backend**: `GET/POST https://98.70.245.87/api/benefits/enrollment`

#### `/api/benefits/analytics`
- `GET /api/benefits/analytics` - Get benefits analytics
- **Backend**: `GET https://98.70.245.87/api/benefits/analytics`

#### `/api/benefits/stats`
- `GET /api/benefits/stats` - Get benefits statistics
- **Backend**: `GET https://98.70.245.87/api/benefits/stats`

#### `/api/benefits/activity`
- `GET /api/benefits/activity` - Get benefits activity
- **Backend**: `GET https://98.70.245.87/api/benefits/activity`

#### `/api/benefits/pending-tasks`
- `GET /api/benefits/pending-tasks` - Get pending tasks
- **Backend**: `GET https://98.70.245.87/api/benefits/pending-tasks`

---

### **Training Management**

#### `/api/training/programs`
- `GET /api/training/programs` - List training programs
- `POST /api/training/programs` - Create training program
- **Backend**: `GET/POST https://98.70.245.87/api/training/programs`

#### `/api/training/progress`
- `GET /api/training/progress` - Get training progress
- **Backend**: `GET https://98.70.245.87/api/training/progress`

#### `/api/training/progress/stats`
- `GET /api/training/progress/stats` - Get progress statistics
- **Backend**: `GET https://98.70.245.87/api/training/progress/stats`

#### `/api/training/assignments`
- `GET /api/training/assignments` - Get training assignments
- **Backend**: `GET https://98.70.245.87/api/training/assignments`

#### `/api/training/stats`
- `GET /api/training/stats` - Get training statistics
- **Backend**: `GET https://98.70.245.87/api/training/stats`

#### `/api/training/reports`
- `GET /api/training/reports` - Get training reports
- **Backend**: `GET https://98.70.245.87/api/training/reports`

#### `/api/training/activity`
- `GET /api/training/activity` - Get training activity
- **Backend**: `GET https://98.70.245.87/api/training/activity`

#### `/api/training/leaderboard`
- `GET /api/training/leaderboard` - Get training leaderboard
- **Backend**: `GET https://98.70.245.87/api/training/leaderboard`

#### `/api/training/settings`
- `GET /api/training/settings` - Get training settings
- `POST /api/training/settings` - Update training settings
- **Backend**: `GET/POST https://98.70.245.87/api/training/settings`

---

### **Statutory Management**

#### `/api/hr/statutory/exports`
- `GET /api/hr/statutory/exports` - Get statutory exports
- **Backend**: `GET https://98.70.245.87/api/hr/statutory/exports`

#### `/api/hr/statutory/validate`
- `POST /api/hr/statutory/validate` - Validate statutory data
- **Backend**: `POST https://98.70.245.87/api/hr/statutory/validate`

#### `/api/hr/statutory/pf`
- `GET /api/hr/statutory/pf` - Get PF data
- **Backend**: `GET https://98.70.245.87/api/hr/statutory/pf`

#### `/api/hr/statutory/esi`
- `GET /api/hr/statutory/esi` - Get ESI data
- **Backend**: `GET https://98.70.245.87/api/hr/statutory/esi`

#### `/api/hr/statutory/tds`
- `GET /api/hr/statutory/tds` - Get TDS data
- **Backend**: `GET https://98.70.245.87/api/hr/statutory/tds`

#### `/api/hr/statutory/lwf`
- `GET /api/hr/statutory/lwf` - Get LWF data
- **Backend**: `GET https://98.70.245.87/api/hr/statutory/lwf`

#### `/api/statutory/form-16`
- `GET /api/statutory/form-16` - Get Form-16
- **Backend**: `GET https://98.70.245.87/api/statutory/form-16`

#### `/api/statutory/form-16/[year]`
- `GET /api/statutory/form-16/[year]` - Get Form-16 by year
- **Backend**: `GET https://98.70.245.87/api/statutory/form-16/{year}`

#### `/api/statutory/my-documents`
- `GET /api/statutory/my-documents` - Get my statutory documents
- **Backend**: `GET https://98.70.245.87/api/statutory/my-documents`

#### `/api/statutory/deductions`
- `GET /api/statutory/deductions` - Get statutory deductions
- **Backend**: `GET https://98.70.245.87/api/statutory/deductions`

---

### **Compliance Management**

#### `/api/compliance/policies`
- `GET /api/compliance/policies` - List compliance policies
- `POST /api/compliance/policies` - Create compliance policy
- **Backend**: `GET/POST https://98.70.245.87/api/compliance/policies`

#### `/api/compliance/policies/[id]`
- `GET /api/compliance/policies/[id]` - Get policy by ID
- `PUT /api/compliance/policies/[id]` - Update policy
- `DELETE /api/compliance/policies/[id]` - Delete policy
- **Backend**: `GET/PUT/DELETE https://98.70.245.87/api/compliance/policies/{id}`

#### `/api/compliance/assignments`
- `GET /api/compliance/assignments` - Get compliance assignments
- `POST /api/compliance/assignments` - Create assignment
- **Backend**: `GET/POST https://98.70.245.87/api/compliance/assignments`

#### `/api/compliance/stats`
- `GET /api/compliance/stats` - Get compliance statistics
- **Backend**: `GET https://98.70.245.87/api/compliance/stats`

---

### **Incentive Management**

#### `/api/hr/incentive/claims`
- `GET /api/hr/incentive/claims` - List incentive claims
- `POST /api/hr/incentive/claims` - Create incentive claim
- **Backend**: `GET/POST https://98.70.245.87/api/hr/incentive/claims`

#### `/api/hr/incentive/claims/[id]`
- `GET /api/hr/incentive/claims/[id]` - Get claim by ID
- `PUT /api/hr/incentive/claims/[id]` - Update claim
- **Backend**: `GET/PUT https://98.70.245.87/api/hr/incentive/claims/{id}`

#### `/api/hr/incentive/claims/[id]/approve`
- `POST /api/hr/incentive/claims/[id]/approve` - Approve claim
- **Backend**: `POST https://98.70.245.87/api/hr/incentive/claims/{id}/approve`

#### `/api/hr/incentive/claims/[id]/reject`
- `POST /api/hr/incentive/claims/[id]/reject` - Reject claim
- **Backend**: `POST https://98.70.245.87/api/hr/incentive/claims/{id}/reject`

#### `/api/hr/incentive/my-claims`
- `GET /api/hr/incentive/my-claims` - Get my incentive claims
- **Backend**: `GET https://98.70.245.87/api/hr/incentive/my-claims`

---

### **Recruitment Management**

#### `/api/hr/recruitment/jobs`
- `GET /api/hr/recruitment/jobs` - List job postings
- `POST /api/hr/recruitment/jobs` - Create job posting
- **Backend**: `GET/POST https://98.70.245.87/api/hr/recruitment/jobs`

---

### **Roster Management**

#### `/api/roster`
- `GET /api/roster` - Get roster
- `POST /api/roster` - Create roster entry
- **Backend**: `GET/POST https://98.70.245.87/api/roster`

#### `/api/roster/settings`
- `GET /api/roster/settings` - Get roster settings
- `POST /api/roster/settings` - Update roster settings
- **Backend**: `GET/POST https://98.70.245.87/api/roster/settings`

#### `/api/roster/upload`
- `POST /api/roster/upload` - Upload roster file
- **Backend**: `POST https://98.70.245.87/api/roster/upload`

#### `/api/roster/sync-attendance`
- `POST /api/roster/sync-attendance` - Sync roster with attendance
- **Backend**: `POST https://98.70.245.87/api/roster/sync-attendance`

---

### **Time Tracking**

#### `/api/time-tracking`
- `GET /api/time-tracking` - Get time tracking entries
- `POST /api/time-tracking` - Create time tracking entry
- **Backend**: `GET/POST https://98.70.245.87/api/time-tracking`

#### `/api/time-tracking/[id]`
- `GET /api/time-tracking/[id]` - Get time tracking entry
- `PUT /api/time-tracking/[id]` - Update entry
- **Backend**: `GET/PUT https://98.70.245.87/api/time-tracking/{id}`

#### `/api/time-tracking/start`
- `POST /api/time-tracking/start` - Start time tracking
- **Backend**: `POST https://98.70.245.87/api/time-tracking/start`

#### `/api/time-tracking/[id]/stop`
- `POST /api/time-tracking/[id]/stop` - Stop time tracking
- **Backend**: `POST https://98.70.245.87/api/time-tracking/{id}/stop`

#### `/api/time-tracking/stats`
- `GET /api/time-tracking/stats` - Get time tracking statistics
- **Backend**: `GET https://98.70.245.87/api/time-tracking/stats`

---

### **JTS (Job Task System)**

#### `/api/jts/tasks`
- `GET /api/jts/tasks` - List tasks
- `POST /api/jts/tasks` - Create task
- **Backend**: `GET/POST https://98.70.245.87/api/jts/tasks`

#### `/api/jts/tasks/[id]`
- `GET /api/jts/tasks/[id]` - Get task by ID
- `PUT /api/jts/tasks/[id]` - Update task
- **Backend**: `GET/PUT https://98.70.245.87/api/jts/tasks/{id}`

#### `/api/jts/tasks/[id]/status`
- `PATCH /api/jts/tasks/[id]/status` - Update task status
- **Backend**: `PATCH https://98.70.245.87/api/jts/tasks/{id}/status`

#### `/api/jts/tasks/[id]/timer`
- `GET /api/jts/tasks/[id]/timer` - Get task timer
- **Backend**: `GET https://98.70.245.87/api/jts/tasks/{id}/timer`

#### `/api/jts/tasks/[id]/timer/start`
- `POST /api/jts/tasks/[id]/timer/start` - Start task timer
- **Backend**: `POST https://98.70.245.87/api/jts/tasks/{id}/timer/start`

#### `/api/jts/tasks/[id]/timer/stop`
- `POST /api/jts/tasks/[id]/timer/stop` - Stop task timer
- **Backend**: `POST https://98.70.245.87/api/jts/tasks/{id}/timer/stop`

#### `/api/jts/self-tasks`
- `POST /api/jts/self-tasks` - Create self task
- **Backend**: `POST https://98.70.245.87/api/jts/self-tasks`

---

### **Letters Management**

#### `/api/letters`
- `GET /api/letters` - List letters
- `POST /api/letters` - Create letter
- **Backend**: `GET/POST https://98.70.245.87/api/hr/letters`

#### `/api/letters/[id]`
- `GET /api/letters/[id]` - Get letter by ID
- `PUT /api/letters/[id]` - Update letter
- `DELETE /api/letters/[id]` - Delete letter
- **Backend**: `GET/PUT/DELETE https://98.70.245.87/api/hr/letters/{id}`

#### `/api/letters/[id]/preview`
- `GET /api/letters/[id]/preview` - Preview letter
- **Backend**: `GET https://98.70.245.87/api/hr/letters/{id}/preview`

#### `/api/letters/[id]/submit`
- `POST /api/letters/[id]/submit` - Submit letter
- **Backend**: `POST https://98.70.245.87/api/hr/letters/{id}/submit`

#### `/api/letters/[id]/approve`
- `POST /api/letters/[id]/approve` - Approve letter
- **Backend**: `POST https://98.70.245.87/api/hr/letters/{id}/approve`

#### `/api/letters/[id]/reject`
- `POST /api/letters/[id]/reject` - Reject letter
- **Backend**: `POST https://98.70.245.87/api/hr/letters/{id}/reject`

---

### **Transfers Management**

#### `/api/transfers`
- `GET /api/transfers` - List transfers
- `POST /api/transfers` - Create transfer request
- **Backend**: `GET/POST https://98.70.245.87/api/transfers`

#### `/api/transfers/[id]/approve`
- `POST /api/transfers/[id]/approve` - Approve transfer
- **Backend**: `POST https://98.70.245.87/api/transfers/{id}/approve`

#### `/api/transfers/[id]/reject`
- `POST /api/transfers/[id]/reject` - Reject transfer
- **Backend**: `POST https://98.70.245.87/api/transfers/{id}/reject`

#### `/api/transfers/[id]/cancel`
- `POST /api/transfers/[id]/cancel` - Cancel transfer
- **Backend**: `POST https://98.70.245.87/api/transfers/{id}/cancel`

---

### **Workday Management**

#### `/api/workday/unified`
- `GET /api/workday/unified` - Get unified workday data
- **Backend**: `GET https://98.70.245.87/api/workday/unified`

#### `/api/workday/config`
- `GET /api/workday/config` - Get workday config
- `POST /api/workday/config` - Update workday config
- **Backend**: `GET/POST https://98.70.245.87/api/workday/config`

---

### **Workforce Management**

#### `/api/hr/workforce`
- `GET /api/hr/workforce` - Get workforce data
- **Backend**: `GET https://98.70.245.87/api/hr/workforce`

---

### **Onboarding Management**

#### `/api/hr/onboarding/draft`
- `GET /api/hr/onboarding/draft` - Get onboarding draft
- `POST /api/hr/onboarding/draft` - Save onboarding draft
- **Backend**: `GET/POST https://98.70.245.87/api/hr/onboarding/draft`

---

### **Dashboard & Reports**

#### `/api/hrms/dashboard/stats`
- `GET /api/hrms/dashboard/stats` - Get dashboard statistics
- **Backend**: `GET https://98.70.245.87/api/hrms/dashboard/stats`

#### `/api/hrms/dashboard/recent-activities`
- `GET /api/hrms/dashboard/recent-activities` - Get recent activities
- **Backend**: `GET https://98.70.245.87/api/hrms/dashboard/recent-activities`

#### `/api/hrms/dashboard/departments`
- `GET /api/hrms/dashboard/departments` - Get department stats
- **Backend**: `GET https://98.70.245.87/api/hrms/dashboard/departments`

#### `/api/reports`
- `GET /api/reports` - Get HR reports
- **Backend**: `GET https://98.70.245.87/api/reports`

---

### **Settings & Configuration**

#### `/api/settings`
- `GET /api/settings` - Get settings
- `POST /api/settings` - Update settings
- **Backend**: `GET/POST https://98.70.245.87/api/settings`

---

### **Documents Management**

#### `/api/documents/upload`
- `POST /api/documents/upload` - Upload document
- **Backend**: `POST https://98.70.245.87/api/documents/upload`

---

### **Authentication**

#### `/api/auth/register`
- `POST /api/auth/register` - Register new user/employee
- **Backend**: `POST https://98.70.245.87/api/auth/register`

---

### **Health Check**

#### `/api/health`
- `GET /api/health` - Health check
- **Backend**: `GET https://98.70.245.87/api/health`

---

## 📊 Summary Statistics

- **Total Internal Endpoints**: ~140+
- **Total External Endpoints**: ~140+ (mapped to backend)
- **Inconsistent Endpoints**: 5+
- **Legacy Endpoints (Need Redirect)**: 6+

---

## 🔧 Recommended Fixes

1. **Remove or Redirect Legacy Endpoints**:
   - `/api/employees` → `/api/hr/employees`
   - `/api/stores` → `/api/hr/stores`
   - `/api/performance/me/metrics` → `/api/hr/performance/me/metrics`
   - `/api/performance/performance-data` → `/api/hr/performance/data`

2. **Standardize All Endpoints**:
   - All HR-related endpoints should use `/api/hr/` prefix
   - All attendance endpoints should use `/api/attendance/` prefix
   - All payroll endpoints should use `/api/payroll/` prefix

3. **Update Frontend Calls**:
   - Replace all `/api/stores` with `/api/hr/stores` ✅ (Done)
   - Replace all `/api/employees` with `/api/hr/employees` (Partial)
   - Replace all `/api/performance/me/*` with `/api/hr/performance/me/*` (Pending)

---

## 📝 Notes

- All endpoints proxy through Next.js API routes to avoid CORS
- Backend base URL: `https://98.70.245.87/api`
- Frontend base URL: `http://localhost:3002`
- All requests include `Authorization: Bearer {token}` header when authenticated


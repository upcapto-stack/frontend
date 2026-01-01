# HRMS Microservice - Complete API Documentation

## Overview
This document provides comprehensive documentation for all API endpoints used by the HRMS frontend microservice. All endpoints are proxied through Next.js API routes to the backend, ensuring CORS compliance and centralized error handling.

**Base URL Configuration:**
- All URLs are fetched from environment variables (`NEXT_PUBLIC_API_BASE_URL`)
- No hardcoded URLs in the codebase
- Backend URL format: `{NEXT_PUBLIC_API_BASE_URL}/api/hr/{endpoint}`

**Common Response Format:**
```typescript
{
  success: boolean
  data?: any
  message?: string
  error?: string
  pagination?: {
    page: number
    limit: number
    totalRecords: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}
```

**Common Error Responses:**
- `401 Unauthorized`: Authentication required
- `403 Forbidden`: Insufficient permissions
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error
- `503 Service Unavailable`: Backend unavailable

---

# Part 1: Employee & Department Management APIs

## 1.1 Employee Management

### GET `/api/hr/employees`
**Description:** Fetch list of employees with filtering and pagination

**Query Parameters:**
- `page` (number, default: 1): Page number
- `limit` (number, default: 10): Records per page
- `search` (string, optional): Search term for name/email/employeeId
- `status` (string, optional): Filter by status (ACTIVE, INACTIVE, ON_LEAVE, TERMINATED)
- `department` (string, optional): Filter by department name
- `store` (string, optional): Filter by store name
- `role` (string, optional): Filter by role
- `manager` (string, optional): Filter by reporting manager

**Request Headers:**
```
Authorization: Bearer {access_token}
Content-Type: application/json
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "employeeId": "string",
      "fullName": "string",
      "firstName": "string",
      "lastName": "string",
      "email": "string",
      "phone": "string",
      "designation": "string",
      "jobTitle": "string",
      "department": "string",
      "roleFamily": "string",
      "status": "ACTIVE" | "INACTIVE" | "ON_LEAVE" | "TERMINATED",
      "workLocation": {
        "storeId": "string",
        "storeName": "string",
        "city": "string",
        "state": "string"
      },
      "reportingManager": "string",
      "doj": "string (ISO date)",
      "createdAt": "string (ISO datetime)",
      "updatedAt": "string (ISO datetime)"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalRecords": 100,
    "totalPages": 10,
    "hasNext": true,
    "hasPrev": false
  }
}
```

**Frontend Usage:**
```typescript
const result = await safeFetch('/api/hr/employees?page=1&limit=10&status=ACTIVE')
if (result.success && result.data) {
  const employees = Array.isArray(result.data) ? result.data : []
  const pagination = result.pagination
}
```

---

### POST `/api/hr/employees`
**Description:** Create a new employee record

**Request Body:**
```json
{
  "employeeId": "string (optional, auto-generated if not provided)",
  "firstName": "string (required)",
  "lastName": "string (required)",
  "email": "string (required, unique)",
  "phone": "string (required)",
  "jobTitle": "string (required)",
  "department": "string (required)",
  "status": "ACTIVE" | "INACTIVE",
  "workLocation": {
    "storeId": "string",
    "storeName": "string"
  },
  "reportingManager": "string",
  "doj": "string (ISO date, required)",
  "salary": {
    "basic": "number",
    "hra": "number",
    "allowances": "number"
  }
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "employeeId": "EMP-2025-123456",
    "fullName": "string",
    "email": "string",
    "createdAt": "string (ISO datetime)"
  },
  "message": "Employee created successfully"
}
```

**Frontend Usage:**
```typescript
const result = await safeFetch('/api/hr/employees', {
  method: 'POST',
  body: JSON.stringify(employeeData)
})
```

---

### GET `/api/hr/employees/[id]`
**Description:** Get employee details by ID

**Path Parameters:**
- `id` (string): Employee ID or employeeId

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "employeeId": "string",
    "fullName": "string",
    "email": "string",
    "phone": "string",
    "designation": "string",
    "department": "string",
    "status": "string",
    "workLocation": {},
    "reportingManager": "string",
    "doj": "string",
    "statutoryInfo": {
      "uan": "string",
      "esiNo": "string",
      "panNumber": "string"
    },
    "bankDetails": {
      "accountNumber": "string",
      "ifsc": "string",
      "bankName": "string"
    }
  }
}
```

---

### PUT `/api/hr/employees/[id]`
**Description:** Update employee details

**Request Body:** (Same as POST, all fields optional for partial update)

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* updated employee object */ },
  "message": "Employee updated successfully"
}
```

---

### PATCH `/api/hr/employees/[id]/status`
**Description:** Update employee status

**Request Body:**
```json
{
  "status": "ACTIVE" | "INACTIVE" | "ON_LEAVE" | "TERMINATED",
  "reason": "string (optional)"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* updated employee object */ },
  "message": "Employee status updated successfully"
}
```

---

### POST `/api/hr/employees/[id]/assign-role`
**Description:** Assign role to employee

**Request Body:**
```json
{
  "role": "string (required)",
  "roleFamily": "string (optional)",
  "effectiveDate": "string (ISO date, optional)"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* employee object with updated role */ },
  "message": "Role assigned successfully"
}
```

---

## 1.2 Department Management

### GET `/api/hr/departments`
**Description:** Get list of departments

**Query Parameters:**
- `page` (number, optional)
- `limit` (number, optional)
- `search` (string, optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "code": "string",
      "name": "string",
      "manager": "string",
      "managerName": "string",
      "location": "string",
      "phone": "string",
      "email": "string",
      "description": "string",
      "employees": "number",
      "employeeCount": "number",
      "budget": "string | number",
      "status": "Active" | "Inactive",
      "established": "string (year)"
    }
  ],
  "message": "Departments retrieved successfully"
}
```

**Frontend Usage:**
```typescript
const result = await safeFetch('/api/hr/departments?limit=200&page=1')
if (result.success && result.data) {
  const departments = Array.isArray(result.data) ? result.data : []
}
```

---

### POST `/api/hr/departments`
**Description:** Create new department

**Request Body:**
```json
{
  "code": "string (required, unique)",
  "name": "string (required)",
  "manager": "string (employeeId, optional)",
  "location": "string (optional)",
  "phone": "string (optional)",
  "email": "string (optional)",
  "description": "string (optional)",
  "budget": "string | number (optional)",
  "status": "Active" | "Inactive (default: Active)"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": { /* created department object */ },
  "message": "Department created successfully"
}
```

---

### GET `/api/hr/departments/[id]`
**Description:** Get department details by ID

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* department object */ }
}
```

---

### PUT `/api/hr/departments/[id]`
**Description:** Update department

**Request Body:** (Same as POST, all fields optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* updated department object */ },
  "message": "Department updated successfully"
}
```

---

### DELETE `/api/hr/departments/[id]`
**Description:** Delete department

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Department deleted successfully"
}
```

---

## 1.3 Employee Onboarding

### POST `/api/hr/onboarding/draft`
**Description:** Save onboarding draft data

**Request Body:**
```json
{
  "step": "number (1-5)",
  "data": {
    /* Step-specific data */
  }
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "draftId": "string",
    "savedAt": "string (ISO datetime)"
  },
  "message": "Draft saved successfully"
}
```

---

### GET `/api/hr/onboarding/draft`
**Description:** Retrieve saved onboarding draft

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "step": "number",
    "data": { /* saved draft data */ },
    "savedAt": "string"
  }
}
```

---

## 1.4 Stores Management

### GET `/api/hr/stores`
**Description:** Get list of stores/branches

**Query Parameters:**
- `page` (number, default: 1)
- `limit` (number, default: 200)
- `search` (string, optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "storeId": "string",
      "code": "string",
      "name": "string",
      "storeName": "string",
      "city": "string",
      "state": "string",
      "address": "string",
      "phone": "string",
      "email": "string",
      "status": "Active" | "Inactive"
    }
  ],
  "pagination": { /* pagination object */ }
}
```

**Frontend Usage:**
```typescript
// Optimized: Use limit=200 for dropdowns
const result = await safeFetch('/api/hr/stores?limit=200&page=1')
```

---

# Part 2: Attendance & Leave Management APIs

## 2.1 Attendance Management

### GET `/api/attendance`
**Description:** Get attendance records

**Query Parameters:**
- `date` (string, ISO date): Specific date
- `employeeId` (string, optional): Filter by employee
- `storeId` (string, optional): Filter by store
- `page` (number, default: 1)
- `limit` (number, default: 10)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "employeeId": "string",
      "employeeName": "string",
      "date": "string (ISO date)",
      "checkIn": "string (ISO datetime)",
      "checkOut": "string (ISO datetime, optional)",
      "status": "Present" | "Absent" | "Late" | "Half Day",
      "totalHours": "number",
      "overtimeHours": "number",
      "location": {
        "lat": "number",
        "lng": "number",
        "address": "string"
      }
    }
  ],
  "pagination": { /* pagination object */ }
}
```

---

### POST `/api/attendance/check-in`
**Description:** Mark employee check-in

**Request Body:**
```json
{
  "employeeId": "string (required)",
  "location": {
    "lat": "number (required)",
    "lng": "number (required)",
    "address": "string (optional)"
  },
  "photo": "string (base64, optional)",
  "notes": "string (optional)"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "checkIn": "string (ISO datetime)",
    "status": "Present"
  },
  "message": "Check-in recorded successfully"
}
```

---

### POST `/api/attendance/check-out`
**Description:** Mark employee check-out

**Request Body:**
```json
{
  "employeeId": "string (required)",
  "attendanceId": "string (required)",
  "location": {
    "lat": "number",
    "lng": "number"
  },
  "notes": "string (optional)"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "checkOut": "string (ISO datetime)",
    "totalHours": "number",
    "overtimeHours": "number"
  },
  "message": "Check-out recorded successfully"
}
```

---

### POST `/api/attendance/bulk`
**Description:** Bulk attendance operations

**Request Body:**
```json
{
  "action": "mark_attendance" | "approve" | "reject" | "mark_absent" | "edit_times" | "send_notifications",
  "employeeIds": ["string (required)"],
  "attendanceData": {
    "date": "string (ISO date)",
    "checkIn": "string (time)",
    "checkOut": "string (time)",
    "status": "string",
    "hrComments": "string (optional)"
  }
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "action": "string",
    "totalProcessed": "number",
    "successful": "number",
    "failed": "number",
    "results": [
      {
        "employeeId": "string",
        "success": "boolean",
        "result": {}
      }
    ],
    "errors": [
      {
        "employeeId": "string",
        "success": "boolean",
        "error": "string"
      }
    ]
  },
  "message": "Bulk operation completed: X successful, Y failed"
}
```

---

### GET `/api/attendance/stats`
**Description:** Get attendance statistics

**Query Parameters:**
- `date` (string, ISO date, optional): Specific date
- `month` (string, YYYY-MM, optional): Month filter
- `storeId` (string, optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "totalEmployees": "number",
    "presentToday": "number",
    "absentToday": "number",
    "lateArrivals": "number",
    "onLeave": "number",
    "attendanceRate": "number (percentage)",
    "averageHours": "number"
  }
}
```

---

### GET `/api/attendance/reports`
**Description:** Get attendance reports

**Query Parameters:**
- `dateFrom` (string, ISO date, required)
- `dateTo` (string, ISO date, required)
- `employeeId` (string, optional)
- `storeId` (string, optional)
- `format` (string, optional): "json" | "csv" | "excel"

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "employeeId": "string",
      "employeeName": "string",
      "totalDays": "number",
      "presentDays": "number",
      "absentDays": "number",
      "leaveDays": "number",
      "attendancePercentage": "number"
    }
  ]
}
```

---

## 2.2 Leave Management

### GET `/api/attendance/leave`
**Description:** Get leave requests

**Query Parameters:**
- `page` (number, default: 1)
- `limit` (number, default: 10)
- `status` (string, optional): "Pending" | "Approved" | "Rejected" | "Cancelled"
- `leaveType` (string, optional): "Sick Leave" | "Annual Leave" | etc.
- `employeeId` (string, optional)
- `dateFrom` (string, ISO date, optional)
- `dateTo` (string, ISO date, optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "leaveId": "string",
      "employeeId": "string",
      "employeeName": "string",
      "department": "string",
      "store": "string",
      "manager": "string",
      "leaveType": "string",
      "fromDate": "string (ISO date)",
      "toDate": "string (ISO date)",
      "totalDays": "number",
      "reason": "string",
      "supportingDocuments": ["string"],
      "status": "Pending" | "Approved" | "Rejected" | "Cancelled",
      "submittedAt": "string (ISO datetime)",
      "hrComments": "string",
      "approvedBy": "string",
      "approvedAt": "string (ISO datetime)"
    }
  ],
  "pagination": { /* pagination object */ }
}
```

**Frontend Usage:**
```typescript
// Optimized: Use smaller limits for specific queries
const result = await safeFetch('/api/attendance/leave?status=Pending&limit=100&page=1')
```

---

### POST `/api/attendance/leave`
**Description:** Create leave request

**Request Body:**
```json
{
  "employeeId": "string (required)",
  "leaveType": "string (required)",
  "fromDate": "string (ISO date, required)",
  "toDate": "string (ISO date, required)",
  "reason": "string (required)",
  "supportingDocuments": ["string (optional)"]
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "leaveId": "LR-001",
    "status": "Pending",
    "submittedAt": "string (ISO datetime)"
  },
  "message": "Leave request submitted successfully"
}
```

---

### POST `/api/attendance/leave/approve`
**Description:** Approve leave request

**Request Body:**
```json
{
  "leaveId": "string (required)",
  "comments": "string (optional)"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* updated leave request */ },
  "message": "Leave request approved successfully"
}
```

---

### GET `/api/hr/leaves`
**Description:** HR view of all leaves (alternative endpoint)

**Query Parameters:** (Same as `/api/attendance/leave`)

**Response:** (Same format as `/api/attendance/leave`)

**Frontend Usage:**
```typescript
// Used in HR Leave Dashboard with optimized limits
const result = await safeFetch('/api/hr/leaves?status=Pending&limit=100&page=1')
```

---

# Part 3: Payroll & Benefits APIs

## 3.1 Payroll Management

### GET `/api/payroll/stats`
**Description:** Get payroll statistics

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "totalEmployees": "number",
    "processedThisMonth": "number",
    "pendingApprovals": "number",
    "lockedPayrolls": "number",
    "totalGross": "number",
    "totalNetPay": "number",
    "employerCost": "number",
    "totalCTC": "number"
  },
  "message": "Payroll statistics retrieved successfully"
}
```

**Frontend Usage:**
```typescript
const result = await safeFetch('/api/payroll/stats')
if (result.success && result.data) {
  setPayrollStats({
    totalEmployees: result.data.total_employees || 0,
    processedThisMonth: result.data.processed_this_month || 0,
    // ... other fields
  })
}
```

---

### GET `/api/payroll/employees`
**Description:** Get employees for payroll processing

**Query Parameters:**
- `month` (string, YYYY-MM, optional)
- `year` (string, YYYY, optional)
- `status` (string, optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "employeeId": "string",
      "employeeName": "string",
      "department": "string",
      "grossSalary": "number",
      "netSalary": "number",
      "status": "Processed" | "Pending" | "Locked"
    }
  ]
}
```

---

### POST `/api/payroll/process`
**Description:** Process payroll for a period

**Request Body:**
```json
{
  "month": "string (YYYY-MM, required)",
  "year": "string (YYYY, required)",
  "employeeIds": ["string (optional, if not provided, processes all)"],
  "includeBonus": "boolean (optional)",
  "includeDeductions": "boolean (optional)"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "payrollRunId": "string",
    "processedEmployees": "number",
    "totalGross": "number",
    "totalNet": "number",
    "status": "Processing" | "Completed" | "Failed"
  },
  "message": "Payroll processing initiated"
}
```

---

### GET `/api/payroll/payslips`
**Description:** Get payslips

**Query Parameters:**
- `month` (string, YYYY-MM, optional)
- `year` (string, YYYY, optional)
- `employeeId` (string, optional)
- `page` (number, default: 1)
- `limit` (number, default: 10)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "employeeId": "string",
      "employeeName": "string",
      "month": "string (YYYY-MM)",
      "year": "string (YYYY)",
      "grossSalary": "number",
      "deductions": "number",
      "netSalary": "number",
      "status": "Generated" | "Sent" | "Downloaded",
      "fileUrl": "string (optional)"
    }
  ],
  "pagination": { /* pagination object */ }
}
```

---

### POST `/api/payroll/salary/preview`
**Description:** Preview salary calculation

**Request Body:**
```json
{
  "employeeId": "string (required)",
  "month": "string (YYYY-MM, required)",
  "year": "string (YYYY, required)",
  "adjustments": [
    {
      "type": "Bonus" | "Allowance" | "Deduction",
      "amount": "number",
      "description": "string"
    }
  ]
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "employeeId": "string",
    "basicSalary": "number",
    "hra": "number",
    "allowances": "number",
    "deductions": "number",
    "grossSalary": "number",
    "netSalary": "number",
    "breakdown": {
      "earnings": {},
      "deductions": {}
    }
  }
}
```

---

### GET `/api/payroll/approvals`
**Description:** Get pending payroll approvals

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "employeeId": "string",
      "employeeName": "string",
      "requestType": "Salary Revision" | "Bonus" | "Deduction",
      "amount": "number",
      "status": "Pending" | "Approved" | "Rejected",
      "requestedBy": "string",
      "requestedAt": "string (ISO datetime)"
    }
  ]
}
```

---

## 3.2 Benefits Management

### GET `/api/benefits`
**Description:** Get list of benefits

**Query Parameters:**
- `page` (number, default: 1)
- `limit` (number, default: 10)
- `search` (string, optional)
- `category` (string, optional): "Medical" | "Insurance" | "Retirement" | "Wellness" | "Food" | "Transport" | "Telecom"
- `status` (string, optional): "Active" | "Inactive" | "Pending" | "Expired"
- `cost` (string, optional): Cost range filter
- `type` (string, optional): "Mandatory" | "Optional"

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "name": "string",
      "category": "string",
      "type": "Mandatory" | "Optional",
      "cost": "number",
      "status": "Active" | "Inactive",
      "description": "string",
      "provider": "string",
      "coverage": "string",
      "enrollment": "number",
      "utilization": "number (percentage)"
    }
  ],
  "pagination": { /* pagination object */ }
}
```

---

### POST `/api/benefits`
**Description:** Create new benefit

**Request Body:**
```json
{
  "name": "string (required)",
  "category": "string (required)",
  "type": "Mandatory" | "Optional (required)",
  "cost": "number (required)",
  "description": "string (required)",
  "provider": "string (optional)",
  "coverage": "string (optional)",
  "eligibilityCriteria": "string (optional)"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": { /* created benefit object */ },
  "message": "Benefit created successfully"
}
```

---

### GET `/api/benefits/[id]`
**Description:** Get benefit details

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* benefit object */ }
}
```

---

### PUT `/api/benefits/[id]`
**Description:** Update benefit

**Request Body:** (Same as POST, all fields optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* updated benefit object */ },
  "message": "Benefit updated successfully"
}
```

---

### GET `/api/benefits/stats`
**Description:** Get benefits statistics

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "totalEmployees": "number",
    "activeBenefits": "number",
    "totalCost": "number",
    "utilizationRate": "number (percentage)"
  }
}
```

---

### GET `/api/benefits/activity`
**Description:** Get recent benefits activity

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "number",
      "activity": "string",
      "time": "string",
      "type": "success" | "info" | "warning",
      "employeeCount": "number (optional)",
      "benefitName": "string (optional)"
    }
  ],
  "message": "Benefits activity retrieved successfully"
}
```

---

### GET `/api/benefits/pending-tasks`
**Description:** Get pending benefits tasks

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "number",
      "task": "string",
      "priority": "high" | "medium" | "low",
      "action": "string"
    }
  ]
}
```

---

### POST `/api/benefits/enrollment`
**Description:** Enroll employee in benefit

**Request Body:**
```json
{
  "employeeId": "string (required)",
  "benefitId": "string (required)",
  "enrollmentDate": "string (ISO date, optional)",
  "dependents": [
    {
      "name": "string",
      "relationship": "string",
      "dateOfBirth": "string (ISO date)"
    }
  ]
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "enrollmentId": "string",
    "status": "Enrolled",
    "enrolledAt": "string (ISO datetime)"
  },
  "message": "Employee enrolled successfully"
}
```

---

# Part 4: Training & Performance APIs

## 4.1 Training Management

### GET `/api/training/programs`
**Description:** Get training programs

**Query Parameters:**
- `page` (number, default: 1)
- `limit` (number, default: 10)
- `search` (string, optional)
- `category` (string, optional)
- `status` (string, optional): "Active" | "Completed" | "Pending"

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "programCode": "string",
      "name": "string",
      "category": "string",
      "duration": "string",
      "participants": "number",
      "status": "Active" | "Completed" | "Pending",
      "startDate": "string (ISO date)",
      "endDate": "string (ISO date)",
      "description": "string"
    }
  ],
  "pagination": { /* pagination object */ }
}
```

---

### POST `/api/training/programs`
**Description:** Create training program

**Request Body:**
```json
{
  "programName": "string (required)",
  "programCode": "string (required)",
  "description": "string (required)",
  "category": "string (required)",
  "duration": "string (optional)",
  "targetAudience": "string (optional)",
  "department": "string (optional)",
  "role": "string (optional)",
  "instructor": "string (optional)",
  "startDate": "string (ISO date, optional)",
  "endDate": "string (ISO date, optional)"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": { /* created program object */ },
  "message": "Training program created successfully"
}
```

---

### GET `/api/training/progress`
**Description:** Get training progress records

**Query Parameters:**
- `employeeId` (string, optional)
- `programId` (string, optional)
- `status` (string, optional): "Certified" | "In Progress" | "Assigned"

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "employee": "string",
      "store": "string",
      "role": "string",
      "watchPercent": "number",
      "quizScore": "number | null",
      "status": "Certified" | "In Progress" | "Assigned",
      "lastEvent": "string"
    }
  ]
}
```

**Frontend Usage:**
```typescript
const result = await safeFetch('/api/training/progress')
if (result.success && result.data && Array.isArray(result.data)) {
  setProgressRecords(result.data)
}
```

---

### GET `/api/training/stats`
**Description:** Get training statistics

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "assignedLessons": "number",
    "activeTrainees": "number",
    "avgCompletionRate": "number (percentage)",
    "certificatesIssued": "number"
  }
}
```

---

### GET `/api/training/activity`
**Description:** Get training activity feed

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "type": "string",
      "title": "string",
      "timestamp": "string (ISO datetime)",
      "user": "string (optional)"
    }
  ]
}
```

---

### GET `/api/training/leaderboard`
**Description:** Get training leaderboard

**Query Parameters:**
- `store` (string, optional)
- `period` (string, optional): "weekly" | "monthly" | "all"

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "store": "string",
      "completionRate": "number (percentage)",
      "rank": "number"
    }
  ]
}
```

---

## 4.2 Performance Management

### GET `/api/performance/me/metrics`
**Description:** Get current user's performance metrics

**Query Parameters:**
- `period` (string, required): "weekly" | "monthly" | "quarterly"

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "overallScore": "number",
    "breakdown": {
      "completion": "number",
      "sla": "number",
      "quality": "number",
      "efficiency": "number",
      "reliability": "number"
    },
    "period": "string"
  }
}
```

**Frontend Usage:**
```typescript
const metrics = await fetchPerformanceMetrics('weekly')
if (metrics) {
  setStats(metrics)
}
```

---

### GET `/api/performance/me/trends`
**Description:** Get performance trends

**Query Parameters:**
- `period` (string, required): "weekly" | "monthly" | "quarterly"

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "week": "string",
      "score": "number",
      "completion": "number",
      "sla": "number",
      "quality": "number"
    }
  ]
}
```

---

### GET `/api/performance/me/peers`
**Description:** Get peer comparison data

**Query Parameters:**
- `period` (string, required)

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "percentile": "number",
    "rank": "number",
    "totalPeers": "number",
    "averageScore": "number"
  }
}
```

---

### GET `/api/hr/performance/reviews`
**Description:** Get performance reviews

**Query Parameters:**
- `employeeId` (string, optional)
- `status` (string, optional)
- `page` (number, default: 1)
- `limit` (number, default: 10)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "employeeId": "string",
      "employeeName": "string",
      "reviewPeriod": "string",
      "overallRating": "number",
      "status": "Pending" | "Completed",
      "reviewedBy": "string",
      "reviewedAt": "string (ISO datetime)"
    }
  ],
  "pagination": { /* pagination object */ }
}
```

---

### GET `/api/hr/performance/analytics`
**Description:** Get performance analytics

**Query Parameters:**
- `department` (string, optional)
- `storeId` (string, optional)
- `period` (string, optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "averageRating": "number",
    "topPerformers": [
      {
        "employeeId": "string",
        "employeeName": "string",
        "rating": "number"
      }
    ],
    "departmentStats": {}
  }
}
```

---

# Part 5: Roster & Workforce Management APIs

## 5.1 Roster Management

### GET `/api/roster`
**Description:** Get roster entries

**Query Parameters:**
- `startDate` (string, ISO date, optional)
- `endDate` (string, ISO date, optional)
- `storeId` (string, optional)
- `employeeId` (string, optional)
- `page` (number, default: 1)
- `limit` (number, default: 100)

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "roster": [
      {
        "id": "string",
        "employeeId": "string",
        "employeeName": "string",
        "storeId": "string",
        "storeName": "string",
        "date": "string (ISO date)",
        "shift": "MORNING" | "EVENING" | "NIGHT",
        "shiftStart": "string (time)",
        "shiftEnd": "string (time)",
        "status": "ASSIGNED" | "CONFIRMED" | "CANCELLED"
      }
    ]
  }
}
```

**Frontend Usage:**
```typescript
const today = new Date().toISOString().split('T')[0]
const result = await safeFetch(`/api/roster?startDate=${today}&endDate=${today}`)
```

---

### POST `/api/roster`
**Description:** Create roster entry

**Request Body:**
```json
{
  "employeeId": "string (required)",
  "storeId": "string (required)",
  "date": "string (ISO date, required)",
  "shift": "MORNING" | "EVENING" | "NIGHT (required)",
  "shiftStart": "string (time, required)",
  "shiftEnd": "string (time, required)"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": { /* created roster entry */ },
  "message": "Roster entry created successfully"
}
```

---

### GET `/api/roster/settings`
**Description:** Get roster settings

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "defaultShiftStart": "string (time)",
    "defaultShiftEnd": "string (time)",
    "autoAssignment": "boolean",
    "notificationSettings": {}
  }
}
```

---

### POST `/api/roster/upload`
**Description:** Upload roster via file

**Request Body:** (multipart/form-data)
- `file` (File, required): CSV/Excel file
- `storeId` (string, optional)
- `overwrite` (boolean, optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "uploaded": "number",
    "failed": "number",
    "errors": ["string"]
  },
  "message": "Roster uploaded successfully"
}
```

---

## 5.2 Workforce Management

### GET `/api/hr/workforce`
**Description:** Get workforce data

**Query Parameters:**
- `storeId` (string, optional)
- `department` (string, optional)
- `date` (string, ISO date, optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "totalEmployees": "number",
    "presentToday": "number",
    "onLeave": "number",
    "absent": "number",
    "byDepartment": {},
    "byStore": {}
  }
}
```

---

## 5.3 Time Tracking

### GET `/api/time-tracking`
**Description:** Get time tracking entries

**Query Parameters:**
- `employeeId` (string, optional)
- `date` (string, ISO date, optional)
- `status` (string, optional): "running" | "stopped"

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "employeeId": "string",
      "taskId": "string (optional)",
      "startTime": "string (ISO datetime)",
      "endTime": "string (ISO datetime, optional)",
      "duration": "number (seconds)",
      "status": "running" | "stopped",
      "description": "string (optional)"
    }
  ]
}
```

---

### POST `/api/time-tracking/start`
**Description:** Start time tracking

**Request Body:**
```json
{
  "employeeId": "string (required)",
  "taskId": "string (optional)",
  "description": "string (optional)"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "string",
    "startTime": "string (ISO datetime)",
    "status": "running"
  },
  "message": "Time tracking started"
}
```

---

### POST `/api/time-tracking/[id]/stop`
**Description:** Stop time tracking

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "endTime": "string (ISO datetime)",
    "duration": "number (seconds)",
    "status": "stopped"
  },
  "message": "Time tracking stopped"
}
```

---

### GET `/api/time-tracking/stats`
**Description:** Get time tracking statistics

**Query Parameters:**
- `employeeId` (string, optional)
- `dateFrom` (string, ISO date, optional)
- `dateTo` (string, ISO date, optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "totalHours": "number",
    "averageHoursPerDay": "number",
    "tasksCompleted": "number",
    "efficiency": "number (percentage)"
  }
}
```

---

# Part 6: Compliance, Statutory & Other APIs

## 6.1 Compliance Management

### GET `/api/compliance/policies`
**Description:** Get compliance policies

**Query Parameters:**
- `status` (string, optional): "ACTIVE" | "INACTIVE" | "DRAFT" | "ARCHIVED"
- `type` (string, optional): "POSH" | "NDA" | "Data Protection" | "Safety" | "Confidentiality" | "General"
- `department` (string, optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "name": "string",
      "type": "string",
      "department": "string",
      "status": "ACTIVE" | "INACTIVE" | "DRAFT" | "ARCHIVED",
      "effectiveDate": "string (ISO date)",
      "complianceLevel": "Critical" | "High" | "Medium" | "Low",
      "priority": "Critical" | "High" | "Medium" | "Low",
      "description": "string",
      "assignedEmployees": "number",
      "compliantEmployees": "number",
      "complianceRate": "number (percentage)"
    }
  ],
  "message": "Policies fetched successfully"
}
```

---

### POST `/api/compliance/policies`
**Description:** Create compliance policy

**Request Body:**
```json
{
  "name": "string (required)",
  "type": "string (required)",
  "department": "string (optional, default: 'All')",
  "status": "ACTIVE" | "INACTIVE" | "DRAFT (default: ACTIVE)",
  "effectiveDate": "string (ISO date, required)",
  "complianceLevel": "string (required)",
  "priority": "string (required)",
  "description": "string (required)"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": { /* created policy object */ },
  "message": "Policy created successfully"
}
```

---

### GET `/api/compliance/policies/[id]`
**Description:** Get policy details

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* policy object */ }
}
```

---

### PUT `/api/compliance/policies/[id]`
**Description:** Update policy

**Request Body:** (Same as POST, all fields optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* updated policy object */ },
  "message": "Policy updated successfully"
}
```

---

### GET `/api/compliance/assignments`
**Description:** Get compliance assignments

**Query Parameters:**
- `employeeId` (string, optional)
- `policyId` (string, optional)
- `status` (string, optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "employeeId": "string",
      "employeeName": "string",
      "policyId": "string",
      "policyName": "string",
      "assignedDate": "string (ISO date)",
      "completionDate": "string (ISO date, optional)",
      "status": "Assigned" | "Completed" | "Overdue"
    }
  ]
}
```

---

### GET `/api/compliance/stats`
**Description:** Get compliance statistics

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "totalPolicies": "number",
    "activePolicies": "number",
    "totalAssignments": "number",
    "completedAssignments": "number",
    "overallComplianceRate": "number (percentage)"
  }
}
```

---

## 6.2 Statutory Management

### GET `/api/hr/statutory/exports`
**Description:** Get statutory export records

**Query Parameters:**
- `type` (string, optional): "epf" | "esic" | "form24q" | "form16" | "lwf"
- `status` (string, optional): "pending" | "generated" | "validated" | "filed" | "error"
- `period` (string, optional): "YYYY-MM"

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "exportType": "epf" | "esic" | "form24q" | "form16" | "lwf",
      "period": "string (YYYY-MM)",
      "status": "pending" | "generated" | "validated" | "filed" | "error",
      "fileName": "string (optional)",
      "filePath": "string (optional)",
      "recordCount": "number",
      "createdAt": "string (ISO datetime)",
      "generatedAt": "string (ISO datetime, optional)",
      "validatedAt": "string (ISO datetime, optional)",
      "filedAt": "string (ISO datetime, optional)",
      "errorMessage": "string (optional)"
    }
  ]
}
```

---

### POST `/api/hr/statutory/pf`
**Description:** Generate EPF ECR file

**Request Body:**
```json
{
  "period": "string (YYYY-MM, required)",
  "employeeIds": ["string (optional, if not provided, generates for all)"]
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "exportId": "string",
    "fileName": "string",
    "fileUrl": "string",
    "recordCount": "number",
    "status": "generated"
  },
  "message": "EPF ECR file generated successfully"
}
```

---

### POST `/api/hr/statutory/esi`
**Description:** Generate ESIC contribution file

**Request Body:**
```json
{
  "period": "string (YYYY-MM, required)",
  "employeeIds": ["string (optional)"]
}
```

**Response:** (Same format as EPF)

---

### GET `/api/statutory/form-16`
**Description:** Get Form-16 documents

**Query Parameters:**
- `year` (string, YYYY, optional)
- `employeeId` (string, optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "employeeId": "string",
      "employeeName": "string",
      "financialYear": "string (YYYY-YY)",
      "fileUrl": "string",
      "generatedAt": "string (ISO datetime)"
    }
  ]
}
```

---

### GET `/api/statutory/form-16/[year]`
**Description:** Get Form-16 for specific year

**Path Parameters:**
- `year` (string): Financial year (YYYY-YY format)

**Response:** (Same format as above)

---

### GET `/api/statutory/my-documents`
**Description:** Get employee's statutory documents (employee view)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "documentType": "Form-16" | "Form-16A" | "Salary Certificate" | "Experience Certificate",
      "year": "string",
      "fileUrl": "string",
      "generatedAt": "string (ISO datetime)",
      "downloadCount": "number"
    }
  ]
}
```

---

### GET `/api/statutory/deductions`
**Description:** Get statutory deductions

**Query Parameters:**
- `month` (string, YYYY-MM, optional)
- `year` (string, YYYY, optional)
- `employeeId` (string, optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "employeeId": "string",
      "employeeName": "string",
      "pf": "number",
      "esi": "number",
      "tds": "number",
      "lwf": "number",
      "totalDeductions": "number"
    }
  ]
}
```

---

## 6.3 Letters Management

### GET `/api/letters`
**Description:** Get HR letters

**Query Parameters:**
- `type` (string, optional): "APPOINTMENT" | "TRANSFER" | "PROMOTION" | "TERMINATION" | "EXPERIENCE" | "SALARY" | "LEAVE" | "WARNING"
- `employeeId` (string, optional)
- `status` (string, optional)
- `page` (number, default: 1)
- `limit` (number, default: 10)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "letterId": "string",
      "type": "string",
      "employeeId": "string",
      "employeeName": "string",
      "date": "string (ISO date)",
      "status": "Draft" | "Submitted" | "Approved" | "Rejected" | "Sent",
      "createdAt": "string (ISO datetime)",
      "updatedAt": "string (ISO datetime)"
    }
  ],
  "pagination": { /* pagination object */ }
}
```

---

### POST `/api/letters`
**Description:** Create HR letter

**Request Body:**
```json
{
  "type": "string (required)",
  "employeeId": "string (required)",
  "date": "string (ISO date, required)",
  "additionalInfo": "string (optional)"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": { /* created letter object */ },
  "message": "Letter created successfully"
}
```

---

### GET `/api/letters/[id]`
**Description:** Get letter details

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* letter object with full details */ }
}
```

---

### POST `/api/letters/[id]/submit`
**Description:** Submit letter for approval

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* updated letter object */ },
  "message": "Letter submitted for approval"
}
```

---

### POST `/api/letters/[id]/approve`
**Description:** Approve letter

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* updated letter object */ },
  "message": "Letter approved successfully"
}
```

---

### POST `/api/letters/[id]/reject`
**Description:** Reject letter

**Request Body:**
```json
{
  "reason": "string (optional)"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* updated letter object */ },
  "message": "Letter rejected"
}
```

---

### GET `/api/letters/[id]/preview`
**Description:** Preview letter content

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "content": "string (HTML or text)",
    "previewUrl": "string (optional)"
  }
}
```

---

## 6.4 Transfers Management

### GET `/api/transfers`
**Description:** Get transfer requests

**Query Parameters:**
- `page` (number, default: 1)
- `limit` (number, default: 10)
- `status` (string, optional): "PENDING" | "APPROVED" | "REJECTED" | "COMPLETED" | "CANCELLED"
- `employeeId` (string, optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "employeeId": "string",
      "employeeName": "string",
      "employeeCode": "string",
      "fromStoreId": "string",
      "fromStore": "string",
      "toStoreId": "string",
      "toStore": "string",
      "requestedStoreId": "string",
      "effectiveDate": "string (ISO date)",
      "requestDate": "string (ISO date)",
      "status": "PENDING" | "APPROVED" | "REJECTED" | "COMPLETED" | "CANCELLED",
      "reason": "string",
      "rejectionReason": "string (optional)",
      "approvedBy": "string (optional)",
      "approvedAt": "string (ISO datetime, optional)"
    }
  ],
  "pagination": { /* pagination object */ }
}
```

---

### POST `/api/transfers`
**Description:** Create transfer request

**Request Body:**
```json
{
  "employeeId": "string (required)",
  "requestedStoreId": "string (required)",
  "effectiveDate": "string (ISO date, required)",
  "reason": "string (required)"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": { /* created transfer object */ },
  "message": "Transfer request created successfully"
}
```

---

### POST `/api/transfers/[id]/approve`
**Description:** Approve transfer

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* updated transfer object */ },
  "message": "Transfer approved successfully"
}
```

---

### POST `/api/transfers/[id]/reject`
**Description:** Reject transfer

**Request Body:**
```json
{
  "rejectionReason": "string (optional)"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* updated transfer object */ },
  "message": "Transfer rejected"
}
```

---

### POST `/api/transfers/[id]/cancel`
**Description:** Cancel transfer

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* updated transfer object */ },
  "message": "Transfer cancelled"
}
```

---

## 6.5 Incentive Management

### GET `/api/hr/incentive/claims`
**Description:** Get incentive claims

**Query Parameters:**
- `status` (string, optional): "Pending" | "Approved" | "Rejected"
- `employeeId` (string, optional)
- `page` (number, default: 1)
- `limit` (number, default: 10)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "employeeId": "string",
      "employeeName": "string",
      "claimType": "string",
      "amount": "number",
      "status": "Pending" | "Approved" | "Rejected",
      "submittedAt": "string (ISO datetime)",
      "approvedAt": "string (ISO datetime, optional)"
    }
  ],
  "pagination": { /* pagination object */ }
}
```

---

### GET `/api/hr/incentive/my-claims`
**Description:** Get current user's incentive claims (employee view)

**Response:** (Same format as above)

---

### POST `/api/hr/incentive/claims/[id]/approve`
**Description:** Approve incentive claim

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* updated claim object */ },
  "message": "Incentive claim approved"
}
```

---

### POST `/api/hr/incentive/claims/[id]/reject`
**Description:** Reject incentive claim

**Request Body:**
```json
{
  "reason": "string (optional)"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* updated claim object */ },
  "message": "Incentive claim rejected"
}
```

---

## 6.6 Dashboard & Reports

### GET `/api/hrms/dashboard/stats`
**Description:** Get HRMS dashboard statistics

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "totalEmployees": "number",
    "activeEmployees": "number",
    "newHires": "number",
    "attendanceRate": "number (percentage)",
    "totalStores": "number",
    "avgSalary": "number",
    "pendingLeaves": "number",
    "performanceScore": "number",
    "totalPrograms": "number",
    "activePrograms": "number",
    "totalEnrolled": "number",
    "avgCoverage": "number (percentage)",
    "totalCost": "number",
    "satisfaction": "number (percentage)"
  }
}
```

**Frontend Usage:**
```typescript
const statsResponse = await safeFetch('/api/hrms/dashboard/stats')
if (statsResponse.success && statsResponse.data) {
  setStats(statsResponse.data)
}
```

---

### GET `/api/hrms/dashboard/recent-activities`
**Description:** Get recent HR activities

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "number",
      "type": "hire" | "leave" | "promotion" | "training" | "attendance",
      "employee": "string",
      "department": "string",
      "time": "string",
      "status": "completed" | "pending" | "in-progress"
    }
  ],
  "message": "Recent activities retrieved successfully"
}
```

---

### GET `/api/hrms/dashboard/departments`
**Description:** Get department overview for dashboard

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "name": "string",
      "employees": "number",
      "growth": "number (percentage)",
      "color": "string (optional)"
    }
  ]
}
```

---

### GET `/api/reports`
**Description:** Generate custom reports

**Query Parameters:**
- `type` (string, required): Report type
- `format` (string, optional): "json" | "csv" | "excel" | "pdf"
- `dateFrom` (string, ISO date, optional)
- `dateTo` (string, ISO date, optional)
- `filters` (string, JSON stringified, optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "reportId": "string",
    "downloadUrl": "string",
    "generatedAt": "string (ISO datetime)"
  }
}
```

---

## 6.7 Document Management

### POST `/api/documents/upload`
**Description:** Upload document

**Request Body:** (multipart/form-data)
- `file` (File, required)
- `category` (string, required): Document category
- `employeeId` (string, required)
- `documentType` (string, required)
- `complianceRequired` (boolean, optional, default: false)
- `description` (string, optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "documentId": "string",
    "fileName": "string",
    "fileUrl": "string",
    "fileSize": "number",
    "uploadedAt": "string (ISO datetime)"
  },
  "message": "Document uploaded successfully"
}
```

**Frontend Usage:**
```typescript
const formData = new FormData()
formData.append('file', file)
formData.append('category', category)
formData.append('employeeId', employeeId)
formData.append('documentType', documentType)
formData.append('complianceRequired', complianceRequired.toString())

const result = await safeFetch('/api/documents/upload', {
  method: 'POST',
  body: formData
})
```

---

## 6.8 Settings & Configuration

### GET `/api/settings`
**Description:** Get system settings

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "attendanceSettings": {},
    "leaveSettings": {},
    "payrollSettings": {},
    "notificationSettings": {}
  }
}
```

---

### PUT `/api/settings`
**Description:** Update system settings

**Request Body:**
```json
{
  "attendanceSettings": {},
  "leaveSettings": {},
  "payrollSettings": {},
  "notificationSettings": {}
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": { /* updated settings */ },
  "message": "Settings updated successfully"
}
```

---

## 6.9 Recruitment APIs

### GET `/api/hr/recruitment/jobs`
**Description:** Get job postings

**Query Parameters:**
- `status` (string, optional): "Open" | "Closed" | "Draft"
- `department` (string, optional)
- `page` (number, default: 1)
- `limit` (number, default: 10)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "title": "string",
      "department": "string",
      "location": "string",
      "status": "Open" | "Closed" | "Draft",
      "applicationsCount": "number",
      "postedAt": "string (ISO datetime)"
    }
  ],
  "pagination": { /* pagination object */ }
}
```

---

## 6.10 Tasks Management (JTS Integration)

### GET `/api/jts/tasks`
**Description:** Get tasks (via JTS client)

**Query Parameters:**
- `assigned_to_me` (boolean, optional)
- `status` (string, optional): "open" | "in_progress" | "completed"
- `priority` (string, optional)
- `search` (string, optional)

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "title": "string",
      "priority": "high" | "medium" | "low",
      "status": "string",
      "dueAt": "string (ISO datetime)",
      "slaStatus": "ON_TRACK" | "AT_RISK" | "BREACHED"
    }
  ]
}
```

**Frontend Usage:**
```typescript
const { jtsClient } = await import('@/lib/api/jts-client')
const response = await jtsClient.getTasks({
  assignedToEmployeeId: userId,
  status: filters.statusFilter !== 'all' ? filters.statusFilter : undefined
})
```

---

# Common Patterns & Best Practices

## Authentication
All API requests require authentication token in the Authorization header:
```
Authorization: Bearer {access_token}
```

The token is automatically included by `safeFetch` utility from `@/lib/api-utils`.

## Error Handling
All API routes follow consistent error handling:
- **401 Unauthorized**: Token missing or invalid → Frontend clears tokens and redirects to login
- **403 Forbidden**: Insufficient permissions
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server error
- **503 Service Unavailable**: Backend unavailable → Frontend shows user-friendly message

## Pagination
Most list endpoints support pagination:
- Use `page` and `limit` query parameters
- Response includes `pagination` object with metadata
- **Optimized limits**: Use `limit=200` for dropdowns, `limit=10-50` for tables

## Response Format
All responses follow this structure:
```typescript
{
  success: boolean
  data?: any
  message?: string
  error?: string
  pagination?: PaginationObject
}
```

## Frontend Usage Pattern
```typescript
import { safeFetch } from '@/lib/api-utils'

// GET request
const result = await safeFetch('/api/hr/employees?page=1&limit=10')
if (result.success && result.data) {
  // Handle success
  const employees = Array.isArray(result.data) ? result.data : []
} else {
  // Handle error
  console.error(result.error || result.message)
}

// POST request
const result = await safeFetch('/api/hr/employees', {
  method: 'POST',
  body: JSON.stringify(employeeData)
})
```

---

# Environment Variables

All API URLs are configured via environment variables:
- `NEXT_PUBLIC_API_BASE_URL`: Base backend URL (e.g., `https://98.70.245.87`)
- `NODE_TLS_REJECT_UNAUTHORIZED`: Set to `0` for development with self-signed certificates

**No hardcoded URLs** - All URLs are fetched from environment variables at runtime.

---

# Notes

1. **All endpoints are proxied** through Next.js API routes to bypass CORS
2. **No mock data** - All routes return 503 if backend is unavailable
3. **Optimized pagination** - Use appropriate limits (200 for dropdowns, 10-50 for tables)
4. **Error handling** - Consistent error responses across all endpoints
5. **Type safety** - Frontend uses TypeScript interfaces for request/response types

---

**Last Updated:** 2025-01-XX
**Version:** 1.0.0


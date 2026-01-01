# Backend API Verification Guide - HRMS Frontend

## Purpose
This document is for the **Backend Team** to verify all API endpoints that the HRMS frontend is calling. Many endpoints are currently returning **503 Service Unavailable** errors. This guide will help identify and fix the issues.

## Base URL Configuration
- **Frontend Base URL:** `http://localhost:3002` (Next.js proxy)
- **Backend Base URL:** `https://98.70.245.87/api/hr` (from `NEXT_PUBLIC_API_BASE_URL`)
- **All requests are proxied** through Next.js API routes to bypass CORS

## Common Issues Causing 503 Errors

1. **Endpoint Not Found (404)** → Frontend shows as 503
2. **Backend Server Down** → 503
3. **CORS Issues** → Handled by proxy, but backend must accept requests
4. **Authentication Missing/Invalid** → Should return 401, not 503
5. **Wrong Request Format** → Should return 400, not 503
6. **Database Connection Issues** → 503
7. **Timeout** → 503

---

# Part 1: Employee & Department Management APIs

## ✅ 1.1 Employee Management Endpoints

### GET `/api/hr/employees`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/employees`

**Query Parameters Frontend Sends:**
- `page` (number, default: 1)
- `limit` (number, default: 10, optimized: 200 for dropdowns)
- `search` (string, optional)
- `status` (string, optional): "ACTIVE" | "INACTIVE" | "ON_LEAVE" | "TERMINATED"
- `department` (string, optional)
- `store` (string, optional)
- `role` (string, optional)
- `manager` (string, optional)

**Request Headers Frontend Sends:**
```
Authorization: Bearer {access_token}
Content-Type: application/json
```

**Expected Response Format:**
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

**Verification Checklist:**
- [ ] Endpoint exists at `/api/hr/employees`
- [ ] Accepts GET method
- [ ] Handles query parameters correctly
- [ ] Returns JSON (not HTML)
- [ ] Includes pagination metadata
- [ ] Returns 401 if auth token missing/invalid
- [ ] Returns 200 on success

**Common 503 Causes:**
- Endpoint path mismatch (check if it's `/api/hr/employees` or `/api/employees`)
- Backend not handling query parameters
- Returning HTML error page instead of JSON

---

### POST `/api/hr/employees`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/employees`

**Request Body Frontend Sends:**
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

**Expected Response:**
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

**Verification Checklist:**
- [ ] Endpoint accepts POST method
- [ ] Validates required fields (firstName, lastName, email, phone, jobTitle, department, doj)
- [ ] Returns 400 for invalid data
- [ ] Returns 409 for duplicate email
- [ ] Returns 201 on success
- [ ] Returns JSON (not HTML)

**Common 503 Causes:**
- Backend expecting different field names (e.g., `designation` vs `jobTitle`)
- Missing validation causing server crash
- Database connection issues

---

### GET `/api/hr/employees/[id]`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/employees/{id}`

**Path Parameters:**
- `id` can be: MongoDB ObjectId OR employeeId (e.g., "EMP-2025-123456")

**Expected Response:**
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

**Verification Checklist:**
- [ ] Endpoint accepts both ObjectId and employeeId
- [ ] Returns 404 if employee not found
- [ ] Returns JSON (not HTML)

---

### PUT `/api/hr/employees/[id]`
**Backend Endpoint:** `PUT https://98.70.245.87/api/hr/employees/{id}`

**Request Body:** (Same as POST, all fields optional for partial update)

**Expected Response:**
```json
{
  "success": true,
  "data": { /* updated employee object */ },
  "message": "Employee updated successfully"
}
```

**Verification Checklist:**
- [ ] Accepts PUT method
- [ ] Handles partial updates
- [ ] Returns 404 if employee not found
- [ ] Returns 200 on success

---

### PATCH `/api/hr/employees/[id]/status`
**Backend Endpoint:** `PATCH https://98.70.245.87/api/hr/employees/{id}/status`

**Request Body Frontend Sends:**
```json
{
  "status": "ACTIVE" | "INACTIVE" | "ON_LEAVE" | "TERMINATED",
  "reason": "string (optional)"
}
```

**Expected Response:**
```json
{
  "success": true,
  "data": { /* updated employee object */ },
  "message": "Employee status updated successfully"
}
```

**Verification Checklist:**
- [ ] Endpoint exists at `/api/hr/employees/{id}/status`
- [ ] Accepts PATCH method
- [ ] Validates status values
- [ ] Returns 200 on success

**Common 503 Causes:**
- Endpoint path mismatch (check if it's `/status` or `/update-status`)
- Backend expecting different status format (uppercase vs lowercase)

---

### POST `/api/hr/employees/[id]/assign-role`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/employees/{id}/assign-role`

**Request Body Frontend Sends:**
```json
{
  "role": "string (required)",
  "roleFamily": "string (optional)",
  "effectiveDate": "string (ISO date, optional)"
}
```

**Expected Response:**
```json
{
  "success": true,
  "data": { /* employee object with updated role */ },
  "message": "Role assigned successfully"
}
```

**Verification Checklist:**
- [ ] Endpoint exists at `/api/hr/employees/{id}/assign-role`
- [ ] Accepts POST method
- [ ] Validates role field
- [ ] Returns 200 on success

**Common 503 Causes:**
- Endpoint path mismatch
- Backend expecting `employee_id` instead of `id` in path
- Backend expecting different request body format

---

## ✅ 1.2 Department Management Endpoints

### GET `/api/hr/departments`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/departments`

**Query Parameters:**
- `page` (number, optional)
- `limit` (number, optional)
- `search` (string, optional)

**Expected Response:**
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

**Verification Checklist:**
- [ ] Endpoint exists at `/api/hr/departments`
- [ ] Returns array of departments
- [ ] Handles null/undefined fields gracefully (frontend expects these)
- [ ] Returns JSON (not HTML)

**Common 503 Causes:**
- Backend returning null for `manager` field causing frontend crash
- Missing fields in response

---

### POST `/api/hr/departments`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/departments`

**Request Body Frontend Sends:**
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

**Expected Response:**
```json
{
  "success": true,
  "data": { /* created department object */ },
  "message": "Department created successfully"
}
```

**Verification Checklist:**
- [ ] Accepts POST method
- [ ] Validates required fields (code, name)
- [ ] Returns 409 for duplicate code
- [ ] Returns 201 on success

---

### GET `/api/hr/departments/[id]`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/departments/{id}`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns 404 if not found
- [ ] Returns full department object

---

### PUT `/api/hr/departments/[id]`
**Backend Endpoint:** `PUT https://98.70.245.87/api/hr/departments/{id}`

**Verification Checklist:**
- [ ] Accepts PUT method
- [ ] Handles partial updates
- [ ] Returns 200 on success

---

### DELETE `/api/hr/departments/[id]`
**Backend Endpoint:** `DELETE https://98.70.245.87/api/hr/departments/{id}`

**Verification Checklist:**
- [ ] Accepts DELETE method
- [ ] Returns 200 on success
- [ ] Returns 404 if not found

---

## ✅ 1.3 Employee Onboarding Endpoints

### POST `/api/hr/onboarding/draft`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/onboarding/draft`

**Request Body:**
```json
{
  "step": "number (1-5)",
  "data": {
    /* Step-specific data */
  }
}
```

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Accepts POST method
- [ ] Saves draft data
- [ ] Returns 200 on success

---

### GET `/api/hr/onboarding/draft`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/onboarding/draft`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns saved draft data
- [ ] Returns 404 if no draft exists

---

## ✅ 1.4 Stores Management Endpoints

### GET `/api/hr/stores`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/stores` OR `/api/stores`

**Query Parameters:**
- `page` (number, default: 1)
- `limit` (number, default: 200)
- `search` (string, optional)

**Expected Response:**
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

**Verification Checklist:**
- [ ] Endpoint exists (check both `/api/hr/stores` and `/api/stores`)
- [ ] Returns array of stores
- [ ] Handles pagination

---

# Part 2: Attendance & Leave Management APIs

## ✅ 2.1 Attendance Management Endpoints

### GET `/api/attendance`
**Backend Endpoint:** `GET https://98.70.245.87/api/attendance` OR `/api/hr/attendance`

**Query Parameters:**
- `date` (string, ISO date): Specific date
- `employeeId` (string, optional)
- `storeId` (string, optional)
- `page` (number, default: 1)
- `limit` (number, default: 10)

**Expected Response:**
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

**Verification Checklist:**
- [ ] Endpoint exists (check both paths)
- [ ] Handles date filter
- [ ] Returns attendance records

---

### POST `/api/attendance/check-in`
**Backend Endpoint:** `POST https://98.70.245.87/api/attendance/check-in`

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

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Accepts POST method
- [ ] Validates employeeId and location
- [ ] Returns 200 on success

---

### POST `/api/attendance/check-out`
**Backend Endpoint:** `POST https://98.70.245.87/api/attendance/check-out`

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

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Accepts POST method
- [ ] Calculates total hours
- [ ] Returns 200 on success

---

### POST `/api/attendance/bulk`
**Backend Endpoint:** `POST https://98.70.245.87/api/attendance/bulk`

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

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Handles bulk operations
- [ ] Returns success/failure count

---

### GET `/api/attendance/stats`
**Backend Endpoint:** `GET https://98.70.245.87/api/attendance/stats`

**Query Parameters:**
- `date` (string, ISO date, optional)
- `month` (string, YYYY-MM, optional)
- `storeId` (string, optional)

**Expected Response:**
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

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Calculates statistics correctly
- [ ] Returns JSON

---

### GET `/api/attendance/reports`
**Backend Endpoint:** `GET https://98.70.245.87/api/attendance/reports`

**Query Parameters:**
- `dateFrom` (string, ISO date, required)
- `dateTo` (string, ISO date, required)
- `employeeId` (string, optional)
- `storeId` (string, optional)
- `format` (string, optional): "json" | "csv" | "excel"

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Handles date range
- [ ] Returns report data

---

## ✅ 2.2 Leave Management Endpoints

### GET `/api/attendance/leave`
**Backend Endpoint:** `GET https://98.70.245.87/api/attendance/leave` OR `/api/hr/leaves` OR `/api/hr/leave/requests`

**Query Parameters:**
- `page` (number, default: 1)
- `limit` (number, default: 10, optimized: 100 for dashboard)
- `status` (string, optional): "Pending" | "Approved" | "Rejected" | "Cancelled"
- `leaveType` (string, optional)
- `employeeId` (string, optional)
- `dateFrom` (string, ISO date, optional)
- `dateTo` (string, ISO date, optional)

**Expected Response:**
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

**Verification Checklist:**
- [ ] Endpoint exists (check multiple paths: `/api/attendance/leave`, `/api/hr/leaves`, `/api/hr/leave/requests`)
- [ ] Handles all query parameters
- [ ] Returns pagination metadata
- [ ] Filters by status correctly

**Common 503 Causes:**
- Endpoint path mismatch (frontend tries multiple paths)
- Backend not handling query parameters
- Missing pagination in response

---

### POST `/api/attendance/leave`
**Backend Endpoint:** `POST https://98.70.245.87/api/attendance/leave` OR `/api/hr/leaves`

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

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Validates required fields
- [ ] Returns 201 on success

---

### POST `/api/attendance/leave/approve`
**Backend Endpoint:** `POST https://98.70.245.87/api/attendance/leave/approve` OR `/api/hr/leaves/{id}/approve`

**Request Body:**
```json
{
  "leaveId": "string (required)",
  "comments": "string (optional)"
}
```

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Updates leave status to "Approved"
- [ ] Returns 200 on success

---

### GET `/api/hr/leaves`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/leaves`

**Note:** This is an alternative endpoint for HR view. Same format as `/api/attendance/leave`.

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns same format as `/api/attendance/leave`

---

# Part 3: Payroll & Benefits APIs

## ✅ 3.1 Payroll Management Endpoints

### GET `/api/payroll/stats`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/payroll/runs` OR `/api/hr/payroll/stats`

**Expected Response:**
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

**Verification Checklist:**
- [ ] Endpoint exists (check both paths)
- [ ] Calculates statistics
- [ ] Returns JSON

**Common 503 Causes:**
- Endpoint path mismatch
- Backend returning HTML error page

---

### GET `/api/payroll/employees`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/payroll/employees`

**Query Parameters:**
- `month` (string, YYYY-MM, optional)
- `year` (string, YYYY, optional)
- `status` (string, optional)

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns employee payroll data

---

### POST `/api/payroll/process`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/payroll/process`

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

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Validates month and year
- [ ] Processes payroll
- [ ] Returns 200 on success

---

### GET `/api/payroll/payslips`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/payroll/payslips`

**Query Parameters:**
- `month` (string, YYYY-MM, optional)
- `year` (string, YYYY, optional)
- `employeeId` (string, optional)
- `page` (number, default: 1)
- `limit` (number, default: 10)

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns payslips list

---

### POST `/api/payroll/salary/preview`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/payroll/salary/preview`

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

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Calculates salary preview
- [ ] Returns breakdown

---

### GET `/api/payroll/approvals`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/payroll/approvals`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns pending approvals

---

## ✅ 3.2 Benefits Management Endpoints

### GET `/api/benefits`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/benefits` OR `/api/benefits`

**Query Parameters:**
- `page` (number, default: 1)
- `limit` (number, default: 10)
- `search` (string, optional)
- `category` (string, optional)
- `status` (string, optional)
- `cost` (string, optional)
- `type` (string, optional)

**Expected Response:**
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

**Verification Checklist:**
- [ ] Endpoint exists (check both paths)
- [ ] Handles all query parameters
- [ ] Returns pagination

**Common 503 Causes:**
- Endpoint path mismatch
- Backend not handling query parameters

---

### POST `/api/benefits`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/benefits`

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

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Validates required fields
- [ ] Returns 201 on success

---

### GET `/api/benefits/stats`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/benefits/stats`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns statistics

---

### GET `/api/benefits/activity`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/benefits/activity`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns activity feed

---

### GET `/api/benefits/pending-tasks`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/benefits/pending-tasks`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns pending tasks

---

### POST `/api/benefits/enrollment`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/benefits/enrollment`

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

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Validates employeeId and benefitId
- [ ] Returns 200 on success

---

# Part 4: Training & Performance APIs

## ✅ 4.1 Training Management Endpoints

### GET `/api/training/programs`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/training/programs` OR `/api/training/programs`

**Query Parameters:**
- `page` (number, default: 1)
- `limit` (number, default: 10)
- `search` (string, optional)
- `category` (string, optional)
- `status` (string, optional)

**Verification Checklist:**
- [ ] Endpoint exists (check both paths)
- [ ] Returns training programs
- [ ] Handles pagination

**Common 503 Causes:**
- Endpoint path mismatch
- Backend returning HTML instead of JSON

---

### POST `/api/training/programs`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/training/programs`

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

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Validates required fields
- [ ] Returns 201 on success

---

### GET `/api/training/progress`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/training/progress` OR `/api/training/progress`

**Query Parameters:**
- `employeeId` (string, optional)
- `programId` (string, optional)
- `status` (string, optional)

**Expected Response:**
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

**Verification Checklist:**
- [ ] Endpoint exists (check both paths)
- [ ] Returns progress records
- [ ] Handles filters

---

### GET `/api/training/stats`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/training/stats`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns statistics

---

### GET `/api/training/activity`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/training/activity`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns activity feed

---

### GET `/api/training/leaderboard`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/training/leaderboard`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns leaderboard data

---

## ✅ 4.2 Performance Management Endpoints

### GET `/api/performance/me/metrics`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/performance/me/metrics`

**Query Parameters:**
- `period` (string, required): "weekly" | "monthly" | "quarterly"

**Expected Response:**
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

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Validates period parameter
- [ ] Returns metrics

---

### GET `/api/performance/me/trends`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/performance/me/trends`

**Query Parameters:**
- `period` (string, required)

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns trends data

---

### GET `/api/performance/me/peers`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/performance/me/peers`

**Query Parameters:**
- `period` (string, required)

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns peer comparison

---

### GET `/api/hr/performance/reviews`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/performance/reviews`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns performance reviews

---

### GET `/api/hr/performance/analytics`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/performance/analytics`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns analytics data

---

# Part 5: Roster & Workforce Management APIs

## ✅ 5.1 Roster Management Endpoints

### GET `/api/roster`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/roster` OR `/api/roster`

**Query Parameters:**
- `startDate` (string, ISO date, optional)
- `endDate` (string, ISO date, optional)
- `storeId` (string, optional)
- `employeeId` (string, optional)
- `page` (number, default: 1)
- `limit` (number, default: 100)

**Expected Response:**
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

**Verification Checklist:**
- [ ] Endpoint exists (check both paths)
- [ ] Handles date range
- [ ] Returns roster entries

**Common 503 Causes:**
- Endpoint path mismatch
- Backend not handling date parameters

---

### POST `/api/roster`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/roster`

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

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Validates required fields
- [ ] Returns 201 on success

---

### GET `/api/roster/settings`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/roster/settings`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns settings

---

### POST `/api/roster/upload`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/roster/upload`

**Request:** multipart/form-data
- `file` (File, required)
- `storeId` (string, optional)
- `overwrite` (boolean, optional)

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Accepts file upload
- [ ] Returns upload results

---

## ✅ 5.2 Workforce Management Endpoints

### GET `/api/hr/workforce`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/workforce`

**Query Parameters:**
- `storeId` (string, optional)
- `department` (string, optional)
- `date` (string, ISO date, optional)

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns workforce data

---

## ✅ 5.3 Time Tracking Endpoints

### GET `/api/time-tracking`
**Backend Endpoint:** `GET https://98.70.245.87/api/time-tracking` OR `/api/hr/time-tracking`

**Query Parameters:**
- `employeeId` (string, optional)
- `date` (string, ISO date, optional)
- `status` (string, optional)

**Verification Checklist:**
- [ ] Endpoint exists (check both paths)
- [ ] Returns time entries

---

### POST `/api/time-tracking/start`
**Backend Endpoint:** `POST https://98.70.245.87/api/time-tracking/start`

**Request Body:**
```json
{
  "employeeId": "string (required)",
  "taskId": "string (optional)",
  "description": "string (optional)"
}
```

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Starts time tracking
- [ ] Returns 200 on success

---

### POST `/api/time-tracking/[id]/stop`
**Backend Endpoint:** `POST https://98.70.245.87/api/time-tracking/{id}/stop`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Stops time tracking
- [ ] Returns 200 on success

---

### GET `/api/time-tracking/stats`
**Backend Endpoint:** `GET https://98.70.245.87/api/time-tracking/stats`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns statistics

---

# Part 6: Compliance, Statutory & Other APIs

## ✅ 6.1 Compliance Management Endpoints

### GET `/api/compliance/policies`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/compliance/policies`

**Query Parameters:**
- `status` (string, optional)
- `type` (string, optional)
- `department` (string, optional)

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns policies list

---

### POST `/api/compliance/policies`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/compliance/policies`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Creates policy
- [ ] Returns 201 on success

---

### GET `/api/compliance/assignments`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/compliance/assignments`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns assignments

---

### GET `/api/compliance/stats`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/compliance/stats`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns statistics

---

## ✅ 6.2 Statutory Management Endpoints

### GET `/api/hr/statutory/exports`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/statutory/exports`

**Query Parameters:**
- `type` (string, optional)
- `status` (string, optional)
- `period` (string, optional)

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns export records

---

### POST `/api/hr/statutory/pf`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/statutory/pf`

**Request Body:**
```json
{
  "period": "string (YYYY-MM, required)",
  "employeeIds": ["string (optional)"]
}
```

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Generates EPF file
- [ ] Returns file URL

---

### POST `/api/hr/statutory/esi`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/statutory/esi`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Generates ESIC file

---

### GET `/api/statutory/form-16`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/statutory/form-16`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns Form-16 documents

---

### GET `/api/statutory/form-16/[year]`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/statutory/form-16/{year}`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns Form-16 for specific year

---

### GET `/api/statutory/my-documents`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/statutory/my-documents`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns employee documents

---

### GET `/api/statutory/deductions`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/statutory/deductions`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns deductions

---

## ✅ 6.3 Letters Management Endpoints

### GET `/api/letters`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/letters` OR `/api/letters`

**Verification Checklist:**
- [ ] Endpoint exists (check both paths)
- [ ] Returns letters list

---

### POST `/api/letters`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/letters`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Creates letter
- [ ] Returns 201 on success

---

### POST `/api/letters/[id]/approve`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/letters/{id}/approve`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Approves letter

---

## ✅ 6.4 Transfers Management Endpoints

### GET `/api/transfers`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/transfers` OR `/api/transfers`

**Verification Checklist:**
- [ ] Endpoint exists (check both paths)
- [ ] Returns transfers list

---

### POST `/api/transfers`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/transfers`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Creates transfer request
- [ ] Returns 201 on success

---

### POST `/api/transfers/[id]/approve`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/transfers/{id}/approve`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Approves transfer

---

### POST `/api/transfers/[id]/reject`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/transfers/{id}/reject`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Rejects transfer

---

## ✅ 6.5 Incentive Management Endpoints

### GET `/api/hr/incentive/claims`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/incentive/claims`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns claims list

---

### GET `/api/hr/incentive/my-claims`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/incentive/my-claims`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns employee's claims

---

### POST `/api/hr/incentive/claims/[id]/approve`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/incentive/claims/{id}/approve`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Approves claim

---

## ✅ 6.6 Dashboard & Reports Endpoints

### GET `/api/hrms/dashboard/stats`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/dashboard/stats` OR `/api/hrms/dashboard/stats`

**Expected Response:**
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

**Verification Checklist:**
- [ ] Endpoint exists (check both paths)
- [ ] Returns dashboard statistics
- [ ] Returns JSON (not HTML)

**Common 503 Causes:**
- Endpoint path mismatch
- Backend returning HTML error page

---

### GET `/api/hrms/dashboard/recent-activities`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/dashboard/recent-activities` OR `/api/hrms/dashboard/recent-activities`

**Expected Response:**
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

**Verification Checklist:**
- [ ] Endpoint exists (check both paths)
- [ ] Returns recent activities
- [ ] Returns JSON (not HTML)

**Common 503 Causes:**
- Endpoint path mismatch
- Backend returning HTML instead of JSON

---

### GET `/api/hrms/dashboard/departments`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/dashboard/departments` OR `/api/hrms/dashboard/departments`

**Verification Checklist:**
- [ ] Endpoint exists (check both paths)
- [ ] Returns department overview

---

### GET `/api/reports`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/reports` OR `/api/reports`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Generates reports

---

## ✅ 6.7 Document Management Endpoints

### POST `/api/documents/upload`
**Backend Endpoint:** `POST https://98.70.245.87/api/hr/documents/upload` OR `/api/documents/upload`

**Request:** multipart/form-data
- `file` (File, required)
- `category` (string, required)
- `employeeId` (string, required)
- `documentType` (string, required)
- `complianceRequired` (boolean, optional, default: false)
- `description` (string, optional)

**Expected Response:**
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

**Verification Checklist:**
- [ ] Endpoint exists (check both paths)
- [ ] Accepts multipart/form-data
- [ ] Validates file type and size
- [ ] Returns file URL
- [ ] Returns JSON (not HTML)

**Common 503 Causes:**
- Endpoint path mismatch
- Backend returning HTML error page instead of JSON
- File size limit exceeded
- Invalid file type

---

## ✅ 6.8 Settings & Configuration Endpoints

### GET `/api/settings`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/settings` OR `/api/settings`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns settings

---

### PUT `/api/settings`
**Backend Endpoint:** `PUT https://98.70.245.87/api/hr/settings`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Updates settings

---

## ✅ 6.9 Recruitment APIs

### GET `/api/hr/recruitment/jobs`
**Backend Endpoint:** `GET https://98.70.245.87/api/hr/recruitment/jobs`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns job postings

---

## ✅ 6.10 Tasks Management (JTS Integration)

### GET `/api/jts/tasks`
**Backend Endpoint:** `GET https://98.70.245.87/api/jts/tasks` OR `/api/tasks`

**Verification Checklist:**
- [ ] Endpoint exists
- [ ] Returns tasks

---

# Critical Issues to Fix

## 1. Endpoint Path Mismatches
Many endpoints are being called with different paths. Backend should support:
- `/api/hr/{resource}` (primary)
- `/api/{resource}` (alternative, for some resources)

**Action:** Verify all endpoint paths match what frontend is calling.

## 2. JSON Response Format
**CRITICAL:** All endpoints MUST return JSON, not HTML error pages.

**Current Issue:** Many endpoints return HTML error pages (503, 404, 500) which frontend cannot parse.

**Required Format:**
```json
{
  "success": false,
  "error": "Error message",
  "message": "User-friendly message"
}
```

**Action:** Ensure all error responses return JSON with proper status codes.

## 3. Authentication Headers
All endpoints should:
- Accept `Authorization: Bearer {token}` header
- Return `401 Unauthorized` (JSON) if token is missing/invalid
- NOT return 503 for authentication errors

**Action:** Verify authentication middleware is working correctly.

## 4. Query Parameters
Many endpoints are not handling query parameters correctly.

**Action:** Ensure all query parameters are:
- Optional (unless marked as required)
- Properly validated
- Used for filtering/pagination

## 5. Pagination Metadata
List endpoints should return pagination metadata:
```json
{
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

**Action:** Add pagination metadata to all list endpoints.

## 6. Null/Undefined Field Handling
Frontend expects fields to be present (can be null, but should exist).

**Action:** Ensure all response objects include all expected fields (use null for missing values).

## 7. Request Body Validation
Endpoints should:
- Validate required fields
- Return `400 Bad Request` (JSON) for invalid data
- Return `409 Conflict` (JSON) for duplicates
- NOT return 503 for validation errors

**Action:** Add proper validation and error handling.

---

# Testing Checklist

For each endpoint, verify:

1. ✅ **Endpoint Exists** - Check if endpoint is registered
2. ✅ **HTTP Method** - Verify correct method (GET, POST, PUT, PATCH, DELETE)
3. ✅ **Path Parameters** - Handle both ObjectId and string IDs where applicable
4. ✅ **Query Parameters** - Accept and process all query parameters
5. ✅ **Request Body** - Validate required fields, accept optional fields
6. ✅ **Authentication** - Check Authorization header, return 401 if invalid
7. ✅ **Response Format** - Always return JSON (never HTML)
8. ✅ **Status Codes** - Use correct status codes (200, 201, 400, 401, 404, 409, 500)
9. ✅ **Error Messages** - Return user-friendly error messages in JSON
10. ✅ **Pagination** - Include pagination metadata for list endpoints
11. ✅ **Null Handling** - Include all expected fields (use null for missing values)
12. ✅ **CORS** - Allow requests from frontend origin (handled by proxy, but verify)

---

# Quick Test Commands

Use these curl commands to test endpoints:

```bash
# Test Employee List
curl -X GET "https://98.70.245.87/api/hr/employees?page=1&limit=10" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json"

# Test Department List
curl -X GET "https://98.70.245.87/api/hr/departments" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json"

# Test Leave List
curl -X GET "https://98.70.245.87/api/hr/leaves?status=Pending&limit=100" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json"

# Test Dashboard Stats
curl -X GET "https://98.70.245.87/api/hr/dashboard/stats" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json"
```

---

# Priority Fixes

## High Priority (Causing 503 Errors)
1. ✅ `/api/hr/employees` - GET and POST
2. ✅ `/api/hr/departments` - GET and POST
3. ✅ `/api/hr/leaves` - GET (multiple path variations)
4. ✅ `/api/hrms/dashboard/stats` - GET
5. ✅ `/api/hrms/dashboard/recent-activities` - GET
6. ✅ `/api/documents/upload` - POST

## Medium Priority
1. ✅ `/api/attendance/leave` - GET and POST
2. ✅ `/api/payroll/stats` - GET
3. ✅ `/api/benefits` - GET
4. ✅ `/api/training/programs` - GET
5. ✅ `/api/roster` - GET

## Low Priority
1. ✅ All other endpoints

---

# Contact

For questions or clarifications, refer to:
- Frontend API Documentation: `packages/hrms-mfe/HRMS_API_DOCUMENTATION.md`
- Frontend Code: `packages/hrms-mfe/app/api/**/route.ts`

---

**Last Updated:** 2025-01-XX  
**Version:** 1.0.0  
**Purpose:** Backend Team Verification Guide


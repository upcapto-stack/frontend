# 👥 BACKEND DOCUMENTATION - PART 3: HRMS MODULE APIs

## 📋 Table of Contents
1. [HRMS Module Overview](#hrms-module-overview)
2. [Employee Management APIs](#employee-management-apis)
3. [Attendance Management APIs](#attendance-management-apis)
4. [Leave Management APIs](#leave-management-apis)
5. [Payroll Management APIs](#payroll-management-apis)
6. [Training & Development APIs](#training--development-apis)
7. [Performance Management APIs](#performance-management-apis)
8. [Recruitment APIs](#recruitment-apis)
9. [Time Tracking APIs](#time-tracking-apis)
10. [Workforce & Roster APIs](#workforce--roster-apis)
11. [Benefits Management APIs](#benefits-management-apis)
12. [Organization Chart APIs](#organization-chart-apis)

---

## 🎯 HRMS Module Overview

### Service Details
- **Base URL**: `/api/hr`
- **Service Port**: 3002
- **Production URL**: `https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net/api/hr`

### Related Services
- **Attendance Service**: `/api/attendance` (Port 3003)
- **Payroll Service**: `/api/payroll` (Port 3004)

---

## 👤 Employee Management APIs

### Employee Data Model

```typescript
interface Employee {
  id: string                    // UUID
  employeeId: string           // Employee code (e.g., EMP001)
  code?: string                // Alternative code
  fullName: string
  firstName?: string
  lastName?: string
  fatherName?: string
  email: string
  phone?: string
  dob?: string                 // Date of birth (ISO 8601)
  aadharMasked?: string        // Masked Aadhar number
  designation: string
  gradeBand?: string
  roleFamily?: string
  department: string
  departmentId: string
  reportingManager?: string
  reportingManagerId?: string
  workLocation?: {
    storeId?: string
    storeName?: string
    city?: string
    state?: string
    pincode?: string
  }
  doj?: string                 // Date of joining
  confirmationDate?: string
  uan?: string                 // UAN for EPF
  esiNo?: string              // ESI number
  panNumber?: string
  currentAddress?: {
    lines: string
    city: string
    state: string
    pincode: string
  }
  permanentAddress?: {
    lines: string
    city: string
    state: string
    pincode: string
  }
  status: 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE' | 'TERMINATED'
  createdAt: string
  updatedAt: string
}
```

### 1. Get All Employees

**Endpoint**: `GET /api/hr/employees`

**Query Parameters**:
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 25)
- `search` (optional): Search by name, email, employeeId
- `department` (optional): Filter by department
- `status` (optional): Filter by status (ACTIVE, INACTIVE, etc.)
- `storeId` (optional): Filter by store
- `designation` (optional): Filter by designation

**Request Headers**:
```http
Authorization: Bearer {access_token}
X-Tenant-Id: {tenant_id}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "employeeId": "EMP001",
      "fullName": "Ramesh Gupta",
      "email": "ramesh.gupta@company.com",
      "phone": "+91 98765 43210",
      "designation": "Store Manager",
      "department": "Sales",
      "status": "ACTIVE",
      "workLocation": {
        "storeId": "ST001",
        "storeName": "Mumbai Central",
        "city": "Mumbai"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 100,
    "totalPages": 4
  }
}
```

---

### 2. Get Employee by ID

**Endpoint**: `GET /api/hr/employees/{id}`

**Request Headers**:
```http
Authorization: Bearer {access_token}
X-Tenant-Id: {tenant_id}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "employeeId": "EMP001",
    "fullName": "Ramesh Gupta",
    "firstName": "Ramesh",
    "lastName": "Gupta",
    "email": "ramesh.gupta@company.com",
    "phone": "+91 98765 43210",
    "designation": "Store Manager",
    "department": "Sales",
    "status": "ACTIVE",
    "workLocation": {
      "storeId": "ST001",
      "storeName": "Mumbai Central",
      "city": "Mumbai",
      "state": "Maharashtra"
    },
    "doj": "2020-01-15",
    "createdAt": "2020-01-15T00:00:00Z",
    "updatedAt": "2024-01-15T00:00:00Z"
  }
}
```

---

### 3. Create Employee

**Endpoint**: `POST /api/hr/employees`

**Request Headers**:
```http
Authorization: Bearer {access_token}
X-Tenant-Id: {tenant_id}
Content-Type: application/json
Idempotency-Key: {unique_key}
```

**Request Body**:
```json
{
  "employeeId": "EMP001",
  "fullName": "Ramesh Gupta",
  "firstName": "Ramesh",
  "lastName": "Gupta",
  "email": "ramesh.gupta@company.com",
  "phone": "+91 98765 43210",
  "designation": "Store Manager",
  "departmentId": "DEPT-001",
  "reportingManagerId": "MGR001",
  "workLocation": {
    "storeId": "ST001",
    "city": "Mumbai",
    "state": "Maharashtra"
  },
  "doj": "2020-01-15"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "employeeId": "EMP001",
    "fullName": "Ramesh Gupta",
    "status": "ACTIVE",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Employee created successfully"
}
```

---

### 4. Update Employee

**Endpoint**: `PUT /api/hr/employees/{id}`

**Request Headers**:
```http
Authorization: Bearer {access_token}
X-Tenant-Id: {tenant_id}
Content-Type: application/json
Idempotency-Key: {unique_key}
```

**Request Body**:
```json
{
  "fullName": "Ramesh Kumar Gupta",
  "phone": "+91 98765 43211",
  "designation": "Senior Store Manager"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "fullName": "Ramesh Kumar Gupta",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "message": "Employee updated successfully"
}
```

---

### 5. Delete Employee

**Endpoint**: `DELETE /api/hr/employees/{id}`

**Request Headers**:
```http
Authorization: Bearer {access_token}
X-Tenant-Id: {tenant_id}
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Employee deleted successfully"
}
```

---

### 6. Get Employee Profile

**Endpoint**: `GET /api/hr/employees/{id}/profile`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "employee": {
      // Full employee details
    },
    "attendance": {
      "totalDays": 250,
      "presentDays": 230,
      "leaveDays": 20
    },
    "salary": {
      "currentSalary": 50000,
      "lastIncrement": "2023-01-01"
    },
    "leaves": {
      "available": 12,
      "used": 8,
      "pending": 2
    }
  }
}
```

---

## ⏰ Attendance Management APIs

### Attendance Data Model

```typescript
interface AttendanceRecord {
  id: string
  employeeId: string
  employeeCode: string
  date: string                    // ISO 8601 date
  clockIn?: string                // ISO 8601 datetime
  clockOut?: string               // ISO 8601 datetime
  breakDuration?: number          // Minutes
  overtimeHours?: number          // Hours
  totalHours?: number             // Calculated hours
  status: 'Present' | 'Absent' | 'Leave' | 'Holiday' | 'Half Day'
  location?: {
    latitude: number
    longitude: number
    address?: string
  }
  remarks?: string
  approvedBy?: string
  approvedAt?: string
  createdAt: string
  updatedAt: string
}
```

### 1. Get Attendance Records

**Endpoint**: `GET /api/attendance`

**Query Parameters**:
- `page` (optional): Page number
- `limit` (optional): Items per page
- `employeeId` (optional): Filter by employee
- `dateFrom` (optional): Start date (ISO 8601)
- `dateTo` (optional): End date (ISO 8601)
- `status` (optional): Filter by status
- `department` (optional): Filter by department
- `store` (optional): Filter by store

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "att-001",
      "employeeId": "EMP001",
      "employeeCode": "EMP001",
      "date": "2024-01-15",
      "clockIn": "2024-01-15T09:00:00Z",
      "clockOut": "2024-01-15T18:00:00Z",
      "breakDuration": 60,
      "totalHours": 8,
      "status": "Present"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 100
  }
}
```

---

### 2. Check In

**Endpoint**: `POST /api/attendance/check-in`

**Request Body**:
```json
{
  "employeeId": "EMP001",
  "location": {
    "latitude": 19.0760,
    "longitude": 72.8777,
    "address": "Mumbai Central"
  },
  "remarks": "On time"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "att-001",
    "employeeId": "EMP001",
    "date": "2024-01-15",
    "clockIn": "2024-01-15T09:00:00Z",
    "status": "Present"
  },
  "message": "Check-in successful"
}
```

---

### 3. Check Out

**Endpoint**: `POST /api/attendance/check-out`

**Request Body**:
```json
{
  "employeeId": "EMP001",
  "location": {
    "latitude": 19.0760,
    "longitude": 72.8777
  },
  "remarks": "Completed work"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "att-001",
    "clockOut": "2024-01-15T18:00:00Z",
    "totalHours": 8,
    "breakDuration": 60
  },
  "message": "Check-out successful"
}
```

---

### 4. Get Today's Attendance

**Endpoint**: `GET /api/attendance/today`

**Query Parameters**:
- `employeeId` (optional): Specific employee

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "employeeId": "EMP001",
    "date": "2024-01-15",
    "clockIn": "2024-01-15T09:00:00Z",
    "clockOut": null,
    "status": "Present",
    "totalHours": null
  }
}
```

---

### 5. Get Attendance Stats

**Endpoint**: `GET /api/attendance/stats`

**Query Parameters**:
- `employeeId` (optional)
- `month` (optional): 1-12
- `year` (optional)
- `department` (optional)
- `store` (optional)

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "totalDays": 22,
    "presentDays": 20,
    "absentDays": 1,
    "leaveDays": 1,
    "averageHours": 8.5,
    "totalOvertime": 5.5,
    "attendanceRate": 90.9
  }
}
```

---

### 6. Bulk Attendance Upload

**Endpoint**: `POST /api/attendance/bulk`

**Request Body**:
```json
{
  "records": [
    {
      "employeeId": "EMP001",
      "date": "2024-01-15",
      "clockIn": "2024-01-15T09:00:00Z",
      "clockOut": "2024-01-15T18:00:00Z",
      "status": "Present"
    }
  ]
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "total": 10,
    "success": 9,
    "failed": 1,
    "errors": [
      {
        "index": 5,
        "error": "Invalid employee ID"
      }
    ]
  }
}
```

---

## 🏖️ Leave Management APIs

### Leave Data Model

```typescript
interface LeaveRequest {
  id: string
  employeeId: string
  employeeCode: string
  leaveType: 'Casual' | 'Sick' | 'Privilege' | 'Compensatory' | 'Maternity' | 'Paternity'
  startDate: string            // ISO 8601 date
  endDate: string              // ISO 8601 date
  days: number
  reason: string
  status: 'Pending' | 'Approved' | 'Rejected' | 'Cancelled'
  appliedBy: string
  appliedAt: string
  approvedBy?: string
  approvedAt?: string
  rejectionReason?: string
  attachments?: string[]       // File URLs
}
```

### 1. Get Leave Requests

**Endpoint**: `GET /api/hr/leaves`

**Query Parameters**:
- `page`, `limit`
- `employeeId`
- `status`
- `leaveType`
- `dateFrom`, `dateTo`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "leave-001",
      "employeeId": "EMP001",
      "leaveType": "Casual",
      "startDate": "2024-01-20",
      "endDate": "2024-01-22",
      "days": 3,
      "status": "Pending",
      "reason": "Personal work"
    }
  ]
}
```

---

### 2. Apply for Leave

**Endpoint**: `POST /api/hr/leaves`

**Request Body**:
```json
{
  "employeeId": "EMP001",
  "leaveType": "Casual",
  "startDate": "2024-01-20",
  "endDate": "2024-01-22",
  "reason": "Personal work",
  "attachments": []
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "leave-001",
    "status": "Pending",
    "appliedAt": "2024-01-15T10:30:00Z"
  },
  "message": "Leave request submitted successfully"
}
```

---

### 3. Approve Leave

**Endpoint**: `POST /api/hr/leaves/{id}/approve`

**Request Body**:
```json
{
  "comments": "Approved"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "leave-001",
    "status": "Approved",
    "approvedBy": "MGR001",
    "approvedAt": "2024-01-15T11:00:00Z"
  }
}
```

---

### 4. Reject Leave

**Endpoint**: `POST /api/hr/leaves/{id}/reject`

**Request Body**:
```json
{
  "rejectionReason": "Insufficient leave balance"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "leave-001",
    "status": "Rejected",
    "rejectionReason": "Insufficient leave balance"
  }
}
```

---

## 💰 Payroll Management APIs

### Payroll Data Models

```typescript
interface EmployeeSalary {
  employee_id: string
  gross_monthly: number
  basic_salary: number
  hra: number
  special_allowance: number
  total_earnings: number
  epf_employee: number
  esic_employee: number
  professional_tax: number
  tds: number
  total_deductions: number
  net_take_home: number
  epf_employer: number
  esic_employer: number
  gratuity: number
  monthly_ctc: number
  annual_ctc: number
  effective_date: string
  is_active: boolean
}

interface PayrollRecord {
  employee_code: string
  month: number
  year: number
  base_salary: number
  adjusted_gross: number
  basic_salary: number
  hra: number
  special_allowance: number
  sales_percentage?: number
  sales_incentive?: number
  sales_deduction?: number
  epf_employee: number
  esic_employee: number
  professional_tax: number
  tds: number
  total_employee_deductions: number
  net_take_home: number
  epf_employer: number
  esic_employer: number
  gratuity: number
  total_employer_contributions: number
  monthly_ctc: number
  annual_ctc: number
  status: 'DRAFT' | 'SUBMITTED' | 'APPROVED' | 'LOCKED'
}
```

### 1. Get Employee Salary

**Endpoint**: `GET /api/payroll/salary/employee/{employeeId}`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "employee_id": "EMP001",
    "gross_monthly": 50000,
    "basic_salary": 25000,
    "hra": 12500,
    "special_allowance": 12500,
    "total_earnings": 50000,
    "epf_employee": 1800,
    "esic_employee": 187.5,
    "professional_tax": 200,
    "tds": 0,
    "total_deductions": 2187.5,
    "net_take_home": 47812.5,
    "monthly_ctc": 55000,
    "annual_ctc": 660000,
    "effective_date": "2024-01-01",
    "is_active": true
  }
}
```

---

### 2. Calculate Salary

**Endpoint**: `POST /api/payroll/salary/calculate`

**Request Body**:
```json
{
  "employee_id": "EMP001",
  "gross_monthly": 50000,
  "variable_incentive": 5000,
  "professional_tax": 200,
  "tds": 0
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "basic_salary": 25000,
    "hra": 12500,
    "special_allowance": 12500,
    "total_earnings": 55000,
    "epf_employee": 1800,
    "esic_employee": 206.25,
    "total_deductions": 2206.25,
    "net_take_home": 52793.75,
    "monthly_ctc": 60500,
    "annual_ctc": 726000
  }
}
```

---

### 3. Process Monthly Payroll

**Endpoint**: `POST /api/payroll/monthly`

**Request Body**:
```json
{
  "month": 1,
  "year": 2024,
  "include_inactive": false
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "month": 1,
    "year": 2024,
    "total_employees": 100,
    "processed": 98,
    "failed": 2,
    "status": "COMPLETED",
    "total_gross": 5000000,
    "total_net_pay": 4781250,
    "total_employer_cost": 5500000,
    "total_ctc": 5500000
  }
}
```

---

### 4. Get Payroll Summary

**Endpoint**: `GET /api/payroll/summary/{month}/{year}`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "month": 1,
    "year": 2024,
    "total_employees": 100,
    "total_gross": 5000000,
    "total_net_pay": 4781250,
    "total_employee_deductions": 218750,
    "total_employer_contributions": 500000,
    "total_ctc": 5500000,
    "breakdown": {
      "department": {
        "Sales": {
          "employees": 50,
          "total_gross": 2500000,
          "total_net": 2390625
        }
      }
    }
  }
}
```

---

### 5. Get Payslips

**Endpoint**: `GET /api/payroll/payslips`

**Query Parameters**:
- `employeeCode`
- `month`, `year`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "payslip-001",
      "employee_code": "EMP001",
      "month": 1,
      "year": 2024,
      "net_take_home": 47812.5,
      "status": "GENERATED",
      "generated_at": "2024-01-31T10:00:00Z"
    }
  ]
}
```

---

### 6. Generate Payslips

**Endpoint**: `POST /api/payroll/generate-payslips`

**Request Body**:
```json
{
  "month": 1,
  "year": 2024,
  "employee_codes": ["EMP001", "EMP002"],
  "format": "PDF",
  "options": {
    "include_logo": true,
    "include_signature": true,
    "include_qr_code": true
  }
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "generated": 98,
    "failed": 2,
    "payslip_ids": ["payslip-001", "payslip-002"]
  }
}
```

---

## 📚 Training & Development APIs

### Training Data Models

```typescript
interface TrainingProgram {
  id: string
  title: string
  description: string
  category: string
  duration: number              // Hours
  startDate: string
  endDate: string
  instructor?: string
  status: 'Draft' | 'Scheduled' | 'Ongoing' | 'Completed' | 'Cancelled'
  enrolledEmployees: number
  maxParticipants?: number
}

interface TrainingProgress {
  id: string
  employeeId: string
  programId: string
  status: 'Enrolled' | 'In Progress' | 'Completed' | 'Dropped'
  progress: number              // Percentage
  completionDate?: string
  score?: number
  certificateIssued: boolean
}
```

### 1. Get Training Programs

**Endpoint**: `GET /api/hr/training/programs`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "train-001",
      "title": "Sales Training",
      "category": "Sales",
      "duration": 40,
      "startDate": "2024-02-01",
      "endDate": "2024-02-28",
      "status": "Scheduled",
      "enrolledEmployees": 25
    }
  ]
}
```

---

### 2. Get Training Stats

**Endpoint**: `GET /api/hr/training/stats`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "totalPrograms": 10,
    "activePrograms": 3,
    "completedPrograms": 7,
    "totalEnrollments": 150,
    "completionRate": 85.5,
    "averageScore": 82.3
  }
}
```

---

### 3. Get Training Progress

**Endpoint**: `GET /api/hr/training/progress`

**Query Parameters**:
- `employeeId`
- `programId`
- `status`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "progress-001",
      "employeeId": "EMP001",
      "programId": "train-001",
      "status": "In Progress",
      "progress": 65,
      "score": null,
      "certificateIssued": false
    }
  ]
}
```

---

## 📊 Performance Management APIs

### Performance Review Data Model

```typescript
interface PerformanceReview {
  id: string
  employeeId: string
  reviewPeriod: string          // e.g., "Q1 2024"
  reviewType: 'Annual' | 'Quarterly' | 'Monthly'
  reviewerId: string
  reviewDate: string
  goals: {
    goal: string
    target: string
    achievement: string
    rating: number
  }[]
  competencies: {
    competency: string
    rating: number
    comments: string
  }[]
  overallRating: number
  strengths: string[]
  areasForImprovement: string[]
  recommendedAction: 'PROMOTE' | 'RETAIN' | 'DEVELOP' | 'TERMINATE'
  status: 'Draft' | 'Submitted' | 'Approved'
}
```

### 1. Get Performance Reviews

**Endpoint**: `GET /api/hr/performance/reviews`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "review-001",
      "employeeId": "EMP001",
      "reviewPeriod": "Q1 2024",
      "reviewType": "Quarterly",
      "overallRating": 4.5,
      "status": "Approved"
    }
  ]
}
```

---

### 2. Get Performance Analytics

**Endpoint**: `GET /api/hr/performance/analytics`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "averageRating": 4.2,
    "ratingDistribution": {
      "5": 10,
      "4": 30,
      "3": 40,
      "2": 15,
      "1": 5
    },
    "topPerformers": [
      {
        "employeeId": "EMP001",
        "rating": 4.8
      }
    ]
  }
}
```

---

## 🎯 Recruitment APIs

### Job Posting Data Model

```typescript
interface JobPosting {
  id: string
  title: string
  department: string
  location: string
  type: 'Full-time' | 'Part-time' | 'Contract'
  experience: string
  salaryRange?: {
    min: number
    max: number
  }
  description: string
  requirements: string[]
  status: 'Draft' | 'Published' | 'Closed'
  postedDate: string
  closingDate?: string
}
```

### 1. Get Job Postings

**Endpoint**: `GET /api/hr/recruitment/jobs`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "job-001",
      "title": "Store Manager",
      "department": "Sales",
      "location": "Mumbai",
      "type": "Full-time",
      "status": "Published",
      "postedDate": "2024-01-01"
    }
  ]
}
```

---

## ⏱️ Time Tracking APIs

### Time Entry Data Model

```typescript
interface TimeEntry {
  id: string
  employeeId: string
  projectId?: string
  projectName?: string
  task?: string
  description?: string
  startTime: string
  endTime?: string
  duration: number              // Minutes
  status: 'running' | 'completed' | 'paused'
  billable?: boolean
  hourlyRate?: number
  billableAmount?: number
}
```

### 1. Start Time Tracking

**Endpoint**: `POST /api/hr/time-tracking/start`

**Request Body**:
```json
{
  "employeeId": "EMP001",
  "projectId": "PROJ-001",
  "task": "Development",
  "description": "Working on feature X"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "time-001",
    "startTime": "2024-01-15T09:00:00Z",
    "status": "running"
  }
}
```

---

### 2. Stop Time Tracking

**Endpoint**: `POST /api/hr/time-tracking/{id}/stop`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "time-001",
    "endTime": "2024-01-15T18:00:00Z",
    "duration": 540,
    "status": "completed"
  }
}
```

---

### 3. Get Time Tracking Stats

**Endpoint**: `GET /api/hr/time-tracking/stats`

**Query Parameters**:
- `employeeId`
- `dateFrom`, `dateTo`
- `projectId`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "totalHours": 160,
    "billableHours": 140,
    "billableAmount": 14000,
    "averageHoursPerDay": 8
  }
}
```

---

## 👥 Workforce & Roster APIs

### 1. Get Workforce Data

**Endpoint**: `GET /api/hr/workforce`

**Query Parameters**:
- `storeId`
- `department`
- `date`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "employees": [
      {
        "id": "EMP001",
        "name": "Ramesh Gupta",
        "role": "Store Manager",
        "status": "Present",
        "storeId": "ST001"
      }
    ],
    "stats": {
      "total": 50,
      "present": 45,
      "onLeave": 5
    }
  }
}
```

---

### 2. Get Unified Workday

**Endpoint**: `GET /api/hr/workday/unified`

**Query Parameters**:
- `date`
- `storeId`
- `department`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "date": "2024-01-15",
    "attendance": [
      {
        "employeeId": "EMP001",
        "checkIn": "2024-01-15T09:00:00Z",
        "checkOut": "2024-01-15T18:00:00Z",
        "status": "Present"
      }
    ],
    "timeTracking": [
      {
        "employeeId": "EMP001",
        "entries": [
          {
            "startTime": "2024-01-15T09:00:00Z",
            "endTime": "2024-01-15T18:00:00Z",
            "duration": 540
          }
        ]
      }
    ]
  }
}
```

---

## 🎁 Benefits Management APIs

### 1. Get Benefits

**Endpoint**: `GET /api/hr/benefits`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "benefit-001",
      "name": "Health Insurance",
      "type": "Insurance",
      "description": "Group health insurance",
      "coverage": 500000,
      "premium": 5000
    }
  ]
}
```

---

### 2. Get Benefits Stats

**Endpoint**: `GET /api/hr/benefits/stats`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "totalBenefits": 5,
    "enrolledEmployees": 100,
    "totalCost": 500000,
    "averageCostPerEmployee": 5000
  }
}
```

---

## 🏢 Organization Chart APIs

### 1. Get Organization Chart

**Endpoint**: `GET /api/hr/employees/org-chart`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "tree": [
      {
        "id": "CEO",
        "name": "CEO",
        "type": "employee",
        "children": [
          {
            "id": "DEPT-001",
            "name": "Sales",
            "type": "department",
            "children": []
          }
        ]
      }
    ]
  }
}
```

---

### 2. Get Hierarchy

**Endpoint**: `GET /api/hr/employees/hierarchy`

**Query Parameters**:
- `employeeId`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "employee": {
      "id": "EMP001",
      "name": "Ramesh Gupta"
    },
    "manager": {
      "id": "MGR001",
      "name": "Rajesh Kumar"
    },
    "directReports": [
      {
        "id": "EMP002",
        "name": "Priya Sharma"
      }
    ]
  }
}
```

---

## ✅ Checklist for HRMS Implementation

- [ ] Employee CRUD operations
- [ ] Employee profile management
- [ ] Attendance check-in/check-out
- [ ] Attendance records and stats
- [ ] Leave request management
- [ ] Leave approval workflow
- [ ] Salary management
- [ ] Payroll processing
- [ ] Payslip generation
- [ ] Training program management
- [ ] Training progress tracking
- [ ] Performance review system
- [ ] Time tracking
- [ ] Workforce management
- [ ] Benefits management
- [ ] Organization chart
- [ ] Multi-tenant data isolation
- [ ] Role-based access control
- [ ] Audit logging

---

**Document Version**: 1.0  
**Last Updated**: 2024-01-15  
**Author**: Frontend Team  
**Status**: Ready for Backend Implementation


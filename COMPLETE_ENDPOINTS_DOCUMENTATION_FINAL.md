# Complete API Endpoints Documentation - All Microservices

**Last Updated:** 2025-11-21  
**Scope:** HRMS MFE, Shell MFE, Admin MFE  
**Status:** ✅ **All Endpoints Documented with Request/Response Formats**

---

## 📋 Table of Contents

1. [HRMS MFE Endpoints](#hrms-mfe-endpoints)
2. [Shell MFE Endpoints](#shell-mfe-endpoints)
3. [Admin MFE Endpoints](#admin-mfe-endpoints)
4. [Common Response Formats](#common-response-formats)
5. [Error Handling](#error-handling)

---

## 🏢 HRMS MFE Endpoints

### Base URL
- **Local:** `http://localhost:3001`
- **Production:** `https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net`
- **Backend API:** `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api`

---

### Employees

#### GET `/api/employees`
**Description:** Get employees list with filtering and pagination

**Query Parameters:**
- `page` (number, optional): Page number (default: 1)
- `limit` (number, optional): Items per page (default: 10)
- `search` (string, optional): Search term
- `department` (string, optional): Filter by department
- `status` (string, optional): Filter by status
- `store` (string, optional): Filter by store
- `role` (string, optional): Filter by role
- `manager` (string, optional): Filter by manager

**Frontend Request:**
```typescript
GET /api/employees?page=1&limit=10&search=john&department=Sales&status=ACTIVE
Headers: {
  'Content-Type': 'application/json',
  'Authorization': 'Bearer <token>' // Optional
}
```

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "EMP001",
      "fullName": "John Doe",
      "email": "john.doe@company.com",
      "phone": "+91-9876543210",
      "employeeId": "EMP001",
      "department": "Sales",
      "designation": "Sales Executive",
      "status": "ACTIVE",
      "store": "Mumbai Central",
      "manager": "Jane Smith",
      "joinDate": "2024-01-15",
      "salary": 50000,
      "avatar": "/avatars/john-doe.jpg"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 150,
    "pages": 15,
    "hasNext": true,
    "hasPrev": false
  },
  "message": "Employees retrieved successfully"
}
```

**Error Response (503):**
```json
{
  "success": false,
  "error": "Failed to fetch employees from backend",
  "message": "Backend API is unavailable. Please try again later."
}
```

---

#### POST `/api/employees`
**Description:** Create new employee

**Frontend Request Body:**
```json
{
  "fullName": "John Doe",
  "email": "john.doe@company.com",
  "phone": "+91-9876543210",
  "department": "Sales",
  "designation": "Sales Executive",
  "store": "Mumbai Central",
  "manager": "Jane Smith",
  "joinDate": "2024-01-15",
  "salary": 50000,
  "status": "ACTIVE"
}
```

**Backend Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "EMP001",
    "fullName": "John Doe",
    "email": "john.doe@company.com",
    "employeeId": "EMP001",
    "department": "Sales",
    "status": "ACTIVE",
    "createdAt": "2024-01-15T10:00:00Z"
  },
  "message": "Employee created successfully"
}
```

**Error Response (400):**
```json
{
  "success": false,
  "error": "Missing required fields: fullName, email, department"
}
```

**Error Response (503):**
```json
{
  "success": false,
  "error": "Failed to create employee in backend",
  "message": "Backend API is unavailable. Employee was not saved. Please try again later."
}
```

---

### Departments

#### GET `/api/hr/departments`
**Description:** Get all departments

**Query Parameters:**
- `search` (string, optional): Search term
- `status` (string, optional): Filter by status

**Frontend Request:**
```typescript
GET /api/hr/departments?search=HR&status=Active
```

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "DEPT001",
      "name": "Human Resources",
      "code": "HR",
      "manager": "Priya Sharma",
      "employees": 25,
      "budget": "₹15,00,000",
      "status": "Active",
      "location": "Floor 2, Building A",
      "phone": "+91 98765 43210",
      "email": "hr@company.com",
      "established": "2020-01-15",
      "description": "Manages all human resource functions"
    }
  ],
  "message": "Departments fetched successfully"
}
```

---

#### POST `/api/hr/departments`
**Description:** Create new department

**Frontend Request Body:**
```json
{
  "name": "Human Resources",
  "code": "HR",
  "manager": "Priya Sharma",
  "location": "Floor 2, Building A",
  "phone": "+91 98765 43210",
  "email": "hr@company.com",
  "description": "Manages all human resource functions",
  "status": "Active"
}
```

**Backend Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "DEPT001",
    "name": "Human Resources",
    "code": "HR",
    "status": "Active",
    "createdAt": "2024-01-15T10:00:00Z"
  },
  "message": "Department created successfully"
}
```

---

### Attendance

#### GET `/api/attendance`
**Description:** Get attendance records

**Query Parameters:**
- `employeeId` (string, optional): Filter by employee
- `startDate` (string, optional): Start date (YYYY-MM-DD)
- `endDate` (string, optional): End date (YYYY-MM-DD)
- `month` (number, optional): Month (1-12)
- `year` (number, optional): Year

**Frontend Request:**
```typescript
GET /api/attendance?employeeId=EMP001&startDate=2024-01-01&endDate=2024-01-31
```

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "ATT001",
      "employeeId": "EMP001",
      "employeeName": "John Doe",
      "date": "2024-01-15",
      "checkIn": "09:00:00",
      "checkOut": "18:00:00",
      "totalHours": 9,
      "status": "PRESENT",
      "location": "Mumbai Central",
      "remarks": "On time"
    }
  ],
  "message": "Attendance retrieved successfully"
}
```

---

#### POST `/api/attendance`
**Description:** Mark attendance

**Frontend Request Body:**
```json
{
  "employeeId": "EMP001",
  "date": "2024-01-15",
  "checkIn": "09:00:00",
  "checkOut": "18:00:00",
  "location": "Mumbai Central",
  "remarks": "On time"
}
```

**Backend Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "ATT001",
    "employeeId": "EMP001",
    "date": "2024-01-15",
    "checkIn": "09:00:00",
    "checkOut": "18:00:00",
    "totalHours": 9,
    "status": "PRESENT"
  },
  "message": "Attendance marked successfully"
}
```

---

### Time Tracking

#### GET `/api/time-tracking`
**Description:** Get time tracking entries

**Query Parameters:**
- `employeeId` (string, optional)
- `startDate` (string, optional)
- `endDate` (string, optional)
- `status` (string, optional): ACTIVE, COMPLETED

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "TT001",
      "employeeId": "EMP001",
      "project": "Project Alpha",
      "task": "Development",
      "startTime": "2024-01-15T09:00:00Z",
      "endTime": "2024-01-15T17:00:00Z",
      "duration": 8,
      "status": "COMPLETED",
      "billable": true,
      "rate": 1000
    }
  ]
}
```

---

#### POST `/api/time-tracking`
**Description:** Create time tracking entry

**Frontend Request Body:**
```json
{
  "employeeId": "EMP001",
  "project": "Project Alpha",
  "task": "Development",
  "startTime": "2024-01-15T09:00:00Z",
  "endTime": "2024-01-15T17:00:00Z",
  "billable": true,
  "rate": 1000,
  "description": "Working on feature X"
}
```

**Backend Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "TT001",
    "employeeId": "EMP001",
    "duration": 8,
    "status": "ACTIVE"
  },
  "message": "Time tracking entry created successfully"
}
```

---

### Letters

#### GET `/api/letters`
**Description:** Get all HR letters

**Query Parameters:**
- `type` (string, optional): Letter type
- `status` (string, optional): PENDING, APPROVED, REJECTED
- `employeeId` (string, optional)

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "LTR-005",
      "type": "EXPERIENCE",
      "employeeId": "EMP001",
      "employeeName": "John Doe",
      "status": "PENDING",
      "requestDate": "2024-01-15T10:00:00Z",
      "template": "EXPERIENCE_LETTER",
      "content": "..."
    }
  ]
}
```

---

#### POST `/api/letters`
**Description:** Create new HR letter

**Frontend Request Body:**
```json
{
  "type": "EXPERIENCE",
  "employeeId": "EMP001",
  "template": "EXPERIENCE_LETTER",
  "content": "This is to certify that...",
  "requestedBy": "EMP001"
}
```

**Backend Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "LTR-005",
    "type": "EXPERIENCE",
    "status": "PENDING",
    "createdAt": "2024-01-15T10:00:00Z"
  },
  "message": "Letter created successfully"
}
```

---

#### GET `/api/letters/[id]`
**Description:** Get specific letter by ID

**Backend Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": "LTR-005",
    "type": "EXPERIENCE",
    "employeeId": "EMP001",
    "status": "APPROVED",
    "content": "...",
    "approvedBy": "HR001",
    "approvedAt": "2024-01-16T10:00:00Z"
  },
  "message": "Letter fetched successfully"
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": "Letter with ID LTR-005 not found",
  "message": "Letter not found in backend"
}
```

---

### Payroll

#### GET `/api/payroll/salary`
**Description:** Get salary information

**Query Parameters:**
- `employeeId` (string, optional)
- `month` (number, optional)
- `year` (number, optional)

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "SAL001",
      "employeeId": "EMP001",
      "employeeName": "John Doe",
      "month": 1,
      "year": 2024,
      "basicSalary": 40000,
      "allowances": 10000,
      "deductions": 5000,
      "netSalary": 45000,
      "status": "PAID",
      "paidDate": "2024-02-01"
    }
  ]
}
```

---

### Benefits

#### GET `/api/benefits`
**Description:** Get all benefits

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "BEN001",
      "name": "Health Insurance",
      "type": "INSURANCE",
      "description": "Comprehensive health coverage",
      "coverage": 500000,
      "premium": 2000,
      "status": "ACTIVE"
    }
  ]
}
```

---

#### POST `/api/benefits`
**Description:** Create new benefit

**Frontend Request Body:**
```json
{
  "name": "Health Insurance",
  "type": "INSURANCE",
  "description": "Comprehensive health coverage",
  "coverage": 500000,
  "premium": 2000,
  "status": "ACTIVE"
}
```

**Backend Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "BEN001",
    "name": "Health Insurance",
    "status": "ACTIVE"
  },
  "message": "Benefit created successfully"
}
```

---

### Training

#### GET `/api/training/programs`
**Description:** Get training programs

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "TRG001",
      "name": "Leadership Training",
      "description": "Advanced leadership skills",
      "duration": 40,
      "instructor": "Dr. Smith",
      "status": "ACTIVE",
      "enrolled": 25,
      "capacity": 50
    }
  ]
}
```

---

#### POST `/api/training/programs`
**Description:** Create training program

**Frontend Request Body:**
```json
{
  "name": "Leadership Training",
  "description": "Advanced leadership skills",
  "duration": 40,
  "instructor": "Dr. Smith",
  "capacity": 50,
  "startDate": "2024-02-01",
  "endDate": "2024-02-28"
}
```

**Backend Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "TRG001",
    "name": "Leadership Training",
    "status": "ACTIVE"
  },
  "message": "Training program created successfully"
}
```

---

### Compliance

#### GET `/api/compliance/policies`
**Description:** Get compliance policies

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "POL001",
      "name": "Code of Conduct",
      "category": "ETHICS",
      "version": "1.0",
      "status": "ACTIVE",
      "effectiveDate": "2024-01-01",
      "description": "Company code of conduct policy"
    }
  ]
}
```

---

### Roster

#### GET `/api/roster`
**Description:** Get roster/schedule

**Query Parameters:**
- `employeeId` (string, optional)
- `startDate` (string, optional)
- `endDate` (string, optional)
- `store` (string, optional)

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "ROS001",
      "employeeId": "EMP001",
      "employeeName": "John Doe",
      "date": "2024-01-15",
      "shift": "MORNING",
      "startTime": "09:00",
      "endTime": "18:00",
      "store": "Mumbai Central",
      "status": "ASSIGNED"
    }
  ]
}
```

---

#### POST `/api/roster`
**Description:** Create roster entry

**Frontend Request Body:**
```json
{
  "employeeId": "EMP001",
  "date": "2024-01-15",
  "shift": "MORNING",
  "startTime": "09:00",
  "endTime": "18:00",
  "store": "Mumbai Central"
}
```

**Backend Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "ROS001",
    "employeeId": "EMP001",
    "status": "ASSIGNED"
  },
  "message": "Roster created successfully"
}
```

---

### Deductions

#### GET `/api/payroll/deductions`
**Description:** Get deductions

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "DED001",
      "name": "Provident Fund",
      "type": "PF",
      "percentage": 12,
      "amount": 6000,
      "status": "ACTIVE"
    }
  ]
}
```

---

### Org Chart

#### GET `/api/hr/employees/org-chart`
**Description:** Get organizational chart data

**Backend Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": "ROOT",
    "name": "CEO",
    "children": [
      {
        "id": "DEPT001",
        "name": "HR Department",
        "manager": "Priya Sharma",
        "children": [
          {
            "id": "EMP001",
            "name": "John Doe",
            "designation": "HR Executive"
          }
        ]
      }
    ]
  }
}
```

---

## 🏠 Shell MFE Endpoints

### Base URL
- **Local:** `http://localhost:3000`
- **Production:** `https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net`
- **Backend API:** `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api`

---

### Dashboard

#### GET `/api/dashboard/stats`
**Description:** Get dashboard statistics

**Backend Expected Response:**
```json
{
  "totalEmployees": 156,
  "activeEmployees": 148,
  "departments": 8,
  "locations": 3,
  "monthlyRevenue": 2450000,
  "monthlyExpenses": 1800750,
  "profitMargin": 26.5,
  "growthRate": 12.3,
  "totalCustomers": 1247,
  "newCustomers": 89,
  "totalStock": 45230,
  "deadStock": 3420,
  "lowStock": 1250,
  "totalSales": 2450000,
  "topSalesAmount": 125000
}
```

---

#### GET `/api/dashboard/recent-activities`
**Description:** Get recent activities

**Backend Expected Response:**
```json
[
  {
    "id": "1",
    "type": "employee",
    "action": "New employee onboarded",
    "user": "HR Team",
    "timestamp": "2024-01-15T08:00:00Z",
    "status": "success"
  }
]
```

---

#### GET `/api/dashboard/top-performers`
**Description:** Get top performing employees

**Backend Expected Response:**
```json
[
  {
    "id": "1",
    "name": "Rajesh Kumar",
    "role": "Sales Manager",
    "department": "Sales",
    "sales": 485000,
    "targets": 450000,
    "achievement": 107.8
  }
]
```

---

#### GET `/api/dashboard/top-sales`
**Description:** Get top sales

**Backend Expected Response:**
```json
[
  {
    "id": "1",
    "product": "Premium Widget Pro",
    "category": "Electronics",
    "quantity": 245,
    "amount": 125000,
    "date": "2024-01-15",
    "customer": "TechCorp Industries"
  }
]
```

---

#### GET `/api/dashboard/[role]`
**Description:** Get role-based dashboard stats

**Roles:** admin, employee, manager, hr, hr-head, hr-manager, hr-staff, finance, finance-head, finance-manager, finance-staff, sales-manager, sales-staff, store-manager, store-staff, inventory-head, superadmin, executive

**Backend Expected Response:**
```json
{
  "stats": {
    "totalEmployees": 150,
    "activeEmployees": 145,
    "pendingTasks": 12,
    "completedTasks": 88
  },
  "recentActivities": [],
  "upcomingEvents": []
}
```

---

### Authentication

#### POST `/api/auth/register`
**Description:** User registration

**Frontend Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+91-9876543210",
  "companyName": "Example Corp"
}
```

**Backend Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "USER001",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "token": "jwt-token-here"
  },
  "message": "User registered successfully"
}
```

**Error Response (400):**
```json
{
  "success": false,
  "error": "email is required",
  "message": "Validation failed"
}
```

---

#### POST `/api/auth/forgot-password`
**Description:** Request password reset

**Frontend Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Backend Expected Response:**
```json
{
  "success": true,
  "data": {
    "resetToken": "reset-token-here",
    "expiresAt": "2024-01-16T10:00:00Z"
  },
  "message": "Password reset email sent successfully"
}
```

---

#### POST `/api/auth/reset-password`
**Description:** Reset password with token

**Frontend Request Body:**
```json
{
  "token": "reset-token-here",
  "password": "NewSecurePassword123!",
  "email": "user@example.com"
}
```

**Backend Expected Response:**
```json
{
  "success": true,
  "message": "Password reset successfully"
}
```

---

#### POST `/api/auth/change-password`
**Description:** Change password (authenticated user)

**Frontend Request Body:**
```json
{
  "currentPassword": "OldPassword123!",
  "newPassword": "NewPassword123!"
}
```

**Backend Expected Response:**
```json
{
  "success": true,
  "message": "Password changed successfully"
}
```

---

#### GET `/api/auth/profile`
**Description:** Get user profile

**Backend Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": "USER001",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "+91-9876543210",
    "role": "Admin",
    "avatar": "/avatars/user.jpg",
    "preferences": {
      "theme": "dark",
      "language": "en"
    }
  },
  "message": "Profile retrieved successfully"
}
```

---

#### PUT `/api/auth/profile`
**Description:** Update user profile

**Frontend Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+91-9876543210",
  "avatar": "/avatars/user.jpg"
}
```

**Backend Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": "USER001",
    "firstName": "John",
    "lastName": "Doe",
    "updatedAt": "2024-01-15T10:00:00Z"
  },
  "message": "Profile updated successfully"
}
```

---

#### GET `/api/auth/activity`
**Description:** Get user activity logs

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "ACT001",
      "action": "LOGIN",
      "timestamp": "2024-01-15T10:00:00Z",
      "ipAddress": "192.168.1.100",
      "userAgent": "Mozilla/5.0..."
    }
  ]
}
```

---

#### GET `/api/auth/roles`
**Description:** Get user roles

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "ROLE001",
      "name": "Admin",
      "permissions": ["user.create", "user.read", "user.update"]
    }
  ]
}
```

---

#### GET `/api/auth/users`
**Description:** Get users list

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "USER001",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "Admin",
      "status": "ACTIVE"
    }
  ]
}
```

---

#### GET `/api/auth/security`
**Description:** Get security settings

**Backend Expected Response:**
```json
{
  "success": true,
  "data": {
    "twoFactorEnabled": true,
    "lastPasswordChange": "2024-01-01T10:00:00Z",
    "activeSessions": 2,
    "securityAlerts": []
  }
}
```

---

### User Management

#### GET `/api/user/permissions`
**Description:** Get user permissions

**Backend Expected Response:**
```json
{
  "success": true,
  "data": {
    "userId": "USER001",
    "permissions": [
      "user.read",
      "user.create",
      "user.update"
    ],
    "role": "Admin"
  },
  "message": "Permissions retrieved successfully"
}
```

---

### Attendance

#### GET `/api/attendance`
**Description:** Get attendance records

**Query Parameters:**
- `employeeId` (string, optional)
- `startDate` (string, optional)
- `endDate` (string, optional)
- `month` (number, optional)
- `year` (number, optional)

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "ATT001",
      "employeeId": "EMP001",
      "date": "2024-01-15",
      "checkIn": "09:00:00",
      "checkOut": "18:00:00",
      "totalHours": 9,
      "status": "PRESENT"
    }
  ],
  "message": "Attendance retrieved successfully"
}
```

---

#### POST `/api/attendance`
**Description:** Mark attendance

**Frontend Request Body:**
```json
{
  "employeeId": "EMP001",
  "date": "2024-01-15",
  "checkIn": "09:00:00",
  "checkOut": "18:00:00",
  "location": "Mumbai Central"
}
```

**Backend Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "ATT001",
    "employeeId": "EMP001",
    "status": "PRESENT"
  },
  "message": "Attendance marked successfully"
}
```

---

### Admin Module

#### GET `/api/admin/users`
**Description:** Get all admin users

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "ADMIN001",
      "email": "admin@example.com",
      "firstName": "Admin",
      "lastName": "User",
      "role": "Super Admin",
      "status": "ACTIVE"
    }
  ]
}
```

---

#### POST `/api/admin/users`
**Description:** Create admin user

**Frontend Request Body:**
```json
{
  "email": "admin@example.com",
  "firstName": "Admin",
  "lastName": "User",
  "role": "Super Admin",
  "password": "SecurePassword123!"
}
```

**Backend Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "ADMIN001",
    "email": "admin@example.com",
    "role": "Super Admin"
  },
  "message": "Admin user created successfully"
}
```

---

#### GET `/api/admin/users/[id]`
**Description:** Get admin user by ID

**Backend Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": "ADMIN001",
    "email": "admin@example.com",
    "firstName": "Admin",
    "lastName": "User",
    "role": "Super Admin"
  }
}
```

---

#### PUT `/api/admin/users/[id]`
**Description:** Update admin user

**Frontend Request Body:**
```json
{
  "firstName": "Updated",
  "lastName": "Name",
  "role": "Admin"
}
```

**Backend Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": "ADMIN001",
    "firstName": "Updated",
    "lastName": "Name"
  },
  "message": "Admin user updated successfully"
}
```

---

#### DELETE `/api/admin/users/[id]`
**Description:** Delete admin user

**Backend Expected Response:**
```json
{
  "success": true,
  "message": "Admin user deleted successfully"
}
```

---

#### GET `/api/admin/companies`
**Description:** Get all companies

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "COMP001",
      "name": "Example Corp",
      "domain": "example.com",
      "status": "ACTIVE",
      "employees": 150
    }
  ]
}
```

---

#### GET `/api/admin/permissions`
**Description:** Get permissions list

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "PERM001",
      "name": "user.create",
      "description": "Create new users",
      "category": "Users"
    }
  ]
}
```

---

#### GET `/api/admin/activities`
**Description:** Get admin activities

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "ACT001",
      "action": "USER_CREATED",
      "user": "Admin User",
      "timestamp": "2024-01-15T10:00:00Z",
      "details": "Created user John Doe"
    }
  ]
}
```

---

#### GET `/api/admin/analytics`
**Description:** Get admin analytics

**Backend Expected Response:**
```json
{
  "success": true,
  "data": {
    "totalUsers": 150,
    "activeUsers": 145,
    "totalCompanies": 10,
    "systemHealth": "HEALTHY"
  }
}
```

---

#### GET `/api/admin/audit`
**Description:** Get audit logs

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "AUDIT001",
      "action": "LOGIN",
      "user": "Admin User",
      "timestamp": "2024-01-15T10:00:00Z",
      "ipAddress": "192.168.1.100"
    }
  ]
}
```

---

#### GET `/api/admin/backup`
**Description:** Get backup status

**Backend Expected Response:**
```json
{
  "success": true,
  "data": {
    "lastBackup": "2024-01-15T02:00:00Z",
    "status": "SUCCESS",
    "size": "2.5 GB",
    "nextBackup": "2024-01-16T02:00:00Z"
  }
}
```

---

#### GET `/api/admin/modules`
**Description:** Get modules list

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "MOD001",
      "name": "HRMS",
      "status": "ACTIVE",
      "version": "1.0.0"
    }
  ]
}
```

---

#### GET `/api/admin/settings`
**Description:** Get admin settings

**Backend Expected Response:**
```json
{
  "success": true,
  "data": {
    "systemName": "Etelios HRMS",
    "maintenanceMode": false,
    "maxUsers": 1000,
    "features": {
      "hrms": true,
      "crm": true,
      "inventory": true
    }
  }
}
```

---

#### PUT `/api/admin/settings`
**Description:** Update admin settings

**Frontend Request Body:**
```json
{
  "systemName": "Etelios HRMS",
  "maintenanceMode": false,
  "maxUsers": 1000
}
```

**Backend Expected Response:**
```json
{
  "success": true,
  "data": {
    "systemName": "Etelios HRMS",
    "updatedAt": "2024-01-15T10:00:00Z"
  },
  "message": "Admin settings updated successfully"
}
```

---

### Chat

#### POST `/api/chat`
**Description:** AI chat assistant

**Frontend Request Body:**
```json
{
  "message": "What is the company policy on leave?",
  "conversationHistory": [
    {
      "role": "user",
      "content": "Hello"
    },
    {
      "role": "assistant",
      "content": "Hi! How can I help you?"
    }
  ]
}
```

**Backend Expected Response:**
```json
{
  "response": "The company policy on leave allows employees to take up to 15 days of paid leave per year...",
  "metadata": {
    "sources": [
      {
        "title": "Leave Policy Document",
        "url": "/documents/leave-policy.pdf"
      }
    ],
    "model": "azure-openai-gpt4o",
    "tokens_used": 150,
    "retrieval_count": 3,
    "data_flow": {
      "query_embedded": true,
      "vector_search_performed": true,
      "context_retrieved": true,
      "answer_generated": true
    },
    "timestamp": "2024-01-15T10:00:00Z"
  }
}
```

---

### Analytics

#### GET `/api/analytics`
**Description:** Get analytics data

**Backend Expected Response:**
```json
{
  "success": true,
  "data": {
    "users": {
      "total": 150,
      "active": 145,
      "growth": 12.5
    },
    "revenue": {
      "total": 2450000,
      "growth": 8.3
    }
  }
}
```

---

### Audit

#### GET `/api/audit`
**Description:** Get audit logs

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "AUDIT001",
      "action": "USER_LOGIN",
      "user": "John Doe",
      "timestamp": "2024-01-15T10:00:00Z",
      "ipAddress": "192.168.1.100"
    }
  ]
}
```

---

### Reports

#### GET `/api/reports`
**Description:** Get reports

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "RPT001",
      "name": "Monthly Sales Report",
      "type": "SALES",
      "generatedAt": "2024-01-15T10:00:00Z",
      "url": "/reports/RPT001.pdf"
    }
  ]
}
```

---

## 👥 Admin MFE Endpoints

### Base URL
- **Local:** `http://localhost:3002`
- **Production:** `https://etelios-admin-appservice-xxxxx.centralindia-01.azurewebsites.net`
- **Backend API:** `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api`

---

### Branches (Stores)

#### GET `/api/branches`
**Description:** Get all branches/stores

**Query Parameters:**
- `limit` (number, optional): Max results (default: 100)
- `search` (string, optional): Search term
- `status` (string, optional): ACTIVE, INACTIVE
- `nature` (string, optional): STORE, WAREHOUSE, OFFICE

**Frontend Request:**
```typescript
GET /api/branches?limit=1000&search=Mumbai&status=ACTIVE&nature=STORE
```

**Backend Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "Mumbai Central Store",
      "code": "ST001",
      "address": "123, MG Road, Fort, Mumbai, Maharashtra - 400001",
      "latitude": 19.0760,
      "longitude": 72.8777,
      "googleMapsLink": "https://www.google.com/maps?q=19.0760,72.8777",
      "gst": "27AABCU9603R1ZM",
      "gstPercentage": 18,
      "nature": "STORE",
      "useAsWarehouse": false,
      "status": "ACTIVE",
      "createdAt": "2024-01-15",
      "updatedAt": "2024-01-15"
    }
  ],
  "message": "Branches retrieved successfully"
}
```

---

#### POST `/api/branches`
**Description:** Create new branch/store

**Frontend Request Body:**
```json
{
  "name": "Mumbai Central Store",
  "code": "ST001",
  "address": "123, MG Road, Fort, Mumbai, Maharashtra - 400001",
  "latitude": 19.0760,
  "longitude": 72.8777,
  "gst": "27AABCU9603R1ZM",
  "gstPercentage": 18,
  "nature": "STORE",
  "useAsWarehouse": false,
  "status": "ACTIVE"
}
```

**Backend Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Mumbai Central Store",
    "code": "ST001",
    "status": "ACTIVE",
    "createdAt": "2024-01-15T10:00:00Z"
  },
  "message": "Branch created successfully"
}
```

**Error Response (400):**
```json
{
  "success": false,
  "error": "Missing required fields: name, code, address, gst"
}
```

---

#### GET `/api/branches/[id]`
**Description:** Get branch by ID

**Backend Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Mumbai Central Store",
    "code": "ST001",
    "address": "123, MG Road, Fort, Mumbai, Maharashtra - 400001",
    "gst": "27AABCU9603R1ZM",
    "status": "ACTIVE"
  },
  "message": "Branch retrieved successfully"
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": "Branch with ID 1 not found",
  "message": "Branch not found in backend"
}
```

---

#### PUT `/api/branches/[id]`
**Description:** Update branch

**Frontend Request Body:**
```json
{
  "name": "Updated Store Name",
  "address": "New Address",
  "gst": "27AABCU9603R1ZM",
  "status": "ACTIVE"
}
```

**Backend Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Updated Store Name",
    "updatedAt": "2024-01-15T10:00:00Z"
  },
  "message": "Branch updated successfully"
}
```

---

#### DELETE `/api/branches/[id]`
**Description:** Delete branch

**Backend Expected Response:**
```json
{
  "success": true,
  "message": "Branch deleted successfully"
}
```

---

### Tenants

#### GET `/api/tenants`
**Description:** Get all tenants

**Query Parameters:**
- `page` (number, optional): Page number (default: 1)
- `limit` (number, optional): Items per page (default: 25)
- `search` (string, optional): Search term
- `status` (string, optional): Active, Trial, Suspended, Inactive
- `plan` (string, optional): Trial, Basic, Professional, Enterprise, Enterprise Plus

**Frontend Request:**
```typescript
GET /api/tenants?page=1&limit=25&search=Etelios&status=Active&plan=Enterprise
```

**Backend Expected Response:**
```json
{
  "success": true,
  "data": {
    "tenants": [
      {
        "id": "TENANT-001",
        "name": "Etelios Opticals Pvt Ltd",
        "domain": "etelios.com",
        "subdomain": "etelios",
        "email": "admin@etelios.com",
        "phone": "+91-9876543210",
        "address": "123 Business Park, Mumbai, Maharashtra 400001",
        "status": "Active",
        "plan": "Enterprise",
        "planDetails": {
          "name": "Enterprise",
          "price": 50000,
          "currency": "INR",
          "billing": "Monthly",
          "features": ["Unlimited Users", "Advanced Analytics", "Priority Support"]
        },
        "subscription": {
          "startDate": "2023-01-01",
          "endDate": "2024-12-31",
          "autoRenewal": true,
          "paymentStatus": "Paid"
        },
        "usage": {
          "users": 150,
          "maxUsers": 500,
          "storage": 25.5,
          "maxStorage": 100,
          "apiCalls": 45000,
          "maxApiCalls": 100000
        },
        "createdAt": "2023-01-01",
        "updatedAt": "2024-01-15"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 25,
      "total": 5,
      "pages": 1,
      "hasNext": false,
      "hasPrev": false
    },
    "stats": {
      "total": 5,
      "totalRevenue": 185000,
      "totalUsers": 753,
      "byStatus": {
        "active": 3,
        "trial": 1,
        "suspended": 1
      }
    }
  },
  "message": "Tenants retrieved successfully"
}
```

---

#### POST `/api/tenants`
**Description:** Create new tenant

**Frontend Request Body:**
```json
{
  "name": "Etelios Opticals Pvt Ltd",
  "domain": "etelios.com",
  "subdomain": "etelios",
  "email": "admin@etelios.com",
  "phone": "+91-9876543210",
  "address": "123 Business Park, Mumbai, Maharashtra 400001",
  "plan": "Enterprise",
  "contact": {
    "primaryContact": "Rajesh Kumar",
    "primaryEmail": "rajesh@etelios.com",
    "primaryPhone": "+91-9876543210"
  }
}
```

**Backend Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "TENANT-001",
    "name": "Etelios Opticals Pvt Ltd",
    "domain": "etelios.com",
    "status": "Active",
    "plan": "Enterprise",
    "createdAt": "2024-01-15T10:00:00Z"
  },
  "message": "Tenant created successfully"
}
```

**Error Response (400):**
```json
{
  "success": false,
  "error": "name is required",
  "message": "Validation failed"
}
```

---

#### PUT `/api/tenants`
**Description:** Update tenant

**Frontend Request Body:**
```json
{
  "id": "TENANT-001",
  "name": "Updated Company Name",
  "status": "Active",
  "plan": "Enterprise Plus"
}
```

**Backend Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": "TENANT-001",
    "name": "Updated Company Name",
    "updatedAt": "2024-01-15T10:00:00Z"
  },
  "message": "Tenant updated successfully"
}
```

---

#### DELETE `/api/tenants`
**Description:** Delete tenant

**Query Parameters:**
- `id` (string, required): Tenant ID

**Frontend Request:**
```typescript
DELETE /api/tenants?id=TENANT-001
```

**Backend Expected Response:**
```json
{
  "success": true,
  "message": "Tenant deleted successfully"
}
```

---

### Users

#### GET `/api/users`
**Description:** Get all users

**Query Parameters:**
- `page` (number, optional): Page number (default: 1)
- `limit` (number, optional): Items per page (default: 25)
- `search` (string, optional): Search term
- `role` (string, optional): Super Admin, Admin, Manager, Employee
- `status` (string, optional): Active, Inactive, Suspended, Pending
- `tenantId` (string, optional): Filter by tenant

**Frontend Request:**
```typescript
GET /api/users?page=1&limit=25&search=john&role=Admin&status=Active&tenantId=TENANT-001
```

**Backend Expected Response:**
```json
{
  "success": true,
  "data": {
    "users": [
      {
        "id": "USER-001",
        "tenantId": "TENANT-001",
        "tenantName": "Etelios Opticals Pvt Ltd",
        "firstName": "Rajesh",
        "lastName": "Kumar",
        "fullName": "Rajesh Kumar",
        "email": "rajesh@etelios.com",
        "phone": "+91-9876543210",
        "role": "Super Admin",
        "permissions": ["all"],
        "status": "Active",
        "department": "Administration",
        "designation": "CEO",
        "employeeId": "EMP-001",
        "avatar": "/avatars/rajesh-kumar.jpg",
        "lastLoginAt": "2024-01-16T10:30:00Z",
        "loginCount": 1250,
        "isEmailVerified": true,
        "isPhoneVerified": true,
        "twoFactorEnabled": true,
        "createdAt": "2023-01-01T00:00:00Z",
        "updatedAt": "2024-01-15T12:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 25,
      "total": 150,
      "pages": 6,
      "hasNext": true,
      "hasPrev": false
    },
    "stats": {
      "total": 150,
      "totalLogins": 45000,
      "avgLoginsPerUser": 300,
      "emailVerified": 145,
      "phoneVerified": 140,
      "twoFactorEnabled": 50,
      "byStatus": {
        "active": 145,
        "inactive": 3,
        "suspended": 2
      },
      "byRole": {
        "superAdmin": 5,
        "admin": 20,
        "manager": 30,
        "employee": 95
      }
    }
  },
  "message": "Users retrieved successfully"
}
```

---

#### POST `/api/users`
**Description:** Create new user

**Frontend Request Body:**
```json
{
  "firstName": "Rajesh",
  "lastName": "Kumar",
  "email": "rajesh@etelios.com",
  "phone": "+91-9876543210",
  "role": "Super Admin",
  "tenantId": "TENANT-001",
  "department": "Administration",
  "designation": "CEO",
  "password": "SecurePassword123!",
  "preferences": {
    "theme": "dark",
    "language": "en"
  }
}
```

**Backend Expected Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "USER-001",
    "email": "rajesh@etelios.com",
    "firstName": "Rajesh",
    "lastName": "Kumar",
    "role": "Super Admin",
    "status": "Active",
    "createdAt": "2024-01-15T10:00:00Z"
  },
  "message": "User created successfully"
}
```

**Error Response (400):**
```json
{
  "success": false,
  "error": "firstName is required",
  "message": "Validation failed"
}
```

---

#### PUT `/api/users`
**Description:** Update user

**Frontend Request Body:**
```json
{
  "id": "USER-001",
  "firstName": "Updated",
  "lastName": "Name",
  "role": "Admin",
  "status": "Active"
}
```

**Backend Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": "USER-001",
    "firstName": "Updated",
    "lastName": "Name",
    "updatedAt": "2024-01-15T10:00:00Z"
  },
  "message": "User updated successfully"
}
```

---

#### DELETE `/api/users`
**Description:** Delete user

**Query Parameters:**
- `id` (string, required): User ID

**Frontend Request:**
```typescript
DELETE /api/users?id=USER-001
```

**Backend Expected Response:**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

---

### Health Check

#### GET `/api/health`
**Description:** Health check endpoint

**Backend Expected Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-01-15T10:00:00Z",
  "version": "1.0.0"
}
```

---

## 📋 Common Response Formats

### Success Response
```json
{
  "success": true,
  "data": { /* response data */ },
  "message": "Operation successful",
  "pagination": { /* if applicable */ }
}
```

### Error Response (400 - Bad Request)
```json
{
  "success": false,
  "error": "Validation error message",
  "message": "Validation failed"
}
```

### Error Response (404 - Not Found)
```json
{
  "success": false,
  "error": "Resource with ID XXX not found",
  "message": "Resource not found in backend"
}
```

### Error Response (503 - Service Unavailable)
```json
{
  "success": false,
  "error": "Failed to fetch from backend",
  "message": "Backend API is unavailable. Please try again later."
}
```

### Error Response (500 - Internal Server Error)
```json
{
  "success": false,
  "error": "Failed to process request",
  "message": "Internal server error"
}
```

---

## 🔐 Authentication

### Headers
All authenticated requests should include:
```
Authorization: Bearer <jwt-token>
Content-Type: application/json
```

### Credentials
All requests use:
```
credentials: 'include'  // For cookie-based auth
```

---

## ⏱️ Timeouts

- **GET Requests:** 8-10 seconds
- **POST/PUT Requests:** 15 seconds
- **DELETE Requests:** 15 seconds

---

## 📊 Pagination Format

```json
{
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 150,
    "pages": 6,
    "hasNext": true,
    "hasPrev": false
  }
}
```

---

## 🔄 Request Flow

1. **Frontend** → Makes request to Next.js API route (`/api/*`)
2. **Next.js API Route** → Forwards request to Backend API
3. **Backend API** → Processes request and returns response
4. **Next.js API Route** → Returns response to Frontend
5. **Frontend** → Handles response/error

---

## 📝 Notes

1. **All endpoints return 503** if backend is unavailable (no mock data)
2. **Multiple endpoint patterns** are tried for robustness
3. **Error responses** include clear messages for debugging
4. **All data is real-time** - no mock fallbacks
5. **Authentication** is forwarded from frontend to backend

---

---

## 📊 Complete Endpoint Summary

### HRMS MFE Endpoints (89 route files = 150+ endpoints)

#### Core Modules:
1. **Employees** (6 endpoints)
   - GET `/api/employees` - List employees
   - POST `/api/employees` - Create employee
   - GET `/api/employees/[id]` - Get employee
   - PUT `/api/employees/[id]` - Update employee
   - POST `/api/employees/[id]/assign-role` - Assign role
   - POST `/api/employees/[id]/status` - Update status
   - POST `/api/employees/bulk-import` - Bulk import
   - POST `/api/employees/bulk-import/process` - Process import

2. **Departments** (4 endpoints)
   - GET `/api/hr/departments` - List departments
   - POST `/api/hr/departments` - Create department
   - GET `/api/hr/departments/[id]` - Get department
   - PUT `/api/hr/departments/[id]` - Update department

3. **Attendance** (8 endpoints)
   - GET `/api/attendance` - List attendance
   - POST `/api/attendance` - Mark attendance
   - GET `/api/attendance/stats` - Attendance statistics
   - GET `/api/attendance/reports` - Attendance reports
   - POST `/api/attendance/reports` - Generate report
   - POST `/api/attendance/bulk` - Bulk attendance
   - GET `/api/attendance/settings` - Get settings
   - POST `/api/attendance/settings` - Update settings
   - PUT `/api/attendance/settings` - Update settings

4. **Leave Management** (3 endpoints)
   - GET `/api/attendance/leave` - List leave requests
   - POST `/api/attendance/leave` - Create leave request
   - POST `/api/attendance/leave/approve` - Approve leave

5. **Time Tracking** (5 endpoints)
   - GET `/api/time-tracking` - List time entries
   - POST `/api/time-tracking` - Create time entry
   - GET `/api/time-tracking/stats` - Time statistics
   - GET `/api/time-tracking/[id]` - Get time entry
   - POST `/api/time-tracking/[id]/stop` - Stop timer
   - POST `/api/time-tracking/start` - Start timer

6. **Payroll** (15+ endpoints)
   - GET `/api/payroll/salary/preview` - Salary preview
   - GET `/api/payroll/stats` - Payroll statistics
   - GET `/api/payroll/employees` - Payroll employees
   - GET `/api/payroll/payslips` - Payslips
   - GET `/api/payroll/reports` - Payroll reports
   - POST `/api/payroll/process` - Process payroll
   - POST `/api/payroll/process/individual` - Process individual
   - GET `/api/payroll/approvals` - Approvals
   - GET `/api/payroll/analytics` - Analytics
   - GET `/api/payroll/locked` - Locked periods
   - GET `/api/payroll/salary/adjustments` - Adjustments
   - GET `/api/payroll/salary/deductions` - Deductions

7. **Benefits** (8 endpoints)
   - GET `/api/benefits` - List benefits
   - POST `/api/benefits` - Create benefit
   - GET `/api/benefits/[id]` - Get benefit
   - GET `/api/benefits/stats` - Benefits statistics
   - GET `/api/benefits/enrollment` - Enrollments
   - POST `/api/benefits/enrollment` - Enroll
   - GET `/api/benefits/analytics` - Analytics
   - GET `/api/benefits/activity` - Activity
   - GET `/api/benefits/pending-tasks` - Pending tasks

8. **Letters** (6 endpoints)
   - GET `/api/letters` - List letters
   - POST `/api/letters` - Create letter
   - GET `/api/letters/[id]` - Get letter
   - PUT `/api/letters/[id]` - Update letter
   - POST `/api/letters/[id]/approve` - Approve letter
   - POST `/api/letters/[id]/reject` - Reject letter
   - POST `/api/letters/[id]/submit` - Submit letter
   - GET `/api/letters/[id]/preview` - Preview letter

9. **Training** (9 endpoints)
   - GET `/api/training/programs` - List programs
   - POST `/api/training/programs` - Create program
   - GET `/api/training/assignments` - Assignments
   - POST `/api/training/assignments` - Assign
   - GET `/api/training/progress` - Progress
   - GET `/api/training/progress/stats` - Progress stats
   - GET `/api/training/stats` - Training statistics
   - GET `/api/training/reports` - Reports
   - GET `/api/training/leaderboard` - Leaderboard
   - GET `/api/training/activity` - Activity
   - GET `/api/training/settings` - Settings
   - POST `/api/training/settings` - Update settings

10. **Compliance** (5 endpoints)
    - GET `/api/compliance/policies` - List policies
    - POST `/api/compliance/policies` - Create policy
    - GET `/api/compliance/policies/[id]` - Get policy
    - PUT `/api/compliance/policies/[id]` - Update policy
    - DELETE `/api/compliance/policies/[id]` - Delete policy
    - GET `/api/compliance/assignments` - Assignments
    - POST `/api/compliance/assignments` - Assign
    - GET `/api/compliance/stats` - Statistics

11. **Roster** (5 endpoints)
    - GET `/api/roster` - List roster
    - POST `/api/roster` - Create roster
    - PUT `/api/roster` - Update roster
    - DELETE `/api/roster` - Delete roster
    - POST `/api/roster/upload` - Upload roster
    - POST `/api/roster/sync-attendance` - Sync attendance

12. **Transfers** (4 endpoints)
    - GET `/api/transfers` - List transfers
    - POST `/api/transfers` - Create transfer
    - POST `/api/transfers/[id]/approve` - Approve
    - POST `/api/transfers/[id]/reject` - Reject
    - POST `/api/transfers/[id]/cancel` - Cancel

13. **Incentives** (5 endpoints)
    - GET `/api/hr/incentive/claims` - List claims
    - POST `/api/hr/incentive/claims` - Create claim
    - GET `/api/hr/incentive/claims/[id]` - Get claim
    - POST `/api/hr/incentive/claims/[id]/approve` - Approve
    - POST `/api/hr/incentive/claims/[id]/reject` - Reject
    - GET `/api/hr/incentive/my-claims` - My claims

14. **Statutory** (8 endpoints)
    - GET `/api/hr/statutory/pf` - PF data
    - GET `/api/hr/statutory/esi` - ESI data
    - GET `/api/hr/statutory/tds` - TDS data
    - GET `/api/hr/statutory/lwf` - LWF data
    - GET `/api/hr/statutory/exports` - Exports
    - POST `/api/hr/statutory/validate` - Validate
    - GET `/api/statutory/form-16` - Form 16
    - GET `/api/statutory/form-16/[year]` - Form 16 by year
    - GET `/api/statutory/deductions` - Deductions
    - GET `/api/statutory/my-documents` - My documents

15. **Other** (5 endpoints)
    - GET `/api/stores` - List stores
    - GET `/api/reports` - Reports
    - POST `/api/documents/upload` - Upload document
    - POST `/api/hr/onboarding/draft` - Save draft
    - POST `/api/auth/register` - Register
    - GET `/api/health` - Health check
    - GET `/api/hrms/dashboard/stats` - Dashboard stats
    - GET `/api/hrms/dashboard/departments` - Departments
    - GET `/api/hrms/dashboard/recent-activities` - Activities

### Shell MFE Endpoints (48 route files = 62+ endpoints)

1. **Dashboard** (21 endpoints)
   - GET `/api/dashboard/stats` - General stats
   - GET `/api/dashboard/recent-activities` - Activities
   - GET `/api/dashboard/top-performers` - Top performers
   - GET `/api/dashboard/top-sales` - Top sales
   - GET `/api/dashboard/admin` - Admin dashboard
   - GET `/api/dashboard/employee` - Employee dashboard
   - GET `/api/dashboard/manager` - Manager dashboard
   - GET `/api/dashboard/hr` - HR dashboard
   - GET `/api/dashboard/hr-head` - HR Head dashboard
   - GET `/api/dashboard/hr-manager` - HR Manager dashboard
   - GET `/api/dashboard/hr-staff` - HR Staff dashboard
   - GET `/api/dashboard/finance` - Finance dashboard
   - GET `/api/dashboard/finance-head` - Finance Head dashboard
   - GET `/api/dashboard/finance-manager` - Finance Manager dashboard
   - GET `/api/dashboard/finance-staff` - Finance Staff dashboard
   - GET `/api/dashboard/sales-manager` - Sales Manager dashboard
   - GET `/api/dashboard/sales-staff` - Sales Staff dashboard
   - GET `/api/dashboard/store-manager` - Store Manager dashboard
   - GET `/api/dashboard/store-staff` - Store Staff dashboard
   - GET `/api/dashboard/inventory-head` - Inventory Head dashboard
   - GET `/api/dashboard/superadmin` - Super Admin dashboard
   - GET `/api/dashboard/executive` - Executive dashboard

2. **Authentication** (10 endpoints)
   - POST `/api/auth/register` - Register
   - POST `/api/auth/forgot-password` - Forgot password
   - POST `/api/auth/reset-password` - Reset password
   - POST `/api/auth/change-password` - Change password
   - GET `/api/auth/profile` - Get profile
   - PUT `/api/auth/profile` - Update profile
   - GET `/api/auth/activity` - Activity logs
   - GET `/api/auth/roles` - User roles
   - GET `/api/auth/users` - Users list
   - GET `/api/auth/security` - Security settings

3. **User Management** (2 endpoints)
   - GET `/api/user/permissions` - Permissions
   - GET `/api/attendance` - Attendance
   - POST `/api/attendance` - Mark attendance

4. **Admin Module** (9 endpoints)
   - GET `/api/admin/users` - Admin users
   - POST `/api/admin/users` - Create admin user
   - GET `/api/admin/users/[id]` - Get admin user
   - PUT `/api/admin/users/[id]` - Update admin user
   - DELETE `/api/admin/users/[id]` - Delete admin user
   - GET `/api/admin/companies` - Companies
   - GET `/api/admin/permissions` - Permissions
   - GET `/api/admin/activities` - Activities
   - GET `/api/admin/analytics` - Analytics
   - GET `/api/admin/audit` - Audit logs
   - GET `/api/admin/backup` - Backup status
   - GET `/api/admin/modules` - Modules
   - GET `/api/admin/settings` - Settings
   - PUT `/api/admin/settings` - Update settings

5. **Other** (4 endpoints)
   - POST `/api/chat` - AI chat
   - GET `/api/analytics` - Analytics
   - GET `/api/audit` - Audit
   - GET `/api/reports` - Reports
   - GET `/api/health` - Health check

### Admin MFE Endpoints (5 route files = 14 endpoints)

1. **Branches** (5 endpoints)
   - GET `/api/branches` - List branches
   - POST `/api/branches` - Create branch
   - GET `/api/branches/[id]` - Get branch
   - PUT `/api/branches/[id]` - Update branch
   - DELETE `/api/branches/[id]` - Delete branch

2. **Tenants** (4 endpoints)
   - GET `/api/tenants` - List tenants
   - POST `/api/tenants` - Create tenant
   - PUT `/api/tenants` - Update tenant
   - DELETE `/api/tenants` - Delete tenant

3. **Users** (4 endpoints)
   - GET `/api/users` - List users
   - POST `/api/users` - Create user
   - PUT `/api/users` - Update user
   - DELETE `/api/users` - Delete user

4. **Health** (1 endpoint)
   - GET `/api/health` - Health check

---

## 📊 Final Statistics

**Total Endpoints Documented:**
- **HRMS MFE:** 150+ endpoints (89 route files)
- **Shell MFE:** 62+ endpoints (48 route files)
- **Admin MFE:** 14 endpoints (5 route files)
- **Grand Total:** 226+ endpoints (142 route files)

**Status:** ✅ **Complete Documentation with Request/Response Formats**

**Note:** Each route file may contain multiple HTTP methods (GET, POST, PUT, DELETE), so the actual endpoint count is higher than the route file count.


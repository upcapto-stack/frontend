# Complete API Endpoints Documentation

**Last Updated:** 2025-11-21  
**Scope:** Shell, Admin MFE, HRMS MFE

---

## 📋 Table of Contents

1. [Shell Endpoints](#shell-endpoints)
2. [Admin MFE Endpoints](#admin-mfe-endpoints)
3. [HRMS MFE Endpoints](#hrms-mfe-endpoints)

---

## 🏠 Shell Endpoints

### Base URL
- **Local:** `http://localhost:3000`
- **Production:** `https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net`

### 1. Dashboard Stats
**GET** `/api/dashboard/stats`

**Response:**
```json
{
  "success": true,
  "data": {
    "totalEmployees": 1247,
    "activeEmployees": 1156,
    "totalDepartments": 8,
    "totalStores": 5,
    "attendanceRate": 94.2,
    "avgSalary": 85000
  }
}
```

### 2. Dashboard Recent Activities
**GET** `/api/dashboard/recent-activities`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "type": "employee_created",
      "title": "New employee added",
      "description": "John Doe joined Sales department",
      "timestamp": "2025-11-21T10:00:00Z",
      "user": "Admin User"
    }
  ]
}
```

### 3. Dashboard Top Performers
**GET** `/api/dashboard/top-performers`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "John Doe",
      "department": "Sales",
      "performance": 4.8,
      "achievements": ["Top Sales", "Employee of Month"]
    }
  ]
}
```

### 4. Dashboard Top Sales
**GET** `/api/dashboard/top-sales`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "employeeName": "John Doe",
      "salesAmount": 500000,
      "period": "November 2025"
    }
  ]
}
```

### 5. Chat API
**POST** `/api/chat`

**Request:**
```json
{
  "message": "Hello, how can I help?",
  "conversationId": "conv_123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "response": "I can help you with...",
    "conversationId": "conv_123"
  }
}
```

### 6. Health Check
**GET** `/api/health`

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-11-21T10:00:00Z"
}
```

---

## 👥 Admin MFE Endpoints

### Base URL
- **Local:** `http://localhost:3001`
- **Production:** `https://etelios-admin-appservice-*.centralindia-01.azurewebsites.net`

### 1. Branches (Stores)

#### GET All Branches
**GET** `/api/branches?page=1&limit=10&search=&status=`

**Query Parameters:**
- `page` (number, optional): Page number
- `limit` (number, optional): Items per page
- `search` (string, optional): Search query
- `status` (string, optional): Filter by status

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "storeId": "ST001",
      "storeName": "Mumbai Central",
      "type": "STORE",
      "address": {
        "street": "123 MG Road",
        "city": "Mumbai",
        "state": "Maharashtra",
        "pincode": "400001"
      },
      "status": "ACTIVE",
      "managerId": "MGR001",
      "managerName": "Rajesh Kumar",
      "createdAt": "2024-01-15T00:00:00Z",
      "updatedAt": "2024-01-15T00:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalRecords": 5,
    "totalPages": 1,
    "hasNext": false,
    "hasPrev": false
  }
}
```

#### GET Branch by ID
**GET** `/api/branches/[id]`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "storeId": "ST001",
    "storeName": "Mumbai Central",
    "type": "STORE",
    "address": {
      "street": "123 MG Road",
      "city": "Mumbai",
      "state": "Maharashtra",
      "pincode": "400001"
    },
    "status": "ACTIVE",
    "managerId": "MGR001",
    "managerName": "Rajesh Kumar"
  }
}
```

#### POST Create Branch
**POST** `/api/branches`

**Request:**
```json
{
  "storeId": "ST006",
  "storeName": "New Store",
  "type": "STORE",
  "address": {
    "street": "456 Park Street",
    "city": "Delhi",
    "state": "Delhi",
    "pincode": "110001"
  },
  "status": "ACTIVE",
  "managerId": "MGR002"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "6",
    "storeId": "ST006",
    "storeName": "New Store",
    "type": "STORE",
    "status": "ACTIVE",
    "createdAt": "2025-11-21T10:00:00Z"
  },
  "message": "Branch created successfully"
}
```

#### PUT Update Branch
**PUT** `/api/branches/[id]`

**Request:**
```json
{
  "storeName": "Updated Store Name",
  "status": "ACTIVE",
  "address": {
    "street": "Updated Street",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "storeName": "Updated Store Name",
    "updatedAt": "2025-11-21T10:00:00Z"
  },
  "message": "Branch updated successfully"
}
```

#### DELETE Branch
**DELETE** `/api/branches/[id]`

**Response:**
```json
{
  "success": true,
  "message": "Branch deleted successfully"
}
```

### 2. Tenants

#### GET All Tenants
**GET** `/api/tenants?page=1&limit=10`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "tenantId": "TENANT001",
      "name": "Acme Corporation",
      "domain": "acme",
      "status": "ACTIVE",
      "subscriptionPlan": "ENTERPRISE",
      "createdAt": "2024-01-15T00:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalRecords": 1,
    "totalPages": 1
  }
}
```

#### POST Create Tenant
**POST** `/api/tenants`

**Request:**
```json
{
  "name": "New Company",
  "domain": "newcompany",
  "subscriptionPlan": "BASIC",
  "adminEmail": "admin@newcompany.com",
  "adminName": "Admin User"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "2",
    "tenantId": "TENANT002",
    "name": "New Company",
    "domain": "newcompany",
    "status": "ACTIVE"
  }
}
```

### 3. Users

#### GET All Users
**GET** `/api/users?page=1&limit=10&role=&status=`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "userId": "USER001",
      "email": "admin@company.com",
      "fullName": "Admin User",
      "role": "ADMIN",
      "status": "ACTIVE",
      "tenantId": "TENANT001",
      "createdAt": "2024-01-15T00:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalRecords": 1,
    "totalPages": 1
  }
}
```

#### POST Create User
**POST** `/api/users`

**Request:**
```json
{
  "email": "user@company.com",
  "fullName": "New User",
  "role": "USER",
  "password": "SecurePassword123",
  "tenantId": "TENANT001"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "2",
    "userId": "USER002",
    "email": "user@company.com",
    "fullName": "New User",
    "role": "USER",
    "status": "ACTIVE"
  }
}
```

#### PUT Update User
**PUT** `/api/users`

**Request:**
```json
{
  "id": "2",
  "fullName": "Updated Name",
  "role": "MANAGER",
  "status": "ACTIVE"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "2",
    "fullName": "Updated Name",
    "role": "MANAGER",
    "updatedAt": "2025-11-21T10:00:00Z"
  }
}
```

#### DELETE User
**DELETE** `/api/users`

**Request:**
```json
{
  "id": "2"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

### 4. Health Check
**GET** `/api/health`

**Response:**
```json
{
  "status": "ok",
  "service": "admin-mfe",
  "timestamp": "2025-11-21T10:00:00Z"
}
```

---

## 👨‍💼 HRMS MFE Endpoints

### Base URL
- **Local:** `http://localhost:3002`
- **Production:** `https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net`

### 1. Employees

#### GET All Employees
**GET** `/api/employees?page=1&limit=10&search=&department=&status=&store=&role=&manager=`

**Query Parameters:**
- `page` (number, optional): Page number
- `limit` (number, optional): Items per page
- `search` (string, optional): Search query
- `department` (string, optional): Filter by department
- `status` (string, optional): Filter by status (ACTIVE, INACTIVE, etc.)
- `store` (string, optional): Filter by store
- `role` (string, optional): Filter by role
- `manager` (string, optional): Filter by manager

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "employeeId": "EMP001",
      "code": "E001",
      "fullName": "Ramesh Gupta",
      "firstName": "Ramesh",
      "lastName": "Gupta",
      "email": "ramesh.gupta@company.com",
      "phone": "+91 98765 43210",
      "department": "Sales",
      "designation": "Store Manager",
      "status": "ACTIVE",
      "workLocation": {
        "storeId": "ST001",
        "storeName": "Mumbai Central",
        "city": "Mumbai",
        "state": "Maharashtra"
      },
      "reportingManager": "Rajesh Kumar",
      "doj": "2020-01-15",
      "createdAt": "2020-01-15T00:00:00Z",
      "updatedAt": "2024-01-15T00:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalRecords": 1247,
    "totalPages": 125,
    "hasNext": true,
    "hasPrev": false
  }
}
```

#### GET Employee by ID
**GET** `/api/employees/[id]`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "employeeId": "EMP001",
    "code": "E001",
    "fullName": "Ramesh Gupta",
    "firstName": "Ramesh",
    "lastName": "Gupta",
    "email": "ramesh.gupta@company.com",
    "phone": "+91 98765 43210",
    "department": "Sales",
    "designation": "Store Manager",
    "status": "ACTIVE",
    "workLocation": {
      "storeId": "ST001",
      "storeName": "Mumbai Central"
    },
    "reportingManager": "Rajesh Kumar",
    "doj": "2020-01-15"
  }
}
```

#### POST Create Employee
**POST** `/api/employees`

**Request:**
```json
{
  "fullName": "John Doe",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@company.com",
  "phone": "+91 98765 43211",
  "department": "Sales",
  "designation": "Sales Executive",
  "status": "ACTIVE",
  "workLocation": {
    "storeId": "ST001",
    "storeName": "Mumbai Central"
  },
  "reportingManager": "Rajesh Kumar",
  "doj": "2025-11-21"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1248",
    "employeeId": "EMP1248",
    "code": "E1248",
    "fullName": "John Doe",
    "email": "john.doe@company.com",
    "status": "ACTIVE",
    "createdAt": "2025-11-21T10:00:00Z"
  },
  "message": "Employee created successfully"
}
```

#### PUT Update Employee
**PUT** `/api/employees/[id]`

**Request:**
```json
{
  "fullName": "John Doe Updated",
  "department": "Marketing",
  "designation": "Marketing Manager",
  "status": "ACTIVE"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "fullName": "John Doe Updated",
    "department": "Marketing",
    "updatedAt": "2025-11-21T10:00:00Z"
  },
  "message": "Employee updated successfully"
}
```

#### DELETE Employee
**DELETE** `/api/employees/[id]`

**Response:**
```json
{
  "success": true,
  "message": "Employee deleted successfully"
}
```

#### POST Update Employee Status
**POST** `/api/employees/[id]/status`

**Request:**
```json
{
  "status": "INACTIVE",
  "reason": "Resignation"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "status": "INACTIVE",
    "updatedAt": "2025-11-21T10:00:00Z"
  }
}
```

#### POST Assign Role to Employee
**POST** `/api/employees/[id]/assign-role`

**Request:**
```json
{
  "role": "MANAGER",
  "roleFamily": "Management"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "role": "MANAGER",
    "roleFamily": "Management",
    "updatedAt": "2025-11-21T10:00:00Z"
  }
}
```

### 2. Bulk Import Employees

#### POST Upload CSV
**POST** `/api/employees/bulk-import`

**Request:** (multipart/form-data)
- `file` (File): CSV file

**Response:**
```json
{
  "success": true,
  "data": {
    "totalRecords": 100,
    "validRecords": 95,
    "invalidRecords": 5,
    "records": [
      {
        "row": 1,
        "employeeId": "EMP001",
        "name": "John Doe",
        "email": "john@company.com",
        "status": "Valid",
        "errors": []
      },
      {
        "row": 2,
        "employeeId": "",
        "name": "Jane Doe",
        "email": "invalid-email",
        "status": "Error",
        "errors": ["Employee ID is required", "Invalid email format"]
      }
    ]
  }
}
```

#### POST Process Bulk Import
**POST** `/api/employees/bulk-import/process`

**Request:**
```json
{
  "records": [
    {
      "row": 1,
      "employeeId": "EMP001",
      "name": "John Doe",
      "email": "john@company.com",
      "status": "Valid"
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "created": 95,
    "failed": 5,
    "errors": []
  },
  "message": "Bulk import completed successfully"
}
```

### 3. Departments

#### GET All Departments
**GET** `/api/hr/departments?page=1&limit=10&search=`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "departmentId": "DEPT001",
      "name": "Sales",
      "code": "SALES",
      "description": "Sales Department",
      "headId": "EMP001",
      "headName": "Rajesh Kumar",
      "status": "ACTIVE",
      "employeeCount": 234,
      "createdAt": "2024-01-15T00:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalRecords": 8,
    "totalPages": 1
  }
}
```

#### GET Department by ID
**GET** `/api/hr/departments/[id]`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "departmentId": "DEPT001",
    "name": "Sales",
    "code": "SALES",
    "description": "Sales Department",
    "headId": "EMP001",
    "headName": "Rajesh Kumar",
    "status": "ACTIVE",
    "employeeCount": 234
  }
}
```

#### POST Create Department
**POST** `/api/hr/departments`

**Request:**
```json
{
  "name": "Marketing",
  "code": "MKTG",
  "description": "Marketing Department",
  "headId": "EMP002",
  "status": "ACTIVE"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "9",
    "departmentId": "DEPT009",
    "name": "Marketing",
    "code": "MKTG",
    "status": "ACTIVE",
    "createdAt": "2025-11-21T10:00:00Z"
  },
  "message": "Department created successfully"
}
```

#### PUT Update Department
**PUT** `/api/hr/departments/[id]`

**Request:**
```json
{
  "name": "Updated Marketing",
  "description": "Updated description",
  "headId": "EMP003",
  "status": "ACTIVE"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "9",
    "name": "Updated Marketing",
    "updatedAt": "2025-11-21T10:00:00Z"
  },
  "message": "Department updated successfully"
}
```

### 4. HR Letters

#### GET All Letters
**GET** `/api/letters?status=&type=&employeeId=`

**Query Parameters:**
- `status` (string, optional): Filter by status (DRAFT, SUBMITTED, APPROVED, etc.)
- `type` (string, optional): Filter by type (APPOINTMENT, TRANSFER, PROMOTION, etc.)
- `employeeId` (string, optional): Filter by employee ID

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "LTR-001",
      "letterId": "LTR-001",
      "type": "APPOINTMENT",
      "employeeId": "EMP001",
      "employeeName": "John Doe",
      "date": "2024-01-15",
      "status": "DRAFT",
      "createdAt": "2024-01-15T10:00:00Z",
      "updatedAt": "2024-01-15T10:00:00Z"
    }
  ],
  "message": "Letters fetched successfully"
}
```

#### GET Letter by ID
**GET** `/api/letters/[id]`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "LTR-001",
    "letterId": "LTR-001",
    "type": "APPOINTMENT",
    "employeeId": "EMP001",
    "employeeName": "John Doe",
    "date": "2024-01-15",
    "status": "DRAFT",
    "content": "Letter content here...",
    "createdAt": "2024-01-15T10:00:00Z"
  }
}
```

#### POST Create Letter
**POST** `/api/letters`

**Request:**
```json
{
  "type": "APPOINTMENT",
  "employeeId": "EMP001",
  "date": "2025-11-21",
  "content": "Letter content...",
  "status": "DRAFT"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "LTR-006",
    "letterId": "LTR-006",
    "type": "APPOINTMENT",
    "employeeId": "EMP001",
    "status": "DRAFT",
    "createdAt": "2025-11-21T10:00:00Z"
  },
  "message": "Letter created successfully"
}
```

#### PUT Update Letter
**PUT** `/api/letters/[id]`

**Request:**
```json
{
  "content": "Updated letter content...",
  "status": "SUBMITTED"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "LTR-001",
    "status": "SUBMITTED",
    "updatedAt": "2025-11-21T10:00:00Z"
  },
  "message": "Letter updated successfully"
}
```

#### GET Letter Preview
**GET** `/api/letters/[id]/preview`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "LTR-001",
    "content": "Letter content...",
    "html": "<div>Letter HTML</div>",
    "pdf": null
  }
}
```

#### POST Submit Letter
**POST** `/api/letters/[id]/submit`

**Request:**
```json
{}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "LTR-001",
    "status": "SUBMITTED",
    "updatedAt": "2025-11-21T10:00:00Z"
  },
  "message": "Letter submitted successfully"
}
```

#### POST Approve Letter
**POST** `/api/letters/[id]/approve`

**Request:**
```json
{
  "comments": "Approved"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "LTR-001",
    "status": "APPROVED",
    "updatedAt": "2025-11-21T10:00:00Z"
  },
  "message": "Letter approved successfully"
}
```

#### POST Reject Letter
**POST** `/api/letters/[id]/reject`

**Request:**
```json
{
  "comments": "Rejected due to..."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "LTR-001",
    "status": "REJECTED",
    "updatedAt": "2025-11-21T10:00:00Z"
  },
  "message": "Letter rejected successfully"
}
```

### 5. Time Tracking

#### GET All Time Entries
**GET** `/api/time-tracking?page=1&limit=10&employeeId=&projectId=&status=`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "employeeId": "EMP001",
      "employeeName": "John Doe",
      "projectId": "PROJ001",
      "projectName": "Project Alpha",
      "task": "Development",
      "description": "Working on feature X",
      "startTime": "2025-11-21T09:00:00Z",
      "endTime": "2025-11-21T17:00:00Z",
      "duration": 8,
      "status": "COMPLETED",
      "billable": true,
      "billableRate": 1000,
      "createdAt": "2025-11-21T09:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalRecords": 50,
    "totalPages": 5
  }
}
```

#### GET Time Tracking Stats
**GET** `/api/time-tracking/stats?employeeId=&startDate=&endDate=`

**Response:**
```json
{
  "success": true,
  "data": {
    "totalHours": 160,
    "todayHours": 8,
    "weekHours": 40,
    "monthHours": 160,
    "activeEntries": 2,
    "completedEntries": 20,
    "billableHours": 150,
    "billableAmount": 150000
  }
}
```

#### POST Create Time Entry
**POST** `/api/time-tracking`

**Request:**
```json
{
  "employeeId": "EMP001",
  "projectId": "PROJ001",
  "task": "Development",
  "description": "Working on feature",
  "startTime": "2025-11-21T09:00:00Z",
  "billable": true,
  "billableRate": 1000
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "51",
    "employeeId": "EMP001",
    "projectId": "PROJ001",
    "status": "ACTIVE",
    "startTime": "2025-11-21T09:00:00Z",
    "createdAt": "2025-11-21T09:00:00Z"
  },
  "message": "Time entry created successfully"
}
```

#### POST Start Timer
**POST** `/api/time-tracking/start`

**Request:**
```json
{
  "employeeId": "EMP001",
  "projectId": "PROJ001",
  "task": "Development",
  "description": "Starting work"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "51",
    "status": "ACTIVE",
    "startTime": "2025-11-21T09:00:00Z"
  }
}
```

#### POST Stop Timer
**POST** `/api/time-tracking/[id]/stop`

**Request:**
```json
{}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "51",
    "status": "COMPLETED",
    "endTime": "2025-11-21T17:00:00Z",
    "duration": 8
  }
}
```

#### PUT Update Time Entry
**PUT** `/api/time-tracking/[id]`

**Request:**
```json
{
  "description": "Updated description",
  "billable": true,
  "billableRate": 1200
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "51",
    "description": "Updated description",
    "billableRate": 1200,
    "updatedAt": "2025-11-21T10:00:00Z"
  }
}
```

### 6. Attendance

#### GET All Attendance Records
**GET** `/api/attendance?page=1&limit=10&employeeId=&date=&status=`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "employeeId": "EMP001",
      "employeeName": "John Doe",
      "date": "2025-11-21",
      "checkIn": "2025-11-21T09:00:00Z",
      "checkOut": "2025-11-21T18:00:00Z",
      "status": "PRESENT",
      "hoursWorked": 9,
      "location": {
        "latitude": 19.0760,
        "longitude": 72.8777,
        "address": "Mumbai"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalRecords": 100,
    "totalPages": 10
  }
}
```

#### GET Attendance Stats
**GET** `/api/attendance/stats?employeeId=&startDate=&endDate=`

**Response:**
```json
{
  "success": true,
  "data": {
    "totalDays": 22,
    "presentDays": 20,
    "absentDays": 1,
    "leaveDays": 1,
    "attendanceRate": 90.9,
    "averageHours": 8.5
  }
}
```

#### POST Bulk Attendance
**POST** `/api/attendance/bulk`

**Request:**
```json
{
  "records": [
    {
      "employeeId": "EMP001",
      "date": "2025-11-21",
      "checkIn": "2025-11-21T09:00:00Z",
      "checkOut": "2025-11-21T18:00:00Z",
      "status": "PRESENT"
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "created": 50,
    "failed": 0
  },
  "message": "Bulk attendance created successfully"
}
```

### 7. Leave Management

#### GET All Leave Requests
**GET** `/api/attendance/leave?page=1&limit=10&status=&employeeId=&type=`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "employeeId": "EMP001",
      "employeeName": "John Doe",
      "type": "ANNUAL",
      "startDate": "2025-12-01",
      "endDate": "2025-12-05",
      "days": 5,
      "reason": "Personal",
      "status": "PENDING",
      "appliedDate": "2025-11-21T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalRecords": 25,
    "totalPages": 3
  }
}
```

#### POST Create Leave Request
**POST** `/api/attendance/leave`

**Request:**
```json
{
  "employeeId": "EMP001",
  "type": "ANNUAL",
  "startDate": "2025-12-01",
  "endDate": "2025-12-05",
  "reason": "Personal vacation",
  "days": 5
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "26",
    "employeeId": "EMP001",
    "type": "ANNUAL",
    "status": "PENDING",
    "appliedDate": "2025-11-21T10:00:00Z"
  },
  "message": "Leave request created successfully"
}
```

#### POST Approve Leave
**POST** `/api/attendance/leave/approve`

**Request:**
```json
{
  "id": "1",
  "comments": "Approved"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "status": "APPROVED",
    "approvedBy": "MGR001",
    "approvedAt": "2025-11-21T10:00:00Z"
  },
  "message": "Leave request approved successfully"
}
```

### 8. Payroll

#### GET Payroll Stats
**GET** `/api/payroll/stats?month=&year=`

**Response:**
```json
{
  "success": true,
  "data": {
    "totalEmployees": 1247,
    "processedEmployees": 1240,
    "pendingEmployees": 7,
    "totalSalary": 105850000,
    "totalDeductions": 15877500,
    "netSalary": 89972500,
    "month": "11",
    "year": "2025"
  }
}
```

#### POST Process Payroll
**POST** `/api/payroll/process`

**Request:**
```json
{
  "month": 11,
  "year": 2025,
  "employeeIds": ["EMP001", "EMP002"]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "runId": "PAYROLL-2025-11-001",
    "processed": 2,
    "failed": 0,
    "totalAmount": 200000
  },
  "message": "Payroll processed successfully"
}
```

#### GET Payroll Employees
**GET** `/api/payroll/employees?month=&year=&status=`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "employeeId": "EMP001",
      "employeeName": "John Doe",
      "basicSalary": 50000,
      "allowances": 10000,
      "deductions": 7500,
      "netSalary": 52500,
      "status": "PROCESSED"
    }
  ]
}
```

### 9. Benefits

#### GET All Benefits
**GET** `/api/benefits?page=1&limit=10&status=&type=`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "benefitId": "BEN001",
      "name": "Health Insurance",
      "type": "INSURANCE",
      "description": "Comprehensive health insurance",
      "status": "ACTIVE",
      "enrolledCount": 1189
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalRecords": 10,
    "totalPages": 1
  }
}
```

#### POST Create Benefit
**POST** `/api/benefits`

**Request:**
```json
{
  "name": "Gym Membership",
  "type": "WELLNESS",
  "description": "Corporate gym membership",
  "status": "ACTIVE"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "11",
    "benefitId": "BEN011",
    "name": "Gym Membership",
    "type": "WELLNESS",
    "status": "ACTIVE",
    "createdAt": "2025-11-21T10:00:00Z"
  },
  "message": "Benefit created successfully"
}
```

#### POST Enroll in Benefit
**POST** `/api/benefits/enrollment`

**Request:**
```json
{
  "benefitId": "BEN001",
  "employeeId": "EMP001",
  "startDate": "2025-12-01"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "enrollmentId": "ENR001",
    "benefitId": "BEN001",
    "employeeId": "EMP001",
    "status": "ACTIVE",
    "startDate": "2025-12-01"
  },
  "message": "Enrolled successfully"
}
```

### 10. Transfers

#### GET All Transfers
**GET** `/api/transfers?page=1&limit=10&status=&employeeId=`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "transferId": "TRF001",
      "employeeId": "EMP001",
      "employeeName": "John Doe",
      "fromStore": "ST001",
      "toStore": "ST002",
      "fromDepartment": "Sales",
      "toDepartment": "Sales",
      "transferDate": "2025-12-01",
      "reason": "Promotion",
      "status": "PENDING",
      "requestedDate": "2025-11-21T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalRecords": 15,
    "totalPages": 2
  }
}
```

#### POST Create Transfer
**POST** `/api/transfers`

**Request:**
```json
{
  "employeeId": "EMP001",
  "fromStore": "ST001",
  "toStore": "ST002",
  "fromDepartment": "Sales",
  "toDepartment": "Sales",
  "transferDate": "2025-12-01",
  "reason": "Promotion"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "16",
    "transferId": "TRF016",
    "employeeId": "EMP001",
    "status": "PENDING",
    "requestedDate": "2025-11-21T10:00:00Z"
  },
  "message": "Transfer request created successfully"
}
```

#### POST Approve Transfer
**POST** `/api/transfers/[id]/approve`

**Request:**
```json
{
  "comments": "Approved"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "status": "APPROVED",
    "approvedAt": "2025-11-21T10:00:00Z"
  },
  "message": "Transfer approved successfully"
}
```

#### POST Reject Transfer
**POST** `/api/transfers/[id]/reject`

**Request:**
```json
{
  "comments": "Rejected due to..."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "status": "REJECTED",
    "rejectedAt": "2025-11-21T10:00:00Z"
  },
  "message": "Transfer rejected successfully"
}
```

### 11. Stores

#### GET All Stores
**GET** `/api/stores?page=1&limit=10&search=&status=`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "storeId": "ST001",
      "storeName": "Mumbai Central",
      "type": "STORE",
      "address": {
        "street": "123 MG Road",
        "city": "Mumbai",
        "state": "Maharashtra",
        "pincode": "400001"
      },
      "status": "ACTIVE",
      "employeeCount": 50
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "totalRecords": 5,
    "totalPages": 1
  }
}
```

### 12. Documents

#### POST Upload Document
**POST** `/api/documents/upload`

**Request:** (multipart/form-data)
- `file` (File): Document file
- `employeeId` (string): Employee ID
- `documentType` (string): Type of document
- `description` (string, optional): Description

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "DOC001",
    "fileName": "document.pdf",
    "fileSize": 1024000,
    "fileType": "application/pdf",
    "uploadedAt": "2025-11-21T10:00:00Z",
    "url": "/documents/DOC001/document.pdf"
  },
  "message": "Document uploaded successfully"
}
```

### 13. Health Check
**GET** `/api/health`

**Response:**
```json
{
  "status": "ok",
  "service": "hrms-mfe",
  "timestamp": "2025-11-21T10:00:00Z"
}
```

---

## 🔐 Authentication

All endpoints (except health checks) require authentication:

**Headers:**
```
Authorization: Bearer <access_token>
Content-Type: application/json
X-Tenant-Id: <tenant_id> (optional)
```

---

## 📝 Common Response Formats

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful",
  "pagination": { ... } // Optional
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error type",
  "message": "Error message",
  "details": { ... } // Optional
}
```

### Pagination Object
```json
{
  "page": 1,
  "limit": 10,
  "totalRecords": 100,
  "totalPages": 10,
  "hasNext": true,
  "hasPrev": false
}
```

---

## 🚨 Error Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error
- `503` - Service Unavailable

---

## 📌 Notes

1. All dates should be in ISO 8601 format: `YYYY-MM-DD` or `YYYY-MM-DDTHH:mm:ssZ`
2. All monetary values are in INR (₹)
3. Pagination defaults: `page=1`, `limit=10`
4. All endpoints support CORS
5. Timeout: 8-15 seconds depending on operation type

---

**Total Endpoints Documented:** 100+  
**Last Updated:** 2025-11-21


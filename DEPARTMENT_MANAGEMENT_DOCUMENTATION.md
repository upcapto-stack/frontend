# 🏢 Department Management - Complete Documentation

## 📋 Table of Contents
1. [Overview](#overview)
2. [API Endpoints](#api-endpoints)
3. [Frontend Pages](#frontend-pages)
4. [Data Models](#data-models)
5. [CRUD Operations](#crud-operations)
6. [Field Validation](#field-validation)
7. [Testing Guide](#testing-guide)

---

## 🎯 Overview

Department Management module allows HR admins to:
- ✅ Create new departments
- ✅ View department details
- ✅ Edit existing departments
- ✅ Delete departments
- ✅ Assign managers to departments
- ✅ Track department budget and metrics

---

## 🔌 API Endpoints

### Base URL
```
Frontend Proxy: http://localhost:3002/api/hr/departments
Backend API: https://api.etelios.com/api/hr/departments
```

### 1. GET /api/hr/departments
**Purpose:** Fetch all departments with pagination

**Request:**
```http
GET /api/hr/departments?page=1&limit=200&search=&status=
Headers:
  Authorization: Bearer {access_token}
```

**Query Parameters:**
| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `page` | number | No | 1 | Page number for pagination |
| `limit` | number | No | 200 | Number of records per page |
| `search` | string | No | '' | Search query for filtering |
| `status` | string | No | '' | Filter by status (Active/Inactive) |

**Response (Success - 200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "64f1a2b3c4d5e6f7a8b9c0d1",
      "_id": "64f1a2b3c4d5e6f7a8b9c0d1",
      "name": "Engineering",
      "code": "ENG",
      "managerId": "64f1a2b3c4d5e6f7a8b9c0d2",
      "manager": {
        "id": "64f1a2b3c4d5e6f7a8b9c0d2",
        "name": "John Doe",
        "email": "john@etelios.com"
      },
      "location": "Mumbai Office",
      "phone": "+91-9876543210",
      "email": "engineering@etelios.com",
      "established": "2024-01-15",
      "description": "Software engineering and product development",
      "budget": 5000000,
      "status": "Active",
      "employeeCount": 25,
      "createdAt": "2024-01-15T10:00:00Z",
      "updatedAt": "2024-01-15T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 200,
    "totalRecords": 15,
    "totalPages": 1
  },
  "message": "Departments retrieved successfully"
}
```

**Response (Error - 401):**
```json
{
  "success": false,
  "error": "Access token required",
  "message": "Please provide a valid access token"
}
```

---

### 2. POST /api/hr/departments
**Purpose:** Create a new department

**Request:**
```http
POST /api/hr/departments
Headers:
  Authorization: Bearer {access_token}
  Content-Type: application/json

Body:
{
  "name": "Engineering",
  "code": "ENG",
  "managerId": "64f1a2b3c4d5e6f7a8b9c0d2",
  "location": "Mumbai Office",
  "phone": "+91-9876543210",
  "email": "engineering@etelios.com",
  "established": "2024-01-15",
  "description": "Software engineering and product development",
  "budget": 5000000,
  "status": "Active"
}
```

**Request Body Fields:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | ✅ Yes | Department name (unique) |
| `code` | string | ✅ Yes | Department code (unique, uppercase) |
| `managerId` | string | ⚪ No | Employee ID of department manager |
| `location` | string | ⚪ No | Physical location/office |
| `phone` | string | ⚪ No | Contact phone number |
| `email` | string | ⚪ No | Department email address |
| `established` | string | ⚪ No | Establishment date (YYYY-MM-DD) |
| `description` | string | ⚪ No | Department description |
| `budget` | number | ⚪ No | Annual budget |
| `status` | string | ⚪ No | "Active" or "Inactive" (default: "Active") |

**Response (Success - 201):**
```json
{
  "success": true,
  "data": {
    "id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "name": "Engineering",
    "code": "ENG",
    "managerId": "64f1a2b3c4d5e6f7a8b9c0d2",
    "location": "Mumbai Office",
    "phone": "+91-9876543210",
    "email": "engineering@etelios.com",
    "established": "2024-01-15",
    "description": "Software engineering and product development",
    "budget": 5000000,
    "status": "Active",
    "employeeCount": 0,
    "createdAt": "2024-01-15T10:00:00Z",
    "updatedAt": "2024-01-15T10:00:00Z"
  },
  "message": "Department created successfully"
}
```

**Response (Error - 400):**
```json
{
  "success": false,
  "error": "Department code already exists",
  "message": "A department with code 'ENG' already exists"
}
```

**Response (Error - 409):**
```json
{
  "success": false,
  "error": "Duplicate department name",
  "message": "Department name 'Engineering' already exists"
}
```

---

### 3. GET /api/hr/departments/[id]
**Purpose:** Get a single department by ID

**Request:**
```http
GET /api/hr/departments/64f1a2b3c4d5e6f7a8b9c0d1
Headers:
  Authorization: Bearer {access_token}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "data": {
    "id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "name": "Engineering",
    "code": "ENG",
    "managerId": "64f1a2b3c4d5e6f7a8b9c0d2",
    "manager": {
      "id": "64f1a2b3c4d5e6f7a8b9c0d2",
      "name": "John Doe",
      "email": "john@etelios.com",
      "employee_id": "EMP-001"
    },
    "location": "Mumbai Office",
    "phone": "+91-9876543210",
    "email": "engineering@etelios.com",
    "established": "2024-01-15",
    "description": "Software engineering and product development",
    "budget": 5000000,
    "status": "Active",
    "employeeCount": 25,
    "employees": [
      {
        "id": "64f1a2b3c4d5e6f7a8b9c0d3",
        "name": "Jane Smith",
        "employee_id": "EMP-002",
        "position": "Senior Engineer"
      }
    ],
    "createdAt": "2024-01-15T10:00:00Z",
    "updatedAt": "2024-01-15T10:00:00Z"
  },
  "message": "Department fetched successfully"
}
```

**Response (Error - 404):**
```json
{
  "success": false,
  "error": "Department not found",
  "message": "Department with ID '64f1a2b3c4d5e6f7a8b9c0d1' not found"
}
```

---

### 4. PUT /api/hr/departments/[id]
**Purpose:** Update an existing department

**Request:**
```http
PUT /api/hr/departments/64f1a2b3c4d5e6f7a8b9c0d1
Headers:
  Authorization: Bearer {access_token}
  Content-Type: application/json

Body:
{
  "name": "Engineering & Technology",
  "code": "ENG",
  "managerId": "64f1a2b3c4d5e6f7a8b9c0d2",
  "location": "Pune Office",
  "phone": "+91-9876543211",
  "email": "engineering@etelios.com",
  "established": "2024-01-15",
  "description": "Software engineering, product development, and IT infrastructure",
  "budget": 6000000,
  "status": "Active"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "data": {
    "id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "name": "Engineering & Technology",
    "code": "ENG",
    "managerId": "64f1a2b3c4d5e6f7a8b9c0d2",
    "location": "Pune Office",
    "phone": "+91-9876543211",
    "email": "engineering@etelios.com",
    "established": "2024-01-15",
    "description": "Software engineering, product development, and IT infrastructure",
    "budget": 6000000,
    "status": "Active",
    "employeeCount": 25,
    "updatedAt": "2024-01-16T15:30:00Z"
  },
  "message": "Department updated successfully"
}
```

---

### 5. DELETE /api/hr/departments/[id]
**Purpose:** Delete a department

**Request:**
```http
DELETE /api/hr/departments/64f1a2b3c4d5e6f7a8b9c0d1
Headers:
  Authorization: Bearer {access_token}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "data": {
    "id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "name": "Engineering",
    "deleted": true
  },
  "message": "Department deleted successfully"
}
```

**Response (Error - 400):**
```json
{
  "success": false,
  "error": "Cannot delete department with active employees",
  "message": "Department has 25 active employees. Please reassign them before deleting."
}
```

---

## 📄 Frontend Pages

### 1. Department List Page
**Path:** `/hr/departments`
**File:** `packages/hrms-mfe/app/hr/departments/page.tsx`

**Features:**
- ✅ Display all departments in a table
- ✅ Search/filter departments
- ✅ Pagination support
- ✅ View, Edit, Delete actions
- ✅ Create new department button
- ✅ Real-time employee count

**UI Components:**
- Department cards with stats
- Action buttons (View/Edit/Delete)
- Search bar
- Status badges

---

### 2. Create Department Page
**Path:** `/hr/departments/create`
**File:** `packages/hrms-mfe/app/hr/departments/create/page.tsx`

**Form Fields:**
```typescript
{
  name: string,           // Required, unique
  code: string,           // Required, unique, uppercase
  managerId: string,      // Optional, dropdown of eligible employees
  location: string,       // Optional
  phone: string,          // Optional, validated
  email: string,          // Optional, validated
  established: date,      // Optional, date picker
  description: string,    // Optional, textarea
  budget: number,         // Optional
  status: 'Active' | 'Inactive'  // Optional, default: Active
}
```

**Validation Rules:**
| Field | Rule | Error Message |
|-------|------|---------------|
| `name` | Required, min 2 chars | "Department name is required" |
| `code` | Required, min 2 chars, uppercase | "Department code is required" |
| `email` | Valid email format | "Please enter a valid email address" |
| `phone` | Numbers and special chars only | "Please enter a valid phone number" |
| `budget` | Positive number | "Budget must be a positive number" |

**Flow:**
```
1. User fills form
2. Frontend validates fields
3. POST /api/hr/departments
4. Backend creates department
5. Success → Redirect to department list
6. Error → Show error message
```

---

### 3. View Department Page
**Path:** `/hr/departments/[id]`
**File:** `packages/hrms-mfe/app/hr/departments/[id]/page.tsx`

**Displays:**
- ✅ Department details card
- ✅ Manager information
- ✅ Employee list in department
- ✅ Budget and financial info
- ✅ Contact information
- ✅ Action buttons (Edit, Delete)

**Sections:**
1. **Overview Card**
   - Name, Code, Status
   - Manager details
   - Employee count

2. **Contact Information**
   - Location
   - Phone
   - Email

3. **Financial Details**
   - Budget
   - Established date

4. **Employee List**
   - Table of employees in department
   - Quick actions

---

### 4. Edit Department Page
**Path:** `/hr/departments/[id]/edit`
**File:** `packages/hrms-mfe/app/hr/departments/[id]/edit/page.tsx`

**Features:**
- ✅ Pre-filled form with existing data
- ✅ Same validation as create page
- ✅ Update button
- ✅ Cancel button (go back)

**Flow:**
```
1. Fetch department details (GET /api/hr/departments/[id])
2. Pre-fill form with data
3. User edits fields
4. PUT /api/hr/departments/[id]
5. Success → Redirect to view page
6. Error → Show error message
```

---

## 📊 Data Models

### Department Model

```typescript
interface Department {
  id: string;                    // Unique identifier
  _id?: string;                  // MongoDB ID (alternative)
  name: string;                  // Department name (unique)
  code: string;                  // Department code (unique, uppercase)
  managerId?: string;            // Manager employee ID
  manager?: {                    // Populated manager object
    id: string;
    name: string;
    email: string;
    employee_id: string;
  };
  location?: string;             // Physical location
  phone?: string;                // Contact phone
  email?: string;                // Department email
  established?: string;          // Establishment date (ISO format)
  description?: string;          // Department description
  budget?: number;               // Annual budget
  status: 'Active' | 'Inactive'; // Department status
  employeeCount?: number;        // Number of employees
  employees?: Employee[];        // List of employees (populated)
  createdAt: string;             // Creation timestamp
  updatedAt: string;             // Last update timestamp
  tenantId?: string;             // Multi-tenant ID
}
```

### Employee Model (For Manager Selection)

```typescript
interface Employee {
  id: string;
  employee_id: string;           // EMP-001
  name: string;
  email: string;
  departmentId?: string;
  position?: string;
  status: 'ACTIVE' | 'INACTIVE';
}
```

---

## 🔄 CRUD Operations

### Create Department

**Frontend Flow:**
```typescript
// 1. Prepare data
const departmentData = {
  name: "Engineering",
  code: "ENG",
  managerId: "64f1a2b3c4d5e6f7a8b9c0d2", // or 'none'
  location: "Mumbai Office",
  phone: "+91-9876543210",
  email: "engineering@etelios.com",
  established: "2024-01-15",
  description: "Software engineering",
  budget: 5000000,
  status: "Active"
};

// 2. Send to API
const response = await apiClient.post('/api/hr/departments', departmentData);

// 3. Handle response
if (response.data.success) {
  // Success: redirect to list
  router.push('/hr/departments');
} else {
  // Error: show message
  setError(response.data.error);
}
```

**Backend Processing:**
1. Validate required fields (name, code)
2. Check for duplicate name/code
3. Validate email format (if provided)
4. Validate manager exists (if provided)
5. Create department record
6. Return created department with ID

---

### Read Department(s)

**List All Departments:**
```typescript
const response = await apiClient.get('/api/hr/departments', {
  params: {
    page: 1,
    limit: 200,
    search: 'engineering',
    status: 'Active'
  }
});

const departments = response.data.data;
const pagination = response.data.pagination;
```

**Get Single Department:**
```typescript
const response = await apiClient.get(`/api/hr/departments/${departmentId}`);
const department = response.data.data;
```

---

### Update Department

**Frontend Flow:**
```typescript
// 1. Fetch existing department
const existing = await apiClient.get(`/api/hr/departments/${id}`);
const department = existing.data.data;

// 2. Update fields
const updatedData = {
  ...department,
  name: "Engineering & Technology",
  budget: 6000000
};

// 3. Send update
const response = await apiClient.put(`/api/hr/departments/${id}`, updatedData);

// 4. Handle response
if (response.data.success) {
  router.push(`/hr/departments/${id}`);
}
```

**Backend Processing:**
1. Validate department exists
2. Check for duplicate name/code (excluding current)
3. Validate fields
4. Update department record
5. Return updated department

---

### Delete Department

**Frontend Flow:**
```typescript
// 1. Confirm deletion
const confirmed = window.confirm('Are you sure you want to delete this department?');

if (confirmed) {
  // 2. Send delete request
  const response = await apiClient.delete(`/api/hr/departments/${id}`);
  
  // 3. Handle response
  if (response.data.success) {
    router.push('/hr/departments');
  } else {
    alert(response.data.error);
  }
}
```

**Backend Processing:**
1. Validate department exists
2. Check for active employees
3. If employees exist, return error
4. Delete department record
5. Return success message

---

## ✅ Field Validation

### Frontend Validation

```typescript
const validateForm = () => {
  // Required fields
  if (!formData.name.trim()) {
    return { valid: false, error: 'Department name is required' };
  }
  if (!formData.code.trim()) {
    return { valid: false, error: 'Department code is required' };
  }
  
  // Email validation
  if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    return { valid: false, error: 'Please enter a valid email address' };
  }
  
  // Phone validation
  if (formData.phone && !/^[\d\s\-\+\(\)]+$/.test(formData.phone)) {
    return { valid: false, error: 'Please enter a valid phone number' };
  }
  
  // Budget validation
  if (formData.budget && Number(formData.budget) <= 0) {
    return { valid: false, error: 'Budget must be a positive number' };
  }
  
  return { valid: true };
};
```

### Backend Validation

```javascript
// Mongoose Schema Validation
const departmentSchema = new Schema({
  name: {
    type: String,
    required: [true, 'Department name is required'],
    unique: true,
    trim: true,
    minlength: [2, 'Department name must be at least 2 characters']
  },
  code: {
    type: String,
    required: [true, 'Department code is required'],
    unique: true,
    uppercase: true,
    trim: true,
    minlength: [2, 'Department code must be at least 2 characters']
  },
  email: {
    type: String,
    lowercase: true,
    trim: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email']
  },
  budget: {
    type: Number,
    min: [0, 'Budget cannot be negative']
  }
});
```

---

## 🧪 Testing Guide

### Manual Testing Checklist

#### ✅ Create Department
1. **Valid Data**
   - [ ] Fill all required fields
   - [ ] Click "Create Department"
   - [ ] Verify success message
   - [ ] Check department appears in list

2. **Invalid Data**
   - [ ] Leave name empty → Should show error
   - [ ] Leave code empty → Should show error
   - [ ] Enter invalid email → Should show error
   - [ ] Enter letters in budget → Should show error

3. **Duplicate Data**
   - [ ] Create department with existing name → Should show error
   - [ ] Create department with existing code → Should show error

#### ✅ View Department
1. **Display**
   - [ ] Navigate to department detail page
   - [ ] Verify all fields display correctly
   - [ ] Check manager name shows (if assigned)
   - [ ] Verify employee count is correct

#### ✅ Edit Department
1. **Update Fields**
   - [ ] Change department name
   - [ ] Update budget
   - [ ] Change manager
   - [ ] Click "Update"
   - [ ] Verify changes saved

2. **Validation**
   - [ ] Clear required field → Should show error
   - [ ] Enter invalid email → Should show error

#### ✅ Delete Department
1. **With No Employees**
   - [ ] Click delete button
   - [ ] Confirm deletion
   - [ ] Verify department removed from list

2. **With Employees**
   - [ ] Try to delete → Should show error
   - [ ] Error message should mention employee count

---

### API Testing (Using Console/Postman)

#### Test Create
```javascript
// Browser Console Test
const createDepartment = async () => {
  const token = localStorage.getItem('access_token');
  
  const response = await fetch('http://localhost:3002/api/hr/departments', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({
      name: 'Test Department',
      code: 'TEST',
      location: 'Mumbai',
      status: 'Active'
    })
  });
  
  const result = await response.json();
  console.log('✅ Created:', result);
  return result.data.id;
};

// Run test
const deptId = await createDepartment();
```

#### Test Read
```javascript
// Get single department
const getDepartment = async (id) => {
  const token = localStorage.getItem('access_token');
  
  const response = await fetch(`http://localhost:3002/api/hr/departments/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  const result = await response.json();
  console.log('✅ Fetched:', result);
};

await getDepartment(deptId);
```

#### Test Update
```javascript
const updateDepartment = async (id) => {
  const token = localStorage.getItem('access_token');
  
  const response = await fetch(`http://localhost:3002/api/hr/departments/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({
      name: 'Updated Test Department',
      code: 'TEST',
      budget: 1000000,
      status: 'Active'
    })
  });
  
  const result = await response.json();
  console.log('✅ Updated:', result);
};

await updateDepartment(deptId);
```

#### Test Delete
```javascript
const deleteDepartment = async (id) => {
  const token = localStorage.getItem('access_token');
  
  const response = await fetch(`http://localhost:3002/api/hr/departments/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  const result = await response.json();
  console.log('✅ Deleted:', result);
};

await deleteDepartment(deptId);
```

---

## 🚀 Quick Start Guide

### For Developers

1. **Setup Environment**
   ```bash
   cd /Users/yuvrajsingh/Documents/hrms-frontend
   ```

2. **Start Dev Server**
   ```bash
   cd packages/hrms-mfe
   pnpm dev
   ```

3. **Access Pages**
   - List: `http://localhost:3002/hr/departments`
   - Create: `http://localhost:3002/hr/departments/create`
   - View: `http://localhost:3002/hr/departments/[id]`
   - Edit: `http://localhost:3002/hr/departments/[id]/edit`

### For Testers

1. **Login**
   - URL: `http://localhost:3000/auth/login`
   - Email: `admin@etelios.com`
   - Password: `Admin@123456`

2. **Navigate**
   - Go to HR → Departments
   - Test CRUD operations

3. **Test Data**
   ```json
   {
     "name": "Quality Assurance",
     "code": "QA",
     "location": "Bangalore",
     "phone": "+91-9876543210",
     "email": "qa@etelios.com",
     "status": "Active"
   }
   ```

---

## 📝 Notes

### Important Points
- ✅ All department operations require authentication
- ✅ Department codes must be unique and uppercase
- ✅ Cannot delete department with active employees
- ✅ Manager must be an active employee
- ✅ Email and phone are validated on both frontend and backend
- ✅ Budget must be a positive number

### Common Issues
1. **"Department code already exists"**
   - Solution: Use a unique code

2. **"Cannot delete department with employees"**
   - Solution: Reassign employees first

3. **"Unauthorized"**
   - Solution: Check if token is valid

4. **"Backend API unavailable"**
   - Solution: Ensure backend is running at correct URL

---

## 📞 Support

For issues or questions:
- Check console logs for detailed errors
- Verify backend API is running
- Check authentication token is valid
- Review validation rules above

---

**Last Updated:** January 10, 2026
**Version:** 1.0.0
**Author:** HRMS Development Team

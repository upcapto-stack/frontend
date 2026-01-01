# Employee Onboarding - Live Backend Test Guide

**Backend URL:** `https://98.70.245.87/api`  
**Test Date:** 2026-01-21  
**Purpose:** Test complete employee onboarding flow with live backend

---

## 📋 Overview

This guide documents how to test employee onboarding with the live backend URL `https://98.70.245.87/`. The onboarding process follows the documented parameter structure.

---

## 🚀 Quick Start

### **Option 1: Using Test Script (Node.js)**

```bash
# Install node-fetch if needed
npm install node-fetch

# Run test script
node test-employee-onboarding-live-backend.js
```

### **Option 2: Using Browser Console**

1. Open browser console (F12)
2. Login to get authentication token
3. Copy and paste the test code from below

### **Option 3: Using Frontend UI**

1. Navigate to `http://localhost:3002/employees/onboarding/step1`
2. Fill in all steps
3. Complete onboarding in Step 5

---

## 📝 Complete Onboarding Flow

### **STEP 1: Create Employee**

**Endpoint:** `POST https://98.70.245.87/api/hr/employees`

**Request Body:**
```json
{
  "employeeId": "EMP-2026-1767275468852",
  "firstName": "Yuvraj",
  "lastName": "Singh",
  "fullName": "Yuvraj Singh",
  "email": "yuvraj.1767275468852@example.com",
  "password": "Yuvraj@123",
  "roleName": "employee",
  "phone": "+91-9876543210",
  "department": "IT",
  "jobTitle": "Software Developer",
  "designation": "Software Engineer",
  "role_family": "Tech",
  "grade_band": "A",
  "joining_date": "2026-01-01T13:51:08.852Z",
  "dateOfBirth": "1995-05-15",
  "address": {
    "street": "123 Tech Park",
    "city": "Mumbai",
    "state": "Maharashtra",
    "zip": "400001",
    "country": "India"
  }
}
```

**cURL Command:**
```bash
curl -X POST "https://98.70.245.87/api/hr/employees" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "employeeId": "EMP-2026-1767275468852",
    "firstName": "Yuvraj",
    "lastName": "Singh",
    "fullName": "Yuvraj Singh",
    "email": "yuvraj.1767275468852@example.com",
    "password": "Yuvraj@123",
    "roleName": "employee",
    "phone": "+91-9876543210",
    "department": "IT",
    "jobTitle": "Software Developer",
    "designation": "Software Engineer",
    "role_family": "Tech",
    "grade_band": "A",
    "joining_date": "2026-01-01T13:51:08.852Z",
    "dateOfBirth": "1995-05-15",
    "address": {
      "street": "123 Tech Park",
      "city": "Mumbai",
      "state": "Maharashtra",
      "zip": "400001",
      "country": "India"
    }
  }'
```

---

### **STEP 2: Personal Details (Optional - if endpoint exists)**

**Endpoint:** `POST https://98.70.245.87/api/hr/onboarding/personal-details`

**Request Body:**
```json
{
  "employee_id": "EMP-2026-1767275468852",
  "name": "Yuvraj Singh",
  "email": "yuvraj.1767275468852@example.com",
  "phone": "+91-9876543210",
  "date_of_birth": "1995-05-15",
  "address": {
    "address_line_1": "123 Tech Park",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001",
    "country": "India"
  }
}
```

**Note:** This endpoint may not exist. If it fails, personal details are likely included in Step 1.

---

### **STEP 3: Work Details (Optional - if endpoint exists)**

**Endpoint:** `POST https://98.70.245.87/api/hr/onboarding/work-details`

**Request Body:**
```json
{
  "employeeId": "EMP-2026-1767275468852",
  "jobTitle": "Software Developer",
  "department": "IT",
  "designation": "Software Engineer",
  "role_family": "Tech",
  "joining_date": "2026-01-01T13:51:08.852Z",
  "reporting_manager_id": null,
  "employee_status": "ACTIVE",
  "compensation": {
    "salary": 50000,
    "currency": "INR",
    "payFrequency": "Monthly"
  }
}
```

**Note:** This endpoint may not exist. If it fails, work details are likely included in Step 1.

---

### **STEP 4: Statutory Information**

**Endpoint:** `PUT https://98.70.245.87/api/hr/employees/{employeeId}`

**Request Body:**
```json
{
  "uan": "123456789012",
  "esiNo": "123456789012345",
  "panNumber": "ABCDE1234Y",
  "bankAccount": {
    "account_number": "1234567890123456",
    "ifsc_code": "HDFC0001234",
    "bank_name": "HDFC Bank",
    "branch_name": "Mumbai Branch",
    "account_type": "Savings"
  }
}
```

**Alternative Endpoint (if exists):**
`POST https://98.70.245.87/api/hr/onboarding/statutory-info`

**cURL Command:**
```bash
curl -X PUT "https://98.70.245.87/api/hr/employees/EMP-2026-1767275468852" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "uan": "123456789012",
    "esiNo": "123456789012345",
    "panNumber": "ABCDE1234Y",
    "bankAccount": {
      "account_number": "1234567890123456",
      "ifsc_code": "HDFC0001234",
      "bank_name": "HDFC Bank",
      "branch_name": "Mumbai Branch",
      "account_type": "Savings"
    }
  }'
```

---

### **STEP 5: Complete Onboarding (Optional - if endpoint exists)**

**Endpoint:** `POST https://98.70.245.87/api/hr/onboarding/complete/{employeeId}`

**Request Body:**
```json
{
  "system_access": {
    "create_system_account": true,
    "role_name": "employee"
  }
}
```

**Note:** This endpoint may not exist. If it fails, proceed to Step 6.

---

### **STEP 6: Assign Role**

**Endpoint:** `POST https://98.70.245.87/api/hr/employees/{employeeId}/assign-role`

**Request Body:**
```json
{
  "roleName": "employee"
}
```

**cURL Command:**
```bash
curl -X POST "https://98.70.245.87/api/hr/employees/EMP-2026-1767275468852/assign-role" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "roleName": "employee"
  }'
```

---

### **STEP 7: Update Employee Status**

**Endpoint:** `PATCH https://98.70.245.87/api/hr/employees/{employeeId}/status`

**Request Body:**
```json
{
  "status": "ACTIVE"
}
```

**cURL Command:**
```bash
curl -X PATCH "https://98.70.245.87/api/hr/employees/EMP-2026-1767275468852/status" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "status": "ACTIVE"
  }'
```

---

## 🔍 Testing via Browser Console

### **Step 1: Get Authentication Token**

```javascript
// Login first to get token
const loginResponse = await fetch('https://98.70.245.87/api/auth/mock-login-fast', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ role: 'superadmin' })
});
const loginData = await loginResponse.json();
const token = loginData.data?.accessToken || loginData.accessToken;
console.log('Token:', token);
```

### **Step 2: Create Employee**

```javascript
const employeeId = `EMP-2026-${Date.now()}`;
const createResponse = await fetch('https://98.70.245.87/api/hr/employees', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    employeeId: employeeId,
    firstName: "Yuvraj",
    lastName: "Singh",
    fullName: "Yuvraj Singh",
    email: `yuvraj.${Date.now()}@example.com`,
    password: "Yuvraj@123",
    roleName: "employee",
    phone: "+91-9876543210",
    department: "IT",
    jobTitle: "Software Developer",
    designation: "Software Engineer",
    role_family: "Tech",
    grade_band: "A",
    joining_date: new Date().toISOString(),
    dateOfBirth: "1995-05-15",
    address: {
      street: "123 Tech Park",
      city: "Mumbai",
      state: "Maharashtra",
      zip: "400001",
      country: "India"
    }
  })
});
const createData = await createResponse.json();
console.log('Create Employee Result:', createData);
```

### **Step 3: Update Statutory Info**

```javascript
const statutoryResponse = await fetch(`https://98.70.245.87/api/hr/employees/${employeeId}`, {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    uan: "123456789012",
    esiNo: "123456789012345",
    panNumber: "ABCDE1234Y",
    bankAccount: {
      account_number: "1234567890123456",
      ifsc_code: "HDFC0001234",
      bank_name: "HDFC Bank",
      branch_name: "Mumbai Branch",
      account_type: "Savings"
    }
  })
});
const statutoryData = await statutoryResponse.json();
console.log('Statutory Info Result:', statutoryData);
```

### **Step 4: Assign Role**

```javascript
const roleResponse = await fetch(`https://98.70.245.87/api/hr/employees/${employeeId}/assign-role`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    roleName: "employee"
  })
});
const roleData = await roleResponse.json();
console.log('Assign Role Result:', roleData);
```

### **Step 5: Update Status**

```javascript
const statusResponse = await fetch(`https://98.70.245.87/api/hr/employees/${employeeId}/status`, {
  method: 'PATCH',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    status: "ACTIVE"
  })
});
const statusData = await statusResponse.json();
console.log('Update Status Result:', statusData);
```

---

## ✅ Verification Steps

### **1. Verify Employee Created**

```bash
curl -X GET "https://98.70.245.87/api/hr/employees/EMP-2026-1767275468852" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### **2. Verify Employee in List**

```bash
curl -X GET "https://98.70.245.87/api/hr/employees?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### **3. Test Login**

```bash
curl -X POST "https://98.70.245.87/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "yuvraj.1767275468852@example.com",
    "password": "Yuvraj@123"
  }'
```

---

## 🐛 Troubleshooting

### **Issue: 401 Unauthorized**
- **Solution:** Get authentication token first
- **Command:** Use mock login endpoint or login via UI

### **Issue: 404 Not Found**
- **Solution:** Check if endpoint path is correct
- **Note:** Some onboarding endpoints may not exist (Steps 2, 3, 5)

### **Issue: 400 Bad Request**
- **Solution:** Check request body format
- **Note:** Ensure all required fields are present

### **Issue: 500 Internal Server Error**
- **Solution:** Check backend logs
- **Note:** May indicate backend issue

---

## 📊 Expected Response Format

### **Success Response:**
```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "employeeId": "EMP-2026-1767275468852",
    "firstName": "Yuvraj",
    "lastName": "Singh",
    "email": "yuvraj.1767275468852@example.com",
    "status": "ACTIVE"
  },
  "message": "Employee created successfully"
}
```

### **Error Response:**
```json
{
  "success": false,
  "error": "Error message here",
  "message": "Detailed error message"
}
```

---

## 📝 Notes

1. **Endpoint Variations:**
   - Some onboarding endpoints (Steps 2, 3, 5) may not exist
   - Use alternative endpoints if primary fails
   - Check backend API documentation for exact endpoints

2. **Field Transformations:**
   - `designation` → `jobTitle` (automatic in frontend)
   - `esi_number` → `esiNo` (camelCase)
   - `pan_number` → `panNumber` (camelCase)
   - `bank_account` → `bankAccount` (camelCase)

3. **Authentication:**
   - All endpoints require Bearer token
   - Token obtained via login endpoint
   - Token stored in `localStorage` in frontend

4. **Employee ID Format:**
   - Format: `EMP-{YEAR}-{TIMESTAMP}`
   - Example: `EMP-2026-1767275468852`
   - Must be unique

---

**Last Updated:** 2026-01-21  
**Backend URL:** `https://98.70.245.87/api`  
**Test Script:** `test-employee-onboarding-live-backend.js`


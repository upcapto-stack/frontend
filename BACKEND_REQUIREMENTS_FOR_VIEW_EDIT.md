# Backend Requirements - Employee View & Edit Pages

## Overview
Frontend view aur edit pages ke liye backend me ye changes chahiye.

---

## 🎯 Critical: GET Endpoint Fix

### Current Problem:
Backend currently returns incomplete data from GET `/api/hr/employees/{id}`:
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "employeeId": "EMP-001",
  "department": "IT",
  "status": "active"
}
```

### Required: Complete Response
Backend ko **ALL fields** return karne honge:

```json
{
  "success": true,
  "data": {
    // ✅ Basic Info (Already Working)
    "id": "695d5d2408b9d3a029937ca1",
    "employeeId": "EMP-2026-001",
    "code": "EMP-2026-001",
    "firstName": "John",
    "lastName": "Doe",
    "fullName": "John Doe",
    "email": "john.doe@company.com",
    "phone": "9876543210",
    "avatar": "/avatars/john.jpg",
    
    // ❌ MISSING - Add These Fields
    "department": "IT",
    "designation": "Software Engineer",
    "jobTitle": "Software Engineer",
    "roleFamily": "Engineering",
    "status": "active",
    "doj": "2026-01-15T00:00:00.000Z",
    "dob": "1995-05-15T00:00:00.000Z",
    
    // ❌ MISSING - Work Location
    "workLocation": {
      "storeId": "store_123",
      "storeName": "Mumbai Store",
      "city": "Mumbai",
      "state": "Maharashtra",
      "pincode": "400001"
    },
    
    // ❌ MISSING - Current Address
    "currentAddress": {
      "lines": ["123 Main Street", "Apartment 4B"],
      "city": "Mumbai",
      "state": "Maharashtra",
      "pincode": "400001",
      "country": "India"
    },
    
    // ❌ MISSING - Manager Details
    "reportingManager": "manager_user_id_456",
    "reportingManagerName": "Manager Name",
    
    // ❌ MISSING - Salary
    "salary": "50000",
    
    // ❌ MISSING - Emergency Contact
    "emergencyContact": {
      "name": "Jane Doe",
      "relationship": "Spouse",
      "phone": "9876543211"
    },
    
    // ❌ MISSING - Statutory Info
    "uan": "123456789012",
    "esiNo": "123456789012345",
    "aadharMasked": "XXXX XXXX 9012",
    "panNumber": "ABCDE1234F",
    "bankAccount": {
      "accountNumber": "1234567890",
      "ifscCode": "HDFC0000123",
      "bankName": "HDFC Bank",
      "branchName": "Mumbai Main Branch",
      "accountType": "Savings"
    },
    
    // ❌ MISSING - Documents
    "documents": [
      {
        "type": "aadhar",
        "url": "/uploads/documents/aadhar_123.pdf",
        "uploaded_at": "2026-01-15T10:30:00Z"
      }
    ],
    
    // Timestamps
    "createdAt": "2026-01-15T10:00:00Z",
    "updatedAt": "2026-01-15T11:00:00Z"
  }
}
```

---

## 🔧 Data Model Changes

### 1. Employee Model/Schema me Add karein:

```javascript
// MongoDB Schema Example
const EmployeeSchema = new Schema({
  // Existing fields...
  employeeId: String,
  firstName: String,
  lastName: String,
  fullName: String,
  email: String,
  phone: String,
  department: String,
  
  // ✅ ADD THESE FIELDS
  designation: String,          // Job title/position
  jobTitle: String,              // Same as designation
  roleFamily: String,            // Role category
  doj: Date,                     // Date of joining
  dob: Date,                     // Date of birth
  status: {                      // IMPORTANT: lowercase only
    type: String,
    enum: ['active', 'inactive', 'on-leave', 'terminated'],
    default: 'active'
  },
  
  // Work Location (nested object)
  workLocation: {
    storeId: String,
    storeName: String,
    city: String,
    state: String,
    pincode: String
  },
  
  // Current Address (nested object)
  currentAddress: {
    lines: [String],             // Array of address lines
    city: String,
    state: String,
    pincode: String,
    country: String
  },
  
  // Manager Details
  reportingManager: String,      // Manager user ID
  reportingManagerName: String,  // Manager name (computed/joined)
  
  // Salary
  salary: String,                // Can be Number or String
  
  // Emergency Contact (nested object)
  emergencyContact: {
    name: String,
    relationship: String,
    phone: String
  },
  
  // Statutory Information
  uan: String,                   // 12 digits
  esiNo: String,                 // 15 digits (CRITICAL: esiNo, NOT esiNumber)
  aadharMasked: String,          // Masked aadhar
  panNumber: String,             // 10 characters
  bankAccount: {                 // Nested object (CRITICAL: bankAccount, NOT bank_account)
    accountNumber: String,
    ifscCode: String,            // 11 characters
    bankName: String,
    branchName: String,
    accountType: {
      type: String,
      enum: ['Savings', 'Current', 'Salary']
    }
  },
  
  // Documents (array)
  documents: [{
    type: String,
    url: String,
    uploaded_at: Date
  }]
})
```

---

## 📡 API Endpoints

### 1. GET `/api/hr/employees/{id}` - View Employee

**Purpose:** Employee detail page ke liye complete data return karein

**Changes Required:**
```javascript
// Current (Incomplete)
const employee = await Employee.findById(id).select('fullName email phone employeeId department status')

// ✅ Required (Complete)
const employee = await Employee.findById(id)
  .populate('reportingManager', 'fullName') // Manager name fetch करें
  .select('-password') // Only password hide करें, baaki sab return करें

// Manager name add करें
if (employee.reportingManager) {
  employee.reportingManagerName = employee.reportingManager.fullName
}

// Response format
res.json({
  success: true,
  data: employee
})
```

**Response must include ALL fields listed in "Complete Response" section above.**

---

### 2. PUT `/api/hr/employees/{id}` - Update Employee

**Purpose:** Edit page se updates save karein

**Request Body Frontend Bhejega:**
```json
{
  "fullName": "John Doe",
  "email": "john.doe@company.com",
  "phone": "9876543210",
  "department": "IT",
  "designation": "Software Engineer",
  "status": "active",
  "doj": "2026-01-15",
  "reportingManager": "manager_id_123",
  "salary": "50000",
  "workLocation": {
    "storeName": "Mumbai Store"
  },
  "currentAddress": {
    "lines": "123 Main Street, Apartment 4B"
  },
  "emergencyContact": {
    "name": "Jane Doe",
    "relationship": "Spouse",
    "phone": "9876543211"
  }
}
```

**Backend Implementation:**
```javascript
router.put('/api/hr/employees/:id', async (req, res) => {
  try {
    const { id } = req.params
    const updateData = req.body
    
    // ✅ Status validation (MUST be lowercase)
    if (updateData.status) {
      const validStatuses = ['active', 'inactive', 'on-leave', 'terminated']
      if (!validStatuses.includes(updateData.status)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid status',
          message: `Status must be one of: ${validStatuses.join(', ')}`
        })
      }
    }
    
    // Update employee
    const employee = await Employee.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    )
    
    if (!employee) {
      return res.status(404).json({
        success: false,
        error: 'Employee not found'
      })
    }
    
    res.json({
      success: true,
      message: 'Employee updated successfully',
      data: employee
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
})
```

---

## ⚠️ Critical Requirements

### 1. Field Names (Case Sensitivity)
```
✅ CORRECT           ❌ WRONG
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
employeeId          employee_id
fullName            full_name
firstName           first_name
lastName            last_name
designation         Designation
jobTitle            job_title
roleFamily          role_family
doj                 joining_date
dob                 date_of_birth
workLocation        work_location
currentAddress      current_address
reportingManager    reporting_manager
emergencyContact    emergency_contact
esiNo              esiNumber or esi_number
panNumber          pan_number
bankAccount        bank_account
accountNumber      account_number
ifscCode           ifsc_code
bankName           bank_name
branchName         branch_name
accountType        account_type
```

### 2. Status Values (MUST be lowercase)
```
✅ CORRECT           ❌ WRONG
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
'active'            'ACTIVE' or 'Active'
'inactive'          'INACTIVE' or 'Inactive'
'on-leave'          'ON_LEAVE' or 'On Leave'
'terminated'        'TERMINATED' or 'Terminated'
```

### 3. Date Format
```javascript
// Dates should be ISO 8601 strings
"doj": "2026-01-15T00:00:00.000Z"  // ✅ Correct
"doj": "2026-01-15"                 // ✅ Also acceptable
"doj": "15/01/2026"                 // ❌ Wrong
```

### 4. Nested Objects
```javascript
// currentAddress MUST have 'lines' as array
"currentAddress": {
  "lines": ["123 Main St", "Apt 4B"],  // ✅ Correct
  "street": "123 Main St"               // ❌ Wrong
}

// bankAccount MUST be camelCase
"bankAccount": {                        // ✅ Correct
  "accountNumber": "123"
}
"bank_account": {                       // ❌ Wrong
  "account_number": "123"
}
```

---

## ✅ Testing Checklist

Backend developer ko verify karna hai:

### GET `/api/hr/employees/{id}`
- [ ] Returns all basic fields (fullName, email, phone, employeeId)
- [ ] Returns work details (department, designation, status, doj)
- [ ] Returns workLocation with nested object
- [ ] Returns currentAddress with lines array
- [ ] Returns reportingManager and reportingManagerName
- [ ] Returns salary
- [ ] Returns emergencyContact object
- [ ] Returns statutory info (uan, esiNo, panNumber, bankAccount)
- [ ] Returns documents array
- [ ] Status is lowercase
- [ ] All field names are camelCase
- [ ] Dates are ISO 8601 format

### PUT `/api/hr/employees/{id}`
- [ ] Accepts all fields from request body
- [ ] Validates status is lowercase
- [ ] Updates workLocation nested object
- [ ] Updates currentAddress with lines
- [ ] Updates emergencyContact object
- [ ] Updates bankAccount nested object
- [ ] Returns updated employee data
- [ ] Proper error handling for invalid data

---

## 🎯 Summary

**Backend Developer को ye 3 cheezein karni hain:**

1. **Data Model Update:**
   - Employee schema me missing fields add karein
   - Field names exactly camelCase me rakhen
   - Status enum lowercase me set karein

2. **GET Endpoint Fix:**
   - `/api/hr/employees/{id}` se ALL fields return karein
   - Manager name populate karein
   - Complete response structure follow karein

3. **PUT Endpoint Fix:**
   - `/api/hr/employees/{id}` me all fields accept karein
   - Status validation add karein (lowercase only)
   - Nested objects properly update karein

**Ye document backend developer ko de do - sab kuch documented hai!** 📋

# Employee Onboarding API Documentation

## Overview
Complete API specification for employee onboarding process with **EXACT** field names from codebase.

**Source:** `packages/hrms-mfe/lib/services/onboarding-api.ts`

---

## 🔹 Step 1: Basic Information (Register User Account)

### POST `/api/auth/register`
Creates user account for the employee.

**Frontend Function:** `registerEmployee()` (Line 142)

**Request Body:**
```json
{
  "employee_id": "EMP-2026-001",
  "name": "John Doe",
  "email": "john.doe@company.com",
  "phone": "9876543210",
  "password": "TempPassword123!",
  "role": "employee",
  "department": "IT",
  "designation": "Software Engineer",
  "joining_date": "2026-01-15",
  "date_of_birth": "1995-05-15",
  "stores": ["store_id_123"],
  "reporting_manager": "manager_user_id_456",
  "address": {
    "street": "123 Main Street, Apartment 4B",
    "city": "Mumbai",
    "state": "Maharashtra",
    "country": "India",
    "pincode": "400001"
  },
  "emergency_contact": {
    "name": "Jane Doe",
    "relationship": "Spouse",
    "phone": "9876543211"
  }
}
```

**Field Details:**
- `employee_id`: String (snake_case, uppercase recommended)
- `name`: String (full name, not firstName/lastName)
- `email`: String (lowercase, trimmed)
- `phone`: String (10 digits, starts with 6-9)
- `password`: String (min 8 characters, default: "TempPassword123!")
- `role`: String (lowercase, one of: "superadmin", "admin", "hr", "manager", "employee")
- `department`: String (required, non-empty)
- `designation`: String (required, non-empty)
- `joining_date`: String (required, ISO 8601 format: "YYYY-MM-DD")
- `date_of_birth`: String (optional, ISO 8601 format)
- `stores`: Array of strings (optional, store IDs)
- `reporting_manager`: String (optional, manager user ID)
- `address`: Object (optional)
  - `street`: String (combined address_line_1 and address_line_2)
  - `city`: String
  - `state`: String
  - `country`: String (default: "India")
  - `pincode`: String (6 digits)
- `emergency_contact`: Object (optional)
  - `name`: String
  - `relationship`: String (one of: "Father", "Mother", "Spouse", "Sibling", "Child", "Friend", "Other")
  - `phone`: String (10 digits)

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "userId": "695d5d2408b9d3a029937ca1",
    "email": "john.doe@company.com",
    "role": "employee"
  }
}
```

---

## 🔹 Step 2: Work Details (Create Employee Record)

### POST `/api/hr/employees`
Creates employee record with work details.

**Frontend Function:** `createEmployee()` (Line 296)

**Request Body:**
```json
{
  "employeeId": "EMP-2026-001",
  "code": "EMP-2026-001",
  "firstName": "John",
  "lastName": "Doe",
  "fullName": "John Doe",
  "email": "john.doe@company.com",
  "phone": "9876543210",
  "department": "IT",
  "jobTitle": "Software Engineer",
  "designation": "Software Engineer",
  "roleFamily": "Engineering",
  "grade_band": "L3",
  "doj": "2026-01-15T00:00:00.000Z",
  "dob": "1995-05-15T00:00:00.000Z",
  "currentAddress": {
    "lines": ["123 Main Street, Apartment 4B"],
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001"
  },
  "workLocation": {
    "storeId": "store_id_123",
    "storeName": "Mumbai Store",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001"
  },
  "reportingManager": "Manager Name or ID",
  "status": "active"
}
```

**Field Details:**
- `employeeId`: String (camelCase, same as code)
- `code`: String (camelCase, same as employeeId)
- `firstName`: String (camelCase, extracted from name)
- `lastName`: String (camelCase, extracted from name or defaults to firstName)
- `fullName`: String (camelCase, complete name)
- `email`: String (lowercase)
- `phone`: String
- `department`: String
- `jobTitle`: String (camelCase, transformed from designation)
- `designation`: String (also sent separately)
- `roleFamily`: String (camelCase, transformed from role_family)
- `grade_band`: String (snake_case)
- `doj`: String (camelCase, ISO 8601 date format, transformed from joining_date)
- `dob`: String (camelCase, ISO 8601 date format, transformed from date_of_birth)
- `currentAddress`: Object (camelCase)
  - `lines`: Array of strings (address lines)
  - `city`: String
  - `state`: String
  - `pincode`: String
- `workLocation`: Object (camelCase, optional)
  - `storeId`: String (camelCase)
  - `storeName`: String (camelCase)
  - `city`: String
  - `state`: String
  - `pincode`: String
- `reportingManager`: String (camelCase, manager name or ID)
- `status`: String (lowercase: "active", "inactive", "on-leave", "terminated")

**Response:**
```json
{
  "success": true,
  "message": "Employee created successfully",
  "data": {
    "id": "employee_id_789",
    "employeeId": "EMP-2026-001",
    "fullName": "John Doe",
    "department": "IT",
    "jobTitle": "Software Engineer"
  }
}
```

---

## 🔹 Step 3: Statutory Information

### PUT `/api/hr/employees/{employee_id}`
Updates employee statutory details.

**Frontend Function:** `updateStatutoryInfo()` (Line 489)

**Request Body:**
```json
{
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
  "previousEmployment": {
    "has_previous_employment": true,
    "employer_name": "Previous Company Ltd",
    "from_date": "2020-01-01",
    "to_date": "2025-12-31",
    "form_16_available": true
  }
}
```

**Field Details:**
- `uan`: String (12 digits, optional)
- `esiNo`: String (camelCase, 15 digits, NOT esi_number or esiNumber)
- `aadharMasked`: String (camelCase, masked aadhar)
- `panNumber`: String (camelCase, 10 characters, NOT pan_number)
- `bankAccount`: Object (camelCase, NOT bank_account)
  - `accountNumber`: String (camelCase)
  - `ifscCode`: String (camelCase, 11 characters)
  - `bankName`: String (camelCase)
  - `branchName`: String (camelCase, optional)
  - `accountType`: String (camelCase, one of: "Savings", "Current", "Salary")
- `previousEmployment`: Object (camelCase)
  - `has_previous_employment`: Boolean (snake_case)
  - `employer_name`: String (snake_case, optional)
  - `from_date`: String (snake_case, ISO 8601, optional)
  - `to_date`: String (snake_case, ISO 8601, optional)
  - `form_16_available`: Boolean (snake_case, optional)

**Response:**
```json
{
  "success": true,
  "message": "Statutory information updated successfully"
}
```

---

## 🔹 Step 4: Document Upload

### POST `/api/documents/upload`
Uploads employee documents.

**Frontend Function:** `uploadDocument()` (Line 550)

**Request Body (multipart/form-data):**
```
employee_id: "EMP-2026-001" (snake_case)
document_type: "aadhar" (snake_case)
file: [File]
category: "IDENTITY" (UPPERCASE: IDENTITY, EDUCATION, EXPERIENCE, STATUTORY, OTHER)
compliance_required: "true" (snake_case, boolean as string)
```

**Field Details:**
- `employee_id`: String (snake_case)
- `document_type`: String (snake_case, e.g., "aadhar", "pan", "bank_statement")
- `file`: File object
- `category`: String (UPPERCASE enum)
- `compliance_required`: String (snake_case, boolean converted to string)

**Response:**
```json
{
  "success": true,
  "message": "Documents uploaded successfully",
  "data": {
    "uploaded": [
      {
        "document_type": "aadhar",
        "file_url": "/uploads/documents/aadhar_123.pdf"
      }
    ]
  }
}
```

---

## 🔹 Step 5: Status Update

### PATCH `/api/hr/employees/{employee_id}/status`
Updates employee status after onboarding completion.

**Frontend Function:** `updateEmployeeStatus()` (Line 712)

**Request Body:**
```json
{
  "status": "active"
}
```

**Field Details:**
- `status`: String (lowercase: "active", "inactive", "on-leave", "terminated")

**Response:**
```json
{
  "success": true,
  "message": "Employee status updated successfully"
}
```

---

## 📊 Complete Employee GET Response

### GET `/api/hr/employees/{employee_id}`
Returns complete employee details with all onboarding data.

**Expected Response Structure:**
```json
{
  "success": true,
  "data": {
    "id": "695d5d2408b9d3a029937ca1",
    "employeeId": "EMP-2026-001",
    "code": "EMP-2026-001",
    "firstName": "John",
    "lastName": "Doe",
    "fullName": "John Doe",
    "email": "john.doe@company.com",
    "phone": "9876543210",
    
    "department": "IT",
    "jobTitle": "Software Engineer",
    "designation": "Software Engineer",
    "roleFamily": "Engineering",
    "doj": "2026-01-15T00:00:00.000Z",
    "dob": "1995-05-15T00:00:00.000Z",
    "status": "active",
    
    "workLocation": {
      "storeId": "store_id_123",
      "storeName": "Mumbai Store",
      "city": "Mumbai",
      "state": "Maharashtra",
      "pincode": "400001"
    },
    
    "reportingManager": "manager_user_id_456",
    "reportingManagerName": "Manager Name",
    
    "currentAddress": {
      "lines": ["123 Main Street", "Apartment 4B"],
      "city": "Mumbai",
      "state": "Maharashtra",
      "pincode": "400001",
      "country": "India"
    },
    
    "emergencyContact": {
      "name": "Jane Doe",
      "relationship": "Spouse",
      "phone": "9876543211"
    },
    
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
    
    "documents": [
      {
        "type": "aadhar",
        "url": "/uploads/documents/aadhar_123.pdf",
        "uploaded_at": "2026-01-15T10:30:00Z"
      }
    ],
    
    "avatar": "/avatars/EMP-2026-001.jpg",
    "createdAt": "2026-01-15T10:00:00Z",
    "updatedAt": "2026-01-15T11:00:00Z"
  }
}
```

---

## 🔴 Critical Field Name Mappings

### Frontend → Backend Transformations

**Step 1 (Register):**
```
employee_id → employee_id (snake_case)
name → name (single field)
joining_date → joining_date (snake_case)
date_of_birth → date_of_birth (snake_case)
current_address → address (object)
emergency_contact → emergency_contact (snake_case)
reporting_manager → reporting_manager (snake_case)
```

**Step 2 (Create Employee):**
```
employee_id → employeeId (camelCase)
name → firstName + lastName + fullName (camelCase)
designation → jobTitle (camelCase) + designation
role_family → roleFamily (camelCase)
joining_date → doj (camelCase, ISO date)
date_of_birth → dob (camelCase, ISO date)
current_address → currentAddress (camelCase, with lines array)
store_id → workLocation.storeId (camelCase)
reporting_manager → reportingManager (camelCase)
employee_status → status (lowercase)
```

**Step 3 (Statutory):**
```
esi_number → esiNo (camelCase, NOT esiNumber)
pan_number → panNumber (camelCase)
bank_account → bankAccount (camelCase)
  account_number → accountNumber (camelCase)
  ifsc_code → ifscCode (camelCase)
  bank_name → bankName (camelCase)
  branch_name → branchName (camelCase)
  account_type → accountType (camelCase)
```

**Step 4 (Documents):**
```
employee_id → employee_id (snake_case)
document_type → document_type (snake_case)
compliance_required → compliance_required (snake_case)
```

---

## 📝 Validation Rules

1. **Phone:** 10 digits starting with 6-9 OR 12 digits starting with 91
2. **ESI Number:** 15 digits
3. **IFSC Code:** 11 characters (4 letters + 7 digits)
4. **PAN Number:** 10 characters (ABCDE1234F format)
5. **Aadhar:** 12 digits (formatted with spaces: XXXX XXXX XXXX)
6. **Password:** Minimum 8 characters
7. **Status:** Lowercase only ("active", "inactive", "on-leave", "terminated")
8. **Role:** Lowercase only ("superadmin", "admin", "hr", "manager", "employee")
9. **Category:** Uppercase only ("IDENTITY", "EDUCATION", "EXPERIENCE", "STATUTORY", "OTHER")
10. **Date Format:** ISO 8601 (YYYY-MM-DD or YYYY-MM-DDTHH:mm:ss.sssZ)

---

## 🎯 Backend Implementation Checklist

### 1. Data Model Updates
- [ ] Add `emergencyContact` field (camelCase) with { name, relationship, phone }
- [ ] Support both `jobTitle` (camelCase) and `designation` fields
- [ ] Accept `doj` (camelCase) as ISO date string
- [ ] Accept `dob` (camelCase) as ISO date string
- [ ] Support `currentAddress` (camelCase) with `lines` array
- [ ] Support `workLocation` (camelCase) with nested store details
- [ ] Accept `esiNo` (camelCase, NOT esiNumber)
- [ ] Accept `panNumber` (camelCase)
- [ ] Accept `bankAccount` (camelCase) with nested camelCase fields
- [ ] Accept lowercase `status` values only

### 2. API Endpoints
- [ ] POST `/api/auth/register` - Accept all Step 1 fields (snake_case for most)
- [ ] POST `/api/hr/employees` - Accept all Step 2 fields (camelCase for most)
- [ ] PUT `/api/hr/employees/{id}` - Accept statutory fields (camelCase)
- [ ] POST `/api/documents/upload` - Accept multipart/form-data (snake_case)
- [ ] PATCH `/api/hr/employees/{id}/status` - Accept status update (lowercase)
- [ ] GET `/api/hr/employees/{id}` - Return complete employee data (camelCase)

### 3. Response Requirements
- [ ] GET `/api/hr/employees/{id}` must return ALL fields:
  - Basic: employeeId, code, firstName, lastName, fullName, email, phone
  - Work: department, jobTitle, designation, roleFamily, doj, status
  - Location: workLocation { storeId, storeName, city, state, pincode }
  - Manager: reportingManager, reportingManagerName
  - Address: currentAddress { lines, city, state, pincode, country }
  - Emergency: emergencyContact { name, relationship, phone }
  - Statutory: uan, esiNo, panNumber, aadharMasked, bankAccount
  - Documents: documents array with { type, url, uploaded_at }

---

## ⚠️ Common Mistakes to Avoid

1. ❌ Using `esi_number` or `esiNumber` → ✅ Use `esiNo`
2. ❌ Using `pan_number` → ✅ Use `panNumber`
3. ❌ Using `bank_account` → ✅ Use `bankAccount`
4. ❌ Using `joining_date` in Step 2 → ✅ Use `doj` (ISO date)
5. ❌ Using `date_of_birth` in Step 2 → ✅ Use `dob` (ISO date)
6. ❌ Using uppercase status like "ACTIVE" → ✅ Use lowercase "active"
7. ❌ Using address with `street` field → ✅ Use `lines` array in Step 2
8. ❌ Mixing snake_case and camelCase → ✅ Follow exact mapping above

---

## 🔧 Frontend Status

✅ **Frontend is 100% complete and production-ready**
✅ All API calls implemented in `packages/hrms-mfe/lib/services/onboarding-api.ts`
✅ Field transformations handled by `transformOnboardingData` from `@etelios/shared/utils`
✅ Emergency contact field added to Step 1
✅ All validation rules implemented
✅ Error handling for all API calls
✅ Proper logging for debugging

**Backend Developer:** Follow this documentation EXACTLY - all field names, case styles, and data structures are verified from the actual frontend codebase! 🎯

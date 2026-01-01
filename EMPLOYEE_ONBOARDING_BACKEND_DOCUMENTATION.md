# Employee Onboarding - Complete Backend API Documentation

## 📋 Table of Contents
1. [Overview](#overview)
2. [Complete Flow Diagram](#complete-flow-diagram)
3. [Step-by-Step API Calls](#step-by-step-api-calls)
4. [Field Mappings (Frontend → Backend)](#field-mappings-frontend--backend)
5. [Request/Response Formats](#requestresponse-formats)
6. [Data Transformations](#data-transformations)
7. [Error Handling](#error-handling)
8. [Field Names Reference](#field-names-reference)

---

## Overview

Employee onboarding is a **5-step process** that creates a complete employee record in the system. The frontend collects data across multiple steps and then executes all API calls sequentially in Step 5 (Review & Submit).

### Key Points:
- **Frontend collects data** in Steps 1-4
- **All API calls execute** in Step 5 (sequential order)
- **Field names are transformed** from frontend format to backend format
- **Documents are optional** (backend won't fail if not uploaded)
- **System account creation** is optional (based on user choice)

---

## Complete Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    EMPLOYEE ONBOARDING FLOW                      │
└─────────────────────────────────────────────────────────────────┘

STEP 1: Basic Information (Frontend Only - Data Collection)
├─ Collects: name, email, phone, DOB, address, employee_id
└─ Saves to: localStorage (draft)

STEP 2: Work Details (Frontend Only - Data Collection)
├─ Collects: designation, department, store, joining_date, etc.
└─ Saves to: localStorage (draft)

STEP 3: Statutory Information (Frontend Only - Data Collection)
├─ Collects: UAN, ESI, PAN, Bank details, etc.
└─ Saves to: localStorage (draft)

STEP 4: Document Upload (Frontend Only - Data Collection)
├─ Collects: Documents (Aadhar, PAN, Bank, etc.)
└─ Saves to: localStorage (draft)

STEP 5: Review & Submit (ALL API CALLS EXECUTE HERE)
│
├─→ API CALL 1: POST /api/auth/register
│   └─ Creates system account (if create_system_account = true)
│
├─→ API CALL 2: POST /api/hr/employees
│   └─ Creates employee record with all work details
│
├─→ API CALL 3: PUT /api/hr/employees/{employeeId}
│   └─ Updates statutory information (UAN, ESI, PAN, Bank)
│
├─→ API CALL 4: POST /api/documents/upload (Multiple calls - one per document)
│   └─ Uploads documents (optional - won't fail if skipped)
│
├─→ API CALL 5: POST /api/hr/employees/{employeeId}/assign-role
│   └─ Assigns role (if create_system_account = true)
│
└─→ API CALL 6: PATCH /api/hr/employees/{employeeId}/status
    └─ Updates employee status to 'ACTIVE'
```

---

## Step-by-Step API Calls

### **API CALL 1: Employee Registration (System Account Creation)**

**Condition:** Only if `systemAccess.create_system_account = true`

#### Endpoint Details
- **Method:** `POST`
- **Frontend Route:** `/api/auth/register`
- **Backend Route:** `{BACKEND_API_URL}/api/auth/register`
- **Purpose:** Creates system login account for employee

#### Request Format
```json
{
  "employee_id": "EMP-2025-728971",
  "name": "John Doe",
  "email": "john.doe@example.com",
  "phone": "+91-9876543210",
  "password": "TempPassword123!",
  "role": "employee",
  "department": "",
  "jobTitle": "",
  "joining_date": "",
  "stores": [],
  "reporting_manager": "",
  "date_of_birth": "1990-01-15",
  "address": {
    "address_line_1": "123 Main Street",
    "address_line_2": "Apt 4B",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001",
    "country": "India"
  }
}
```

#### Field Mappings
| Frontend Field | Backend Field | Notes |
|--------------|---------------|-------|
| `employee_id` | `employee_id` | Auto-generated: `EMP-{YEAR}-{TIMESTAMP}` |
| `name` | `name` | Full name |
| `email` | `email` | Must be unique |
| `phone` | `phone` | Format: `+91-XXXXXXXXXX` |
| `password` | `password` | Default: `TempPassword123!` |
| `role` | `role` | Default: `"employee"` |
| `date_of_birth` | `date_of_birth` | Format: `YYYY-MM-DD` |
| `current_address` | `address` | Object with address fields |

#### Response Format (Success)
```json
{
  "success": true,
  "data": {
    "employeeId": "EMP-2025-728971",
    "email": "john.doe@example.com",
    "message": "Employee registered successfully"
  },
  "message": "Registration successful"
}
```

#### Response Format (Error)
```json
{
  "success": false,
  "error": "Email already exists",
  "message": "Registration failed: Email already exists"
}
```

---

### **API CALL 2: Create Employee Record**

**Condition:** Always executed (if basic_info and work_details exist)

#### Endpoint Details
- **Method:** `POST`
- **Frontend Route:** `/api/hr/employees`
- **Backend Route:** `{BACKEND_API_URL}/api/hr/employees`
- **Purpose:** Creates complete employee record with work details

#### Request Format
```json
{
  "fullName": "John Doe",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "phone": "+91-9876543210",
  "jobTitle": "Sales Executive",
  "department": "Sales",
  "employeeId": "EMP-2025-728971",
  "doj": "2025-01-15",
  "reportingManager": "Manager Name or Manager ID",
  "workLocation": {
    "storeId": "store-123",
    "storeName": "Mumbai Store",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001"
  },
  "currentAddress": {
    "lines": "123 Main Street, Apt 4B",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001",
    "country": "India"
  },
  "status": "ACTIVE"
}
```

#### Field Mappings (CRITICAL TRANSFORMATIONS)
| Frontend Field | Backend Field | Transformation |
|--------------|---------------|----------------|
| `designation` | `jobTitle` | **CRITICAL:** Frontend uses `designation`, backend expects `jobTitle` |
| `name` | `fullName` | Split into `firstName` and `lastName` |
| `joining_date` | `doj` | Date format: `YYYY-MM-DD` |
| `reporting_manager_name` or `reporting_manager_id` | `reportingManager` | Can be name or ID |
| `work_location_city` | `workLocation.city` | Nested object |
| `work_location_state` | `workLocation.state` | Nested object |
| `work_location_pincode` | `workLocation.pincode` | Nested object |
| `store_id` | `workLocation.storeId` | Nested object |
| `current_address` | `currentAddress` | Object transformation |
| `employee_status` | `status` | Values: `ACTIVE`, `INACTIVE`, `ON_LEAVE`, `TERMINATED` |

#### Response Format (Success)
```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "employeeId": "EMP-2025-728971",
    "fullName": "John Doe",
    "email": "john.doe@example.com",
    "department": "Sales",
    "jobTitle": "Sales Executive",
    "status": "ACTIVE"
  },
  "message": "Employee created successfully"
}
```

#### Response Format (Error)
```json
{
  "success": false,
  "error": "Employee with this email already exists",
  "message": "Employee creation failed"
}
```

---

### **API CALL 3: Update Statutory Information**

**Condition:** Only if `statutoryInfo` exists

#### Endpoint Details
- **Method:** `PUT`
- **Frontend Route:** `/api/hr/employees/{employeeId}`
- **Backend Route:** `{BACKEND_API_URL}/api/hr/employees/{employeeId}`
- **Purpose:** Updates UAN, ESI, PAN, Bank account details

#### Request Format
```json
{
  "uan": "123456789012",
  "esiNo": "1234567890123456",
  "aadharMasked": "XXXX XXXX 1234",
  "panNumber": "ABCDE1234F",
  "bankAccount": {
    "account_number": "1234567890123456",
    "ifsc_code": "HDFC0001234",
    "bank_name": "HDFC Bank",
    "branch_name": "Mumbai Branch",
    "account_type": "Savings"
  },
  "previousEmployment": {
    "has_previous_employment": true,
    "employer_name": "Previous Company",
    "from_date": "2020-01-01",
    "to_date": "2024-12-31",
    "form_16_available": true
  }
}
```

#### Field Mappings (CRITICAL TRANSFORMATIONS)
| Frontend Field | Backend Field | Transformation |
|--------------|---------------|----------------|
| `esi_number` | `esiNo` | **CRITICAL:** Frontend uses `esi_number`, backend expects `esiNo` (camelCase) |
| `pan_number` | `panNumber` | **CRITICAL:** Frontend uses `pan_number`, backend expects `panNumber` (camelCase) |
| `bank_account` | `bankAccount` | **CRITICAL:** Frontend uses `bank_account`, backend expects `bankAccount` (camelCase) |
| `aadhar_masked` | `aadharMasked` | Frontend uses `aadhar_masked`, backend expects `aadharMasked` |
| `previous_employment` | `previousEmployment` | Frontend uses `previous_employment`, backend expects `previousEmployment` |

#### Response Format (Success)
```json
{
  "success": true,
  "data": {
    "employeeId": "EMP-2025-728971",
    "uan": "123456789012",
    "esiNo": "1234567890123456",
    "panNumber": "ABCDE1234F"
  },
  "message": "Statutory information updated successfully"
}
```

#### Response Format (Error)
```json
{
  "success": false,
  "error": "Invalid PAN number format",
  "message": "Statutory info update failed"
}
```

---

### **API CALL 4: Upload Documents**

**Condition:** Only if documents exist and have files (OPTIONAL - won't fail if skipped)

#### Endpoint Details
- **Method:** `POST`
- **Frontend Route:** `/api/documents/upload`
- **Backend Route:** `{BACKEND_API_URL}/api/documents/upload`
- **Purpose:** Uploads employee documents (Aadhar, PAN, Bank, etc.)
- **Note:** Multiple calls (one per document)

#### Request Format (FormData - NOT JSON)
```
Content-Type: multipart/form-data

FormData:
- employee_id: "EMP-2025-728971"
- document_type: "Aadhar Card"
- file: <File object>
- category: "IDENTITY"
- compliance_required: "true"
```

#### Field Mappings
| Frontend Field | Backend Field | Notes |
|--------------|---------------|-------|
| `employee_id` | `employee_id` | Employee ID |
| `document_type` | `document_type` | Document type name |
| `file` | `file` | File object (PDF, JPG, PNG) |
| `category` | `category` | Values: `IDENTITY`, `EDUCATION`, `EXPERIENCE`, `STATUTORY`, `OTHER` |
| `compliance_required` | `compliance_required` | Boolean as string: `"true"` or `"false"` |

#### Document Types (Frontend)
- `Aadhar Card` (category: `IDENTITY`, required: `true`)
- `PAN Card` (category: `IDENTITY`, required: `true`)
- `Bank Passbook/Statement` (category: `STATUTORY`, required: `true`)
- `Educational Certificates` (category: `EDUCATION`, required: `true`)
- `Experience Letters` (category: `EXPERIENCE`, required: `false`)
- `Passport Size Photo` (category: `IDENTITY`, required: `true`)
- `Passport` (category: `IDENTITY`, required: `false`)
- `Driving License` (category: `IDENTITY`, required: `false`)

#### Response Format (Success)
```json
{
  "success": true,
  "data": {
    "documentId": "doc-123",
    "documentType": "Aadhar Card",
    "fileName": "aadhar.pdf",
    "uploadDate": "2025-01-15T10:30:00Z"
  },
  "message": "Document uploaded successfully"
}
```

#### Response Format (Error)
```json
{
  "success": false,
  "error": "File size exceeds 5MB limit",
  "message": "Document upload failed"
}
```

---

### **API CALL 5: Assign Role**

**Condition:** Only if `systemAccess.create_system_account = true` and `systemAccess.role_name` exists

#### Endpoint Details
- **Method:** `POST`
- **Frontend Route:** `/api/hr/employees/{employeeId}/assign-role`
- **Backend Route:** `{BACKEND_API_URL}/api/hr/employees/{employeeId}/assign-role`
- **Purpose:** Assigns role to employee for system access

#### Request Format
```json
{
  "roleName": "employee"
}
```

#### Field Mappings
| Frontend Field | Backend Field | Notes |
|--------------|---------------|-------|
| `systemAccess.role_name` | `roleName` | Role name (e.g., `"employee"`, `"manager"`, `"admin"`) |

#### Response Format (Success)
```json
{
  "success": true,
  "data": {
    "employeeId": "EMP-2025-728971",
    "roleName": "employee",
    "assignedAt": "2025-01-15T10:30:00Z"
  },
  "message": "Role assigned successfully"
}
```

#### Response Format (Error)
```json
{
  "success": false,
  "error": "Invalid role name",
  "message": "Role assignment failed"
}
```

---

### **API CALL 6: Update Employee Status**

**Condition:** Always executed (final step)

#### Endpoint Details
- **Method:** `PATCH`
- **Frontend Route:** `/api/hr/employees/{employeeId}/status`
- **Backend Route:** `{BACKEND_API_URL}/api/hr/employees/{employeeId}/status`
- **Purpose:** Updates employee status to `ACTIVE`

#### Request Format
```json
{
  "status": "ACTIVE"
}
```

#### Field Mappings
| Frontend Field | Backend Field | Notes |
|--------------|---------------|-------|
| `"ACTIVE"` | `status` | Always set to `"ACTIVE"` on completion |

#### Response Format (Success)
```json
{
  "success": true,
  "data": {
    "employeeId": "EMP-2025-728971",
    "status": "ACTIVE",
    "updatedAt": "2025-01-15T10:30:00Z"
  },
  "message": "Employee status updated successfully"
}
```

#### Response Format (Error)
```json
{
  "success": false,
  "error": "Employee not found",
  "message": "Status update failed"
}
```

---

## Field Mappings (Frontend → Backend)

### **Step 1: Basic Information**

| Frontend Field | Backend Field | Type | Required | Notes |
|--------------|---------------|------|----------|-------|
| `employee_id` | `employee_id` | string | Yes | Auto-generated: `EMP-{YEAR}-{TIMESTAMP}` |
| `code` | - | string | No | Frontend-only field |
| `name` | `name` / `fullName` | string | Yes | Split into `firstName` and `lastName` |
| `father_name` | - | string | No | Frontend-only field |
| `date_of_birth` | `date_of_birth` | string (YYYY-MM-DD) | Yes | Date format |
| `email` | `email` | string | Yes | Must be unique |
| `phone` | `phone` | string | Yes | Format: `+91-XXXXXXXXXX` |
| `aadhar_number` | - | string | No | Used for masking in Step 3 |
| `current_address.address_line_1` | `address.address_line_1` | string | Yes | Address line 1 |
| `current_address.address_line_2` | `address.address_line_2` | string | No | Address line 2 |
| `current_address.city` | `address.city` | string | Yes | City name |
| `current_address.state` | `address.state` | string | Yes | State name |
| `current_address.pincode` | `address.pincode` | string | Yes | 6-digit pincode |
| `current_address.country` | `address.country` | string | No | Default: `"India"` |

### **Step 2: Work Details**

| Frontend Field | Backend Field | Type | Required | Notes |
|--------------|---------------|------|----------|-------|
| `designation` | `jobTitle` | string | Yes | **CRITICAL:** Frontend uses `designation`, backend expects `jobTitle` |
| `department` | `department` | string | Yes | Department name or ID |
| `role_family` | - | string | No | Frontend-only field |
| `grade_band` | - | string | No | Frontend-only field |
| `joining_date` | `doj` | string (YYYY-MM-DD) | Yes | Date of joining |
| `confirmation_date` | - | string | No | Frontend-only field |
| `store_id` | `workLocation.storeId` | string | Yes | Store ID |
| `work_location_city` | `workLocation.city` | string | Yes | Work location city |
| `work_location_state` | `workLocation.state` | string | Yes | Work location state |
| `work_location_pincode` | `workLocation.pincode` | string | Yes | Work location pincode |
| `reporting_manager_id` | `reportingManager` | string | No | Manager ID or name |
| `reporting_manager_name` | `reportingManager` | string | No | Manager name (if ID not available) |
| `employee_status` | `status` | string | Yes | Values: `ACTIVE`, `INACTIVE`, `ON_LEAVE`, `TERMINATED` |
| `category` | - | string | No | Frontend-only field |
| `base_salary` | - | number | No | Frontend-only field |
| `target_sales` | - | number | No | Frontend-only field |
| `pf_applicable` | - | boolean | No | Frontend-only field |
| `esic_applicable` | - | boolean | No | Frontend-only field |
| `pt_applicable` | - | boolean | No | Frontend-only field |
| `tds_applicable` | - | boolean | No | Frontend-only field |
| `pan_number` | - | string | No | Moved to Step 3 (statutory) |
| `tax_state` | - | string | No | Frontend-only field |
| `leave_entitlements` | - | object | No | Frontend-only field |
| `incentive_slabs` | - | array | No | Frontend-only field |

### **Step 3: Statutory Information**

| Frontend Field | Backend Field | Type | Required | Notes |
|--------------|---------------|------|----------|-------|
| `uan` | `uan` | string | No | UAN number (12 digits) |
| `esi_number` | `esiNo` | string | No | **CRITICAL:** Frontend uses `esi_number`, backend expects `esiNo` (camelCase) |
| `aadhar_masked` | `aadharMasked` | string | No | Masked Aadhar: `XXXX XXXX 1234` |
| `pan_number` | `panNumber` | string | No | **CRITICAL:** Frontend uses `pan_number`, backend expects `panNumber` (camelCase) |
| `bank_account.account_number` | `bankAccount.account_number` | string | No | Bank account number |
| `bank_account.ifsc_code` | `bankAccount.ifsc_code` | string | No | IFSC code |
| `bank_account.bank_name` | `bankAccount.bank_name` | string | No | Bank name |
| `bank_account.branch_name` | `bankAccount.branch_name` | string | No | Branch name |
| `bank_account.account_type` | `bankAccount.account_type` | string | No | Values: `Savings`, `Current`, `Salary` |
| `previous_employment.has_previous_employment` | `previousEmployment.has_previous_employment` | boolean | No | Boolean flag |
| `previous_employment.employer_name` | `previousEmployment.employer_name` | string | No | Previous employer name |
| `previous_employment.from_date` | `previousEmployment.from_date` | string | No | Start date (YYYY-MM-DD) |
| `previous_employment.to_date` | `previousEmployment.to_date` | string | No | End date (YYYY-MM-DD) |
| `previous_employment.form_16_available` | `previousEmployment.form_16_available` | boolean | No | Form 16 availability |
| `declaration.information_true` | - | boolean | No | Frontend-only field |
| `declaration.terms_accepted` | - | boolean | No | Frontend-only field |

### **Step 4: Documents**

| Frontend Field | Backend Field | Type | Required | Notes |
|--------------|---------------|------|----------|-------|
| `document_type` | `document_type` | string | No | Document type name |
| `file` | `file` | File | No | File object (PDF, JPG, PNG, max 5MB) |
| `category` | `category` | string | No | Values: `IDENTITY`, `EDUCATION`, `EXPERIENCE`, `STATUTORY`, `OTHER` |
| `compliance_required` | `compliance_required` | boolean (as string) | No | Boolean as string: `"true"` or `"false"` |

### **Step 5: System Access**

| Frontend Field | Backend Field | Type | Required | Notes |
|--------------|---------------|------|----------|-------|
| `create_system_account` | - | boolean | No | Frontend-only flag (determines if API CALL 1 and 5 execute) |
| `role_name` | `roleName` | string | No | Role name for `assign-role` API |
| `default_password` | `password` | string | No | Used in registration API |
| `password_options` | - | object | No | Frontend-only field |
| `notifications` | - | object | No | Frontend-only field |

---

## Data Transformations

### **Transformation 1: Name Splitting**
```javascript
// Frontend
name: "John Doe"

// Backend
fullName: "John Doe"
firstName: "John"
lastName: "Doe"
```

### **Transformation 2: Designation → JobTitle**
```javascript
// Frontend
designation: "Sales Executive"

// Backend
jobTitle: "Sales Executive"  // CRITICAL: Use jobTitle, not designation
```

### **Transformation 3: Work Location**
```javascript
// Frontend
store_id: "store-123"
work_location_city: "Mumbai"
work_location_state: "Maharashtra"
work_location_pincode: "400001"

// Backend
workLocation: {
  storeId: "store-123",
  storeName: "Mumbai Store",
  city: "Mumbai",
  state: "Maharashtra",
  pincode: "400001"
}
```

### **Transformation 4: Current Address**
```javascript
// Frontend
current_address: {
  address_line_1: "123 Main Street",
  address_line_2: "Apt 4B",
  city: "Mumbai",
  state: "Maharashtra",
  pincode: "400001",
  country: "India"
}

// Backend
currentAddress: {
  lines: "123 Main Street, Apt 4B",  // Combined address lines
  city: "Mumbai",
  state: "Maharashtra",
  pincode: "400001",
  country: "India"
}
```

### **Transformation 5: Statutory Fields (Snake_case → CamelCase)**
```javascript
// Frontend
esi_number: "1234567890123456"
pan_number: "ABCDE1234F"
bank_account: { ... }
aadhar_masked: "XXXX XXXX 1234"
previous_employment: { ... }

// Backend
esiNo: "1234567890123456"  // CRITICAL: camelCase
panNumber: "ABCDE1234F"    // CRITICAL: camelCase
bankAccount: { ... }        // CRITICAL: camelCase
aadharMasked: "XXXX XXXX 1234"
previousEmployment: { ... }
```

---

## Error Handling

### **Error Response Format**
All APIs return errors in this format:
```json
{
  "success": false,
  "error": "Error message here",
  "message": "Detailed error message",
  "data": null
}
```

### **Common Error Scenarios**

#### 1. Registration Errors
- **400 Bad Request:** Invalid data format
- **409 Conflict:** Email already exists
- **500 Internal Server Error:** Backend error

#### 2. Employee Creation Errors
- **400 Bad Request:** Missing required fields (`jobTitle`, `department`, etc.)
- **409 Conflict:** Employee with email/ID already exists
- **500 Internal Server Error:** Backend error

#### 3. Statutory Info Update Errors
- **400 Bad Request:** Invalid PAN/UAN/ESI format
- **404 Not Found:** Employee not found
- **500 Internal Server Error:** Backend error

#### 4. Document Upload Errors
- **400 Bad Request:** File too large (>5MB) or invalid format
- **404 Not Found:** Employee not found
- **500 Internal Server Error:** Backend error

#### 5. Role Assignment Errors
- **400 Bad Request:** Invalid role name
- **404 Not Found:** Employee not found
- **500 Internal Server Error:** Backend error

#### 6. Status Update Errors
- **400 Bad Request:** Invalid status value
- **404 Not Found:** Employee not found
- **500 Internal Server Error:** Backend error

---

## Field Names Reference

### **Complete Field List (Frontend → Backend)**

#### **Basic Information (Step 1)**
```
Frontend                    →  Backend
─────────────────────────────────────────────────────
employee_id                 →  employee_id
code                        →  (not sent)
name                        →  name / fullName / firstName / lastName
father_name                 →  (not sent)
date_of_birth               →  date_of_birth
email                       →  email
phone                       →  phone
aadhar_number               →  (not sent, used for masking)
current_address             →  address
  ├─ address_line_1        →    address_line_1
  ├─ address_line_2        →    address_line_2
  ├─ city                  →    city
  ├─ state                 →    state
  ├─ pincode               →    pincode
  └─ country               →    country
```

#### **Work Details (Step 2)**
```
Frontend                    →  Backend
─────────────────────────────────────────────────────
designation                 →  jobTitle ⚠️ CRITICAL
department                  →  department
role_family                 →  (not sent)
grade_band                  →  (not sent)
joining_date                →  doj
confirmation_date           →  (not sent)
store_id                    →  workLocation.storeId
work_location_city          →  workLocation.city
work_location_state         →  workLocation.state
work_location_pincode       →  workLocation.pincode
reporting_manager_id        →  reportingManager
reporting_manager_name      →  reportingManager
employee_status             →  status
category                    →  (not sent)
base_salary                 →  (not sent)
target_sales                →  (not sent)
pf_applicable               →  (not sent)
esic_applicable             →  (not sent)
pt_applicable               →  (not sent)
tds_applicable              →  (not sent)
pan_number                  →  (moved to Step 3)
tax_state                   →  (not sent)
leave_entitlements          →  (not sent)
incentive_slabs             →  (not sent)
```

#### **Statutory Information (Step 3)**
```
Frontend                    →  Backend
─────────────────────────────────────────────────────
uan                         →  uan
esi_number                  →  esiNo ⚠️ CRITICAL (camelCase)
aadhar_masked               →  aadharMasked
pan_number                  →  panNumber ⚠️ CRITICAL (camelCase)
bank_account                →  bankAccount ⚠️ CRITICAL (camelCase)
  ├─ account_number        →    account_number
  ├─ ifsc_code            →    ifsc_code
  ├─ bank_name            →    bank_name
  ├─ branch_name          →    branch_name
  └─ account_type         →    account_type
previous_employment         →  previousEmployment
  ├─ has_previous_employment → has_previous_employment
  ├─ employer_name        →    employer_name
  ├─ from_date            →    from_date
  ├─ to_date              →    to_date
  └─ form_16_available    →    form_16_available
declaration                 →  (not sent)
  ├─ information_true     →    (not sent)
  └─ terms_accepted       →    (not sent)
```

#### **Documents (Step 4)**
```
Frontend                    →  Backend
─────────────────────────────────────────────────────
document_type               →  document_type
file                        →  file (FormData)
category                    →  category
compliance_required         →  compliance_required (as string)
```

#### **System Access (Step 5)**
```
Frontend                    →  Backend
─────────────────────────────────────────────────────
create_system_account        →  (not sent, used as flag)
role_name                   →  roleName (in assign-role API)
default_password            →  password (in register API)
password_options            →  (not sent)
notifications               →  (not sent)
```

---

## Execution Flow (Step 5 - Review & Submit)

### **Sequential Execution Order**

```javascript
// Step 5: handleCompleteOnboarding() function executes:

1. ✅ Validate form data
2. ✅ Show confirmation dialog
3. ✅ Initialize debug tracking

// API CALL 1: Register Employee (if create_system_account = true)
if (systemAccess.create_system_account) {
  await registerEmployee(basicInfo)
  // Endpoint: POST /api/auth/register
  // Payload: { employee_id, name, email, phone, password, role, ... }
}

// API CALL 2: Create Employee Record (ALWAYS)
await createEmployee({
  ...workDetails,
  basic_info: basicInfo
})
// Endpoint: POST /api/hr/employees
// Payload: { fullName, firstName, lastName, email, phone, jobTitle, department, ... }

// API CALL 3: Update Statutory Info (if statutoryInfo exists)
if (statutoryInfo) {
  await updateStatutoryInfo(employeeId, statutoryInfo)
  // Endpoint: PUT /api/hr/employees/{employeeId}
  // Payload: { uan, esiNo, panNumber, bankAccount, ... }
}

// API CALL 4: Upload Documents (OPTIONAL - multiple calls)
if (documents && documents.length > 0) {
  for (const doc of documents) {
    if (doc.file) {
      await uploadDocument(employeeId, doc)
      // Endpoint: POST /api/documents/upload
      // Payload: FormData { employee_id, document_type, file, category, compliance_required }
    }
  }
}

// API CALL 5: Assign Role (if create_system_account = true)
if (systemAccess.create_system_account && systemAccess.role_name) {
  await assignRole(employeeId, systemAccess.role_name)
  // Endpoint: POST /api/hr/employees/{employeeId}/assign-role
  // Payload: { roleName }
}

// API CALL 6: Update Status (ALWAYS - final step)
await updateEmployeeStatus(employeeId, 'ACTIVE')
// Endpoint: PATCH /api/hr/employees/{employeeId}/status
// Payload: { status: "ACTIVE" }

// ✅ Clear localStorage
// ✅ Redirect to /employees page
```

---

## Important Notes for Backend Team

### **1. Field Name Mismatches (CRITICAL)**
- Frontend sends `designation` → Backend must accept `jobTitle`
- Frontend sends `esi_number` → Backend must accept `esiNo` (camelCase)
- Frontend sends `pan_number` → Backend must accept `panNumber` (camelCase)
- Frontend sends `bank_account` → Backend must accept `bankAccount` (camelCase)

### **2. Optional Fields**
- Documents are **optional** - backend should not fail if documents are not uploaded
- Statutory info is **optional** - backend should accept partial data
- System account creation is **optional** - based on `create_system_account` flag

### **3. Employee ID Handling**
- Frontend generates: `EMP-{YEAR}-{TIMESTAMP}` (e.g., `EMP-2025-728971`)
- Backend can accept this or generate its own
- If backend generates different ID, it should return it in response

### **4. Error Handling**
- All APIs should return `{ success: boolean, error?: string, message?: string, data?: any }`
- 400 errors for validation failures
- 404 errors for not found
- 409 errors for conflicts (duplicate email/ID)
- 500 errors for server errors

### **5. Authentication**
- All API calls include `Authorization: Bearer {token}` header
- Token is obtained from `localStorage.getItem('access_token')`

### **6. Data Formats**
- Dates: `YYYY-MM-DD` format (e.g., `"2025-01-15"`)
- Phone: `+91-XXXXXXXXXX` format
- Address: Object with nested fields
- Work Location: Object with `storeId`, `city`, `state`, `pincode`

---

## Summary

### **Total API Calls: 6**
1. `POST /api/auth/register` - Register employee (conditional)
2. `POST /api/hr/employees` - Create employee record (always)
3. `PUT /api/hr/employees/{id}` - Update statutory info (conditional)
4. `POST /api/documents/upload` - Upload documents (optional, multiple)
5. `POST /api/hr/employees/{id}/assign-role` - Assign role (conditional)
6. `PATCH /api/hr/employees/{id}/status` - Update status (always)

### **Critical Field Transformations:**
- `designation` → `jobTitle`
- `esi_number` → `esiNo`
- `pan_number` → `panNumber`
- `bank_account` → `bankAccount`

### **Execution Order:**
Sequential (one after another) in Step 5, with error handling and logging at each step.

---

**Document Version:** 1.0  
**Last Updated:** 2025-01-15  
**Maintained By:** Frontend Team


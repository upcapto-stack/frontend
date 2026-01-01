# 📋 Employee Onboarding - Complete Flow Documentation

## 🎯 Overview

Complete employee onboarding process with 5 steps, API endpoints, field definitions, and validation rules.

**Base API URL:** `https://98.70.245.87/api` (or configured `NEXT_PUBLIC_API_BASE_URL`)

---

## 📊 Flow Diagram

```
Step 1: Basic Information
    ↓
Step 2: Work Details
    ↓
Step 3: Statutory Information
    ↓
Step 4: Documents Upload
    ↓
Step 5: Review & Submit
    ↓
Employee Created ✅
```

---

## 🔄 Complete Flow with API Calls

### **Step 1: Basic Information**

**Route:** `/employees/onboarding/step1`

#### **Fields:**

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `employee_id` | string | ✅ | Auto-generated or manual | Format: `EMP-YYYY-XXX` |
| `code` | string | ✅ | Auto-generated or manual | Format: `ETELIOS-SALES-XXX` |
| `name` | string | ✅ | Min 2 characters | Full name |
| `father_name` | string | ❌ | - | Father's name |
| `date_of_birth` | date | ✅ | Valid date, not future | DOB |
| `email` | string | ✅ | Valid email format | Email address |
| `phone` | string | ✅ | 10 digits (6-9 start) | Mobile number |
| `aadhar_number` | string | ❌ | 12 digits | Aadhar card number |
| `current_address.address_line_1` | string | ✅ | - | Street address |
| `current_address.address_line_2` | string | ❌ | - | Apartment, building |
| `current_address.city` | string | ✅ | - | City name |
| `current_address.state` | string | ✅ | Indian state | State name |
| `current_address.pincode` | string | ✅ | 6 digits | Pincode |
| `current_address.country` | string | ❌ | Default: "India" | Country |

#### **API Endpoints:**

**1. Save Draft (During Step 1)**
```http
POST /api/hr/onboarding/draft
Content-Type: application/json

{
  "step": 1,
  "data": {
    "employee_id": "EMP-2024-001",
    "code": "ETELIOS-SALES-001",
    "name": "Rajesh Kumar",
    "father_name": "Ramesh Kumar",
    "date_of_birth": "1990-05-15",
    "email": "rajesh.kumar@company.com",
    "phone": "+91 98765 43210",
    "aadhar_number": "1234 5678 9012",
    "current_address": {
      "address_line_1": "123, Main Street",
      "address_line_2": "Apartment 4B",
      "city": "Mumbai",
      "state": "Maharashtra",
      "pincode": "400001",
      "country": "India"
    }
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "step": 1,
    "saved": true,
    "timestamp": "2024-12-30T12:00:00Z"
  },
  "message": "Draft saved successfully"
}
```

**2. Register Employee (On Step 1 Next)**
```http
POST /api/auth/register
Content-Type: application/json

{
  "employee_id": "EMP-2024-001",
  "name": "Rajesh Kumar",
  "email": "rajesh.kumar@company.com",
  "phone": "9876543210",
  "password": "TempPassword123!",
  "role": "employee",
  "department": "",
  "designation": "",
  "joining_date": "",
  "stores": [],
  "reporting_manager": "",
  "date_of_birth": "1990-05-15",
  "address": {
    "address_line_1": "123, Main Street",
    "address_line_2": "Apartment 4B",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001",
    "country": "India"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "user-123",
    "employee_id": "EMP-2024-001",
    "email": "rajesh.kumar@company.com",
    "name": "Rajesh Kumar"
  },
  "message": "Employee registered successfully"
}
```

#### **Validation Rules:**
- Email: Must be valid email format (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`)
- Phone: 10 digits starting with 6-9, or 12 digits starting with 91
- Pincode: Exactly 6 digits
- Date of Birth: Must be in past, valid date format

---

### **Step 2: Work Details**

**Route:** `/employees/onboarding/step2`

#### **Fields:**

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `designation` | string | ✅ | - | Job title |
| `department` | string | ✅ | Must exist | Department name |
| `role_family` | string | ✅ | - | Role family |
| `grade_band` | string | ❌ | - | Grade/band (M1, E2, etc.) |
| `joining_date` | date | ✅ | Valid date | Date of joining |
| `confirmation_date` | date | ❌ | Auto: 6 months from DOJ | Confirmation date |
| `store_id` | string | ❌ | - | Store ID (optional) |
| `selected_store` | object | ❌ | - | Store details |
| `work_location_city` | string | ✅ | - | Work city |
| `work_location_state` | string | ✅ | - | Work state |
| `work_location_pincode` | string | ✅ | 6 digits | Work pincode |
| `reporting_manager_id` | string | ❌ | - | Manager ID |
| `reporting_manager_name` | string | ❌ | - | Manager name |
| `employee_status` | enum | ✅ | ACTIVE/INACTIVE/ON_LEAVE/TERMINATED | Status |
| `category` | string | ❌ | SALES/BACKEND/LAB/HR/MANAGEMENT/TECH | Category |
| `base_salary` | number | ❌ | - | Base salary |
| `target_sales` | number | ❌ | - | Sales target |
| `pf_applicable` | boolean | ❌ | - | PF applicable |
| `esic_applicable` | boolean | ❌ | - | ESIC applicable |
| `pt_applicable` | boolean | ❌ | - | PT applicable |
| `tds_applicable` | boolean | ❌ | - | TDS applicable |
| `pan_number` | string | ❌ | 10 chars (A-Z0-9) | PAN number |
| `tax_state` | string | ❌ | Indian state | Tax state |
| `leave_entitlements.casual_leave` | number | ❌ | Default: 12 | Casual leave days |
| `leave_entitlements.sick_leave` | number | ❌ | Default: 12 | Sick leave days |
| `leave_entitlements.privilege_leave` | number | ❌ | Default: 21 | Privilege leave days |
| `incentive_slabs[]` | array | ❌ | - | Incentive slabs (for sales) |

**Incentive Slab Structure:**
```typescript
{
  name: string
  min_sales: number
  max_sales: number
  incentive_percentage: number
  active: boolean
}
```

#### **API Endpoints:**

**1. Fetch Departments**
```http
GET /api/hr/departments
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "dept-1",
      "name": "Sales",
      "code": "SALES",
      "description": "Sales Department"
    }
  ]
}
```

**2. Fetch Employees (for Reporting Manager)**
```http
GET /api/employees?status=ACTIVE&limit=1000
```

**Response:**
```json
{
  "success": true,
  "data": {
    "employees": [
      {
        "id": "emp-1",
        "employeeId": "EMP-2023-001",
        "name": "Manager Name",
        "designation": "Sales Manager",
        "departmentId": "dept-1"
      }
    ]
  }
}
```

**3. Create Employee Record**
```http
POST /api/employees
Content-Type: application/json

{
  "fullName": "Rajesh Kumar",
  "firstName": "Rajesh",
  "lastName": "Kumar",
  "email": "rajesh.kumar@company.com",
  "phone": "9876543210",
  "designation": "Sales Executive",
  "department": "Sales",
  "employeeId": "EMP-2024-001",
  "doj": "2024-01-15",
  "reportingManager": "Manager Name",
  "workLocation": {
    "storeId": "store1",
    "storeName": "Mumbai",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001"
  },
  "currentAddress": {
    "lines": "123, Main Street",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001",
    "country": "India"
  },
  "status": "ACTIVE"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "emp-123",
    "employeeId": "EMP-2024-001",
    "name": "Rajesh Kumar",
    "email": "rajesh.kumar@company.com",
    "status": "ACTIVE"
  },
  "message": "Employee created successfully"
}
```

#### **Validation Rules:**
- Designation: Required, non-empty
- Department: Required, must exist in system
- Joining Date: Required, valid date
- Work Location: City, State, Pincode all required
- Confirmation Date: Auto-calculated (6 months from joining date)

---

### **Step 3: Statutory Information**

**Route:** `/employees/onboarding/step3`

#### **Fields:**

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `uan` | string | ❌ | 12 digits | Universal Account Number (PF) |
| `esi_number` | string | ❌ | - | ESI number |
| `aadhar_masked` | string | ❌ | Display only | Masked Aadhar (from Step 1) |
| `pan_number` | string | ❌ | 10 chars (A-Z0-9) | PAN number |
| `bank_account.account_number` | string | ✅ | Numeric | Bank account number |
| `bank_account.ifsc_code` | string | ✅ | Format: `ABCD0123456` | IFSC code |
| `bank_account.bank_name` | string | ✅ | - | Bank name |
| `bank_account.branch_name` | string | ❌ | - | Branch name |
| `bank_account.account_type` | enum | ✅ | Savings/Current/Salary | Account type |
| `previous_employment.has_previous_employment` | boolean | ❌ | - | Has previous job |
| `previous_employment.employer_name` | string | ❌ | - | Previous employer |
| `previous_employment.from_date` | date | ❌ | - | Previous job start |
| `previous_employment.to_date` | date | ❌ | - | Previous job end |
| `previous_employment.form_16_available` | boolean | ❌ | - | Form 16 available |
| `declaration.information_true` | boolean | ✅ | Must be true | Information is true |
| `declaration.terms_accepted` | boolean | ✅ | Must be true | Terms accepted |

#### **API Endpoints:**

**1. Update Statutory Info**
```http
PUT /api/employees/{employeeId}
Content-Type: application/json

{
  "uan": "123456789012",
  "esiNo": "ESI123456",
  "esiNumber": "ESI123456",
  "aadharMasked": "XXXX XXXX 9012",
  "panNumber": "ABCDE1234F",
  "bankAccount": {
    "account_number": "1234567890",
    "ifsc_code": "HDFC0001234",
    "bank_name": "HDFC Bank",
    "branch_name": "Mumbai Branch",
    "account_type": "Savings"
  },
  "previousEmployment": {
    "has_previous_employment": true,
    "employer_name": "Previous Company",
    "from_date": "2020-01-01",
    "to_date": "2023-12-31",
    "form_16_available": true
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "emp-123",
    "uan": "123456789012",
    "panNumber": "ABCDE1234F",
    "bankAccount": { ... }
  },
  "message": "Statutory information updated successfully"
}
```

#### **Validation Rules:**
- IFSC Code: Format `^[A-Z]{4}0[A-Z0-9]{6}$` (e.g., `HDFC0001234`)
- Bank Account Number: Required, numeric
- Bank Name: Required
- Declaration: Both checkboxes must be checked

---

### **Step 4: Documents Upload**

**Route:** `/employees/onboarding/step4`

#### **Document Types:**

| Document Type | Category | Required | Max Size | Allowed Formats |
|---------------|----------|----------|----------|-----------------|
| Aadhar Card | IDENTITY | ✅ | 5MB | PDF, JPG, PNG |
| PAN Card | IDENTITY | ✅ | 5MB | PDF, JPG, PNG |
| Bank Passbook/Statement | STATUTORY | ✅ | 5MB | PDF, JPG, PNG |
| Educational Certificates | EDUCATION | ✅ | 5MB | PDF, JPG, PNG |
| Experience Letters | EXPERIENCE | ❌ | 5MB | PDF, JPG, PNG |
| Passport Size Photo | IDENTITY | ✅ | 5MB | JPG, PNG |
| Passport | IDENTITY | ❌ | 5MB | PDF, JPG, PNG |
| Driving License | IDENTITY | ❌ | 5MB | PDF, JPG, PNG |

#### **API Endpoints:**

**1. Upload Document**
```http
POST /api/documents/upload
Content-Type: multipart/form-data

FormData:
- employee_id: "EMP-2024-001"
- document_type: "AADHAR" | "PAN" | "BANK_STATEMENT" | "EDUCATION" | "EXPERIENCE" | "PHOTO" | "PASSPORT" | "DRIVING_LICENSE"
- file: <File>
- category: "IDENTITY" | "EDUCATION" | "EXPERIENCE" | "STATUTORY" | "OTHER"
- compliance_required: "true" | "false"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "doc-123",
    "document_type": "AADHAR",
    "file_name": "aadhar_card.pdf",
    "file_size": 245678,
    "upload_date": "2024-12-30T12:00:00Z",
    "employee_id": "EMP-2024-001",
    "status": "uploaded"
  },
  "message": "Document uploaded successfully"
}
```

**Document Type Mapping:**
```javascript
{
  'Aadhar Card': 'AADHAR',
  'PAN Card': 'PAN',
  'Bank Passbook/Statement': 'BANK_STATEMENT',
  'Educational Certificates': 'EDUCATION',
  'Experience Letters': 'EXPERIENCE',
  'Passport Size Photo': 'PHOTO',
  'Passport': 'PASSPORT',
  'Driving License': 'DRIVING_LICENSE'
}
```

#### **Validation Rules:**
- File Size: Maximum 5MB
- File Types: PDF, JPG, JPEG, PNG only
- Required Documents: Must upload at least 6 required documents
- File Format: Valid file format check

---

### **Step 5: Review & Submit**

**Route:** `/employees/onboarding/step5`

#### **System Access Fields:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `create_system_account` | boolean | ❌ | Create system account |
| `role_name` | string | ❌ | Role to assign |
| `default_password` | string | ❌ | Default password |
| `password_options.force_change_on_first_login` | boolean | ❌ | Force password change |
| `password_options.send_via_email` | boolean | ❌ | Send password via email |
| `password_options.send_via_sms` | boolean | ❌ | Send password via SMS |
| `notifications.email_welcome` | boolean | ❌ | Send welcome email |
| `notifications.email_credentials` | boolean | ❌ | Send credentials email |
| `notifications.email_completion` | boolean | ❌ | Send completion email |
| `notifications.email_training` | boolean | ❌ | Send training email |
| `notifications.email_policies` | boolean | ❌ | Send policies email |
| `notifications.sms_welcome` | boolean | ❌ | Send welcome SMS |
| `notifications.sms_credentials` | boolean | ❌ | Send credentials SMS |
| `notifications.sms_reminder` | boolean | ❌ | Send reminder SMS |
| `notifications.notify_manager` | boolean | ❌ | Notify manager |
| `notifications.notify_hr` | boolean | ❌ | Notify HR |

#### **Complete Onboarding API Flow:**

**Sequence of API Calls:**

1. **Register Employee** (if not already registered)
```http
POST /api/auth/register
```

2. **Create Employee Record**
```http
POST /api/employees
```

3. **Update Statutory Info**
```http
PUT /api/employees/{employeeId}
```

4. **Upload All Documents** (for each document)
```http
POST /api/documents/upload
```

5. **Assign Role** (if system account created)
```http
POST /api/employees/{employeeId}/assign-role
Content-Type: application/json

{
  "roleName": "employee"
}
```

6. **Update Employee Status**
```http
PATCH /api/employees/{employeeId}/status
Content-Type: application/json

{
  "status": "ACTIVE"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "emp-123",
    "status": "ACTIVE"
  },
  "message": "Employee status updated successfully"
}
```

---

## 📝 Complete Data Structure

### **OnboardingData Interface:**

```typescript
interface OnboardingData {
  basicInfo: {
    employee_id: string
    code: string
    name: string
    father_name?: string
    date_of_birth: string
    email: string
    phone: string
    aadhar_number?: string
    current_address: {
      address_line_1: string
      address_line_2?: string
      city: string
      state: string
      pincode: string
      country?: string
    }
  }
  
  workDetails: {
    designation: string
    department: string
    role_family: string
    grade_band?: string
    joining_date: string
    confirmation_date?: string
    store_id?: string
    selected_store?: any
    work_location_city: string
    work_location_state: string
    work_location_pincode: string
    reporting_manager_id?: string
    reporting_manager_name?: string
    employee_status: 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE' | 'TERMINATED'
    category?: string
    base_salary?: number
    target_sales?: number
    pf_applicable?: boolean
    esic_applicable?: boolean
    pt_applicable?: boolean
    tds_applicable?: boolean
    pan_number?: string
    tax_state?: string
    leave_entitlements?: {
      casual_leave: number
      sick_leave: number
      privilege_leave: number
    }
    incentive_slabs?: Array<{
      name: string
      min_sales: number
      max_sales: number
      incentive_percentage: number
      active: boolean
    }>
  }
  
  statutoryInfo: {
    uan?: string
    esi_number?: string
    aadhar_masked?: string
    pan_number?: string
    bank_account: {
      account_number: string
      ifsc_code: string
      bank_name: string
      branch_name?: string
      account_type: 'Savings' | 'Current' | 'Salary'
    }
    previous_employment?: {
      has_previous_employment: boolean
      employer_name?: string
      from_date?: string
      to_date?: string
      form_16_available?: boolean
    }
    declaration?: {
      information_true: boolean
      terms_accepted: boolean
    }
  }
  
  documents: Array<{
    id: string
    type: string
    fileName?: string
    fileSize?: number
    uploadDate?: string
    status: 'uploaded' | 'pending' | 'required' | 'optional'
    category: 'IDENTITY' | 'EDUCATION' | 'EXPERIENCE' | 'STATUTORY' | 'OTHER'
    document_type?: string
    documentId?: string
    employeeId?: string
    file?: File
  }>
  
  systemAccess?: {
    create_system_account: boolean
    role_name: string
    default_password: string
    password_options: {
      force_change_on_first_login: boolean
      send_via_email: boolean
      send_via_sms: boolean
    }
    notifications: {
      email_welcome: boolean
      email_credentials: boolean
      email_completion: boolean
      email_training: boolean
      email_policies: boolean
      sms_welcome: boolean
      sms_credentials: boolean
      sms_reminder: boolean
      notify_manager: boolean
      notify_hr: boolean
    }
  }
}
```

---

## 🔗 Complete API Endpoints Summary

### **Base URL Structure:**
```
https://98.70.245.87/api/<service>/<endpoint>
```

### **All Endpoints:**

| Step | Endpoint | Method | Purpose |
|------|----------|--------|---------|
| **Draft** | `/api/hr/onboarding/draft` | POST | Save draft data |
| **Draft** | `/api/hr/onboarding/draft` | GET | Retrieve draft data |
| **Step 1** | `/api/auth/register` | POST | Register employee account |
| **Step 2** | `/api/hr/departments` | GET | Get departments list |
| **Step 2** | `/api/employees` | GET | Get employees (for manager) |
| **Step 2** | `/api/employees` | POST | Create employee record |
| **Step 3** | `/api/employees/{id}` | PUT | Update statutory info |
| **Step 4** | `/api/documents/upload` | POST | Upload document |
| **Step 5** | `/api/employees/{id}/assign-role` | POST | Assign role |
| **Step 5** | `/api/employees/{id}/status` | PATCH | Update status |

---

## 🔄 Complete Onboarding Sequence

### **Step-by-Step API Call Sequence:**

```javascript
// Step 1: Save Basic Info Draft
POST /api/hr/onboarding/draft
{ step: 1, data: basicInfo }

// Step 1: Register Employee (on Next)
POST /api/auth/register
{ employee_id, name, email, phone, password, ... }

// Step 2: Fetch Departments
GET /api/hr/departments

// Step 2: Fetch Employees (for Reporting Manager)
GET /api/employees?status=ACTIVE&limit=1000

// Step 2: Save Work Details Draft
POST /api/hr/onboarding/draft
{ step: 2, data: workDetails }

// Step 2: Create Employee Record (on Next)
POST /api/employees
{ fullName, designation, department, doj, ... }

// Step 3: Save Statutory Info Draft
POST /api/hr/onboarding/draft
{ step: 3, data: statutoryInfo }

// Step 3: Update Statutory Info (on Next)
PUT /api/employees/{employeeId}
{ uan, panNumber, bankAccount, ... }

// Step 4: Upload Each Document
POST /api/documents/upload (multipart/form-data)
{ employee_id, document_type, file, category, ... }

// Step 5: Complete Onboarding
// 1. Register (if not done)
POST /api/auth/register

// 2. Create Employee (if not done)
POST /api/employees

// 3. Update Statutory Info (if not done)
PUT /api/employees/{employeeId}

// 4. Upload All Documents (if not done)
POST /api/documents/upload (for each document)

// 5. Assign Role (if system account)
POST /api/employees/{employeeId}/assign-role
{ roleName: "employee" }

// 6. Update Status
PATCH /api/employees/{employeeId}/status
{ status: "ACTIVE" }
```

---

## ✅ Validation Summary

### **Step 1 Validations:**
- ✅ Employee ID: Required
- ✅ Code: Required
- ✅ Name: Required, min 2 chars
- ✅ Email: Required, valid email format
- ✅ Phone: Required, 10 digits (6-9 start) or 12 digits (91 start)
- ✅ Date of Birth: Required, valid date, not future
- ✅ Address Line 1: Required
- ✅ City: Required
- ✅ State: Required
- ✅ Pincode: Required, exactly 6 digits

### **Step 2 Validations:**
- ✅ Designation: Required, non-empty
- ✅ Department: Required, must exist
- ✅ Role Family: Required
- ✅ Joining Date: Required, valid date
- ✅ Work Location City: Required
- ✅ Work Location State: Required
- ✅ Work Location Pincode: Required, 6 digits
- ✅ Employee Status: Required

### **Step 3 Validations:**
- ✅ Bank Account Number: Required, numeric
- ✅ IFSC Code: Required, format `ABCD0123456`
- ✅ Bank Name: Required
- ✅ Account Type: Required
- ✅ Declaration: Both checkboxes must be checked

### **Step 4 Validations:**
- ✅ Required Documents: At least 6 required documents
- ✅ File Size: Max 5MB per file
- ✅ File Format: PDF, JPG, JPEG, PNG only

### **Step 5 Validations:**
- ✅ All previous steps completed
- ✅ At least 6 documents uploaded
- ✅ Confirmation before submission

---

## 🗄️ Local Storage Structure

**Key:** `onboarding-data`

**Structure:**
```json
{
  "basicInfo": { ... },
  "workDetails": { ... },
  "statutoryInfo": { ... },
  "documents": [ ... ],
  "systemAccess": { ... }
}
```

**Auto-save:** Data is saved to localStorage after each step completion

---

## 🔐 Authentication

All API calls require authentication token in header:
```http
Authorization: Bearer <access_token>
```

Token is automatically included by `api-client.ts` from:
- `localStorage.getItem('access_token')`
- Or `sessionStorage.getItem('access_token')`

---

## ⚠️ Error Handling

### **Error Response Format:**
```json
{
  "success": false,
  "error": "Error message",
  "message": "Detailed error message",
  "data": null
}
```

### **Common Error Scenarios:**

1. **Validation Errors (400)**
   - Missing required fields
   - Invalid format
   - Invalid data type

2. **Authentication Errors (401)**
   - Invalid token
   - Token expired
   - Unauthorized access

3. **Not Found Errors (404)**
   - Employee not found
   - Department not found
   - Document not found

4. **Server Errors (500)**
   - Internal server error
   - Database error
   - Service unavailable

### **Error Handling Strategy:**
- Non-critical steps continue even if they fail
- Critical steps (employee creation) stop the flow
- Errors are collected and shown at the end
- User can retry failed steps

---

## 📊 Progress Tracking

**Progress Calculation:**
```javascript
const progress = () => {
  let completed = 0
  if (basicInfo) completed++
  if (workDetails) completed++
  if (statutoryInfo) completed++
  if (documents && documents.length > 0) completed++
  if (systemAccess && systemAccess.create_system_account) completed++
  return Math.round((completed / 5) * 100)
}
```

---

## 🎯 Success Criteria

**Onboarding is considered complete when:**
1. ✅ Basic Information saved
2. ✅ Employee record created in database
3. ✅ Work Details saved
4. ✅ Statutory Information saved
5. ✅ At least 6 required documents uploaded
6. ✅ Employee status set to ACTIVE
7. ✅ System account created (if applicable)
8. ✅ Role assigned (if applicable)

---

## 📱 User Flow

1. **Start Onboarding**
   - Navigate to `/employees/onboarding`
   - Click "Start Onboarding" or "Step 1"

2. **Complete Each Step**
   - Fill required fields
   - Save draft (optional)
   - Click "Next" to proceed

3. **Review & Submit**
   - Review all information
   - Verify documents
   - Click "Complete Onboarding"

4. **Success**
   - Employee created
   - Redirected to employees list
   - Onboarding data cleared from localStorage

---

## 🔄 Draft Management

**Save Draft:**
- Available on all steps
- Saves to both localStorage and backend
- Can resume from any step

**Retrieve Draft:**
```http
GET /api/hr/onboarding/draft?step={stepNumber}
```

**Clear Draft:**
- Automatically cleared on successful completion
- Can be manually cleared from localStorage

---

## 📝 Notes

1. **Employee ID Generation:**
   - Auto: `EMP-YYYY-XXX` (e.g., `EMP-2024-001`)
   - Manual: User can enter custom ID

2. **Code Generation:**
   - Auto: `ETELIOS-SALES-XXX` (e.g., `ETELIOS-SALES-001`)
   - Manual: User can enter custom code

3. **Confirmation Date:**
   - Auto-calculated: 6 months from joining date
   - Can be manually adjusted

4. **Reporting Manager:**
   - Optional (for top-level employees)
   - Auto-suggested based on department
   - Can be selected from eligible managers

5. **Store Selection:**
   - Optional (for backoffice/office employees)
   - Can select: Store, Backoffice, Office, or None
   - Work location auto-filled if store selected

6. **Document Upload:**
   - Auto-upload on file selection
   - Progress tracking per document
   - Can re-upload if failed

---

## 🚀 Testing Checklist

- [ ] Step 1: All required fields validated
- [ ] Step 1: Draft save works
- [ ] Step 1: Employee registration works
- [ ] Step 2: Departments fetched correctly
- [ ] Step 2: Employees fetched for manager selection
- [ ] Step 2: Employee creation works
- [ ] Step 3: Statutory info update works
- [ ] Step 3: Bank account validation works
- [ ] Step 4: Document upload works
- [ ] Step 4: File validation works
- [ ] Step 5: Complete onboarding works
- [ ] Step 5: All API calls succeed
- [ ] Error handling works correctly
- [ ] Progress tracking accurate
- [ ] LocalStorage persistence works
- [ ] Draft retrieval works

---

**Complete Flow Documentation - Ready for Implementation! 🎉**


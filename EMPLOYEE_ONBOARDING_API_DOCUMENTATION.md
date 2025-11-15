# Employee Onboarding API Documentation

**Version:** 1.0.0  
**Last Updated:** January 2025  
**Module:** HRMS - Employee Onboarding  
**Target Audience:** Backend Developers

---

## Table of Contents

1. [Overview](#overview)
2. [Onboarding Flow](#onboarding-flow)
3. [Step 1: Basic Information](#step-1-basic-information)
4. [Step 2: Work Details](#step-2-work-details)
5. [Step 3: Statutory Information](#step-3-statutory-information)
6. [Step 4: Document Upload](#step-4-document-upload)
7. [Step 5: Review & Submit](#step-5-review--submit)
8. [Draft Management](#draft-management)
9. [Data Models](#data-models)
10. [Error Handling](#error-handling)
11. [Validation Rules](#validation-rules)

---

## Overview

Employee onboarding is a **5-step process** that collects comprehensive employee information before they start working. The frontend sends data in stages, allowing users to save drafts and complete the process at their own pace.

### Key Features:
- ✅ Multi-step form with progress tracking
- ✅ Draft saving functionality
- ✅ Document upload support
- ✅ System account creation
- ✅ Email/SMS notifications
- ✅ Validation at each step

### Onboarding Steps:
1. **Basic Information** - Personal details, contact info, address
2. **Work Details** - Job information, department, salary, incentives
3. **Statutory Information** - UAN, ESI, PAN, Bank details
4. **Documents** - File uploads (Identity, Education, Experience, etc.)
5. **Review & Submit** - Final review and completion

---

## Onboarding Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    ONBOARDING PROCESS                        │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
        ┌─────────────────────────────────┐
        │  Step 1: Basic Information     │
        │  - Personal Details             │
        │  - Contact Information          │
        │  - Address                      │
        └─────────────────────────────────┘
                          │
                          ▼
        ┌─────────────────────────────────┐
        │  Step 2: Work Details           │
        │  - Job Information               │
        │  - Department & Designation      │
        │  - Salary & Incentives          │
        └─────────────────────────────────┘
                          │
                          ▼
        ┌─────────────────────────────────┐
        │  Step 3: Statutory Information  │
        │  - UAN, ESI, PAN                │
        │  - Bank Account Details          │
        └─────────────────────────────────┘
                          │
                          ▼
        ┌─────────────────────────────────┐
        │  Step 4: Documents              │
        │  - Identity Documents            │
        │  - Education Certificates        │
        │  - Experience Letters            │
        └─────────────────────────────────┘
                          │
                          ▼
        ┌─────────────────────────────────┐
        │  Step 5: Review & Submit        │
        │  - Review All Information        │
        │  - Create System Account         │
        │  - Complete Onboarding           │
        └─────────────────────────────────┘
```

---

## Step 1: Basic Information

### Endpoint
```http
POST /api/auth/register
```

### Purpose
Register the employee in the authentication system with basic personal information.

### Request Headers
```http
Content-Type: application/json
Authorization: Bearer <admin_token>
X-Tenant-Id: <tenant_id>
```

### Request Body
```json
{
  "employee_id": "EMP-2025-001",
  "name": "John Doe",
  "email": "john.doe@example.com",
  "phone": "+91 98765 43210",
  "password": "TempPassword123!",
  "role": "employee",
  "department": "",
  "designation": "",
  "joining_date": "",
  "stores": [],
  "reporting_manager": "",
  "date_of_birth": "1990-01-15",
  "address": {
    "address_line_1": "123, Main Street",
    "address_line_2": "Near Park",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001",
    "country": "India"
  }
}
```

### Field Descriptions

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `employee_id` | string | Yes | Unique employee identifier (auto-generated if not provided) |
| `name` | string | Yes | Full name of employee |
| `email` | string | Yes | Valid email address (must be unique) |
| `phone` | string | Yes | Phone number (10 digits, Indian format) |
| `password` | string | Yes | Temporary password (will be changed on first login) |
| `role` | string | Yes | Default: "employee" |
| `date_of_birth` | string | Yes | Date in YYYY-MM-DD format |
| `address.address_line_1` | string | Yes | Primary address line |
| `address.address_line_2` | string | No | Secondary address line |
| `address.city` | string | Yes | City name |
| `address.state` | string | Yes | State name |
| `address.pincode` | string | Yes | 6-digit pincode |
| `address.country` | string | No | Default: "India" |
| `department` | string | No | Will be set in Step 2 |
| `designation` | string | No | Will be set in Step 2 |
| `joining_date` | string | No | Will be set in Step 2 |
| `stores` | array | No | Will be set in Step 2 |
| `reporting_manager` | string | No | Will be set in Step 2 |

### Response (Success)
```json
{
  "data": {
    "id": "user-123",
    "employee_id": "EMP-2025-001",
    "email": "john.doe@example.com",
    "name": "John Doe",
    "status": "pending_onboarding"
  },
  "message": "Employee registered successfully",
  "success": true
}
```

### Response (Error)
```json
{
  "message": "Email already exists",
  "error": "DUPLICATE_EMAIL",
  "code": "ERR_001",
  "details": {
    "email": "Email address is already registered"
  },
  "success": false
}
```

### Validation Rules

- **Email**: Must be valid email format and unique
- **Phone**: Must be 10 digits (Indian format), can include +91 prefix
- **Date of Birth**: Must be valid date, employee must be at least 18 years old
- **Pincode**: Must be exactly 6 digits
- **Employee ID**: Must be unique (if provided manually)

---

## Step 2: Work Details

### Endpoint
```http
POST /api/hr/employees
```

### Purpose
Create the complete employee record with work-related information.

### Request Headers
```http
Content-Type: application/json
Authorization: Bearer <admin_token>
X-Tenant-Id: <tenant_id>
```

### Request Body
```json
{
  "employeeId": "EMP-2025-001",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "password": "TempPassword123!",
  "roleName": "Employee",
  "phone": "+91 98765 43210",
  "jobTitle": "Sales Executive",
  "department": "Sales",
  "storeId": "store-123",
  "dateOfBirth": "1990-01-15",
  "address": {
    "street": "123, Main Street",
    "city": "Mumbai",
    "state": "Maharashtra",
    "zip": "400001",
    "country": "India"
  },
  "designation": "Sales Executive",
  "role_family": "Sales",
  "grade_band": "Band 1",
  "joining_date": "2025-01-15",
  "confirmation_date": "2025-07-15",
  "work_location": {
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001"
  },
  "reporting_manager_id": "manager-123",
  "employee_status": "ACTIVE",
  "category": "Sales",
  "base_salary": 30000,
  "target_sales": 500000,
  "pf_applicable": true,
  "esic_applicable": true,
  "pt_applicable": true,
  "tds_applicable": true,
  "pan_number": "ABCDE1234F",
  "tax_state": "Maharashtra",
  "leave_entitlements": {
    "casual_leave": 12,
    "sick_leave": 12,
    "privilege_leave": 21
  },
  "incentive_slabs": [
    {
      "name": "Tier 1",
      "min_sales": 0,
      "max_sales": 100000,
      "incentive_percentage": 2,
      "active": true
    },
    {
      "name": "Tier 2",
      "min_sales": 100001,
      "max_sales": 500000,
      "incentive_percentage": 5,
      "active": true
    }
  ]
}
```

### Field Descriptions

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `employeeId` | string | Yes | Employee ID from Step 1 |
| `firstName` | string | Yes | First name |
| `lastName` | string | Yes | Last name |
| `email` | string | Yes | Email from Step 1 |
| `phone` | string | Yes | Phone from Step 1 |
| `jobTitle` | string | Yes | Job title/position |
| `department` | string | Yes | Department name |
| `storeId` | string | Yes | Store/location ID |
| `designation` | string | Yes | Designation |
| `role_family` | string | Yes | Role family (Sales, Optometry, Tech, etc.) |
| `grade_band` | string | No | Grade/band level |
| `joining_date` | string | Yes | Date of joining (YYYY-MM-DD) |
| `confirmation_date` | string | No | Auto-calculated (6 months from joining) |
| `reporting_manager_id` | string | Yes | Manager's employee ID |
| `employee_status` | string | Yes | ACTIVE, INACTIVE, ON_LEAVE, TERMINATED |
| `category` | string | No | Employee category |
| `base_salary` | number | No | Base salary amount |
| `target_sales` | number | No | Sales target (for sales roles) |
| `pf_applicable` | boolean | No | Provident Fund applicable |
| `esic_applicable` | boolean | No | ESI applicable |
| `pt_applicable` | boolean | No | Professional Tax applicable |
| `tds_applicable` | boolean | No | TDS applicable |
| `pan_number` | string | No | PAN number (10 characters) |
| `tax_state` | string | No | State for tax calculation |
| `leave_entitlements` | object | No | Leave entitlements |
| `incentive_slabs` | array | No | Sales incentive slabs |

### Response (Success)
```json
{
  "data": {
    "id": "emp-123",
    "employeeId": "EMP-2025-001",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "department": "Sales",
    "designation": "Sales Executive",
    "status": "pending_statutory_info",
    "createdAt": "2025-01-15T10:00:00Z"
  },
  "message": "Employee created successfully",
  "success": true
}
```

### Validation Rules

- **Joining Date**: Must be a valid date, not in the past (or allow past dates based on business rules)
- **Confirmation Date**: Auto-calculated as 6 months from joining date
- **Store ID**: Must be a valid store ID
- **Reporting Manager ID**: Must be a valid employee ID
- **PAN Number**: Must be 10 characters (5 letters + 4 digits + 1 letter)
- **Base Salary**: Must be positive number if provided
- **Incentive Slabs**: Min sales must be less than max sales

---

## Step 3: Statutory Information

### Endpoint
```http
PATCH /api/hr/employees/{employeeId}
```

### Purpose
Update employee with statutory and bank account information.

### Request Headers
```http
Content-Type: application/json
Authorization: Bearer <admin_token>
X-Tenant-Id: <tenant_id>
```

### Request Body
```json
{
  "uan": "123456789012",
  "esiNo": "123456789012345",
  "aadharMasked": "XXXX XXXX 1234",
  "panNumber": "ABCDE1234F",
  "bankAccount": {
    "account_number": "1234567890",
    "ifsc_code": "ABCD0123456",
    "bank_name": "State Bank of India",
    "branch_name": "Mumbai Main Branch",
    "account_type": "Salary"
  },
  "previousEmployment": {
    "has_previous_employment": true,
    "employer_name": "Previous Company Pvt Ltd",
    "from_date": "2020-01-01",
    "to_date": "2024-12-31",
    "form_16_available": true
  }
}
```

### Field Descriptions

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `uan` | string | No | Universal Account Number (12 digits) |
| `esiNo` | string | No | ESI Number (15 digits) |
| `aadharMasked` | string | No | Masked Aadhar (last 4 digits visible) |
| `panNumber` | string | No | PAN Number (10 characters) |
| `bankAccount.account_number` | string | Yes | Bank account number |
| `bankAccount.ifsc_code` | string | Yes | IFSC code (11 characters) |
| `bankAccount.bank_name` | string | Yes | Bank name |
| `bankAccount.branch_name` | string | No | Branch name |
| `bankAccount.account_type` | string | Yes | Savings, Current, or Salary |
| `previousEmployment.has_previous_employment` | boolean | No | Has previous employment |
| `previousEmployment.employer_name` | string | No | Previous employer name |
| `previousEmployment.from_date` | string | No | Employment start date |
| `previousEmployment.to_date` | string | No | Employment end date |
| `previousEmployment.form_16_available` | boolean | No | Form 16 available |

### Response (Success)
```json
{
  "data": {
    "id": "emp-123",
    "employeeId": "EMP-2025-001",
    "uan": "123456789012",
    "esiNo": "123456789012345",
    "panNumber": "ABCDE1234F",
    "bankAccount": {
      "account_number": "1234567890",
      "ifsc_code": "ABCD0123456",
      "bank_name": "State Bank of India"
    },
    "status": "pending_documents",
    "updatedAt": "2025-01-15T11:00:00Z"
  },
  "message": "Statutory information updated successfully",
  "success": true
}
```

### Validation Rules

- **UAN**: Must be exactly 12 digits
- **ESI Number**: Must be exactly 15 digits
- **PAN Number**: Must be 10 characters (5 letters + 4 digits + 1 letter)
- **IFSC Code**: Must be 11 characters (4 letters + 0 + 6 alphanumeric)
- **Account Number**: Must be valid account number (no special characters)
- **Account Type**: Must be one of: Savings, Current, Salary
- **Previous Employment Dates**: To date must be after from date

---

## Step 4: Document Upload

### Endpoint
```http
POST /api/documents/upload
```

### Purpose
Upload required documents for the employee.

### Request Headers
```http
Content-Type: multipart/form-data
Authorization: Bearer <admin_token>
X-Tenant-Id: <tenant_id>
```

### Request Body (FormData)
```
employee_id: "EMP-2025-001"
document_type: "Aadhar Card"
file: <File>
category: "IDENTITY"
compliance_required: "true"
```

### Field Descriptions

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `employee_id` | string | Yes | Employee ID |
| `document_type` | string | Yes | Document type name |
| `file` | File | Yes | Document file (PDF, JPG, PNG) |
| `category` | string | Yes | IDENTITY, EDUCATION, EXPERIENCE, STATUTORY, OTHER |
| `compliance_required` | boolean | Yes | Is compliance required |

### Document Categories

- **IDENTITY**: Aadhar Card, PAN Card, Passport, Driving License
- **EDUCATION**: Degree Certificates, Mark Sheets, Certifications
- **EXPERIENCE**: Previous Employment Letters, Experience Certificates
- **STATUTORY**: Form 16, Tax Documents, UAN Documents
- **OTHER**: Other supporting documents

### Response (Success)
```json
{
  "data": {
    "id": "doc-123",
    "employee_id": "EMP-2025-001",
    "document_type": "Aadhar Card",
    "file_url": "https://cdn.etelios.com/documents/emp-123/aadhar.pdf",
    "file_name": "aadhar_card.pdf",
    "file_size": 245760,
    "mime_type": "application/pdf",
    "category": "IDENTITY",
    "compliance_required": true,
    "uploaded_at": "2025-01-15T12:00:00Z"
  },
  "message": "Document uploaded successfully",
  "success": true
}
```

### File Requirements

- **Max File Size**: 10 MB per file
- **Allowed Formats**: PDF, JPG, JPEG, PNG
- **File Naming**: Auto-generated or use original filename

### Multiple Document Upload

The frontend may upload multiple documents in sequence. Each document requires a separate API call.

---

## Step 5: Review & Submit

### Endpoint 1: Assign Role
```http
POST /api/hr/employees/{employeeId}/assign-role
```

### Request Body
```json
{
  "roleName": "Employee"
}
```

### Endpoint 2: Update Status
```http
PATCH /api/hr/employees/{employeeId}/status
```

### Request Body
```json
{
  "status": "ACTIVE"
}
```

### Endpoint 3: Complete Onboarding
```http
POST /api/hr/employees/{employeeId}/complete-onboarding
```

### Request Body
```json
{
  "system_access": {
    "create_system_account": true,
    "role_name": "Employee",
    "default_password": "TempPassword123!",
    "password_options": {
      "force_change_on_first_login": true,
      "send_via_email": true,
      "send_via_sms": true
    },
    "notifications": {
      "email_welcome": true,
      "email_credentials": true,
      "email_completion": true,
      "email_training": true,
      "email_policies": true,
      "sms_welcome": true,
      "sms_credentials": true,
      "sms_reminder": true,
      "notify_manager": true,
      "notify_hr": true
    }
  }
}
```

### Response (Success)
```json
{
  "data": {
    "employee_id": "EMP-2025-001",
    "status": "ACTIVE",
    "onboarding_completed": true,
    "system_account_created": true,
    "credentials_sent": true,
    "completed_at": "2025-01-15T13:00:00Z"
  },
  "message": "Employee onboarding completed successfully",
  "success": true
}
```

### System Account Creation

When `create_system_account` is `true`, the backend should:
1. Create user account in authentication system
2. Assign the specified role
3. Set default password
4. Send credentials via email/SMS if requested
5. Trigger welcome notifications
6. Notify manager and HR team

---

## Draft Management

### Save Draft

#### Endpoint
```http
POST /api/hr/onboarding/draft
```

#### Request Body
```json
{
  "step": 1,
  "data": {
    "employee_id": "EMP-2025-001",
    "name": "John Doe",
    "email": "john.doe@example.com",
    ...
  }
}
```

#### Response
```json
{
  "data": {
    "draft_id": "draft-123",
    "step": 1,
    "saved_at": "2025-01-15T10:00:00Z"
  },
  "message": "Draft saved successfully",
  "success": true
}
```

### Get Draft

#### Endpoint
```http
GET /api/hr/onboarding/draft
```

#### Response
```json
{
  "data": {
    "step": 2,
    "basic_info": { ... },
    "work_details": { ... },
    "statutory_info": { ... },
    "saved_at": "2025-01-15T10:00:00Z"
  },
  "success": true
}
```

---

## Data Models

### Complete Onboarding Data Structure

```typescript
interface OnboardingData {
  basic_info: {
    employee_id?: string
    code?: string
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
  
  work_details: {
    designation: string
    department: string
    role_family: string
    grade_band?: string
    joining_date: string
    confirmation_date?: string
    store_id: string
    work_location_city: string
    work_location_state: string
    work_location_pincode: string
    reporting_manager_id: string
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
  
  statutory_info: {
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
    document_type: string
    file_url: string
    category: 'IDENTITY' | 'EDUCATION' | 'EXPERIENCE' | 'STATUTORY' | 'OTHER'
    compliance_required: boolean
  }>
  
  system_access: {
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

## Error Handling

### Common Error Codes

| Error Code | HTTP Status | Description |
|------------|-------------|-------------|
| `DUPLICATE_EMAIL` | 409 | Email already exists |
| `DUPLICATE_EMPLOYEE_ID` | 409 | Employee ID already exists |
| `INVALID_PHONE` | 400 | Invalid phone number format |
| `INVALID_EMAIL` | 400 | Invalid email format |
| `INVALID_DATE` | 400 | Invalid date format |
| `INVALID_PAN` | 400 | Invalid PAN number format |
| `INVALID_IFSC` | 400 | Invalid IFSC code format |
| `INVALID_UAN` | 400 | Invalid UAN format |
| `MISSING_REQUIRED_FIELD` | 400 | Required field is missing |
| `FILE_TOO_LARGE` | 413 | File size exceeds limit |
| `INVALID_FILE_TYPE` | 400 | File type not allowed |
| `STORE_NOT_FOUND` | 404 | Store ID not found |
| `MANAGER_NOT_FOUND` | 404 | Reporting manager not found |

### Error Response Format

```json
{
  "message": "Validation failed",
  "error": "INVALID_PAN",
  "code": "ERR_001",
  "details": {
    "pan_number": "PAN number must be 10 characters (5 letters + 4 digits + 1 letter)"
  },
  "timestamp": "2025-01-15T10:00:00Z",
  "success": false
}
```

---

## Validation Rules

### Step 1: Basic Information

- ✅ **Name**: Required, min 2 characters, max 100 characters
- ✅ **Email**: Required, valid email format, unique
- ✅ **Phone**: Required, 10 digits (Indian format), can include +91
- ✅ **Date of Birth**: Required, valid date, employee must be 18+ years
- ✅ **Address Line 1**: Required, min 5 characters
- ✅ **City**: Required, min 2 characters
- ✅ **State**: Required, must be valid Indian state
- ✅ **Pincode**: Required, exactly 6 digits
- ✅ **Employee ID**: Auto-generated if not provided, must be unique if provided

### Step 2: Work Details

- ✅ **Designation**: Required, min 2 characters
- ✅ **Department**: Required, must be valid department
- ✅ **Role Family**: Required, must be one of: Sales, Optometry, Tech, Finance, HR, Operations, Warehouse, Lab, Fitting, Delivery
- ✅ **Joining Date**: Required, valid date
- ✅ **Store ID**: Required, must be valid store ID
- ✅ **Reporting Manager ID**: Required, must be valid employee ID
- ✅ **Employee Status**: Required, must be one of: ACTIVE, INACTIVE, ON_LEAVE, TERMINATED
- ✅ **Base Salary**: If provided, must be positive number
- ✅ **PAN Number**: If provided, must be 10 characters (5 letters + 4 digits + 1 letter)

### Step 3: Statutory Information

- ✅ **Bank Account Number**: Required, min 9 digits, max 18 digits
- ✅ **IFSC Code**: Required, exactly 11 characters (4 letters + 0 + 6 alphanumeric)
- ✅ **Bank Name**: Required, min 2 characters
- ✅ **Account Type**: Required, must be one of: Savings, Current, Salary
- ✅ **UAN**: If provided, exactly 12 digits
- ✅ **ESI Number**: If provided, exactly 15 digits
- ✅ **PAN Number**: If provided, exactly 10 characters
- ✅ **Declaration**: Both checkboxes must be accepted

### Step 4: Documents

- ✅ **File**: Required, max 10 MB
- ✅ **File Type**: PDF, JPG, JPEG, PNG only
- ✅ **Document Type**: Required, min 2 characters
- ✅ **Category**: Required, must be one of: IDENTITY, EDUCATION, EXPERIENCE, STATUTORY, OTHER

### Step 5: Review & Submit

- ✅ **System Access**: If creating account, role name required
- ✅ **All Previous Steps**: Must be completed before final submission

---

## API Endpoints Summary

| Step | Method | Endpoint | Purpose |
|------|--------|----------|---------|
| 1 | POST | `/api/auth/register` | Register employee |
| 2 | POST | `/api/hr/employees` | Create employee record |
| 3 | PATCH | `/api/hr/employees/{id}` | Update statutory info |
| 4 | POST | `/api/documents/upload` | Upload documents |
| 5 | POST | `/api/hr/employees/{id}/assign-role` | Assign role |
| 5 | PATCH | `/api/hr/employees/{id}/status` | Update status |
| 5 | POST | `/api/hr/employees/{id}/complete-onboarding` | Complete onboarding |
| Draft | POST | `/api/hr/onboarding/draft` | Save draft |
| Draft | GET | `/api/hr/onboarding/draft` | Get draft |

---

## Environment Variables

```bash
# API Base URLs
NEXT_PUBLIC_API_BASE_URL=https://api.etelios.com/api
NEXT_PUBLIC_AUTH_API_URL=https://api.etelios.com/api/auth
NEXT_PUBLIC_HR_API_URL=https://api.etelios.com/api/hr
NEXT_PUBLIC_DOCUMENTS_API_URL=https://api.etelios.com/api/documents
NEXT_PUBLIC_ONBOARDING_API_URL=https://api.etelios.com/api/hr/onboarding
```

---

## Testing Checklist

### Step 1 Testing
- [ ] Register with valid data
- [ ] Register with duplicate email (should fail)
- [ ] Register with invalid email format (should fail)
- [ ] Register with invalid phone (should fail)
- [ ] Auto-generate employee ID when not provided

### Step 2 Testing
- [ ] Create employee with valid work details
- [ ] Create employee with invalid store ID (should fail)
- [ ] Create employee with invalid manager ID (should fail)
- [ ] Auto-calculate confirmation date

### Step 3 Testing
- [ ] Update with valid bank details
- [ ] Update with invalid IFSC (should fail)
- [ ] Update with invalid PAN (should fail)
- [ ] Update without declaration acceptance (should fail)

### Step 4 Testing
- [ ] Upload valid document
- [ ] Upload file larger than 10MB (should fail)
- [ ] Upload invalid file type (should fail)
- [ ] Upload multiple documents

### Step 5 Testing
- [ ] Complete onboarding successfully
- [ ] Create system account
- [ ] Send credentials via email/SMS
- [ ] Trigger notifications

### Draft Testing
- [ ] Save draft at each step
- [ ] Retrieve saved draft
- [ ] Resume from saved draft

---

## Support & Contact

For questions or issues regarding employee onboarding API:

1. Check this documentation first
2. Review validation rules
3. Check error responses for debugging
4. Contact the frontend development team

---

**Document Version:** 1.0.0  
**Last Updated:** January 2025  
**Maintained By:** Frontend Development Team




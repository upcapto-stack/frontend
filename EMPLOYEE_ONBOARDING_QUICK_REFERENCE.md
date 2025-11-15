# Employee Onboarding API - Quick Reference

**Quick reference guide for backend developers**

---

## Onboarding Steps Overview

```
Step 1: Basic Information → POST /api/auth/register
Step 2: Work Details → POST /api/hr/employees
Step 3: Statutory Info → PATCH /api/hr/employees/{id}
Step 4: Documents → POST /api/documents/upload
Step 5: Complete → POST /api/hr/employees/{id}/complete-onboarding
```

---

## Step 1: Basic Information

### Endpoint
```http
POST /api/auth/register
```

### Required Fields
```json
{
  "employee_id": "EMP-2025-001",
  "name": "John Doe",
  "email": "john.doe@example.com",
  "phone": "+91 98765 43210",
  "password": "TempPassword123!",
  "role": "employee",
  "date_of_birth": "1990-01-15",
  "address": {
    "address_line_1": "123, Main Street",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001",
    "country": "India"
  }
}
```

### Validation
- Email: Valid format, unique
- Phone: 10 digits (Indian format)
- Pincode: Exactly 6 digits
- Date of Birth: Valid date, 18+ years

---

## Step 2: Work Details

### Endpoint
```http
POST /api/hr/employees
```

### Required Fields
```json
{
  "employeeId": "EMP-2025-001",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "phone": "+91 98765 43210",
  "jobTitle": "Sales Executive",
  "department": "Sales",
  "storeId": "store-123",
  "designation": "Sales Executive",
  "role_family": "Sales",
  "joining_date": "2025-01-15",
  "reporting_manager_id": "manager-123",
  "employee_status": "ACTIVE"
}
```

### Auto-Calculated
- `confirmation_date`: 6 months from joining_date

### Optional Fields
- `base_salary`, `target_sales`
- `pf_applicable`, `esic_applicable`, `pt_applicable`, `tds_applicable`
- `pan_number`, `tax_state`
- `leave_entitlements`
- `incentive_slabs`

---

## Step 3: Statutory Information

### Endpoint
```http
PATCH /api/hr/employees/{employeeId}
```

### Required Fields
```json
{
  "bankAccount": {
    "account_number": "1234567890",
    "ifsc_code": "ABCD0123456",
    "bank_name": "State Bank of India",
    "account_type": "Salary"
  }
}
```

### Optional Fields
```json
{
  "uan": "123456789012",
  "esiNo": "123456789012345",
  "panNumber": "ABCDE1234F",
  "previousEmployment": {
    "has_previous_employment": true,
    "employer_name": "Previous Company",
    "from_date": "2020-01-01",
    "to_date": "2024-12-31"
  }
}
```

### Validation
- IFSC: 11 characters (4 letters + 0 + 6 alphanumeric)
- PAN: 10 characters (5 letters + 4 digits + 1 letter)
- UAN: 12 digits
- ESI: 15 digits

---

## Step 4: Document Upload

### Endpoint
```http
POST /api/documents/upload
Content-Type: multipart/form-data
```

### FormData Fields
```
employee_id: "EMP-2025-001"
document_type: "Aadhar Card"
file: <File>
category: "IDENTITY"
compliance_required: "true"
```

### Categories
- `IDENTITY` - Aadhar, PAN, Passport
- `EDUCATION` - Degrees, Certificates
- `EXPERIENCE` - Experience Letters
- `STATUTORY` - Form 16, Tax Docs
- `OTHER` - Other documents

### File Requirements
- Max Size: 10 MB
- Formats: PDF, JPG, JPEG, PNG

---

## Step 5: Complete Onboarding

### Assign Role
```http
POST /api/hr/employees/{employeeId}/assign-role
Body: { "roleName": "Employee" }
```

### Update Status
```http
PATCH /api/hr/employees/{employeeId}/status
Body: { "status": "ACTIVE" }
```

### Complete Onboarding
```http
POST /api/hr/employees/{employeeId}/complete-onboarding
Body: {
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
      "notify_manager": true,
      "notify_hr": true
    }
  }
}
```

---

## Draft Management

### Save Draft
```http
POST /api/hr/onboarding/draft
Body: {
  "step": 1,
  "data": { ... }
}
```

### Get Draft
```http
GET /api/hr/onboarding/draft
```

---

## Common Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `DUPLICATE_EMAIL` | 409 | Email exists |
| `DUPLICATE_EMPLOYEE_ID` | 409 | Employee ID exists |
| `INVALID_PHONE` | 400 | Invalid phone |
| `INVALID_EMAIL` | 400 | Invalid email |
| `INVALID_PAN` | 400 | Invalid PAN |
| `INVALID_IFSC` | 400 | Invalid IFSC |
| `FILE_TOO_LARGE` | 413 | File > 10MB |
| `STORE_NOT_FOUND` | 404 | Invalid store |
| `MANAGER_NOT_FOUND` | 404 | Invalid manager |

---

## Response Format

### Success
```json
{
  "data": { ... },
  "message": "Success message",
  "success": true
}
```

### Error
```json
{
  "message": "Error message",
  "error": "ERROR_CODE",
  "code": "ERR_001",
  "details": { ... },
  "success": false
}
```

---

## Request Headers (All Requests)

```
Content-Type: application/json
Authorization: Bearer <admin_token>
X-Tenant-Id: <tenant_id>
```

---

## Field Validation Summary

### Step 1
- Name: Required, 2-100 chars
- Email: Required, valid format, unique
- Phone: Required, 10 digits
- DOB: Required, valid date, 18+
- Address: Required fields
- Pincode: Required, 6 digits

### Step 2
- Designation: Required
- Department: Required
- Role Family: Required (Sales, Optometry, Tech, etc.)
- Joining Date: Required, valid date
- Store ID: Required, valid store
- Manager ID: Required, valid employee

### Step 3
- Bank Account: Required
- IFSC: Required, 11 chars
- Bank Name: Required
- Account Type: Required (Savings/Current/Salary)
- Declaration: Both must be accepted

### Step 4
- File: Required, max 10MB
- Document Type: Required
- Category: Required (IDENTITY/EDUCATION/EXPERIENCE/STATUTORY/OTHER)

---

## Quick Test Examples

### Step 1 Test
```bash
curl -X POST /api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "employee_id": "EMP-2025-001",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "password": "TempPassword123!",
    "role": "employee",
    "date_of_birth": "1990-01-15",
    "address": {
      "address_line_1": "123 Main St",
      "city": "Mumbai",
      "state": "Maharashtra",
      "pincode": "400001"
    }
  }'
```

### Step 2 Test
```bash
curl -X POST /api/hr/employees \
  -H "Content-Type: application/json" \
  -d '{
    "employeeId": "EMP-2025-001",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "jobTitle": "Sales Executive",
    "department": "Sales",
    "storeId": "store-123",
    "joining_date": "2025-01-15",
    "reporting_manager_id": "manager-123",
    "employee_status": "ACTIVE"
  }'
```

### Step 3 Test
```bash
curl -X PATCH /api/hr/employees/EMP-2025-001 \
  -H "Content-Type: application/json" \
  -d '{
    "bankAccount": {
      "account_number": "1234567890",
      "ifsc_code": "ABCD0123456",
      "bank_name": "SBI",
      "account_type": "Salary"
    }
  }'
```

---

**For detailed documentation, see:** `EMPLOYEE_ONBOARDING_API_DOCUMENTATION.md`




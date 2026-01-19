# Employee Onboarding System - Complete Documentation

**Generated Date:** January 19, 2026  
**System:** HRMS Frontend - Employee Onboarding & Management  
**Recent Changes:** Added salary breakdown fields (Annual CTC, Basic, HRA, Special Allowance, PF Employer, Gratuity, Other Allowances), Gender field, Avatar display with image support

---

## Table of Contents

1. [System Overview](#system-overview)
2. [Onboarding Flow](#onboarding-flow)
3. [Step 1: Basic Information](#step-1-basic-information)
4. [Step 2: Work Details & Compensation](#step-2-work-details--compensation)
5. [Employee View Page](#employee-view-page)
6. [Employee Edit Page](#employee-edit-page)
7. [API Endpoints](#api-endpoints)
8. [Data Models](#data-models)

---

## System Overview

The HRMS Employee Onboarding System is a multi-step form that collects comprehensive employee information including:
- Personal details
- Work information
- Salary & compensation structure
- Work location
- Statutory compliance
- Bank details
- Document uploads

---

## Onboarding Flow

### Navigation Flow
```
/employees/onboarding/step1 → /employees/onboarding/step2 → /employees/onboarding/step3 → /employees/{id}
```

### Storage Mechanism
- **Local Storage**: `onboarding-data` key stores draft data
- **Backend Draft API**: `/api/hr/onboarding/draft` for server-side persistence

---

## Step 1: Basic Information

**Route:** `/employees/onboarding/step1`  
**File:** `packages/hrms-mfe/app/employees/onboarding/step1/page.tsx`

### Field Details

#### Personal Details

| Field Name | Key | Type | Required | Validation | Default | Description |
|------------|-----|------|----------|------------|---------|-------------|
| Employee ID | `employee_id` | String | Yes | Auto-generated or manual | `EMP-{YEAR}-{TIMESTAMP}` | Unique employee identifier |
| Code | `code` | String | Yes | Auto-generated or manual | `{COMPANY}-SALES-{TIMESTAMP}` | Employee code |
| Full Name | `name` | String | Yes | Non-empty | - | Employee full name |
| Father Name | `father_name` | String | No | - | - | Father's name |
| Date of Birth | `date_of_birth` | Date | Yes | Valid date, max today | - | DOB in YYYY-MM-DD format |
| Gender | `gender` | Enum | Yes | Male/Female/Other | - | Employee gender |
| Email | `email` | String (Email) | Yes | Valid email format | - | Official email address |
| Phone | `phone` | String | Yes | Indian mobile: 10 digits (6-9) | - | Contact number, formatted as `+91 XXXXX XXXXX` |
| Aadhar Number | `aadhar_number` | String | No | 12 digits, formatted | - | Formatted as `XXXX XXXX XXXX` |

#### Current Address

| Field Name | Key | Type | Required | Validation | Description |
|------------|-----|------|----------|------------|-------------|
| Address Line 1 | `current_address.address_line_1` | String | Yes | Non-empty | Street address |
| Address Line 2 | `current_address.address_line_2` | String | No | - | Apartment, building |
| State | `current_address.state` | Enum | Yes | From Indian states list | State/UT selection |
| City | `current_address.city` | String | Yes | From state cities list or custom | City with autocomplete |
| Pincode | `current_address.pincode` | String | Yes | 6 digits | Auto-fetched or manual |
| Country | `current_address.country` | String | No | - | Default: "India" |

**States List:** 28 states + 8 Union Territories (Andhra Pradesh, Arunachal Pradesh, Assam, Bihar, Chhattisgarh, Goa, Gujarat, Haryana, Himachal Pradesh, Jharkhand, Karnataka, Kerala, Madhya Pradesh, Maharashtra, Manipur, Meghalaya, Mizoram, Nagaland, Odisha, Punjab, Rajasthan, Sikkim, Tamil Nadu, Telangana, Tripura, Uttar Pradesh, Uttarakhand, West Bengal, Andaman and Nicobar Islands, Chandigarh, Dadra and Nagar Haveli and Daman and Diu, Delhi, Jammu and Kashmir, Ladakh, Lakshadweep, Puducherry)

**City Autocomplete:** Top 10 cities per state with search functionality

**Pincode Auto-fetch:** 
- API: `https://api.postalpincode.in/postoffice/{city}` (primary)
- Fallback: `https://nominatim.openstreetmap.org/search`
- Warning: Auto-filled pincode may be inaccurate for large cities

#### Emergency Contact

| Field Name | Key | Type | Required | Validation | Description |
|------------|-----|------|----------|------------|-------------|
| Contact Name | `emergency_contact.name` | String | Yes | Non-empty | Emergency contact person name |
| Relationship | `emergency_contact.relationship` | Enum | Yes | Father/Mother/Spouse/Sibling/Child/Friend/Other | Relationship with employee |
| Contact Phone | `emergency_contact.phone` | String | Yes | 10 digits (6-9) | Emergency contact number |

### Frontend Payload (Step 1)

```json
{
  "employee_id": "EMP-2026-123456",
  "code": "ETELIOS-SALES-123456",
  "name": "Rajesh Kumar",
  "father_name": "Suresh Kumar",
  "date_of_birth": "1990-05-15",
  "gender": "Male",
  "email": "rajesh.kumar@company.com",
  "phone": "+91 98765 43210",
  "aadhar_number": "1234 5678 9012",
  "current_address": {
    "address_line_1": "123, MG Road",
    "address_line_2": "Near City Mall",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001",
    "country": "India"
  },
  "emergency_contact": {
    "name": "Suresh Kumar",
    "relationship": "Father",
    "phone": "+91 98765 00000"
  }
}
```

### API Endpoint (Draft Save - Step 1)

**Endpoint:** `POST /api/hr/onboarding/draft`

**Request:**
```json
{
  "step": 1,
  "data": {
    // ... Step 1 payload above
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "Draft saved successfully",
  "draftId": "draft_123456"
}
```

---

## Step 2: Work Details & Compensation

**Route:** `/employees/onboarding/step2`  
**File:** `packages/hrms-mfe/app/employees/onboarding/step2/page.tsx`

### Field Details

#### Work Information

| Field Name | Key | Type | Required | Validation | Description |
|------------|-----|------|----------|------------|-------------|
| Designation | `designation` | String | Yes | From suggestions or custom | Job title/designation |
| Department | `department` | Enum | Yes | From API or fallback list | Department name |
| Role Family | `role_family` | Enum | Yes | From department list | Role category |
| Grade Band | `grade_band` | String | No | Custom input with suggestions | M1, E2, Band A, L3, etc. |
| Joining Date | `joining_date` | Date | Yes | Valid date | Date of joining |
| Confirmation Date | `confirmation_date` | Date | Auto | Auto-calculated (DOJ + 6 months) | Date of confirmation |
| Employee Status | `employee_status` | Enum | Yes | ACTIVE/INACTIVE/ON_LEAVE/TERMINATED | Current status |
| Category | `category` | Enum | No | SALES/BACKEND/LAB/HR/MANAGEMENT/TECH | Employee category |

**Designation Suggestions:** CEO, COO, CFO, CTO, Director, General Manager, Regional Manager, Area Manager, Sales Head, ASM (Area Sales Manager), Sales Manager, Store Manager, HR Manager, Finance Manager, Operations Manager, Team Lead, Supervisor, Sales Executive, HR Executive, Accountant, Software Engineer, Optometrist, Lab Technician, Store Associate, etc.

**Grade Band Suggestions:** A-F, M1-M5, E1-E5, S1-S5, J1-J3, L1-L7, G1-G7, Band A-D, Band 1-5, P1-P5, T1-T5

#### Work Location

| Field Name | Key | Type | Required | Validation | Description |
|------------|-----|------|----------|------------|-------------|
| Store/Location Type | `store_id` | String | Optional | From stores API | Store selection or Backoffice/Office |
| Selected Store | `selected_store` | Object | Optional | Store details | Full store object with details |
| Work Location City | `work_location_city` | String | Yes | Auto or manual | City of work location |
| Work Location State | `work_location_state` | String | Yes | Auto or manual | State of work location |
| Work Location Pincode | `work_location_pincode` | String | Yes | 6 digits | Pincode of work location |

**Store Options:**
- None (Manual Entry)
- Backoffice
- Office
- Store List from API: `/api/hr/stores` (limit: 200)

#### Reporting Structure

| Field Name | Key | Type | Required | Validation | Description |
|------------|-----|------|----------|------------|-------------|
| Reporting Manager ID | `reporting_manager_id` | String | Optional | From eligible managers | Manager's employee ID |
| Reporting Manager Name | `reporting_manager_name` | String | Optional | Auto-filled | Manager's name |
| Selected Manager | `selected_manager` | Object | Optional | Full manager object | Complete manager details |

**Eligible Managers:**
- Filtered by same department
- Active employees only
- Department manager suggested automatically

#### Salary & Compensation

| Field Name | Key | Type | Required | Format | Description |
|------------|-----|------|----------|--------|-------------|
| Annual CTC | `annual_ctc` | Number | Yes | Currency (INR) | Total annual cost to company |
| Basic Salary | `salary_breakdown.basic` | Number | No | Currency (INR) | Basic salary (annual) |
| HRA | `salary_breakdown.hra` | Number | No | Currency (INR) | House Rent Allowance (annual) |
| Special Allowance | `salary_breakdown.special_allowance` | Number | No | Currency (INR) | Special allowances (annual) |
| PF Employer Contribution | `salary_breakdown.pf_employer` | Number | No | Currency (INR) | Employer PF contribution (annual) |
| Gratuity | `salary_breakdown.gratuity` | Number | No | Currency (INR) | Gratuity provision (annual) |
| Other Allowances | `salary_breakdown.other_allowances` | Number | No | Currency (INR) | Other allowances (annual) |

**Monthly Gross Salary:** Auto-calculated as `annual_ctc / 12` (displayed for reference only, not stored)

#### Sales-Specific Fields (Conditional - Only for Sales Department)

| Field Name | Key | Type | Required | Condition | Description |
|------------|-----|------|----------|-----------|-------------|
| Category | `category` | Enum | No | If department = Sales | SALES/BACKEND/LAB/HR/MANAGEMENT/TECH |
| Target Sales | `target_sales` | Number | No | If department = Sales | Monthly/Annual sales target |

#### Statutory Applicability

| Field Name | Key | Type | Default | Description |
|------------|-----|------|---------|-------------|
| PF Applicable | `pf_applicable` | Boolean | false | Provident Fund applicable |
| ESIC Applicable | `esic_applicable` | Boolean | false | ESIC applicable |
| PT Applicable | `pt_applicable` | Boolean | false | Professional Tax applicable |
| TDS Applicable | `tds_applicable` | Boolean | false | TDS applicable |

#### Tax & Leave Details (Sales Employees)

| Field Name | Key | Type | Required | Description |
|------------|-----|------|----------|-------------|
| PAN Number | `pan_number` | String | No | PAN for tax calculation |
| Tax State | `tax_state` | Enum | No | State for tax calculation |
| Casual Leave | `leave_entitlements.casual_leave` | Number | No | Default: 12 |
| Sick Leave | `leave_entitlements.sick_leave` | Number | No | Default: 12 |
| Privilege Leave | `leave_entitlements.privilege_leave` | Number | No | Default: 21 |

#### Incentive Slabs (Only for Sales Department Employees)

| Field Name | Key | Type | Description |
|------------|-----|------|-------------|
| Incentive Slabs Array | `incentive_slabs` | Array | Array of incentive slab objects (Sales employees only) |

**Incentive Slab Object:**
```json
{
  "name": "Slab 1",
  "min_sales": 100000,
  "max_sales": 200000,
  "incentive_percentage": 2.5,
  "active": true
}
```

**Note:** Incentive slabs, target sales, PAN number, tax state, and leave entitlements are **only applicable for Sales department employees**. These fields will be hidden for non-sales employees.

### Frontend Payload (Step 2)

```json
{
  "designation": "Sales Manager",
  "department": "Sales",
  "role_family": "Sales",
  "grade_band": "M2",
  "joining_date": "2026-02-01",
  "confirmation_date": "2026-08-01",
  "store_id": "store_123",
  "selected_store": {
    "id": "store_123",
    "name": "Store A - Mumbai",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001",
    "address": "123, MG Road"
  },
  "work_location_city": "Mumbai",
  "work_location_state": "Maharashtra",
  "work_location_pincode": "400001",
  "reporting_manager_id": "emp_456",
  "reporting_manager_name": "Suresh Sharma",
  "selected_manager": {
    "id": "emp_456",
    "name": "Suresh Sharma",
    "designation": "Regional Sales Manager",
    "department": "Sales"
  },
  "employee_status": "ACTIVE",
  "category": "SALES",
  "annual_ctc": "720000",
  "salary_breakdown": {
    "basic": "360000",
    "hra": "144000",
    "special_allowance": "120000",
    "pf_employer": "43200",
    "gratuity": "28800",
    "other_allowances": "24000"
  },
  "target_sales": "500000",
  "pf_applicable": true,
  "esic_applicable": false,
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
      "name": "Bronze",
      "min_sales": 0,
      "max_sales": 300000,
      "incentive_percentage": 1.5,
      "active": true
    },
    {
      "name": "Silver",
      "min_sales": 300001,
      "max_sales": 500000,
      "incentive_percentage": 2.5,
      "active": true
    },
    {
      "name": "Gold",
      "min_sales": 500001,
      "max_sales": 999999999,
      "incentive_percentage": 3.5,
      "active": true
    }
  ]
}
```

### API Endpoints (Step 2)

#### 1. Fetch Departments

**Endpoint:** `GET /api/hr/departments`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "dept_123",
      "code": "SALES",
      "name": "Sales",
      "description": "Sales Department",
      "managerId": "emp_456"
    },
    {
      "id": "dept_124",
      "code": "HR",
      "name": "HR",
      "description": "Human Resources",
      "managerId": "emp_789"
    }
  ]
}
```

#### 2. Fetch Employees (for Reporting Manager)

**Endpoint:** `GET /api/hr/employees?status=ACTIVE&limit=200&page=1`

**Response:**
```json
{
  "success": true,
  "employees": [
    {
      "id": "emp_456",
      "employeeId": "EMP-2025-001",
      "name": "Suresh Sharma",
      "fullName": "Suresh Sharma",
      "firstName": "Suresh",
      "lastName": "Sharma",
      "designation": "Regional Sales Manager",
      "department": "Sales",
      "departmentId": "dept_123",
      "status": "ACTIVE",
      "email": "suresh.sharma@company.com",
      "phone": "+91 98765 00001"
    }
  ],
  "total": 150,
  "page": 1,
  "limit": 200
}
```

#### 3. Fetch Stores

**Endpoint:** `GET /api/hr/stores?limit=200&page=1`

**Response:**
```json
{
  "success": true,
  "stores": [
    {
      "id": "store_123",
      "storeId": "STR-001",
      "code": "STR-001",
      "name": "Store A - Mumbai",
      "storeName": "Store A",
      "city": "Mumbai",
      "state": "Maharashtra",
      "pincode": "400001",
      "address": "123, MG Road, Mumbai",
      "location": {
        "city": "Mumbai",
        "state": "Maharashtra",
        "pincode": "400001",
        "address": "123, MG Road"
      }
    }
  ],
  "total": 50,
  "page": 1,
  "limit": 200
}
```

---

## Employee View Page

**Route:** `/employees/[id]`  
**File:** `packages/hrms-mfe/app/employees/[id]/page.tsx`

### Display Fields

#### Overview Tab - Personal Details

| Display Label | Source Key | Format | Description |
|---------------|------------|--------|-------------|
| Full Name | `fullName` | Text | Employee's full name |
| First Name | `firstName` | Text | First name |
| Last Name | `lastName` | Text | Last name |
| Date of Birth | `dob` | Date (en-IN) | DOB formatted |
| Gender | `gender` | Text | Gender |
| Employee ID | `employeeId` | Text | Unique ID |
| Code | `code` | Text | Employee code |

#### Overview Tab - Employment Details

| Display Label | Source Key | Format | Description |
|---------------|------------|--------|-------------|
| Join Date | `doj` | Date (en-IN) | Date of joining |
| Confirmation Date | `confirmationDate` | Date (en-IN) | Confirmation date |
| Department | `department` | Text | Department name |
| Designation | `designation` | Text | Job title |
| Reporting Manager | `reportingManagerName` | Text | Manager's name |

#### Overview Tab - Salary & Compensation (NEW)

| Display Label | Source Key | Format | Description |
|---------------|------------|--------|-------------|
| Annual CTC | `annual_ctc` | Currency (₹) | Total annual CTC |
| Monthly Gross | Calculated | Currency (₹) | `annual_ctc / 12` |
| Basic | `salary_breakdown.basic` | Currency (₹) | Annual basic salary |
| HRA | `salary_breakdown.hra` | Currency (₹) | Annual HRA |
| Special Allowance | `salary_breakdown.special_allowance` | Currency (₹) | Annual special allowance |
| PF Employer | `salary_breakdown.pf_employer` | Currency (₹) | Annual PF employer contribution |
| Gratuity | `salary_breakdown.gratuity` | Currency (₹) | Annual gratuity |
| Other Allowances | `salary_breakdown.other_allowances` | Currency (₹) | Annual other allowances |

#### Overview Tab - Current Address

| Display Label | Source Key | Description |
|---------------|------------|-------------|
| Address | `currentAddress.lines[0]` | Address Line 1 |
| | `currentAddress.lines[1]` | Address Line 2 |
| | `currentAddress.city, state pincode` | City, State, Pincode |
| | `currentAddress.country` | Country |

#### Overview Tab - Work Location

| Display Label | Source Key | Description |
|---------------|------------|-------------|
| Store | `workLocation.storeName` or `storeName` | Store name |
| City | `workLocation.city` or `storeCity` | Work city |
| State | `workLocation.state` or `storeState` | Work state |
| Pincode | `workLocation.pincode` or `storePincode` | Work pincode |

#### Overview Tab - Emergency Contact

| Display Label | Source Key | Description |
|---------------|------------|-------------|
| Name | `emergencyContact.name` | Contact person name |
| Relationship | `emergencyContact.relationship` | Relationship |
| Phone | `emergencyContact.phone` | Contact number |

#### Work Details Tab

| Display Label | Source Key | Description |
|---------------|------------|-------------|
| Designation | `designation` | Job designation |
| Job Title | `jobTitle` | Job title |
| Role Family | `roleFamily` | Role family |
| Grade Band | `gradeBand` | Grade band |
| Department | `department` | Department name |
| Status | `status` | Employment status with badge |
| Previous Employer | `previousEmployment.employer_name` | If applicable |
| Employment Duration | `previousEmployment.from_date` to `to_date` | If applicable |
| Form 16 Available | `previousEmployment.form_16_available` | Yes/No |

#### Statutory Tab

| Display Label | Source Key | Format | Description |
|---------------|------------|--------|-------------|
| UAN (EPF) | `uan` | Monospace | Universal Account Number |
| ESI Number | `esiNo` | Monospace | ESI number |
| PAN Number | `panNumber` | Monospace | PAN card number |
| Aadhar (Masked) | `aadharMasked` | Monospace | Masked Aadhar (XXXX XXXX 9012) |

#### Bank Details Tab

| Display Label | Source Key | Description |
|---------------|------------|-------------|
| Account Number | `bankAccount.accountNumber` | Bank account number |
| IFSC Code | `bankAccount.ifscCode` | IFSC code |
| Bank Name | `bankAccount.bankName` | Bank name |
| Branch Name | `bankAccount.branchName` | Branch name |
| Account Type | `bankAccount.accountType` | Savings/Current/Salary |

#### Documents Tab

| Display Label | Source Key | Description |
|---------------|------------|-------------|
| Document Type | `documents[].type` | Document category |
| Upload Date | `documents[].uploaded_at` | Upload timestamp |
| Actions | `documents[].url` | Download/Share buttons |

#### Benefits Tab

| Display Label | Source Key | Description |
|---------------|------------|-------------|
| Benefits List | `benefits[]` | Array of benefit names |
| Performance | `performance` | Rating out of 5 |
| Attendance | `attendance` | Percentage |
| Leaves | `leaves` | Leaves taken |
| Training | `training` | Training courses completed |

### API Endpoint (View Employee)

**Endpoint:** `GET /api/hr/employees/{id}`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "emp_123",
    "employeeId": "EMP-2026-123456",
    "code": "ETELIOS-SALES-123456",
    "firstName": "Rajesh",
    "lastName": "Kumar",
    "fullName": "Rajesh Kumar",
    "email": "rajesh.kumar@company.com",
    "phone": "+91 98765 43210",
    "avatar": "https://example.com/avatar.jpg",
    "department": "Sales",
    "designation": "Sales Manager",
    "jobTitle": "Sales Manager",
    "roleFamily": "Sales",
    "gradeBand": "M2",
    "grade_band": "M2",
  "status": "active",
  "annual_ctc": "720000",
  "salary_breakdown": {
      "basic": "360000",
      "hra": "144000",
      "special_allowance": "120000",
      "pf_employer": "43200",
      "gratuity": "28800",
      "other_allowances": "24000"
    },
    "doj": "2026-02-01T00:00:00.000Z",
    "dob": "1990-05-15T00:00:00.000Z",
    "gender": "Male",
    "confirmationDate": "2026-08-01T00:00:00.000Z",
    "reportingManager": "emp_456",
    "reportingManagerName": "Suresh Sharma",
    "workLocation": {
      "storeId": "store_123",
      "storeName": "Store A - Mumbai",
      "city": "Mumbai",
      "state": "Maharashtra",
      "pincode": "400001"
    },
    "currentAddress": {
      "lines": ["123, MG Road", "Near City Mall"],
      "city": "Mumbai",
      "state": "Maharashtra",
      "pincode": "400001",
      "country": "India"
    },
    "emergencyContact": {
      "name": "Suresh Kumar",
      "relationship": "Father",
      "phone": "+91 98765 00000"
    },
    "uan": "123456789012",
    "esiNo": "1234567890123",
    "panNumber": "ABCDE1234F",
    "aadharMasked": "XXXX XXXX 9012",
    "bankAccount": {
      "accountNumber": "1234567890",
      "ifscCode": "HDFC0000123",
      "bankName": "HDFC Bank",
      "branchName": "Mumbai Main Branch",
      "accountType": "Savings"
    },
    "previousEmployment": {
      "has_previous_employment": true,
      "employer_name": "ABC Corp",
      "from_date": "2024-04-01T00:00:00.000Z",
      "to_date": "2026-01-31T00:00:00.000Z",
      "form_16_available": true
    },
    "documents": [
      {
        "id": "doc_123",
        "type": "AADHAR",
        "file_name": "aadhar.pdf",
        "url": "https://example.com/docs/aadhar.pdf",
        "uploaded_at": "2026-01-15T10:30:00.000Z",
        "file_size": 102400
      }
    ],
    "benefits": ["Health Insurance", "Life Insurance", "PF"],
    "performance": 4.3,
    "attendance": 94.2,
    "leaves": 12,
    "training": 8
  }
}
```

---

## Employee Edit Page

**Route:** `/employees/[id]/edit`  
**File:** `packages/hrms-mfe/app/employees/[id]/edit/page.tsx`

### Editable Fields

#### Basic Information Section

| Field Label | Key | Type | Validation | Description |
|-------------|-----|------|------------|-------------|
| Full Name | `fullName` | String | Required | Auto-splits to firstName/lastName |
| Employee ID | `employeeId` | String | Required | Unique identifier |
| Email | `email` | String | Required, Email format | Official email |
| Phone | `phone` | String | 10 digits | Contact number |
| Date of Birth | `dob` | Date | Valid date | Date in YYYY-MM-DD |
| Gender | `gender` | Enum | Male/Female/Other | Gender selection |

#### Work Details Section

| Field Label | Key | Type | Options | Description |
|-------------|-----|------|---------|-------------|
| Department | `department` | Enum | Sales/HR/Finance/IT/Marketing/Operations/Optometry/Technology | Department |
| Designation | `designation` | String | Required | Job title |
| Role Family | `roleFamily` | String | - | Role category |
| Grade Band | `gradeBand` | String | - | Also updates `grade_band` |
| Status | `status` | Enum | Active/Inactive/On Leave/Terminated/Pending | Employment status |
| Date of Joining | `doj` | Date | Required | Join date |
| Confirmation Date | `confirmationDate` | Date | - | Confirmation date |

#### Salary & Compensation Section

| Field Label | Key | Type | Required | Description |
|-------------|-----|------|----------|-------------|
| Annual CTC | `annual_ctc` | Number | Yes | Total annual CTC |
| Monthly Gross Salary | Calculated | Number | Read-only | `annual_ctc / 12` (display only) |
| Basic Salary | `salary_breakdown.basic` | Number | No | Annual basic |
| House Rent Allowance | `salary_breakdown.hra` | Number | No | Annual HRA |
| Special Allowance | `salary_breakdown.special_allowance` | Number | No | Annual special allowance |
| PF Employer Contribution | `salary_breakdown.pf_employer` | Number | No | Annual PF employer |
| Gratuity | `salary_breakdown.gratuity` | Number | No | Annual gratuity |
| Other Allowances | `salary_breakdown.other_allowances` | Number | No | Annual other allowances |

#### Work Location Section

| Field Label | Key | Type | Description |
|-------------|-----|------|-------------|
| Store | `workLocation.storeId` | Dropdown | Store selection with auto-fill |
| City | `workLocation.city` | String | Work city (auto-filled if store selected) |
| State | `workLocation.state` | String | Work state (auto-filled if store selected) |
| Pincode | `workLocation.pincode` | String | Work pincode (auto-filled if store selected) |

#### Reporting Structure Section

| Field Label | Key | Type | Description |
|-------------|-----|------|-------------|
| Reporting Manager | `reportingManager` | Search/Select | Manager ID with name search |
| | `reportingManagerName` | String | Auto-filled manager name |

#### Current Address Section

| Field Label | Key | Type | Description |
|-------------|-----|------|-------------|
| Address Line 1 | `currentAddress.lines[0]` | String | Street address |
| Address Line 2 | `currentAddress.lines[1]` | String | Additional address |
| City | `currentAddress.city` | String | Residential city |
| State | `currentAddress.state` | String | Residential state |
| Pincode | `currentAddress.pincode` | String | 6 digits pincode |
| Country | `currentAddress.country` | Enum | India/USA/UK/Canada |

#### Emergency Contact Section

| Field Label | Key | Type | Description |
|-------------|-----|------|-------------|
| Contact Name | `emergencyContact.name` | String | Emergency contact name |
| Relationship | `emergencyContact.relationship` | Enum | Father/Mother/Spouse/Sibling/Child/Friend/Other |
| Phone | `emergencyContact.phone` | String | 10 digits contact number |

#### Statutory & Compliance Section

| Field Label | Key | Type | Max Length | Format |
|-------------|-----|------|------------|--------|
| UAN | `uan` | String | 12 | 12 digits |
| ESI Number | `esiNo` | String | 17 | 15-17 digits |
| PAN Number | `panNumber` | String | 10 | ABCDE1234F |
| Aadhar (Masked) | `aadharMasked` | String | Read-only | XXXX XXXX 9012 |

#### Bank Account Section

| Field Label | Key | Type | Description |
|-------------|-----|------|-------------|
| Account Number | `bankAccount.accountNumber` | String | Bank account number |
| IFSC Code | `bankAccount.ifscCode` | String | 11 characters |
| Bank Name | `bankAccount.bankName` | String | Bank name |
| Branch Name | `bankAccount.branchName` | String | Branch name |
| Account Type | `bankAccount.accountType` | Enum | Savings/Current/Salary |

#### Previous Employment Section

| Field Label | Key | Type | Description |
|-------------|-----|------|-------------|
| Has Previous Employment | `previousEmployment.has_previous_employment` | Boolean | Checkbox |
| Previous Employer Name | `previousEmployment.employer_name` | String | Company name |
| From Date | `previousEmployment.from_date` | Date | Start date |
| To Date | `previousEmployment.to_date` | Date | End date |
| Form 16 Available | `previousEmployment.form_16_available` | Boolean | Checkbox |
| Upload Form 16 | - | File Upload | PDF only, max 5MB |

#### Documents Section

| Document Type | Accept | Multiple | Max Size | Category |
|---------------|--------|----------|----------|----------|
| Aadhar Card | .pdf,.jpg,.jpeg,.png | No | 5MB | IDENTITY_PROOF |
| PAN Card | .pdf,.jpg,.jpeg,.png | No | 5MB | TAX_DOCUMENT |
| Education Certificates | .pdf | Yes | 5MB each | EDUCATION |
| Experience Letters | .pdf | Yes | 5MB each | EXPERIENCE_LETTER |
| Bank Proof | .pdf,.jpg,.jpeg,.png | No | 5MB | BANK_DOCUMENT |
| Other Documents | .pdf,.jpg,.jpeg,.png | Yes | 5MB each | OTHER |

### API Endpoint (Update Employee)

**Endpoint:** `PUT /api/hr/employees/{id}`

**Request Payload:**
```json
{
  "fullName": "Rajesh Kumar",
  "firstName": "Rajesh",
  "lastName": "Kumar",
  "email": "rajesh.kumar@company.com",
  "phone": "+91 98765 43210",
  "code": "ETELIOS-SALES-123456",
  "department": "Sales",
  "designation": "Sales Manager",
  "jobTitle": "Sales Manager",
  "roleFamily": "Sales",
  "gradeBand": "M2",
  "grade_band": "M2",
  "status": "active",
  "annual_ctc": "720000",
  "salary_breakdown": {
    "basic": "360000",
    "hra": "144000",
    "special_allowance": "120000",
    "pf_employer": "43200",
    "gratuity": "28800",
    "other_allowances": "24000"
  },
  "doj": "2026-02-01",
  "dob": "1990-05-15",
  "gender": "Male",
  "confirmationDate": "2026-08-01",
  "reportingManager": "emp_456",
  "reportingManagerName": "Suresh Sharma",
  "workLocation": {
    "storeId": "store_123",
    "storeName": "Store A - Mumbai",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001"
  },
  "currentAddress": {
    "lines": ["123, MG Road", "Near City Mall"],
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001",
    "country": "India"
  },
  "emergencyContact": {
    "name": "Suresh Kumar",
    "relationship": "Father",
    "phone": "+91 98765 00000"
  },
  "uan": "123456789012",
  "esiNo": "1234567890123",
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
    "employer_name": "ABC Corp",
    "from_date": "2024-04-01",
    "to_date": "2026-01-31",
    "form_16_available": true
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "Employee updated successfully",
  "data": {
    "id": "emp_123",
    // ... full employee object with updated fields
  }
}
```

### Document Upload API

**Endpoint:** `POST /api/documents/upload`

**Request:** `multipart/form-data`

**Form Fields:**
- `file`: File (PDF/Image)
- `employee_id`: String (Employee ID)
- `document_type`: String (AADHAR/PAN/EDUCATION/EXPERIENCE/BANK_PROOF/FORM_16/OTHER)
- `category`: String (IDENTITY_PROOF/TAX_DOCUMENT/EDUCATION/EXPERIENCE_LETTER/BANK_DOCUMENT/OTHER)
- `compliance_required`: Boolean (true)

**Response:**
```json
{
  "success": true,
  "message": "Document uploaded successfully",
  "data": {
    "id": "doc_123",
    "document_type": "AADHAR",
    "category": "IDENTITY_PROOF",
    "file_name": "aadhar_rajesh_kumar.pdf",
    "file_size": 102400,
    "url": "https://storage.example.com/documents/doc_123.pdf",
    "uploaded_at": "2026-01-19T10:30:00.000Z",
    "employee_id": "emp_123"
  }
}
```

---

## API Endpoints

### Complete Endpoint List

| Method | Endpoint | Description | Payload | Response |
|--------|----------|-------------|---------|----------|
| POST | `/api/hr/onboarding/draft` | Save onboarding draft | Step data | Success/Error |
| GET | `/api/hr/departments` | Get all departments | - | Department list |
| GET | `/api/hr/employees` | Get employees list | Query params | Employee list with pagination |
| GET | `/api/hr/employees/{id}` | Get employee by ID | - | Employee object |
| PUT | `/api/hr/employees/{id}` | Update employee | Employee data | Updated employee |
| GET | `/api/hr/stores` | Get stores list | Query params | Store list with pagination |
| GET | `/api/tenant/company` | Get company info | - | Company details |
| POST | `/api/documents/upload` | Upload document | multipart/form-data | Document metadata |

### Query Parameters

#### GET `/api/hr/employees`
- `status`: String (ACTIVE/INACTIVE/ON_LEAVE/TERMINATED)
- `limit`: Number (default: 200)
- `page`: Number (default: 1)
- `department`: String (optional filter)
- `search`: String (optional search by name/ID)

#### GET `/api/hr/stores`
- `limit`: Number (default: 200)
- `page`: Number (default: 1)
- `city`: String (optional filter)
- `state`: String (optional filter)

---

## Data Models

### Complete Employee Data Model

```typescript
interface Employee {
  // Identity
  id: string
  employeeId: string
  code: string
  
  // Personal Info
  firstName: string
  lastName: string
  fullName: string
  email: string
  phone: string
  avatar: string
  dob: string // ISO Date
  gender: 'Male' | 'Female' | 'Other'
  
  // Work Details
  department: string
  designation: string
  jobTitle: string
  roleFamily: string
  gradeBand: string
  grade_band: string
  status: 'active' | 'inactive' | 'on-leave' | 'terminated' | 'pending'
  
  // Salary & Compensation
  annual_ctc: string
  salary_breakdown: {
    basic: string
    hra: string
    special_allowance: string
    pf_employer: string
    gratuity: string
    other_allowances: string
  }
  
  // Dates
  doj: string // ISO Date
  confirmationDate: string // ISO Date
  
  // Reporting
  reportingManager: string
  reportingManagerName: string
  
  // Work Location
  workLocation: {
    storeId: string
    storeName: string
    city: string
    state: string
    pincode: string
  }
  
  // Address
  currentAddress: {
    lines: string[]
    city: string
    state: string
    pincode: string
    country: string
  }
  
  // Emergency Contact
  emergencyContact: {
    name: string
    relationship: string
    phone: string
  }
  
  // Statutory
  uan: string
  esiNo: string
  panNumber: string
  aadharMasked: string
  
  // Bank Account
  bankAccount: {
    accountNumber: string
    ifscCode: string
    bankName: string
    branchName: string
    accountType: 'Savings' | 'Current' | 'Salary'
  }
  
  // Previous Employment
  previousEmployment: {
    has_previous_employment: boolean
    employer_name: string
    from_date: string // ISO Date
    to_date: string // ISO Date
    form_16_available: boolean
  }
  
  // Documents
  documents: Array<{
    id: string
    document_type: string
    category: string
    file_name: string
    file_size: number
    url: string
    uploaded_at: string // ISO Date
  }>
  
  // Performance & Benefits (Legacy)
  benefits: string[]
  performance: number
  attendance: number
  leaves: number
  training: number
}
```

### Department Model

```typescript
interface Department {
  id: string
  code: string
  name: string
  description: string
  managerId: string
}
```

### Store Model

```typescript
interface Store {
  id: string
  storeId: string
  code: string
  name: string
  storeName: string
  city: string
  state: string
  pincode: string
  address: string
  location: {
    city: string
    state: string
    pincode: string
    address: string
  }
}
```

---

## Recent Changes Summary

### January 2026 Updates

1. **Salary Structure Enhancement**
   - Removed old monthly salary field (deprecated)
   - Added `annual_ctc` field for total annual CTC
   - Added `salary_breakdown` object with 6 components:
     - Basic Salary (annual)
     - HRA (annual)
     - Special Allowance (annual)
     - PF Employer Contribution (annual)
     - Gratuity (annual)
     - Other Allowances (annual)
   - Monthly Gross auto-calculated as `annual_ctc / 12` (display only, not stored)
   - Updated Step 2, View, and Edit pages

2. **Gender Field Addition**
   - Added `gender` field in Step 1 (Male/Female/Other)
   - Displayed in View and Edit pages
   - Required field in onboarding

3. **Avatar Enhancement**
   - Support for image URLs in `avatar` field
   - Fallback to initials if image fails to load
   - Image display in View page

4. **Pincode Auto-fetch**
   - Automatic pincode fetching based on city + state
   - Warning about inaccuracy for large cities
   - User can override auto-filled value

5. **Phone Number Formatting**
   - Auto-format to `+91 XXXXX XXXXX`
   - Validation: 10 digits starting with 6-9
   - Prevents input beyond 10 digits

6. **Sales-Specific Fields**
   - Incentive slabs, target sales, PAN number, tax state, and leave entitlements are **only for Sales department employees**
   - These fields are conditionally shown based on department selection

---

## Validation Rules

### Email
- Format: `name@domain.com`
- Regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`

### Phone
- Indian mobile: 10 digits starting with 6-9
- Regex: `/^[6-9]\d{9}$/`
- Alternative: 12 digits starting with 91 (e.g., 919876543210)

### Pincode
- Exactly 6 digits
- Regex: `/^\d{6}$/`

### PAN
- Format: ABCDE1234F (5 letters, 4 digits, 1 letter)
- Max length: 10
- Auto-uppercase

### UAN
- Exactly 12 digits
- Max length: 12

### ESI
- 15-17 digits
- Max length: 17

### IFSC
- Exactly 11 characters
- Max length: 11
- Auto-uppercase

### Aadhar
- Exactly 12 digits
- Formatted with spaces: `XXXX XXXX XXXX`

---

## Status Values

### Employee Status
- `ACTIVE` / `active` → Active (Green badge)
- `INACTIVE` / `inactive` → Inactive (Red badge)
- `ON_LEAVE` / `on-leave` → On Leave (Yellow badge)
- `TERMINATED` / `terminated` → Terminated (Gray badge)
- `PENDING` / `pending` → Pending (Blue badge)

**Note:** Frontend uses capitalized format, backend uses lowercase with hyphens

---

## Error Handling

### Validation Errors
```json
{
  "success": false,
  "error": "Validation failed",
  "errors": {
    "email": "Invalid email format",
    "phone": "Please enter a valid Indian mobile number (10 digits starting with 6-9)",
    "annual_ctc": "Annual CTC is required"
  }
}
```

### Not Found
```json
{
  "success": false,
  "error": "Employee not found",
  "message": "No employee found with ID: emp_123"
}
```

### Upload Error
```json
{
  "success": false,
  "error": "Upload failed",
  "message": "File size exceeds 5MB limit"
}
```

---

## Frontend State Management

### Local Storage Keys
- `onboarding-data`: Stores draft onboarding data
  ```json
  {
    "basicInfo": { /* Step 1 data */ },
    "workDetails": { /* Step 2 data */ }
  }
  ```
- `user_data`: User authentication and company info

### Progress Calculation
- Step 1: 7 required fields
- Step 2: 7 required fields (store and reporting manager are optional)
- Progress = (filled fields / required fields) × 100

---

## Notes for Backend Implementation

1. **Status Normalization**: Convert between frontend (capitalized) and backend (lowercase-hyphen) formats
2. **Salary Breakdown**: All values in `salary_breakdown` are annual amounts
3. **Date Formats**: Accept ISO 8601 format (YYYY-MM-DD or YYYY-MM-DDTHH:mm:ss.sssZ)
4. **Address Lines**: Store as array, filter empty strings before saving
5. **Document Upload**: Return URL for frontend display, store in secure location
6. **Phone Formatting**: Strip formatting before validation, store raw digits
7. **Aadhar**: Store masked version only for security (XXXX XXXX 9012)
8. **Reporting Manager**: Validate that manager exists and is active
9. **Department Lookup**: Support lookup by name, code, or ID
10. **Store Selection**: Auto-fill work location when store selected
11. **Old Salary Field**: **DEPRECATED** - Do not use or return `salary` field, use `annual_ctc` instead
12. **Sales-Specific Fields**: Validate that incentive slabs, target sales, PAN, tax state, and leave entitlements are only sent for Sales department employees

---

**Document Version:** 1.0  
**Last Updated:** January 19, 2026  
**Maintained By:** HRMS Development Team

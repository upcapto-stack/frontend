# Backend Employees Bulk Operations API Documentation

## Overview
यह document Backend Team के लिए है जो Employee Bulk Operations APIs के लिए complete specification provide करता है। ये APIs Bulk Import, Bulk Actions (Activate/Deactivate), Export, और Email functionality के लिए हैं।

---

## API Endpoints Summary

### 1. Bulk Import APIs
- **POST** `/api/hr/employees/bulk-import` - Upload and validate CSV file
- **POST** `/api/hr/employees/bulk-import/process` - Process validated records
- **POST** `/api/hr/employees/bulk-import/validate` - Validate records (optional)

### 2. Bulk Actions API
- **POST** `/api/hr/employees/bulk-actions` - Perform bulk actions (activate/deactivate)

### 3. Export API
- **POST** `/api/hr/employees/export` - Export employee data (CSV/Excel/PDF)

### 4. Email API
- **POST** `/api/hr/employees/email` - Send email to multiple employees

---

## 1. Bulk Import APIs

### 1.1 POST `/api/hr/employees/bulk-import`

**Purpose**: Upload CSV file और validate करने के लिए

**Request**:
- **Method**: POST
- **Content-Type**: `multipart/form-data`
- **Body**: FormData with `file` field

**Request Body**:
```
FormData:
  file: File (CSV or Excel file)
```

**CSV Format Requirements**:
```csv
Employee ID,First Name,Last Name,Email,Phone,Department,Store,Designation,Date of Joining,Reporting Manager
EMP001,John,Doe,john.doe@company.com,+919876543210,Sales,STORE001,Sales Associate,2024-01-15,Manager Name
EMP002,Jane,Smith,jane.smith@company.com,+919876543211,HR,STORE002,HR Executive,2024-01-16,HR Manager
```

**Column Mapping** (Case-insensitive, spaces ignored):
- `Employee ID` / `employeeid` / `employee_id` / `empcode` / `emp_id`
- `First Name` / `firstname` / `first_name` / `fname`
- `Last Name` / `lastname` / `last_name` / `lname`
- `Name` / `fullname` / `employeename` / `full_name` / `employee_name`
- `Email` / `emailaddress` / `email_address`
- `Phone` / `phonenumber` / `mobile` / `phone_number` / `contact`
- `Department` / `dept` / `departmentname`
- `Store` / `storeid` / `store_id` / `storename`
- `Designation` / `jobtitle` / `position` / `role`
- `Date of Joining` / `doj` / `joiningdate` / `joining_date` / `date_of_joining`
- `Reporting Manager` / `reportingmanager` / `manager` / `supervisor` / `reporting_manager`

**Required Fields**:
- ✅ Name (or First Name + Last Name)
- ✅ Email (valid format)
- ✅ Phone (minimum 10 digits)
- ✅ Department

**Optional Fields**:
- Employee ID
- Store
- Designation
- Date of Joining
- Reporting Manager

**Response** (Success - 200):
```json
{
  "success": true,
  "data": {
    "validation": {
      "validRecords": 10,
      "invalidRecords": 2,
      "warnings": 1,
      "errors": [
        "Row 3: Valid email is required",
        "Row 5: Department is required"
      ]
    },
    "preview": [
      {
        "id": "row-2",
        "rowNumber": 2,
        "employeeId": "EMP001",
        "firstName": "John",
        "lastName": "Doe",
        "name": "John Doe",
        "email": "john.doe@company.com",
        "phone": "+919876543210",
        "department": "Sales",
        "store": "STORE001",
        "designation": "Sales Associate",
        "doj": "2024-01-15",
        "reportingManager": "Manager Name",
        "status": "Valid",
        "errors": null,
        "warnings": null
      },
      {
        "id": "row-3",
        "rowNumber": 3,
        "status": "Error",
        "errors": ["Valid email is required"]
      }
    ],
    "validRecords": 10,
    "invalidRecords": 2,
    "warnings": 1
  }
}
```

**Response** (Error - 400):
```json
{
  "success": false,
  "error": "No file uploaded"
}
```

**Response** (Error - 400):
```json
{
  "success": false,
  "error": "Invalid file type. Please upload CSV or Excel (.xlsx, .xls) file"
}
```

**Backend Endpoints Tried**:
1. `${BACKEND_API_URL}/hr/employees/bulk-import`
2. `${HRMS_API_URL}/employees/bulk-import`
3. `${API_BASE_URL}/api/hr/employees/bulk-import`

---

### 1.2 POST `/api/hr/employees/bulk-import/process`

**Purpose**: Validated records को process करके employees create करने के लिए

**Request**:
- **Method**: POST
- **Content-Type**: `application/json`
- **Body**: JSON with records array

**Request Body**:
```json
{
  "records": [
    {
      "id": "row-2",
      "rowNumber": 2,
      "employeeId": "EMP001",
      "firstName": "John",
      "lastName": "Doe",
      "name": "John Doe",
      "email": "john.doe@company.com",
      "phone": "+919876543210",
      "department": "Sales",
      "store": "STORE001",
      "designation": "Sales Associate",
      "doj": "2024-01-15",
      "reportingManager": "Manager Name",
      "status": "Valid"
    }
  ]
}
```

**Response** (Success - 200):
```json
{
  "success": true,
  "data": {
    "created": 10,
    "failed": 0,
    "errors": []
  },
  "message": "Successfully created 10 employees"
}
```

**Response** (Error - 400):
```json
{
  "success": false,
  "error": "No records provided for processing"
}
```

**Response** (Error - 400):
```json
{
  "success": false,
  "error": "No valid records to process"
}
```

**Backend Endpoints Tried**:
1. `${BACKEND_API_URL}/hr/employees/bulk`
2. `${HRMS_API_URL}/employees/bulk`
3. `${API_BASE_URL}/api/hr/employees/bulk`

**Backend Request Format**:
```json
{
  "employees": [
    {
      "fullName": "John Doe",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@company.com",
      "phone": "+919876543210",
      "department": "Sales",
      "designation": "Sales Associate",
      "doj": "2024-01-15",
      "reportingManager": "Manager Name",
      "workLocation": {
        "storeName": "STORE001"
      }
    }
  ]
}
```

---

## 2. Bulk Actions API

### POST `/api/hr/employees/bulk-actions`

**Purpose**: Multiple employees पर bulk actions perform करने के लिए (activate/deactivate)

**Request**:
- **Method**: POST
- **Content-Type**: `application/json`

**Request Body**:
```json
{
  "action": "activate", // or "deactivate"
  "employeeIds": ["emp_id_1", "emp_id_2", "emp_id_3"]
}
```

**Actions**:
- `activate` - Activate selected employees (set status to 'active')
- `deactivate` - Deactivate selected employees (set status to 'inactive')

**Response** (Success - 200):
```json
{
  "success": true,
  "data": {
    "updated": 5,
    "failed": 0,
    "errors": []
  },
  "message": "Successfully performed activate on 5 employees"
}
```

**Response** (Error - 400):
```json
{
  "success": false,
  "error": "Action is required"
}
```

**Response** (Error - 400):
```json
{
  "success": false,
  "error": "Employee IDs array is required"
}
```

**Response** (Error - 400):
```json
{
  "success": false,
  "error": "Invalid action. Must be one of: activate, deactivate, export, email"
}
```

**Backend Endpoints Tried**:
1. `${BACKEND_API_URL}/hr/employees/bulk-actions`
2. `${BACKEND_API_URL}/hr/employees/bulk`
3. `${HRMS_API_URL}/employees/bulk-actions`
4. `${HRMS_API_URL}/employees/bulk`
5. `${API_BASE_URL}/api/hr/employees/bulk-actions`

**Backend Request Format**:
```json
{
  "action": "activate", // or "deactivate"
  "employeeIds": ["emp_id_1", "emp_id_2"],
  "status": "active" // or "inactive" (derived from action)
}
```

**Backend Implementation Notes**:
- Backend should update status for all provided employee IDs
- Return count of successfully updated employees
- Return list of failed updates with reasons
- Handle partial failures gracefully

---

## 3. Export API

### POST `/api/hr/employees/export`

**Purpose**: Selected employees का data export करने के लिए (CSV/Excel/PDF)

**Request**:
- **Method**: POST
- **Content-Type**: `application/json`

**Request Body**:
```json
{
  "employeeIds": ["emp_id_1", "emp_id_2", "emp_id_3"],
  "format": "csv", // "csv", "excel", "pdf"
  "filters": {
    "department": "Sales",
    "status": "ACTIVE",
    "store": "STORE001"
  }
}
```

**Formats**:
- `csv` - CSV file (comma-separated values)
- `excel` - Excel file (.xlsx)
- `pdf` - PDF file

**Response** (Success - 200):
**Option 1: File Download (Binary Response)**
- **Content-Type**: `text/csv`, `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`, or `application/pdf`
- **Content-Disposition**: `attachment; filename="employees_export_2026-01-16.csv"`
- **Body**: Binary file content

**Option 2: Download URL (JSON Response)**
```json
{
  "success": true,
  "data": {
    "downloadUrl": "https://example.com/exports/employees_2026-01-16.csv",
    "expiresAt": "2026-01-17T00:00:00Z"
  },
  "message": "Export completed successfully"
}
```

**Response** (Error - 400):
```json
{
  "success": false,
  "error": "Employee IDs array is required"
}
```

**Response** (Error - 503):
```json
{
  "success": false,
  "error": "Backend export unavailable",
  "message": "Please use individual employee export or contact support"
}
```

**Backend Endpoints Tried**:
1. `${BACKEND_API_URL}/hr/employees/export`
2. `${BACKEND_API_URL}/hr/employees/export/{format}`
3. `${HRMS_API_URL}/employees/export`
4. `${HRMS_API_URL}/employees/export/{format}`
5. `${API_BASE_URL}/api/hr/employees/export`

**Export Fields** (CSV Format):
```csv
Employee ID,Name,Email,Phone,Department,Designation,Status,Store,Date of Joining,Reporting Manager
EMP001,John Doe,john.doe@company.com,+919876543210,Sales,Sales Associate,ACTIVE,STORE001,2024-01-15,Manager Name
```

**Backend Implementation Notes**:
- Support multiple formats (CSV, Excel, PDF)
- Include all employee fields in export
- Handle large datasets efficiently
- Return file directly or provide download URL
- Set proper Content-Type headers for file download

---

## 4. Email API

### POST `/api/hr/employees/email`

**Purpose**: Multiple employees को email send करने के लिए

**Request**:
- **Method**: POST
- **Content-Type**: `application/json`

**Request Body**:
```json
{
  "employeeIds": ["emp_id_1", "emp_id_2", "emp_id_3"],
  "subject": "Important Announcement",
  "message": "Dear Employee,\n\nThis is an important announcement...",
  "template": "welcome_email", // Optional: Email template ID
  "attachments": [ // Optional: File attachments
    {
      "filename": "document.pdf",
      "url": "https://example.com/files/document.pdf"
    }
  ]
}
```

**Required Fields**:
- ✅ `employeeIds` - Array of employee IDs
- ✅ `subject` OR `template` - Email subject or template ID

**Optional Fields**:
- `message` - Email body text
- `template` - Email template ID (if using template)
- `attachments` - Array of attachment objects

**Response** (Success - 200):
```json
{
  "success": true,
  "data": {
    "sent": 5,
    "failed": 0,
    "errors": []
  },
  "message": "Email sent successfully to 5 employees",
  "sent": 5,
  "failed": 0,
  "errors": []
}
```

**Response** (Partial Success - 200):
```json
{
  "success": true,
  "data": {
    "sent": 4,
    "failed": 1,
    "errors": [
      {
        "employeeId": "emp_id_5",
        "error": "Invalid email address"
      }
    ]
  },
  "message": "Email sent to 4 employees, 1 failed",
  "sent": 4,
  "failed": 1,
  "errors": [
    {
      "employeeId": "emp_id_5",
      "error": "Invalid email address"
    }
  ]
}
```

**Response** (Error - 400):
```json
{
  "success": false,
  "error": "Employee IDs array is required"
}
```

**Response** (Error - 400):
```json
{
  "success": false,
  "error": "Subject or template is required"
}
```

**Backend Endpoints Tried**:
1. `${BACKEND_API_URL}/hr/employees/email`
2. `${BACKEND_API_URL}/hr/employees/bulk-email`
3. `${HRMS_API_URL}/employees/email`
4. `${HRMS_API_URL}/employees/bulk-email`
5. `${API_BASE_URL}/api/hr/employees/email`

**Backend Implementation Notes**:
- Fetch employee emails from employeeIds
- Send email to each employee
- Track success/failure for each email
- Support email templates
- Support attachments
- Handle invalid email addresses gracefully
- Return detailed results (sent count, failed count, errors)

---

## Complete Backend API Specifications

### Backend Endpoint: POST `/hr/employees/bulk-import`

**Request**:
```http
POST /hr/employees/bulk-import
Content-Type: multipart/form-data

FormData:
  file: [CSV File]
```

**Response** (200):
```json
{
  "success": true,
  "data": {
    "validation": {
      "validRecords": 10,
      "invalidRecords": 2,
      "warnings": 1,
      "errors": ["Row 3: Valid email is required"]
    },
    "preview": [
      {
        "id": "row-2",
        "rowNumber": 2,
        "employeeId": "EMP001",
        "firstName": "John",
        "lastName": "Doe",
        "name": "John Doe",
        "email": "john.doe@company.com",
        "phone": "+919876543210",
        "department": "Sales",
        "store": "STORE001",
        "designation": "Sales Associate",
        "doj": "2024-01-15",
        "reportingManager": "Manager Name",
        "status": "Valid",
        "errors": null,
        "warnings": null
      }
    ]
  }
}
```

---

### Backend Endpoint: POST `/hr/employees/bulk`

**Request**:
```json
{
  "employees": [
    {
      "fullName": "John Doe",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@company.com",
      "phone": "+919876543210",
      "department": "Sales",
      "designation": "Sales Associate",
      "doj": "2024-01-15",
      "reportingManager": "Manager Name",
      "workLocation": {
        "storeName": "STORE001"
      }
    }
  ]
}
```

**Response** (200):
```json
{
  "success": true,
  "data": {
    "created": 10,
    "failed": 0,
    "errors": []
  },
  "message": "Successfully created 10 employees"
}
```

**Response** (Partial Success - 200):
```json
{
  "success": true,
  "data": {
    "created": 8,
    "failed": 2,
    "errors": [
      {
        "index": 2,
        "employee": {
          "email": "invalid@email"
        },
        "error": "Email already exists"
      },
      {
        "index": 5,
        "employee": {
          "employeeId": "EMP005"
        },
        "error": "Employee ID already exists"
      }
    ]
  },
  "message": "Created 8 employees, 2 failed"
}
```

---

### Backend Endpoint: POST `/hr/employees/bulk-actions`

**Request**:
```json
{
  "action": "activate", // or "deactivate"
  "employeeIds": ["emp_id_1", "emp_id_2", "emp_id_3"]
}
```

**Response** (200):
```json
{
  "success": true,
  "data": {
    "updated": 5,
    "failed": 0,
    "errors": []
  },
  "message": "Successfully activated 5 employees"
}
```

**Status Mapping**:
- `activate` → Set status to `"active"`
- `deactivate` → Set status to `"inactive"`

---

### Backend Endpoint: POST `/hr/employees/export`

**Request**:
```json
{
  "employeeIds": ["emp_id_1", "emp_id_2"],
  "format": "csv", // "csv", "excel", "pdf"
  "filters": {
    "department": "Sales",
    "status": "ACTIVE"
  }
}
```

**Response** (200 - File Download):
```
Content-Type: text/csv
Content-Disposition: attachment; filename="employees_export_2026-01-16.csv"

Employee ID,Name,Email,Phone,Department,Designation,Status,Store
EMP001,John Doe,john.doe@company.com,+919876543210,Sales,Sales Associate,ACTIVE,STORE001
```

**OR Response** (200 - JSON with URL):
```json
{
  "success": true,
  "data": {
    "downloadUrl": "https://example.com/exports/employees_2026-01-16.csv",
    "expiresAt": "2026-01-17T00:00:00Z"
  }
}
```

---

### Backend Endpoint: POST `/hr/employees/email`

**Request**:
```json
{
  "employeeIds": ["emp_id_1", "emp_id_2"],
  "subject": "Important Announcement",
  "message": "Dear Employee,\n\nThis is an important announcement...",
  "template": "welcome_email", // Optional
  "attachments": [ // Optional
    {
      "filename": "document.pdf",
      "url": "https://example.com/files/document.pdf"
    }
  ]
}
```

**Response** (200):
```json
{
  "success": true,
  "data": {
    "sent": 5,
    "failed": 0,
    "errors": []
  },
  "message": "Email sent successfully to 5 employees"
}
```

---

## CSV Template for Bulk Import

```csv
Employee ID,First Name,Last Name,Email,Phone,Department,Store,Designation,Date of Joining,Reporting Manager
EMP001,John,Doe,john.doe@company.com,+919876543210,Sales,STORE001,Sales Associate,2024-01-15,Manager Name
EMP002,Jane,Smith,jane.smith@company.com,+919876543211,HR,STORE002,HR Executive,2024-01-16,HR Manager
```

**Notes**:
- Required fields: First Name, Last Name (or Name), Email, Phone, Department
- Optional fields: Employee ID, Store, Designation, Date of Joining, Reporting Manager
- Date format: YYYY-MM-DD (e.g., 2024-01-15)
- Phone format: +91 followed by 10 digits (e.g., +919876543210)
- Email must be valid format
- Department must match existing departments
- Store must match existing store codes

---

## Error Handling

### Common Error Responses

**400 Bad Request**:
```json
{
  "success": false,
  "error": "Error message",
  "message": "Detailed error message"
}
```

**500 Internal Server Error**:
```json
{
  "success": false,
  "error": "Internal server error",
  "message": "An error occurred while processing your request"
}
```

**503 Service Unavailable**:
```json
{
  "success": false,
  "error": "Backend API is unavailable",
  "message": "Please try again later"
}
```

---

## Testing Checklist

Backend team को ensure करना चाहिए:

### Bulk Import:
- [ ] CSV file upload और parsing properly work करता है
- [ ] Column mapping correctly होता है (case-insensitive)
- [ ] Validation properly work करती है
- [ ] Preview data correctly return होता है
- [ ] Process endpoint properly employees create करता है
- [ ] Partial failures handle होते हैं
- [ ] Error messages clear और helpful हैं

### Bulk Actions:
- [ ] Activate action properly status update करता है
- [ ] Deactivate action properly status update करता है
- [ ] Multiple employees handle होते हैं
- [ ] Partial failures handle होते हैं
- [ ] Proper success/failure counts return होते हैं

### Export:
- [ ] CSV format properly generate होता है
- [ ] Excel format properly generate होता है
- [ ] PDF format properly generate होता है
- [ ] File download properly work करता है
- [ ] Download URL properly generate होता है (if applicable)
- [ ] All employee fields include होते हैं

### Email:
- [ ] Email properly send होता है
- [ ] Multiple employees handle होते हैं
- [ ] Email templates support होते हैं
- [ ] Attachments support होते हैं
- [ ] Invalid emails handle होते हैं
- [ ] Success/failure tracking properly work करता है

---

## Frontend Integration Points

### Bulk Import Flow:
1. User uploads CSV file → `POST /api/hr/employees/bulk-import`
2. Frontend shows preview → User selects records
3. User clicks "Process" → `POST /api/hr/employees/bulk-import/process`
4. Frontend shows success → Redirects to employees list

### Bulk Actions Flow:
1. User selects employees → Clicks "Activate" or "Deactivate"
2. Frontend calls → `POST /api/hr/employees/bulk-actions`
3. Backend updates status → Returns success count
4. Frontend refreshes list → Shows updated status

### Export Flow:
1. User selects employees → Clicks "Export"
2. Frontend calls → `POST /api/hr/employees/export`
3. Backend generates file → Returns file or download URL
4. Frontend downloads file → User gets CSV/Excel/PDF

### Email Flow:
1. User selects employees → Clicks "Send Email"
2. Frontend prompts for subject/message → User enters details
3. Frontend calls → `POST /api/hr/employees/email`
4. Backend sends emails → Returns sent/failed counts
5. Frontend shows results → User sees success/failure

---

## Summary

**Key Requirements**:
1. ✅ **Bulk Import**: CSV upload, validation, preview, processing
2. ✅ **Bulk Actions**: Activate/deactivate multiple employees
3. ✅ **Export**: CSV/Excel/PDF export with all fields
4. ✅ **Email**: Send email to multiple employees with templates support

**All APIs should**:
- Return proper success/error responses
- Handle partial failures gracefully
- Provide detailed error messages
- Support authentication
- Handle large datasets efficiently

**Important**: सभी APIs actual backend endpoints पर call करनी चाहिए, mock data नहीं।

---

## 🔐 Authentication & Authorization

**All APIs require authentication**:
- **Header**: `Authorization: Bearer <access_token>`
- Token should be obtained from login endpoint
- Token should be included in all requests

**Authorization**:
- User must have appropriate permissions to perform bulk operations
- Tenant context should be automatically extracted from token

---

## 📋 Request/Response Examples

### Complete Bulk Import Flow Example

**Step 1: Upload CSV File**
```http
POST /api/hr/employees/bulk-import
Content-Type: multipart/form-data
Authorization: Bearer <token>

FormData:
  file: employees.csv
```

**Step 2: Process Validated Records**
```http
POST /api/hr/employees/bulk-import/process
Content-Type: application/json
Authorization: Bearer <token>

{
  "records": [
    {
      "id": "row-2",
      "rowNumber": 2,
      "employeeId": "EMP001",
      "firstName": "John",
      "lastName": "Doe",
      "name": "John Doe",
      "email": "john.doe@company.com",
      "phone": "+919876543210",
      "department": "Sales",
      "store": "STORE001",
      "designation": "Sales Associate",
      "doj": "2024-01-15",
      "reportingManager": "Manager Name",
      "status": "Valid"
    }
  ]
}
```

---

## 🛠️ Implementation Guidelines

### Backend Implementation Checklist

#### Bulk Import Endpoint (`POST /hr/employees/bulk-import`)
- [ ] Accept multipart/form-data with file field
- [ ] Parse CSV file (handle quoted fields, commas in values)
- [ ] Validate each record (name, email, phone, department)
- [ ] Check for duplicate emails/employee IDs
- [ ] Return validation results with preview data
- [ ] Handle file size limits (max 10MB recommended)
- [ ] Support CSV format (Excel conversion to CSV recommended)

#### Bulk Create Endpoint (`POST /hr/employees/bulk`)
- [ ] Accept array of employee objects
- [ ] Validate each employee before creation
- [ ] Create employees in transaction (rollback on failure)
- [ ] Handle partial failures gracefully
- [ ] Return created count, failed count, and errors
- [ ] Generate employee IDs if not provided
- [ ] Link to departments, stores, managers by name/code

#### Bulk Actions Endpoint (`POST /hr/employees/bulk-actions`)
- [ ] Accept action type (activate/deactivate)
- [ ] Accept array of employee IDs
- [ ] Update status for all employees atomically
- [ ] Validate employee IDs exist
- [ ] Return updated count and failed count
- [ ] Handle partial failures (some IDs invalid)
- [ ] Log bulk status changes for audit

#### Export Endpoint (`POST /hr/employees/export`)
- [ ] Accept array of employee IDs and format
- [ ] Fetch employee data from database
- [ ] Generate file in requested format (CSV/Excel/PDF)
- [ ] Include all employee fields
- [ ] Set proper Content-Type headers
- [ ] Return file as binary or provide download URL
- [ ] Handle large datasets efficiently (streaming recommended)

#### Email Endpoint (`POST /hr/employees/email`)
- [ ] Accept array of employee IDs, subject, message
- [ ] Fetch employee emails from database
- [ ] Validate email addresses
- [ ] Send email to each employee
- [ ] Support email templates (if template ID provided)
- [ ] Support attachments (if provided)
- [ ] Track success/failure for each email
- [ ] Return sent count, failed count, and errors
- [ ] Handle rate limiting for email sending

---

## 🔄 Status Codes & Error Handling

### Employee Status Values
- `ACTIVE` - Employee is active
- `INACTIVE` - Employee is inactive/deactivated
- `ON_LEAVE` - Employee is on leave
- `TERMINATED` - Employee is terminated

### Bulk Actions Status Mapping
- `activate` action → Set status to `ACTIVE`
- `deactivate` action → Set status to `INACTIVE`

---

## 📊 Data Formats

### Employee Object Structure
```json
{
  "id": "string (UUID)",
  "employeeId": "string (unique)",
  "fullName": "string",
  "firstName": "string",
  "lastName": "string",
  "email": "string (unique, valid email)",
  "phone": "string (format: +91XXXXXXXXXX)",
  "department": "string",
  "designation": "string",
  "status": "ACTIVE | INACTIVE | ON_LEAVE | TERMINATED",
  "workLocation": {
    "storeId": "string",
    "storeName": "string",
    "city": "string",
    "state": "string"
  },
  "reportingManager": "string",
  "doj": "string (ISO date: YYYY-MM-DD)",
  "createdAt": "string (ISO datetime)",
  "updatedAt": "string (ISO datetime)"
}
```

---

## 🧪 Testing Examples

### Test Bulk Import
```bash
# Upload CSV file
curl -X POST http://localhost:3000/api/hr/employees/bulk-import \
  -H "Authorization: Bearer <token>" \
  -F "file=@employees.csv"

# Process validated records
curl -X POST http://localhost:3000/api/hr/employees/bulk-import/process \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "records": [...]
  }'
```

### Test Bulk Actions
```bash
curl -X POST http://localhost:3000/api/hr/employees/bulk-actions \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "action": "activate",
    "employeeIds": ["emp1", "emp2", "emp3"]
  }'
```

### Test Export
```bash
curl -X POST http://localhost:3000/api/hr/employees/export \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "employeeIds": ["emp1", "emp2"],
    "format": "csv"
  }' \
  --output employees_export.csv
```

### Test Email
```bash
curl -X POST http://localhost:3000/api/hr/employees/email \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "employeeIds": ["emp1", "emp2"],
    "subject": "Important Announcement",
    "message": "Dear Employee,\n\nThis is an important announcement..."
  }'
```

---

## ⚠️ Important Notes

1. **Backend URLs**: Frontend tries multiple backend endpoints in order:
   - `${BACKEND_API_URL}/hr/employees/*`
   - `${HRMS_API_URL}/employees/*`
   - `${API_BASE_URL}/api/hr/employees/*`

2. **Error Handling**: All endpoints should return consistent error format:
   ```json
   {
     "success": false,
     "error": "Error code or message",
     "message": "Human-readable error message"
   }
   ```

3. **Partial Failures**: Bulk operations should handle partial failures gracefully:
   - Return count of successful operations
   - Return count of failed operations
   - Return detailed errors for failed items

4. **Performance**: For large datasets:
   - Use pagination for bulk operations
   - Implement background jobs for very large imports
   - Stream file downloads for exports
   - Batch email sending with rate limiting

5. **Security**:
   - Validate all input data
   - Sanitize file uploads
   - Check user permissions
   - Rate limit bulk operations
   - Log all bulk operations for audit

---

**Document Created**: 16 January 2026  
**Last Updated**: 16 January 2026  
**Version**: 2.0

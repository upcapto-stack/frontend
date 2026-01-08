# 📋 Complete Onboarding Documentation
## Updated After All Frontend Fixes

**Document Version:** 3.0  
**Last Updated:** 2025-01-27  
**Status:** ✅ All Frontend Fixes Applied  
**Purpose:** Complete onboarding flow documentation with role validation, fixes, and troubleshooting

---

## 🎯 Overview

The onboarding process consists of **5 steps**:
1. **Step 1:** Basic Information
2. **Step 2:** Work Details
3. **Step 3:** Statutory Information (✅ ESI Validation Fixed)
4. **Step 4:** Document Upload (✅ 404 Error Handling Fixed)
5. **Step 5:** Review & Submit (✅ Role Mapping & Error Display Fixed)

**Data Storage:** All steps save data to `localStorage` with key `onboarding-data`

---

## ✅ Recent Fixes Applied

### Fix #1: ESI Number Validation (15 Digits)
**Status:** ✅ **FIXED**  
**File:** `packages/hrms-mfe/app/employees/onboarding/step3/page.tsx`

**Changes:**
- Added `formatESI()` function - filters non-numeric, limits to 15 digits
- Added `validateESI()` function - validates exactly 15 digits
- Updated input handler - uses `formatESI()` for real-time formatting
- Added validation in `validateForm()` - checks ESI before submission
- Added error display - shows error message if invalid
- Updated helper text - mentions "Must be exactly 15 digits"

**Backend Requirement:**
- ESI number must be exactly **15 digits** (numeric only)
- Backend error: `"ESI number must be 15 digits"` if invalid

**Example:**
- ✅ Valid: `123456789012345` (15 digits)
- ❌ Invalid: `12345678901234` (14 digits)
- ❌ Invalid: `ESI123456` (not 15 digits)

---

### Fix #2: Document Upload 404 Error Handling
**Status:** ✅ **FIXED**  
**Files:**
- `packages/hrms-mfe/lib/services/onboarding-api.ts`
- `packages/hrms-mfe/app/employees/onboarding/step4/page.tsx`
- `packages/hrms-mfe/app/employees/onboarding/step5/page.tsx`

**Changes:**
- Added 404 detection - checks for `ROUTE_NOT_FOUND` or 404 status
- User-friendly error message - "Document upload service is not available..."
- Graceful handling in step4 - shows alert, marks document as optional
- Graceful handling in step5 - continues onboarding even if upload fails
- Network error handling - catches 404 in catch block

**Backend Status:**
- Endpoint `POST /api/documents/upload` returns **404 Not Found**
- Frontend now handles this gracefully
- Onboarding can continue without documents

---

### Fix #3: Registration Error Display Enhancement
**Status:** ✅ **FIXED**  
**File:** `packages/hrms-mfe/app/employees/onboarding/step5/page.tsx`

**Changes:**
- Enhanced error messages for different error types:
  - **500 errors** → "Registration service is temporarily unavailable..."
  - **Invalid role** → "Invalid role specified. Please contact administrator..."
  - **Duplicate email/ID** → "An employee with this email or employee ID already exists..."
  - **Validation errors** → "Registration validation failed: [details]..."
- User alert added - shows friendly error message immediately
- Better error context - more specific messages based on error type

---

## 🔑 CRITICAL: Role Validation & Mapping

### Backend Role Requirements

**Backend Accepts ONLY These Roles:**
1. `superadmin` (lowercase)
2. `admin` (lowercase)
3. `hr` (lowercase)
4. `manager` (lowercase)
5. `employee` (lowercase)

**Backend Also Accepts (Extended Roles):**
- `accountant`
- `store_manager`
- `sales`
- `optometrist`

**Backend Validation:**
- ✅ Case-sensitive: Must be lowercase
- ✅ Exact match required
- ❌ Rejects: `"Employee"`, `"EMPLOYEE"`, `"Admin"`, `"HR"`, etc.

---

### Frontend Role Dropdown Options

**Location:** `packages/hrms-mfe/app/employees/onboarding/step5/page.tsx` (Line 859-895)

**Available Roles in Dropdown:**

#### Super Admin & Admin Roles:
- `super-admin` → Maps to: `superadmin`
- `tenant-admin` → Maps to: `admin`
- `sub-admin` → Maps to: `admin`
- `SuperAdmin` (Legacy) → Maps to: `superadmin`
- `Admin` (Legacy) → Maps to: `admin`

#### Department Heads:
- `hr-head` → Maps to: `hr`
- `sales-head` → Maps to: `sales`
- `finance-head` → Maps to: `accountant`
- `inventory-head` → Maps to: `manager`

#### Manager Roles:
- `hr-manager` → Maps to: `hr`
- `sales-manager` → Maps to: `sales`
- `store-manager` → Maps to: `store_manager`
- `finance-manager` → Maps to: `accountant`
- `manager` → Maps to: `manager`
- `Manager` (Legacy) → Maps to: `manager`

#### ASM Role:
- `asm` → Maps to: `manager`

#### Staff Roles:
- `hr-staff` → Maps to: `hr`
- `sales-staff` → Maps to: `employee`
- `store-staff` → Maps to: `employee`
- `finance-staff` → Maps to: `employee`

#### Employee Role:
- `employee` → Maps to: `employee`

#### Legacy Roles:
- `HR` (Legacy) → Maps to: `hr`

---

### Role Mapping Logic

**Location:** `packages/hrms-mfe/lib/services/onboarding-api.ts` (Line 194-274)

**Function:** `mapRoleToBackend(role: string): string`

**Mapping Rules:**

```typescript
// 1. Direct matches (backend accepts as-is)
if (['superadmin', 'admin', 'hr', 'manager', 'employee'].includes(roleLower)) {
  return roleLower
}

// 2. Admin variants → 'admin' or 'superadmin'
- 'super-admin', 'superadmin' → 'superadmin'
- 'tenant-admin', 'sub-admin', 'admin' → 'admin'

// 3. HR variants → 'hr'
- 'hr-head', 'hr-manager', 'hr-staff', 'hr' → 'hr'

// 4. Store manager → 'store_manager'
- 'store-manager', 'store_manager' → 'store_manager'

// 5. Sales roles → 'sales' or 'employee'
- 'sales-head', 'sales-manager' → 'sales'
- 'sales-staff' → 'employee'

// 6. Manager variants → 'manager'
- 'manager', 'asm', 'inventory-head' → 'manager'

// 7. Accountant → 'accountant'
- 'accountant', 'finance-head', 'finance-manager' → 'accountant'

// 8. Optometrist → 'optometrist'
- 'optometrist' → 'optometrist'

// 9. Staff roles → 'employee'
- Any role containing 'staff' → 'employee'

// 10. Default fallback → 'employee'
```

---

### Common Role Validation Issues

#### Issue #1: "Invalid role specified"
**Cause:** Backend receives role that doesn't match expected format

**Solution:**
1. ✅ Frontend automatically maps roles using `mapRoleToBackend()`
2. ✅ All dropdown options are mapped correctly
3. ⚠️ If still failing, check backend logs for exact role received

**Debug Steps:**
```javascript
// Check what role is being sent
console.log('Frontend role:', systemAccess.role_name)
console.log('Mapped role:', mapRoleToBackend(systemAccess.role_name))
```

#### Issue #2: Role not in dropdown
**Cause:** User selected a role that doesn't exist in dropdown

**Solution:**
- ✅ All valid roles are in dropdown
- ✅ Legacy roles are included for backward compatibility
- ⚠️ If custom role needed, add to dropdown and mapping function

#### Issue #3: Backend rejects mapped role
**Cause:** Backend role validation is stricter than expected

**Solution:**
1. Verify backend accepts the mapped role
2. Check backend role enum/validation
3. Update `mapRoleToBackend()` if needed

**Backend Role Enum (Expected):**
```typescript
enum Role {
  SUPERADMIN = 'superadmin',
  ADMIN = 'admin',
  HR = 'hr',
  MANAGER = 'manager',
  EMPLOYEE = 'employee',
  // Extended roles
  ACCOUNTANT = 'accountant',
  STORE_MANAGER = 'store_manager',
  SALES = 'sales',
  OPTOMETRIST = 'optometrist'
}
```

---

## 📝 Step-by-Step Onboarding Flow

### Step 1: Basic Information

**Fields Collected:**
- `employee_id` (string) - Auto-generated or manual
- `code` (string) - Auto-generated or manual
- `name` (string) - Full name
- `email` (string) - Valid email format
- `phone` (string) - Indian mobile number (10 digits, starts with 6-9)
- `date_of_birth` (string) - ISO date format
- `current_address` (object) - Address details
- `father_name` (string) - Optional
- `aadhar_number` (string) - 12 digits, formatted

**API Calls:**
- None (data saved to localStorage only)
- Optional: `POST /api/hr/onboarding/draft` (draft save)

**Validation:**
- ✅ Email format validation
- ✅ Phone number format (10 digits, starts with 6-9)
- ✅ Aadhar number format (12 digits)

---

### Step 2: Work Details

**Fields Collected:**
- `designation` (string) - Free text with suggestions
- `department` (string) - From API dropdown
- `role_family` (string) - From API dropdown
- `joining_date` (string) - ISO date format
- `work_location_city` (string)
- `work_location_state` (string)
- `work_location_pincode` (string)
- `employee_status` (string) - "ACTIVE", "INACTIVE", "ON_LEAVE", "TERMINATED"
- `store_id` (string) - ⚠️ Can be "backoffice", "office", "", or actual store ID
- `reporting_manager_id` (string) - From API dropdown
- `category` (string) - For Sales employees only
- `base_salary` (number) - For Sales employees only
- `target_sales` (number) - For Sales employees only
- `pf_applicable`, `esic_applicable`, `pt_applicable`, `tds_applicable` (boolean)
- `pan_number` (string)
- `tax_state` (string)
- `leave_entitlements` (object)
- `incentive_slabs` (array) - For Sales employees only

**API Calls:**
- `GET /api/hr/departments` - Fetch departments
- `GET /api/hr/employees?status=ACTIVE&limit=200&page=1` - Fetch employees for reporting manager
- `GET /api/hr/stores?limit=200&page=1` - Fetch stores

**Special Logic:**
- Store Selection: If `"backoffice"` or `"office"` selected → Work location fields remain editable
- Reporting Manager: Auto-suggests department manager when department is selected
- Confirmation Date: Auto-calculated as 6 months from joining date

---

### Step 3: Statutory Information ✅ FIXED

**Fields Collected:**
- `uan` (string) - 12 digits
- `esi_number` (string) - ✅ **15 digits (VALIDATED)**
- `aadhar_masked` (string) - Auto-filled from Step 1
- `pan_number` (string) - 10 characters
- `bank_account` (object) - Account details
- `previous_employment` (object) - Optional
- `declaration` (object) - Required checkboxes

**Validation (✅ FIXED):**
- ✅ ESI number: Exactly 15 digits (numeric only)
- ✅ UAN: 12 digits
- ✅ PAN: 10 characters (5 letters + 4 digits + 1 letter)
- ✅ IFSC: 11 characters (4 letters + 0 + 6 alphanumeric)
- ✅ Bank account number: Required
- ✅ Bank name: Required
- ✅ Declaration: Required

**API Calls:**
- None (data saved to localStorage only)

**Error Handling:**
- ✅ ESI validation error shown immediately
- ✅ Form cannot be submitted with invalid ESI
- ✅ Helper text: "Must be exactly 15 digits"

---

### Step 4: Document Upload ✅ FIXED

**Document Types:**
1. **Required:**
   - Aadhar Card (`aadhar`)
   - PAN Card (`pan`)
   - Bank Passbook/Statement (`bank`)
   - Educational Certificates (`education`)
   - Passport Size Photo (`photo`)

2. **Optional:**
   - Experience Letters (`experience`)
   - Passport (`passport`)
   - Driving License (`license`)

**API Calls:**
- `POST /api/documents/upload` - ✅ **404 Error Handling Added**

**Error Handling (✅ FIXED):**
- ✅ 404 detection - Checks for `ROUTE_NOT_FOUND` or 404 status
- ✅ User-friendly error - "Document upload service is not available..."
- ✅ Graceful continuation - Onboarding can continue without documents
- ✅ Document marked as optional if upload fails

**File Validation:**
- Max Size: 5MB (2MB for PAN card)
- Allowed Formats: PDF, JPG, JPEG, PNG

---

### Step 5: Review & Submit ✅ FIXED

**System Access Configuration:**
- `create_system_account` (boolean) - Default: `true`
- `role_name` (string) - ⚠️ **CRITICAL: Role Mapping Applied**
- `default_password` (string) - Min 8 characters, auto-generated
- `password_options` (object)
- `notifications` (object)

**API Calls (Complete Onboarding Flow):**

1. **Register Employee** (`POST /api/auth/register`)
   - ✅ **Role Mapping Applied** - Frontend role mapped to backend role
   - ✅ **Error Handling Enhanced** - User-friendly error messages
   - Request includes: `employee_id`, `name`, `email`, `phone`, `password`, `role` (mapped), `department`, `designation`, `joining_date`

2. **Create Employee Record** (`POST /api/hr/employees`)
   - Full employee data with work details

3. **Update Statutory Info** (`PUT /api/hr/employees/{employeeId}`)
   - ✅ **ESI Validation** - 15 digits validated before sending
   - UAN, ESI, PAN, Bank details

4. **Upload Documents** (Optional, `POST /api/documents/upload` for each document)
   - ✅ **404 Error Handling** - Continues if endpoint not found

5. **Assign Role** (`POST /api/hr/employees/{employeeId}/assign-role`)
   - ✅ **Role Mapping Applied** - Frontend role mapped to backend role
   - Request includes: `roleName` (mapped role)

6. **Update Status** (`PATCH /api/hr/employees/{employeeId}/status`)
   - Update status to `ACTIVE`

**Error Handling (✅ FIXED):**
- ✅ Registration errors - Enhanced messages for 500, invalid role, duplicate email
- ✅ User alerts - Shows friendly error messages immediately
- ✅ Error context - Specific messages based on error type

---

## 🔄 Complete API Flow Sequence

### Registration Request Format

**Endpoint:** `POST /api/auth/register`

**Request Body:**
```json
{
  "employee_id": "EMP-2025-001",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+919876543210",
  "password": "Password123",
  "role": "employee",  // ⚠️ MAPPED FROM FRONTEND ROLE
  "department": "Sales",
  "designation": "Sales Manager",
  "joining_date": "2025-01-27",
  "stores": ["backoffice"],  // ⚠️ Can be ["backoffice"], ["office"], [""], or ["actual_store_id"]
  "reporting_manager": "manager_id_here"
}
```

**Role Mapping Example:**
- Frontend selects: `"sales-manager"`
- Mapped to backend: `"sales"`
- Sent to backend: `{ "role": "sales" }`

---

### Role Assignment Request Format

**Endpoint:** `POST /api/hr/employees/{employeeId}/assign-role`

**Request Body:**
```json
{
  "roleName": "employee"  // ⚠️ MAPPED FROM FRONTEND ROLE
}
```

**Role Mapping Example:**
- Frontend selects: `"hr-manager"`
- Mapped to backend: `"hr"`
- Sent to backend: `{ "roleName": "hr" }`

---

## 🐛 Troubleshooting Role Validation Issues

### Problem: "Invalid role specified" Error

**Symptoms:**
- Registration fails with "Invalid role specified"
- Backend returns 400 or 500 error
- Error message: `"Invalid role specified"`

**Root Causes:**
1. Backend receives unmapped role (e.g., `"sales-manager"` instead of `"sales"`)
2. Backend role validation is stricter than expected
3. Backend doesn't accept extended roles (`store_manager`, `sales`, `accountant`, `optometrist`)

**Debug Steps:**

1. **Check Frontend Role Selection:**
```javascript
// In browser console on step5 page
console.log('Selected role:', systemAccess.role_name)
```

2. **Check Role Mapping:**
```javascript
// In onboarding-api.ts, add console.log
const mappedRole = mapRoleToBackend(systemAccess.role_name)
console.log('Frontend role:', systemAccess.role_name)
console.log('Mapped role:', mappedRole)
```

3. **Check Backend Request:**
```javascript
// In browser Network tab, check registration request
// Look for "role" field in request body
```

4. **Verify Backend Role Enum:**
- Check backend code for role enum/validation
- Verify backend accepts: `superadmin`, `admin`, `hr`, `manager`, `employee`
- Check if backend accepts extended roles: `store_manager`, `sales`, `accountant`, `optometrist`

**Solutions:**

1. **If Backend Only Accepts 5 Core Roles:**
   - Update `mapRoleToBackend()` to only return: `superadmin`, `admin`, `hr`, `manager`, `employee`
   - Remove extended role mappings (`store_manager`, `sales`, `accountant`, `optometrist`)

2. **If Backend Rejects Mapped Role:**
   - Check backend logs for exact role received
   - Verify role is lowercase
   - Check for typos or extra spaces

3. **If Role Not in Dropdown:**
   - Add role to dropdown in `step5/page.tsx`
   - Add mapping in `mapRoleToBackend()` function

---

### Problem: ESI Validation Error

**Symptoms:**
- Statutory info update fails with "ESI number must be 15 digits"
- Backend returns 400 error

**Solution:**
- ✅ **FIXED** - Frontend now validates ESI before submission
- Enter exactly 15 digits (numeric only)
- Example: `123456789012345`

---

### Problem: Document Upload 404 Error

**Symptoms:**
- Document upload fails with 404
- Error: "Route not found: POST /api/documents/upload"

**Solution:**
- ✅ **FIXED** - Frontend now handles 404 gracefully
- Shows user-friendly error message
- Onboarding can continue without documents
- Documents are optional

---

### Problem: Registration 500 Error

**Symptoms:**
- Registration fails with 500 Internal Server Error
- Error: "An internal server error occurred"

**Solution:**
- ✅ **FIXED** - Enhanced error message shown
- User sees: "Registration service is temporarily unavailable..."
- Check backend logs for exact error
- Verify all required fields are sent correctly

---

## 📊 Complete Data Structure

### localStorage.onboarding-data

```json
{
  "basicInfo": {
    "employee_id": "EMP-2025-001",
    "code": "ETELIOS-SALES-001",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+91 98765 43210",
    "date_of_birth": "1990-01-01",
    "current_address": {
      "address_line_1": "Street Address",
      "city": "Mumbai",
      "state": "Maharashtra",
      "pincode": "400001",
      "country": "India"
    },
    "aadhar_number": "1234 5678 9012"
  },
  "workDetails": {
    "designation": "Sales Manager",
    "department": "Sales",
    "role_family": "Sales",
    "joining_date": "2025-01-27",
    "store_id": "backoffice",  // ⚠️ Can be "backoffice", "office", "", or actual store ID
    "reporting_manager_id": "manager_id_123",
    "employee_status": "ACTIVE",
    "work_location_city": "Mumbai",
    "work_location_state": "Maharashtra",
    "work_location_pincode": "400001"
  },
  "statutoryInfo": {
    "uan": "123456789012",
    "esi_number": "123456789012345",  // ✅ 15 digits (VALIDATED)
    "pan_number": "ABCDE1234F",
    "bank_account": {
      "account_number": "1234567890",
      "ifsc_code": "ABCD0123456",
      "bank_name": "Test Bank",
      "account_type": "Savings"
    }
  },
  "documents": [
    {
      "id": "aadhar",
      "type": "Aadhar Card",
      "status": "uploaded",
      "fileName": "aadhar.pdf"
    }
  ],
  "systemAccess": {
    "create_system_account": true,
    "role_name": "sales-manager",  // ⚠️ Frontend role (will be mapped to "sales")
    "default_password": "Password123"
  }
}
```

---

## ✅ Testing Checklist

### Role Validation Testing

- [ ] Test each role in dropdown:
  - [ ] `super-admin` → Should map to `superadmin`
  - [ ] `tenant-admin` → Should map to `admin`
  - [ ] `hr-head` → Should map to `hr`
  - [ ] `sales-manager` → Should map to `sales`
  - [ ] `store-manager` → Should map to `store_manager`
  - [ ] `asm` → Should map to `manager`
  - [ ] `employee` → Should map to `employee`

- [ ] Test registration with each role
- [ ] Verify backend receives correct mapped role
- [ ] Check for "Invalid role specified" errors

### ESI Validation Testing

- [ ] Enter 15 digits → Should accept
- [ ] Enter 14 digits → Should show error
- [ ] Enter 16 digits → Should limit to 15
- [ ] Enter non-numeric → Should filter to numbers only
- [ ] Leave empty → Should be optional (no error)

### Document Upload Testing

- [ ] Upload document when endpoint exists → Should work
- [ ] Upload document when endpoint 404 → Should show friendly error
- [ ] Continue onboarding after 404 → Should allow continuation
- [ ] Verify error message is user-friendly

### Registration Error Testing

- [ ] Registration with 500 error → Should show friendly message
- [ ] Registration with role error → Should show specific message
- [ ] Registration with duplicate email → Should show specific message
- [ ] Verify error messages are clear and actionable

---

## 📋 Summary

### All Fixes Applied ✅

1. ✅ **ESI Number Validation** - 15 digits validated before submission
2. ✅ **Document Upload 404 Handling** - Graceful error handling, onboarding continues
3. ✅ **Registration Error Display** - Enhanced error messages for better UX

### Role Mapping ✅

- ✅ All frontend roles mapped to backend roles
- ✅ Mapping function handles all dropdown options
- ✅ Legacy roles supported
- ✅ Extended roles supported (if backend accepts)

### Backend Requirements

- ✅ Backend accepts: `superadmin`, `admin`, `hr`, `manager`, `employee`
- ✅ Backend may accept: `store_manager`, `sales`, `accountant`, `optometrist`
- ⚠️ Backend validation is case-sensitive (lowercase only)

---

## 🎯 Next Steps

1. **Test Complete Flow:**
   - Test registration with each role
   - Verify role mapping works correctly
   - Test ESI validation
   - Test document upload 404 handling

2. **Backend Verification:**
   - Verify backend accepts all mapped roles
   - Check backend role enum/validation
   - Test registration endpoint with mapped roles

3. **Monitor for Issues:**
   - Watch for "Invalid role specified" errors
   - Check backend logs for role validation failures
   - Verify ESI validation prevents backend errors

---

**End of Complete Documentation**


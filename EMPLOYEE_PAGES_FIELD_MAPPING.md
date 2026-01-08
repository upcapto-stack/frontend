# Employee View & Edit Pages - Field Mapping Analysis

## Source Files:
- **View:** `packages/hrms-mfe/app/employees/[id]/page.tsx`
- **Edit:** `packages/hrms-mfe/app/employees/[id]/edit/page.tsx`

---

## ✅ View Page (Detail) - Reading Backend Response

### Current Mapping (Lines 36-65):

```typescript
const transformedEmployee = {
  // ✅ Correctly reading camelCase fields from backend
  name: apiEmployee.fullName || `${apiEmployee.firstName} ${apiEmployee.lastName}`,
  employeeId: apiEmployee.employeeId,
  email: apiEmployee.email,
  phone: apiEmployee.phone,
  department: apiEmployee.department,
  position: apiEmployee.designation,  // ✅ Reading 'designation'
  store: apiEmployee.workLocation?.storeName,  // ✅ Reading nested 'workLocation.storeName'
  joinDate: apiEmployee.doj,  // ✅ Reading 'doj' (not joining_date)
  address: apiEmployee.currentAddress?.lines,  // ✅ Reading 'currentAddress.lines'
  manager: apiEmployee.reportingManager,  // ✅ Reading 'reportingManager'
  emergencyContact: apiEmployee.emergencyContact,  // ✅ Reading 'emergencyContact'
  
  // Status handling
  status: apiEmployee.status === 'ACTIVE' ? 'Active' : ...  // ❓ Expects UPPERCASE from backend
}
```

### Status Issue:
- **Current:** Expects `apiEmployee.status` to be UPPERCASE ('ACTIVE', 'INACTIVE', 'ON_LEAVE', 'TERMINATED')
- **Backend Sends:** Lowercase ('active', 'inactive', 'on-leave', 'terminated')
- **Fix Needed:** Update status mapping to handle lowercase

---

## ⚠️ Edit Page - Sending Update Request

### Current Update Payload (Lines 121-141):

```typescript
const updateData = {
  fullName: employee.name,  // ✅ camelCase
  email: employee.email,
  phone: employee.phone,
  department: employee.department,
  designation: employee.position,  // ✅ Using 'designation'
  doj: employee.joinDate,  // ✅ Using 'doj'
  reportingManager: employee.manager,  // ✅ camelCase
  salary: employee.salary,
  emergencyContact: employee.emergencyContact,  // ✅ camelCase
  workLocation: {
    storeName: employee.store  // ✅ camelCase
  },
  currentAddress: {
    lines: employee.address  // ✅ camelCase with 'lines'
  },
  
  // ❌ CRITICAL BUG: Sending UPPERCASE status
  status: employee.status === 'Active' ? 'ACTIVE' :
          employee.status === 'Inactive' ? 'INACTIVE' :
          employee.status === 'On Leave' ? 'ON_LEAVE' :
          employee.status === 'Terminated' ? 'TERMINATED' : employee.status
}
```

### Status Bug:
- **Current:** Sends UPPERCASE ('ACTIVE', 'INACTIVE', 'ON_LEAVE', 'TERMINATED')
- **Backend Expects:** Lowercase ('active', 'inactive', 'on-leave', 'terminated')
- **Result:** Backend validation error

---

## 🔧 Required Fixes

### 1. View Page - Status Reading (Line 43-46)

**Current:**
```typescript
status: apiEmployee.status === 'ACTIVE' ? 'Active' : 
        apiEmployee.status === 'INACTIVE' ? 'Inactive' :
        apiEmployee.status === 'ON_LEAVE' ? 'On Leave' :
        apiEmployee.status === 'TERMINATED' ? 'Terminated' : apiEmployee.status
```

**Fixed:**
```typescript
status: apiEmployee.status === 'active' ? 'Active' : 
        apiEmployee.status === 'inactive' ? 'Inactive' :
        apiEmployee.status === 'on-leave' ? 'On Leave' :
        apiEmployee.status === 'terminated' ? 'Terminated' : 
        apiEmployee.status === 'ACTIVE' ? 'Active' :  // Fallback for old format
        apiEmployee.status === 'INACTIVE' ? 'Inactive' :
        apiEmployee.status === 'ON_LEAVE' ? 'On Leave' :
        apiEmployee.status === 'TERMINATED' ? 'Terminated' : apiEmployee.status
```

### 2. Edit Page - Status Writing (Line 127-130)

**Current:**
```typescript
status: employee.status === 'Active' ? 'ACTIVE' :
        employee.status === 'Inactive' ? 'INACTIVE' :
        employee.status === 'On Leave' ? 'ON_LEAVE' :
        employee.status === 'Terminated' ? 'TERMINATED' : employee.status
```

**Fixed:**
```typescript
status: employee.status === 'Active' ? 'active' :
        employee.status === 'Inactive' ? 'inactive' :
        employee.status === 'On Leave' ? 'on-leave' :
        employee.status === 'Terminated' ? 'terminated' : 
        // Fallback: normalize any status to lowercase
        (typeof employee.status === 'string' ? employee.status.toLowerCase().replace(/_/g, '-') : 'active')
```

---

## 📋 Field Mapping Summary

| Frontend Field | Backend Field (GET) | Backend Field (PUT) | Status |
|----------------|---------------------|---------------------|--------|
| name | fullName / firstName + lastName | fullName | ✅ |
| employeeId | employeeId | employeeId | ✅ |
| email | email | email | ✅ |
| phone | phone | phone | ✅ |
| department | department | department | ✅ |
| position | designation | designation | ✅ |
| store | workLocation.storeName | workLocation.storeName | ✅ |
| joinDate | doj | doj | ✅ |
| address | currentAddress.lines | currentAddress.lines | ✅ |
| manager | reportingManager | reportingManager | ✅ |
| salary | salary | salary | ✅ |
| emergencyContact | emergencyContact | emergencyContact | ✅ |
| status | status (lowercase) | status (lowercase) | ❌ FIX NEEDED |

---

## 🎯 Action Items

1. ✅ View page reads all camelCase fields correctly
2. ✅ Edit page sends all camelCase fields correctly
3. ❌ **FIX:** View page status mapping (expects lowercase from backend)
4. ❌ **FIX:** Edit page status sending (send lowercase to backend)


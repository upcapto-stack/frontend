# ✅ safeFetch → apiClient Migration - Status Report

**Date:** 2026-01-06  
**Status:** Phase 1-2 Complete (17 usages migrated)  
**Remaining:** ~140+ client-side files  

---

## ✅ MIGRATED FILES (4 files, 17 usages)

### 1. `packages/hrms-mfe/app/employees/page.tsx`
- **Status:** ✅ Complete
- **Usages:** 5 safeFetch → apiClient
- **Changes:**
  - GET with query params → `apiClient.get(url, { params })`
  - Response handling updated
  - Error handling with try/catch

### 2. `packages/hrms-mfe/app/page.tsx`
- **Status:** ✅ Complete
- **Usages:** 2 safeFetch → apiClient
- **Changes:**
  - Dashboard data fetching
  - Response structure handling

### 3. `packages/hrms-mfe/lib/services/onboarding-api.ts`
- **Status:** ✅ Complete
- **Usages:** 7 safeFetch → apiClient
- **Functions Migrated:**
  - `registerEmployee()` - POST
  - `createEmployee()` - POST
  - `updateStatutoryInfo()` - PUT
  - `assignRole()` - POST
  - `updateEmployeeStatus()` - PATCH
  - `saveDraft()` - POST
  - `getDraft()` - GET

### 4. `packages/hrms-mfe/app/employees/onboarding/step2/page.tsx`
- **Status:** ✅ Complete
- **Usages:** 3 safeFetch → apiClient
- **Changes:**
  - Stores fetching
  - Departments fetching
  - Employees fetching

---

## 📋 REMAINING WORK (~140+ files)

### High Priority Files (Critical)

#### Service Files
- `lib/services/payroll-api.ts` - Multiple usages

#### Onboarding Pages
- `app/employees/onboarding/step1/page.tsx` - 1 usage
- `app/employees/onboarding/bulk/page.tsx` - 1 usage

#### Employee Pages
- `app/employees/[id]/page.tsx` - 1 usage
- `app/employees/[id]/edit/page.tsx` - 2 usages
- `app/employees/new/page.tsx` - 1 usage

#### Reports & Performance
- `app/reports/page.tsx` - 1 usage
- `app/performance/admin/page.tsx` - 4 usages
- `app/performance/me/page.tsx` - 3 usages

#### Payroll (~30+ files)
- `app/payroll/employees/page.tsx`
- `app/payroll/employees/[id]/salary/page.tsx`
- `app/payroll/payslips/page.tsx`
- `app/payroll/salaries/page.tsx`
- `app/payroll/process/**/*.tsx` - Multiple
- `app/payroll/reports/page.tsx`
- `app/payroll/approvals/page.tsx`
- And many more...

#### HR (~20+ files)
- `app/hr/employees/page.tsx`
- `app/hr/leave/**/*.tsx` - Multiple
- `app/hr/departments/**/*.tsx` - Multiple
- `app/hr/org-chart/page.tsx`
- And more...

#### Other Features (~80+ files)
- Benefits, Statutory, Incentive, Compliance, Training, Roster, Attendance, etc.

---

## 🔄 MIGRATION PATTERN (Copy-Paste Ready)

### Pattern 1: GET Request
```typescript
// BEFORE
const result = await safeFetch('/api/endpoint?param=value')
if (result.success && result.data) {
  const data = result.data
}

// AFTER
try {
  const response = await apiClient.get('/api/endpoint', {
    params: { param: 'value' }
  })
  const data = response.data
  // Handle data
} catch (error) {
  // Handle error
}
```

### Pattern 2: POST Request
```typescript
// BEFORE
const result = await safeFetch('/api/endpoint', {
  method: 'POST',
  body: JSON.stringify(data)
})
if (result.success) { ... }

// AFTER
try {
  const response = await apiClient.post('/api/endpoint', data)
  // Handle response.data
} catch (error) {
  // Handle error
}
```

### Pattern 3: PUT/PATCH Request
```typescript
// BEFORE
const result = await safeFetch(`/api/endpoint/${id}`, {
  method: 'PUT',
  body: JSON.stringify(data)
})

// AFTER
const response = await apiClient.put(`/api/endpoint/${id}`, data)
```

### Pattern 4: DELETE Request
```typescript
// BEFORE
const result = await safeFetch(`/api/endpoint/${id}`, {
  method: 'DELETE'
})

// AFTER
const response = await apiClient.delete(`/api/endpoint/${id}`)
```

### Pattern 5: Import Update
```typescript
// BEFORE
import { safeFetch } from '@/lib/api-utils'

// AFTER
import { apiClient } from '@etelios/shared/lib/api-client'
```

---

## ⚠️ IMPORTANT NOTES

1. **Response Format:** apiClient returns `response.data` directly (not wrapped)
2. **Error Handling:** Use try/catch instead of `result.success`
3. **Query Params:** Use `params` option, not URL strings
4. **Request Body:** No need to `JSON.stringify` - axios handles it
5. **Auth:** apiClient automatically injects auth headers

---

## 🚀 NEXT STEPS

To complete the migration:

1. **Batch migrate by feature area:**
   - Payroll pages (~30 files)
   - HR pages (~20 files)
   - Other features (~80 files)

2. **Use find & replace patterns:**
   - Replace imports
   - Replace safeFetch calls
   - Update error handling

3. **Test each feature area after migration**

---

## ✅ SAFETY CHECKLIST

After migrating each file:
- [ ] Import updated
- [ ] safeFetch removed
- [ ] Response handling updated
- [ ] Error handling updated
- [ ] No linter errors
- [ ] Test in browser

---

**Last Updated:** 2026-01-06  
**Files Migrated:** 4/144  
**Usages Migrated:** 17/468


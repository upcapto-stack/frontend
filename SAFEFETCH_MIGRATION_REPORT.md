# 🔄 safeFetch → apiClient Migration Report

**Date:** 2026-01-06  
**Status:** Phase 1 Complete (2 files migrated)  
**Total safeFetch occurrences:** 468  
**Client-side files to migrate:** ~145  
**Server-side API routes (SKIP):** ~141  

---

## ✅ MIGRATED FILES

### 1. `packages/hrms-mfe/app/employees/page.tsx`
**Status:** ✅ Complete  
**Changes:**
- Replaced 5 `safeFetch` calls with `apiClient.get()`
- Updated imports: Removed `safeFetch`, added `apiClient` from `@etelios/shared`
- Fixed response handling: apiClient returns `response.data` directly (not wrapped in ApiResponse)
- Maintained error handling with try/catch blocks
- Preserved pagination logic

**Migration Pattern:**
```typescript
// BEFORE
const result = await safeFetch('/api/hr/employees?limit=200&page=1')
if (result.success && result.data) { ... }

// AFTER
const response = await apiClient.get('/api/hr/employees', {
  params: { limit: 200, page: 1 }
})
const result = response.data
if (result) { ... }
```

### 2. `packages/hrms-mfe/app/page.tsx`
**Status:** ✅ Complete  
**Changes:**
- Replaced 2 `safeFetch` calls with `apiClient.get()`
- Updated imports: Removed `safeFetch`
- Fixed response handling for dashboard data
- Maintained error handling

**Migration Pattern:**
```typescript
// BEFORE
const activitiesResponse = await safeFetch('/api/hrms/dashboard/recent-activities')
if (activitiesResponse.success && activitiesResponse.data) { ... }

// AFTER
const activitiesResponse = await apiClient.get('/api/hrms/dashboard/recent-activities')
const activitiesData = Array.isArray(activitiesResponse.data) 
  ? activitiesResponse.data 
  : (Array.isArray(activitiesResponse.data?.data) ? activitiesResponse.data.data : [])
```

---

## 📋 DEPRECATION

### `packages/hrms-mfe/lib/api-utils.ts`
**Status:** ✅ Deprecated  
**Action:** Added `@deprecated` JSDoc comment with migration instructions

**Note:** `safeFetch` is still available for server-side API routes (Next.js route handlers) where it's needed.

---

## 🎯 MIGRATION PATTERNS

### Pattern 1: GET with Query Params
```typescript
// BEFORE
const result = await safeFetch('/api/hr/employees?limit=200&page=1')

// AFTER
const response = await apiClient.get('/api/hr/employees', {
  params: { limit: 200, page: 1 }
})
const result = response.data
```

### Pattern 2: POST with Body
```typescript
// BEFORE
const result = await safeFetch('/api/hr/employees', {
  method: 'POST',
  body: JSON.stringify(employeeData)
})

// AFTER
const response = await apiClient.post('/api/hr/employees', employeeData)
const result = response.data
```

### Pattern 3: PUT/PATCH
```typescript
// BEFORE
const result = await safeFetch(`/api/employees/${id}`, {
  method: 'PUT',
  body: JSON.stringify(updateData)
})

// AFTER
const response = await apiClient.put(`/api/employees/${id}`, updateData)
const result = response.data
```

### Pattern 4: DELETE
```typescript
// BEFORE
const result = await safeFetch(`/api/employees/${id}`, {
  method: 'DELETE'
})

// AFTER
const response = await apiClient.delete(`/api/employees/${id}`)
const result = response.data
```

### Pattern 5: Error Handling
```typescript
// BEFORE
const result = await safeFetch('/api/hr/employees')
if (result.success && result.data) {
  // Handle success
} else {
  // Handle error: result.error, result.message
}

// AFTER
try {
  const response = await apiClient.get('/api/hr/employees')
  const result = response.data
  // Handle success
} catch (error: any) {
  // Handle error: error.response?.data?.error, error.response?.data?.message
  console.error('API Error:', error)
}
```

---

## 📊 REMAINING WORK

### High Priority (Critical Services)

#### 1. `lib/services/onboarding-api.ts`
- **Usages:** 7 safeFetch calls
- **Impact:** Critical - Employee onboarding flow
- **Functions to migrate:**
  - `registerEmployee()` - POST
  - `createEmployee()` - POST
  - `updateStatutoryInfo()` - PUT
  - `uploadDocument()` - POST (multipart)
  - `assignRole()` - POST
  - `updateEmployeeStatus()` - PATCH

#### 2. `lib/services/payroll-api.ts`
- **Usages:** Multiple safeFetch calls
- **Impact:** Critical - Payroll processing
- **Status:** Needs analysis

### Medium Priority (Feature Pages)

#### Pages with Multiple Usages
- `app/payroll/**/*.tsx` - ~30+ usages
- `app/hr/**/*.tsx` - ~20+ usages
- `app/benefits/**/*.tsx` - ~10+ usages
- `app/statutory/**/*.tsx` - ~15+ usages
- `app/incentive/**/*.tsx` - ~10+ usages
- `app/compliance/**/*.tsx` - ~15+ usages
- `app/training/**/*.tsx` - ~10+ usages
- `app/roster/**/*.tsx` - ~15+ usages
- `app/attendance/**/*.tsx` - ~10+ usages

#### Single Usage Pages
- `app/employees/onboarding/step1/page.tsx`
- `app/employees/onboarding/step2/page.tsx`
- `app/employees/[id]/page.tsx`
- `app/employees/[id]/edit/page.tsx`
- `app/employees/new/page.tsx`
- `app/reports/page.tsx`
- `app/performance/admin/page.tsx`
- `app/performance/me/page.tsx`
- And many more...

### Low Priority (Components)
- `app/roster/workforce/components/LeaveTab.tsx`
- `app/roster/workforce/components/PerformanceTab.tsx`

---

## ❌ FILES TO SKIP (Server-Side)

### API Routes (Keep safeFetch)
All files in `app/api/**/route.ts` should **KEEP** using `safeFetch` because:
1. They are Next.js API route handlers (server-side)
2. They act as proxies to backend APIs
3. They need to handle CORS and cookie forwarding
4. They use `safeFetch` to call backend from server-side

**Examples:**
- `app/api/hr/employees/route.ts`
- `app/api/hr/departments/route.ts`
- `app/api/payroll/**/route.ts`
- `app/api/auth/register/route.ts`
- All other `app/api/**/route.ts` files (~141 files)

---

## 🔍 KEY DIFFERENCES

### Response Format

**safeFetch returns:**
```typescript
{
  success: boolean
  data?: T
  error?: string
  message?: string
}
```

**apiClient returns:**
```typescript
// Axios response object
{
  data: T  // Direct data (not wrapped)
  status: number
  statusText: string
  headers: {...}
  // ... other axios properties
}
```

### Error Handling

**safeFetch:**
```typescript
const result = await safeFetch('/api/endpoint')
if (result.success) {
  // Success
} else {
  // Error: result.error, result.message
}
```

**apiClient:**
```typescript
try {
  const response = await apiClient.get('/api/endpoint')
  // Success: response.data
} catch (error: any) {
  // Error: error.response?.data?.error, error.response?.data?.message
}
```

### Query Parameters

**safeFetch:**
```typescript
const result = await safeFetch('/api/endpoint?param1=value1&param2=value2')
```

**apiClient:**
```typescript
const response = await apiClient.get('/api/endpoint', {
  params: { param1: 'value1', param2: 'value2' }
})
```

### Request Body

**safeFetch:**
```typescript
const result = await safeFetch('/api/endpoint', {
  method: 'POST',
  body: JSON.stringify(data)
})
```

**apiClient:**
```typescript
const response = await apiClient.post('/api/endpoint', data)
// No need to JSON.stringify - axios handles it
```

---

## ⚠️ IMPORTANT NOTES

1. **No Proxy Latency:** apiClient calls backend directly (no Next.js API route proxy)
2. **Auth Headers:** apiClient automatically injects auth headers from Zustand store
3. **Error Handling:** Use try/catch instead of checking `result.success`
4. **Response Structure:** apiClient returns `response.data` directly, not wrapped
5. **Query Params:** Use `params` option, not URL query strings
6. **Request Body:** No need to `JSON.stringify` - axios handles it automatically

---

## ✅ SAFETY CHECKLIST

After migrating each file, verify:

- [ ] Import updated: `apiClient` from `@etelios/shared`
- [ ] `safeFetch` import removed (if not used elsewhere in file)
- [ ] Response handling updated (check `response.data` instead of `result.data`)
- [ ] Error handling updated (try/catch instead of `result.success`)
- [ ] Query params moved to `params` option
- [ ] Request body passed directly (no `JSON.stringify`)
- [ ] No linter errors
- [ ] Test the page/feature in browser
- [ ] Verify API calls work correctly
- [ ] Check network tab for direct backend calls (no proxy)

---

## 🚀 NEXT STEPS

1. **Continue Migration:**
   - Migrate `lib/services/onboarding-api.ts` (7 usages)
   - Migrate `lib/services/payroll-api.ts` (multiple)
   - Batch migrate remaining pages by feature area

2. **Testing:**
   - Test all migrated endpoints
   - Verify no proxy latency
   - Check performance (<500ms target)

3. **Documentation:**
   - Update team docs with migration patterns
   - Add migration examples to codebase

---

## 📈 PERFORMANCE IMPACT

**Expected Improvements:**
- **Eliminated Proxy Latency:** Direct backend calls (no Next.js API route proxy)
- **Faster Request Time:** <300-500ms (backend dependent)
- **Reduced Server Load:** No proxy overhead
- **Better Error Handling:** Axios interceptors for auth refresh

**Before (safeFetch):**
```
Browser → Next.js API Route → Backend
         (proxy latency)
```

**After (apiClient):**
```
Browser → Backend
(direct, no proxy)
```

---

## 📝 MIGRATION TRACKING

| File | Status | Usages | Notes |
|------|--------|--------|-------|
| `app/employees/page.tsx` | ✅ Complete | 5 | High impact |
| `app/page.tsx` | ✅ Complete | 2 | Dashboard |
| `lib/services/onboarding-api.ts` | ⏳ Pending | 7 | Critical |
| `lib/services/payroll-api.ts` | ⏳ Pending | Multiple | Critical |
| `app/payroll/**/*.tsx` | ⏳ Pending | ~30+ | Batch migrate |
| `app/hr/**/*.tsx` | ⏳ Pending | ~20+ | Batch migrate |
| Other pages | ⏳ Pending | ~100+ | Batch migrate |

---

**Last Updated:** 2026-01-06  
**Migration Status:** Phase 1 Complete (2/145 client-side files)


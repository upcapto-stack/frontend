# 🔄 safeFetch → apiClient Migration Report

## 📊 Discovery Summary

**Total safeFetch occurrences:** 468  
**Client-side files to migrate:** ~150+  
**Server-side API routes (SKIP):** ~141  

---

## 🎯 Migration Strategy

### Response Format Transformation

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
// Axios response.data (direct)
// Need to wrap in try/catch and transform
```

### Helper Function Needed

Create adapter to maintain ApiResponse format:

```typescript
import { apiClient } from '@etelios/shared/lib/api-client'

async function apiCall<T>(
  method: 'get' | 'post' | 'put' | 'patch' | 'delete',
  url: string,
  options?: {
    params?: Record<string, any>
    data?: any
    config?: AxiosRequestConfig
  }
): Promise<ApiResponse<T>> {
  try {
    const response = await apiClient[method](url, options?.data, {
      ...options?.config,
      params: options?.params
    })
    return {
      success: true,
      data: response.data || response,
      message: response.data?.message
    }
  } catch (error: any) {
    return {
      success: false,
      error: error.response?.data?.error || error.response?.data?.message || error.message,
      message: error.response?.data?.message || error.message
    }
  }
}
```

---

## 📋 Classification

### ✅ CLIENT-SIDE (MIGRATE)

#### Pages (app/**/*.tsx)
- `app/employees/page.tsx` - 5 usages
- `app/page.tsx` - 2 usages
- `app/employees/onboarding/step1/page.tsx` - 1 usage
- `app/employees/onboarding/step2/page.tsx` - 3 usages
- `app/employees/[id]/page.tsx` - 1 usage
- `app/employees/[id]/edit/page.tsx` - 2 usages
- `app/employees/new/page.tsx` - 1 usage
- `app/reports/page.tsx` - 1 usage
- `app/performance/admin/page.tsx` - 4 usages
- `app/performance/me/page.tsx` - 3 usages
- `app/payroll/**/*.tsx` - ~30+ usages
- `app/benefits/**/*.tsx` - ~10+ usages
- `app/statutory/**/*.tsx` - ~15+ usages
- `app/hr/**/*.tsx` - ~20+ usages
- `app/incentive/**/*.tsx` - ~10+ usages
- `app/compliance/**/*.tsx` - ~15+ usages
- `app/training/**/*.tsx` - ~10+ usages
- `app/roster/**/*.tsx` - ~15+ usages
- `app/attendance/**/*.tsx` - ~10+ usages
- And many more...

#### Components
- `app/roster/workforce/components/LeaveTab.tsx`
- `app/roster/workforce/components/PerformanceTab.tsx`

#### Services
- `lib/services/onboarding-api.ts` - 7 usages
- `lib/services/payroll-api.ts` - Multiple usages

### ❌ SERVER-SIDE (SKIP - Keep safeFetch)

#### API Routes (app/api/**/route.ts)
- `app/api/employees/bulk-import/route.ts`
- `app/api/hr/employees/bulk-import/route.ts`
- `app/api/workday/unified/route.ts`
- `app/api/roster/upload/route.ts`
- `app/api/roster/sync-attendance/route.ts`
- All other `app/api/**/route.ts` files

**Reason:** These are Next.js API route handlers (server-side). They need to use `fetch` or `safeFetch` to call backend APIs.

---

## 🔄 Migration Pattern

### Pattern 1: GET with Query Params

**BEFORE:**
```typescript
const result = await safeFetch('/api/hr/employees?limit=200&page=1')
if (result.success) {
  const employees = result.data
}
```

**AFTER:**
```typescript
import { apiClient } from '@etelios/shared/lib/api-client'

try {
  const response = await apiClient.get('/api/hr/employees', {
    params: { limit: 200, page: 1 }
  })
  const employees = response.data
} catch (error) {
  // Handle error
}
```

### Pattern 2: POST with Body

**BEFORE:**
```typescript
const result = await safeFetch('/api/hr/employees', {
  method: 'POST',
  body: JSON.stringify(employeeData)
})
```

**AFTER:**
```typescript
const response = await apiClient.post('/api/hr/employees', employeeData)
```

### Pattern 3: PUT/PATCH

**BEFORE:**
```typescript
const result = await safeFetch(`/api/employees/${id}`, {
  method: 'PUT',
  body: JSON.stringify(updateData)
})
```

**AFTER:**
```typescript
const response = await apiClient.put(`/api/employees/${id}`, updateData)
```

### Pattern 4: DELETE

**BEFORE:**
```typescript
const result = await safeFetch(`/api/employees/${id}`, {
  method: 'DELETE'
})
```

**AFTER:**
```typescript
const response = await apiClient.delete(`/api/employees/${id}`)
```

---

## 🚀 Migration Execution Plan

### Phase 1: Create Helper Adapter (if needed)
- Create `apiCall` helper to maintain ApiResponse format
- OR: Update all usages to handle axios response directly

### Phase 2: Migrate High-Impact Files
1. `app/employees/page.tsx` - Main employee list
2. `app/page.tsx` - Dashboard
3. `lib/services/onboarding-api.ts` - Critical onboarding flow

### Phase 3: Migrate Remaining Pages
- Batch migrate by feature area
- Test after each batch

### Phase 4: Deprecate safeFetch
- Add @deprecated JSDoc
- Keep for API routes only

---

## ⚠️ Important Notes

1. **Response Format:** apiClient returns axios response.data directly, not wrapped in ApiResponse
2. **Error Handling:** Use try/catch instead of checking `result.success`
3. **Query Params:** Use `params` option, not URL query strings
4. **Auth:** apiClient automatically injects auth headers from Zustand store
5. **No Proxy:** apiClient calls backend directly (no Next.js API route proxy)

---

## 📝 Migration Checklist

- [ ] Create response adapter helper (if maintaining ApiResponse format)
- [ ] Migrate `app/employees/page.tsx`
- [ ] Migrate `app/page.tsx`
- [ ] Migrate `lib/services/onboarding-api.ts`
- [ ] Migrate all payroll pages
- [ ] Migrate all HR pages
- [ ] Migrate all other feature pages
- [ ] Update imports across codebase
- [ ] Add @deprecated to safeFetch
- [ ] Test all migrated endpoints
- [ ] Verify no proxy latency
- [ ] Performance test (<500ms target)


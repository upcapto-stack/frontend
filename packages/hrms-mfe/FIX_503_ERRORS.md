# 🚨 Fix for 503 Errors - Frontend API Calls

## ✅ Root Cause Fixed

The issue was that `safeFetch` was treating `/api/...` URLs as local Next.js API routes instead of calling the backend directly.

## ✅ Solution Applied

**File: `packages/hrms-mfe/lib/api-utils.ts`**

- Updated `safeFetch` to construct full backend URLs from relative paths
- Now `/api/hr/departments` → `https://98.70.245.87/api/hr/departments`
- Added `getBackendUrl()` helper function for direct fetch calls

## 📋 Remaining Direct Fetch Calls

Some files still use direct `fetch()` calls with relative URLs. These should be updated to use either:
1. `safeFetch()` (recommended) - handles auth, errors, JSON parsing
2. `getBackendUrl()` + `fetch()` - for direct fetch calls

### Files with direct fetch calls:
- `app/payroll/deductions/manage/page.tsx`
- `app/stores/page.tsx`
- `app/roster/*/page.tsx`
- `app/payroll/**/*.tsx`
- `app/benefits/**/*.tsx`
- `app/attendance/**/*.tsx`
- And many more...

### Example Fix:

```typescript
// ❌ BEFORE:
const response = await fetch('/api/hr/departments')

// ✅ AFTER (Option 1 - Recommended):
import { safeFetch } from '@/lib/api-utils'
const result = await safeFetch('/api/hr/departments')

// ✅ AFTER (Option 2 - Direct fetch):
import { getBackendUrl } from '@/lib/api-utils'
const response = await fetch(getBackendUrl('/api/hr/departments'), {
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('access_token')}`
  }
})
```

## 🧪 Testing

After the fix, test these endpoints:
1. `/api/hr/departments` - Should return 200 OK
2. `/api/employees` - Should return 200 OK
3. `/api/hr/employees` - Should return 200 OK

All should now call `https://98.70.245.87/api/...` directly instead of going through Next.js API routes.

## ⚠️ Note

The Next.js API routes (`app/api/**/route.ts`) are still there and can be used as a proxy if needed, but the frontend now calls the backend directly, which is more efficient and avoids the 503 errors.


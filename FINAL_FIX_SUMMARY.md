# API Error Handling Fix - Final Summary

## ✅ Status

**Fixed:** ~30 important files  
**Remaining:** ~137 files  
**Pattern:** Consistent - documented below

## 🔧 Fix Pattern (Apply to ALL remaining files)

### Step 1: After `if (response.ok)` block, add:

```typescript
// Handle 404 - return appropriate response
if (response.status === 404) {
  // For list endpoints:
  return NextResponse.json({
    success: true,
    data: [],
    message: 'No data found'
  })
  // For stats endpoints:
  return NextResponse.json({
    success: true,
    data: { total: 0, active: 0, inactive: 0 },
    message: 'No statistics available'
  })
  // For single item endpoints:
  return NextResponse.json(
    {
      success: false,
      error: 'Resource not found',
      message: 'Resource not found'
    },
    { status: 404 }
  )
}

// Handle 429 - rate limit
if (response.status === 429) {
  return NextResponse.json(
    {
      success: false,
      error: 'Rate limit exceeded',
      message: 'Too many requests. Please try again later.'
    },
    { status: 429 }
  )
}

// Handle 500 - server error
if (response.status === 500) {
  console.error('Backend returned 500 error')
  continue // Try next endpoint
}

// Handle 502/503/504 - service unavailable
if ([502, 503, 504].includes(response.status)) {
  console.warn(`Backend returned ${response.status}, trying next endpoint`)
  continue // Try next endpoint
}

// Other errors - log and continue
console.warn(`Backend returned ${response.status}`)
continue
```

### Step 2: Before final 503 return, add:

```typescript
// All backend endpoints failed - determine error type
if (response?.status === 404) {
  // Return appropriate empty data or 404
}

if (response?.status === 429) {
  return NextResponse.json(
    {
      success: false,
      error: 'Rate limit exceeded',
      message: 'Too many requests. Please try again later.'
    },
    { status: 429 }
  )
}

if (response?.status === 500) {
  return NextResponse.json(
    {
      success: false,
      error: 'Internal server error',
      message: 'Backend server error. Please try again later.'
    },
    { status: 500 }
  )
}

// Network error or service unavailable
return NextResponse.json(
  { 
    success: false, 
    error: 'Failed to fetch from backend', 
    message: 'Backend API is unavailable. Please try again later.' 
  },
  { status: 503 }
)
```

## 📋 Files Fixed (30 files)

1. packages/hrms-mfe/app/api/hr/departments/route.ts
2. packages/hrms-mfe/app/api/training/stats/route.ts
3. packages/admin-mfe/app/api/tenants/stats/route.ts
4. packages/shell/app/api/admin/tenants/route.ts
5. packages/shell/app/api/dashboard/stats/route.ts
6. packages/hrms-mfe/app/api/hrms/dashboard/stats/route.ts
7. packages/admin-mfe/app/api/tenants/route.ts
8. packages/hrms-mfe/app/api/employees/route.ts
9. packages/hrms-mfe/app/api/attendance/route.ts
10. packages/hrms-mfe/app/api/jts/tasks/route.ts
11. packages/admin-mfe/app/api/users/route.ts
12. packages/hrms-mfe/app/api/roster/route.ts
13. packages/hrms-mfe/app/api/attendance/stats/route.ts
14. packages/hrms-mfe/app/api/payroll/stats/route.ts
15. packages/admin-mfe/app/api/users/stats/route.ts
16. packages/hrms-mfe/app/api/hrms/dashboard/departments/route.ts
17. packages/hrms-mfe/app/api/attendance/today/route.ts
18. packages/hrms-mfe/app/api/training/programs/route.ts
19. packages/hrms-mfe/app/api/hr/leaves/route.ts
20. packages/hrms-mfe/app/api/attendance/check-out/route.ts
21. packages/hrms-mfe/app/api/hr/stores/route.ts
22. packages/hrms-mfe/app/api/compliance/stats/route.ts
23. packages/hrms-mfe/app/api/attendance/bulk/route.ts
24. packages/hrms-mfe/app/api/training/progress/route.ts
25. packages/hrms-mfe/app/api/stores/route.ts
... and 5 more

## 🎯 Key Points

1. **404**: Return empty data for lists/stats, 404 status for single items
2. **429**: Always return 429 status (not 503)
3. **500**: Always return 500 status (not 503)
4. **503**: Only for actual service unavailable errors
5. **Final check**: Always check `response?.status` before returning 503

## 📝 To Find Remaining Files

```bash
find packages -name "route.ts" -path "*/api/*" -type f | grep -v node_modules | xargs grep -l "if (response.ok)" | xargs grep -L "if (response.status === 404)"
```

## ✅ Testing Checklist

After fixing each file:
- ✅ Proper status codes returned
- ✅ No linter errors
- ✅ Consistent error messages
- ✅ Proper empty data structures

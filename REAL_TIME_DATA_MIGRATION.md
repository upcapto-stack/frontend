# Real-Time Data Migration - No Mock Data

## Summary
All modules have been configured to use **real-time data only**. Mock data fallbacks have been disabled.

## Changes Made

### 1. API Configuration (`packages/hrms-mfe/lib/api-config.ts`)
- **USE_MOCK_API** is now **forced to `false`** globally
- All API calls will attempt to connect to real backend only

### 2. API Utils (`packages/hrms-mfe/lib/api-utils.ts`)
- `shouldUseMock()` function now always returns `false`
- No mock data fallbacks in utility functions

### 3. Frontend Pages Updated
- ✅ **Time Tracking** (`app/hr/time-tracking/page.tsx`)
  - Removed `mockTimeEntries` constant
  - Removed mock data fallbacks
  - Shows empty state with error messages when API fails

- ✅ **Org Chart** (`app/hr/org-chart/page.tsx`)
  - Removed mock data fallbacks
  - Shows error messages when API fails

- ✅ **Departments** (`app/hr/departments/page.tsx`)
  - Removed `mockDepartments` constant
  - Removed mock data fallbacks
  - Shows empty state when API fails

### 4. API Routes Updated
- ✅ **Departments API** (`app/api/hr/departments/route.ts`)
  - GET and POST methods return 503 errors instead of mock data when backend fails

- ✅ **Time Tracking API** (`app/api/time-tracking/route.ts`)
  - GET method returns 503 errors instead of mock data when backend fails

- ✅ **Time Tracking Stats API** (`app/api/time-tracking/stats/route.ts`)
  - Returns 503 errors instead of mock data when backend fails

- ✅ **Employees API** (`app/api/employees/route.ts`)
  - Returns 503 errors instead of mock data when backend fails

## Remaining API Routes to Update

The following API routes still have mock data fallbacks and should be updated following the same pattern:

### Pattern to Follow:
```typescript
// Instead of:
if (!USE_MOCK) {
  // try backend...
}
// Fallback to mock data
return NextResponse.json({ success: true, data: mockData })

// Use:
if (!USE_MOCK) {
  // try backend...
  // If all endpoints fail:
  return NextResponse.json(
    { 
      success: false, 
      error: 'Failed to fetch from backend', 
      message: 'Backend API is unavailable. Please try again later.' 
    },
    { status: 503 }
  )
}
// USE_MOCK is true - return mock (should never happen)
return NextResponse.json({ success: true, data: mockData })
```

### Routes to Update:
1. `app/api/hr/departments/[id]/route.ts`
2. `app/api/hr/incentive/claims/route.ts`
3. `app/api/hr/incentive/claims/[id]/route.ts`
4. `app/api/hr/incentive/claims/[id]/approve/route.ts`
5. `app/api/hr/incentive/claims/[id]/reject/route.ts`
6. `app/api/hr/incentive/my-claims/route.ts`
7. `app/api/hr/statutory/pf/route.ts`
8. `app/api/hr/statutory/esi/route.ts`
9. `app/api/hr/statutory/tds/route.ts`
10. `app/api/hr/statutory/lwf/route.ts`
11. `app/api/hr/statutory/validate/route.ts`
12. `app/api/hr/statutory/exports/route.ts`
13. `app/api/statutory/deductions/route.ts`
14. `app/api/statutory/form-16/route.ts`
15. `app/api/statutory/form-16/[year]/route.ts`
16. `app/api/statutory/my-documents/route.ts`
17. `app/api/compliance/policies/route.ts`
18. `app/api/compliance/policies/[id]/route.ts`
19. `app/api/compliance/stats/route.ts`
20. `app/api/compliance/assignments/route.ts`
21. `app/api/letters/route.ts`
22. `app/api/letters/[id]/route.ts`
23. `app/api/letters/[id]/approve/route.ts`
24. `app/api/letters/[id]/reject/route.ts`
25. `app/api/letters/[id]/submit/route.ts`
26. `app/api/letters/[id]/preview/route.ts`
27. `app/api/employees/[id]/route.ts`
28. `app/api/employees/[id]/status/route.ts`
29. `app/api/employees/[id]/assign-role/route.ts`
30. `app/api/attendance/route.ts`
31. `app/api/attendance/leave/route.ts`
32. `app/api/attendance/reports/route.ts`
33. `app/api/payroll/reports/route.ts`
34. `app/api/payroll/locked/route.ts`
35. `app/api/payroll/salary/preview/route.ts`
36. `app/api/benefits/stats/route.ts`
37. `app/api/benefits/enrollment/route.ts`
38. `app/api/benefits/pending-tasks/route.ts`
39. `app/api/benefits/activity/route.ts`
40. `app/api/benefits/analytics/route.ts`
41. `app/api/reports/route.ts`
42. `app/api/hrms/dashboard/stats/route.ts`
43. `app/api/time-tracking/start/route.ts`
44. `app/api/time-tracking/[id]/stop/route.ts`
45. `app/api/time-tracking/[id]/route.ts`

## Frontend Components to Update

The following frontend components may still have mock data fallbacks:

1. `app/payroll/deductions/manage/page.tsx` - Has mock stores and employees fallbacks
2. `app/statutory/my-documents/page.tsx` - Has mock data fallback
3. Any other pages that directly use mock data

## Testing Checklist

- [ ] Verify all pages show proper error messages when backend is unavailable
- [ ] Verify no mock data is displayed in production
- [ ] Test with backend API available - should show real data
- [ ] Test with backend API unavailable - should show error messages, not mock data
- [ ] Check browser console for any mock data warnings

## Notes

- All API routes should return HTTP 503 (Service Unavailable) when backend is down
- Frontend should display user-friendly error messages
- Empty states should be shown when no data is available (not mock data)
- Error messages should guide users on what to do next


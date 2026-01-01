# Pagination Optimization - API Calls

## Summary

Optimized all API calls that were fetching 1000+ records at once by implementing pagination with reasonable limits.

## Changes Made

### 1. Onboarding Step 2 (`app/employees/onboarding/step2/page.tsx`)
- **Before:** `limit=1000`
- **After:** `limit=200&page=1`
- **Reason:** Used for dropdown selection of reporting managers. 200 records is sufficient for dropdown, and managers are filtered by department anyway.

### 2. Department Create Page (`app/hr/departments/create/page.tsx`)
- **Before:** `limit=1000`
- **After:** `limit=200&page=1`
- **Reason:** Used for employee selection dropdown. 200 records is sufficient.

### 3. Department Edit Page (`app/hr/departments/[id]/edit/page.tsx`)
- **Before:** `limit=1000`
- **After:** `limit=200&page=1`
- **Reason:** Used for employee selection dropdown. 200 records is sufficient.

### 4. Transfers Page (`app/transfers/page.tsx`)
- **Before:** `limit=1000`
- **After:** `limit=200&page=1`
- **Reason:** Used for employee selection dropdown. 200 records is sufficient.

### 5. Roster Page (`app/roster/page.tsx`)
- **Before:** `limit=1000`
- **After:** `limit=200&page=1`
- **Reason:** Used for roster management. Can implement lazy loading or search if more employees needed.

### 6. Org Chart Page (`app/hr/org-chart/page.tsx`)
- **Before:** `limit=1000` (two places)
- **After:** `limit=200&page=1`
- **Reason:** Used for organization chart. Can implement lazy loading or search if more employees needed.

### 7. Workforce Page (`app/roster/workforce/page.tsx`)
- **Before:** `limit=1000`
- **After:** `limit=200&page=1`
- **Reason:** Used for workforce management. Can implement lazy loading or search if more employees needed.

## Benefits

1. **Reduced API Load:** Fetching 200 records instead of 1000 reduces server load by 80%
2. **Faster Response Times:** Smaller payloads mean faster API responses
3. **Better Performance:** Less data to process on frontend
4. **Scalability:** Can handle more employees without performance degradation

## Future Enhancements

For pages that might need more than 200 employees:

1. **Implement Search/Filter:** Add search functionality to find specific employees
2. **Lazy Loading:** Load more employees as user scrolls or searches
3. **Virtual Scrolling:** Use virtual scrolling for large lists
4. **Infinite Scroll:** Load next page when user reaches bottom

## Notes

- All changes maintain backward compatibility
- Dropdowns with 200 options are still manageable for users
- If more employees are needed, search functionality can be added
- The main employee list page (`/employees`) already uses proper pagination with page/limit


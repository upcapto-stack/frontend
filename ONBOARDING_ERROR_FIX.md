# Onboarding Error Fix - Improved Error Handling

## Problem

The onboarding process was showing generic error messages:
- "Employee creation failed: An internal server error occurred"
- "Statutory info update failed: Employee not found in backend"
- "Role assignment failed: Employee not found in backend"
- "Status update failed: An internal server error occurred"

These errors were not providing enough context about what went wrong.

## Root Causes

1. **No JSON Response Validation**: API route handlers were calling `response.json()` without checking if the response was actually JSON. If the backend returned HTML (error page) or an empty response, this would throw an error.

2. **Generic Error Messages**: When errors occurred, the handlers returned generic messages like "An internal server error occurred" instead of extracting specific error messages from backend responses.

3. **No Status Code Handling**: The handlers didn't check HTTP status codes to provide context-specific error messages (e.g., 404 = "Employee not found", 500 = "Internal server error").

4. **Poor Network Error Handling**: Network errors (backend unreachable, timeout) were not being handled properly, causing generic 500 errors instead of 503 (Service Unavailable).

## Fixes Applied

### 1. Improved API Route Handlers

All API route handlers now:
- **Check for JSON responses** before parsing
- **Extract better error messages** based on HTTP status codes
- **Handle network errors** properly (return 503 for unavailable backend)
- **Add detailed logging** with `[API Proxy]` prefix

#### Files Updated:
- `packages/hrms-mfe/app/api/hr/employees/route.ts` (POST - Create Employee)
- `packages/hrms-mfe/app/api/hr/employees/[id]/route.ts` (GET & PUT - Get/Update Employee)
- `packages/hrms-mfe/app/api/hr/employees/[id]/assign-role/route.ts` (POST - Assign Role)
- `packages/hrms-mfe/app/api/hr/employees/[id]/status/route.ts` (PATCH - Update Status)

### 2. Error Message Mapping

The handlers now map HTTP status codes to specific error messages:

```typescript
let errorMessage = data.error || data.message
if (response.status === 404) {
  errorMessage = 'Employee not found in backend'
} else if (response.status >= 500) {
  errorMessage = 'An internal server error occurred'
}
```

### 3. Non-JSON Response Handling

If the backend returns HTML or non-JSON responses, the handlers now:
- Log the response preview
- Return a clear error message
- Preserve the original status code

```typescript
if (!isJson) {
  const text = await response.text()
  console.error(`[API Proxy] Non-JSON response from backend:`, {
    status: response.status,
    contentType,
    textPreview: text.substring(0, 200)
  })
  
  return NextResponse.json({
    success: false,
    error: 'Backend returned non-JSON response',
    message: `Server returned ${contentType || 'unknown content type'}. Backend may be unavailable or misconfigured.`
  }, { status: response.status || 500 })
}
```

### 4. Network Error Handling

Network errors (backend unreachable) now return 503 (Service Unavailable) instead of 500:

```typescript
if (error.name === 'TypeError' && error.message.includes('fetch')) {
  return NextResponse.json({
    success: false,
    error: 'Backend API is unavailable',
    message: 'Unable to connect to backend server. Please check if the backend is running.'
  }, { status: 503 })
}
```

## Expected Behavior After Fix

### Before:
- Generic error: "An internal server error occurred"
- No context about what failed
- No distinction between network errors and server errors

### After:
- **404 Errors**: "Employee not found in backend"
- **500 Errors**: "An internal server error occurred" (with backend's actual error message if available)
- **503 Errors**: "Backend API is unavailable" (when backend is unreachable)
- **Non-JSON Responses**: "Backend returned non-JSON response" (when backend returns HTML error page)

## Testing

To verify the fixes:

1. **Check Server Logs**: Look for `[API Proxy]` logs in the Next.js server console
2. **Check Browser Console**: Look for more descriptive error messages
3. **Test Scenarios**:
   - **Backend Unreachable**: Should show "Backend API is unavailable"
   - **Employee Not Found (404)**: Should show "Employee not found in backend"
   - **Server Error (500)**: Should show "An internal server error occurred" with backend's error message
   - **Non-JSON Response**: Should show "Backend returned non-JSON response"

## Next Steps

If errors persist:

1. **Check Backend Status**: Verify `https://98.70.245.87/api/hr/employees` is accessible
2. **Check Authentication**: Ensure the auth token is being passed correctly
3. **Check Server Logs**: Look for `[API Proxy]` logs to see what's happening
4. **Test Direct Backend Call**: Use `curl` to test the backend directly:
   ```bash
   curl -H "Authorization: Bearer YOUR_TOKEN" \
        -H "Content-Type: application/json" \
        -X POST https://98.70.245.87/api/hr/employees \
        -d '{"fullName":"Test Employee","email":"test@example.com"}'
   ```

## Related Files

- `packages/hrms-mfe/app/employees/onboarding/step5/page.tsx` - Onboarding completion page (displays errors)
- `packages/hrms-mfe/lib/services/onboarding-api.ts` - API service functions
- `packages/hrms-mfe/lib/api-utils.ts` - Safe fetch utility


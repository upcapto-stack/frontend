# CORS and 500 Error Fix Explanation

## Understanding the Error

### Error Message:
```
GET http://localhost:3002/api/hr/employees?page=1&limit=10 500 (Internal Server Error)
```

### Root Cause:
The Next.js API route handler (`/api/hr/employees/route.ts`) was failing when trying to proxy requests to the backend because:

1. **No JSON Response Check**: The handler was calling `response.json()` without checking if the response was actually JSON. If the backend returned HTML (error page) or an empty response, this would throw an error.

2. **Poor Error Handling**: Network errors (backend unreachable, timeout, etc.) were not being handled properly, causing the handler to return a generic 500 error.

3. **No Logging**: There was no logging to help debug what was happening when the proxy failed.

## The Fix

### Changes Made to `packages/hrms-mfe/app/api/hr/employees/route.ts`:

1. **Added JSON Response Check**:
   ```typescript
   const contentType = response.headers.get('content-type')
   const isJson = contentType?.includes('application/json')
   
   if (!isJson) {
     const text = await response.text()
     // Log and return appropriate error
   }
   ```

2. **Improved Network Error Handling**:
   ```typescript
   // Check if it's a network error (backend unreachable)
   if (error.name === 'TypeError' && error.message.includes('fetch')) {
     return NextResponse.json({
       success: false,
       error: 'Backend API is unavailable',
       message: 'Unable to connect to backend server...'
     }, { status: 503 }) // Return 503 (Service Unavailable) instead of 500
   }
   ```

3. **Added Detailed Logging**:
   ```typescript
   console.log(`[API Proxy] GET ${url}`)
   console.error('[API Proxy] Error fetching employees:', {
     error: error.message,
     stack: error.stack,
     name: error.name
   })
   ```

## How It Works Now

### Request Flow:
1. **Browser** → Makes request to `http://localhost:3002/api/hr/employees` (same origin, no CORS)
2. **Next.js API Route** → Receives request, extracts auth token from headers
3. **Next.js API Route** → Proxies request to `https://98.70.245.87/api/hr/employees` (server-side, no CORS)
4. **Backend** → Processes request and returns response
5. **Next.js API Route** → Validates response, handles errors, returns to browser

### Error Scenarios:

1. **Backend Unreachable** (Network Error):
   - Returns: `503 Service Unavailable`
   - Message: "Backend API is unavailable"

2. **Backend Returns HTML** (Error Page):
   - Returns: `500 Internal Server Error` (or backend's status code)
   - Message: "Backend returned non-JSON response"

3. **Backend Returns JSON Error**:
   - Returns: Backend's status code
   - Message: Backend's error message

4. **Request Timeout**:
   - Returns: `503 Service Unavailable`
   - Message: "Backend connection failed"

## Testing

To verify the fix is working:

1. **Check Server Logs**: Look for `[API Proxy]` logs in the Next.js server console
2. **Check Browser Console**: Look for proper error messages instead of generic 500 errors
3. **Check Network Tab**: Verify the status codes (503 for unavailable, 500 for server errors)

## Next Steps

If you're still seeing 500 errors:

1. **Check Backend Status**: Verify `https://98.70.245.87/api/hr/employees` is accessible
2. **Check Authentication**: Ensure the auth token is being passed correctly
3. **Check Server Logs**: Look for the `[API Proxy]` logs to see what's happening
4. **Test Direct Backend Call**: Use `curl` to test the backend directly:
   ```bash
   curl -H "Authorization: Bearer YOUR_TOKEN" \
        https://98.70.245.87/api/hr/employees?page=1&limit=10
   ```

## Environment Variables

Make sure `.env.local` in `packages/hrms-mfe` has:
```env
NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87
NODE_TLS_REJECT_UNAUTHORIZED=0
```


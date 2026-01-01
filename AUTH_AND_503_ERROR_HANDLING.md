# Authentication and 503 Error Handling

## Issues Identified

1. **401 Unauthorized**: Authentication token is missing or invalid
2. **503 Service Unavailable**: Backend service is down or unreachable

## Root Causes

### 401 Unauthorized
- Auth token not being sent from frontend
- Auth token expired or invalid
- Backend requires authentication but token is missing

### 503 Service Unavailable
- Backend server is down
- Backend server is unreachable
- Network connectivity issues

## Fixes Applied

### 1. Improved Error Handling in API Routes

**File:** `packages/hrms-mfe/app/api/hr/employees/route.ts`

- Added specific handling for 401 errors before JSON parsing
- Added specific handling for 503 errors
- Better error messages for users

```typescript
// Handle 401 Unauthorized before parsing
if (response.status === 401) {
  return NextResponse.json({
    success: false,
    error: 'Authentication required',
    message: 'Please login to access this resource. Your session may have expired.',
    data: null
  }, { status: 401 })
}

// Handle 503 Service Unavailable
if (response.status === 503) {
  return NextResponse.json({
    success: false,
    error: 'Backend service unavailable',
    message: 'The backend service is currently unavailable. Please try again later.',
    data: null
  }, { status: 503 })
}
```

### 2. Improved Error Handling in safeFetch

**File:** `packages/hrms-mfe/lib/api-utils.ts`

- Added 401 handling to clear invalid tokens
- Added 503 handling with clear message
- Automatic token cleanup on 401

```typescript
// Handle 401 Unauthorized - redirect to login or show message
if (response.status === 401) {
  // Clear invalid token
  if (typeof window !== 'undefined') {
    localStorage.removeItem('access_token')
    localStorage.removeItem('accessToken')
  }
  
  return {
    success: false,
    error: 'Authentication required',
    message: 'Please login to access this resource. Your session may have expired.',
    data: null
  }
}
```

## How It Works Now

### 401 Unauthorized Flow:
1. Frontend makes request with auth token (or without)
2. Next.js API route proxies to backend
3. Backend returns 401
4. API route detects 401 and returns clear error message
5. Frontend `safeFetch` clears invalid token from localStorage
6. User sees: "Please login to access this resource. Your session may have expired."

### 503 Service Unavailable Flow:
1. Frontend makes request
2. Next.js API route tries to proxy to backend
3. Backend is unreachable or returns 503
4. API route detects 503 and returns clear error message
5. User sees: "The backend service is currently unavailable. Please try again later."

## Testing

### Test 401 Error:
```bash
# Without auth token
curl -X GET "http://localhost:3002/api/hr/employees?page=1&limit=10" \
  -H "Content-Type: application/json"

# Expected: 401 with message about authentication
```

### Test 503 Error:
```bash
# When backend is down
curl -X GET "http://localhost:3002/api/hr/employees?page=1&limit=10" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer INVALID_TOKEN"

# Expected: 503 with message about service unavailable
```

## User Experience Improvements

### Before:
- Generic error messages
- No indication of what went wrong
- Invalid tokens not cleared

### After:
- Clear error messages for 401 and 503
- Automatic token cleanup on 401
- Better user guidance on what to do next

## Next Steps

1. **Add Auto-Redirect on 401**: Automatically redirect to login page when 401 is received
2. **Add Retry Logic**: Retry failed requests with exponential backoff
3. **Add Token Refresh**: Implement token refresh mechanism
4. **Add Health Check**: Check backend health before making requests

## Related Files

- `packages/hrms-mfe/app/api/hr/employees/route.ts` - API route handler
- `packages/hrms-mfe/lib/api-utils.ts` - Safe fetch utility
- `packages/shell/lib/auth-service.ts` - Authentication service


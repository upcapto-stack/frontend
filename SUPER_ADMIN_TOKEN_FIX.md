# Super Admin Logout Issue - Token Transfer Fix

## Problem Summary

Super admin successfully logs in and reaches the `/tenant-admin` dashboard, but when navigating to Admin MFE (port 3006) via Sidebar or Quick Actions, the user gets logged out immediately.

## Root Cause Analysis

### Issue #1: Token Not Transferred to Admin MFE
- **Problem**: When navigating from Shell (port 3000) to Admin MFE (port 3006), cookies don't transfer between different ports on localhost
- **Why**: Browsers treat different ports as different origins for cookie security
- **Impact**: Admin MFE middleware can't find the token, redirects to login

### Issue #2: Race Condition in Middleware
- **Problem**: Even when token is passed via URL params, there was a race condition:
  1. Middleware detects token in URL params
  2. Sets cookie and redirects to clean URL
  3. Clean URL loads, middleware runs again
  4. Cookie might not be available yet in the new request
  5. Validation fails, redirects to login

### Issue #3: No Token Validation Before Cookie Set
- **Problem**: Original middleware was setting cookie without validating token first
- **Impact**: Invalid tokens could be stored, causing subsequent failures

## Solutions Implemented

### Fix #1: Admin MFE Middleware - Token Validation Before Cookie Set

**File**: `packages/admin-mfe/middleware.ts`

**Changes**:
```typescript
// OLD CODE (Line 113-141): Just set cookie without validation
if (tokenParam && tokenParam.length > 20 && !tokenParam.includes('mock')) {
  const response = NextResponse.redirect(cleanUrl)
  response.cookies.set('access_token', tokenParam, { ... })
  return response
}

// NEW CODE: Validate token BEFORE setting cookie
if (tokenParam && tokenParam.length > 20 && !tokenParam.includes('mock')) {
  const { validateJWTToken } = await import('@etelios/shared/lib/auth-redirect')
  const user = await validateJWTToken(tokenParam)
  
  if (!user) {
    return NextResponse.redirect(getShellLoginUrlSafe(request))
  }
  
  // Check super-admin role
  const userRole = user.role || user.userRole
  const normalizedRole = userRole?.toLowerCase().replace(/[_\s]/g, '-')
  
  if (normalizedRole !== 'super-admin' && normalizedRole !== 'superadmin') {
    return NextResponse.redirect(getShellLoginUrlSafe(request))
  }
  
  // NOW set cookie after validation
  response.cookies.set('access_token', tokenParam, { ... })
  return response
}
```

**Benefits**:
- ✅ Invalid tokens are rejected immediately
- ✅ Role verification happens before cookie is set
- ✅ Prevents unnecessary redirects with bad tokens

### Fix #2: Race Condition Prevention with Flag

**File**: `packages/admin-mfe/middleware.ts`

**Changes**:
```typescript
// Add flag to redirect URL to skip validation on next request
cleanUrl.searchParams.set('_token_just_set', '1')
const response = NextResponse.redirect(cleanUrl)

// On next request, check for flag
const tokenJustSet = searchParams.get('_token_just_set')
if (tokenJustSet) {
  console.log('✅ Token was just set, cleaning URL and proceeding')
  const cleanUrl = new URL(request.url)
  cleanUrl.searchParams.delete('_token_just_set')
  
  if (cleanUrl.searchParams.toString() === '') {
    return NextResponse.redirect(cleanUrl)
  }
  return NextResponse.rewrite(cleanUrl)
}
```

**Benefits**:
- ✅ Avoids redundant backend API calls for token validation
- ✅ Prevents race condition where cookie might not be ready
- ✅ Smoother navigation experience

### Fix #3: Comprehensive Auth Params Handling

**File**: `packages/admin-mfe/middleware.ts`

**Changes**:
```typescript
// Check for ALL possible auth params
const hasAuthParams = searchParams.has('_auth_code') || 
                     searchParams.has('_nav_ctx') ||
                     tokenParam ||
                     codeParam ||
                     tokenJustSet
```

**Benefits**:
- ✅ Handles all navigation SDK formats
- ✅ Handles legacy token transfer methods
- ✅ Handles secure code-based token transfer

### Fix #4: Shell Tenant Admin - Use Navigation SDK for All MFEs

**File**: `packages/shell/app/tenant-admin/page.tsx`

**Changes**:
```typescript
// OLD CODE: Only HRMS routes used Navigation SDK
if (microserviceUrl.includes('/hr') || microserviceUrl.includes('hrms')) {
  await ShellNavigationCoordinator.navigateToMFE('hrms', path)
}

// NEW CODE: All MFE routes use Navigation SDK
const handleRouteClick = async (route: string) => {
  // Determine target module
  let targetModule: 'hrms' | 'admin' | 'crm' | 'financial' | 'inventory' | 'sales'
  
  if (route.startsWith('/admin') || route.startsWith('/settings')) {
    targetModule = 'admin'
  } else if (route.startsWith('/hr')) {
    targetModule = 'hrms'
  }
  // ... other modules
  
  // Use Navigation SDK for all
  await ShellNavigationCoordinator.navigateToMFE(targetModule, path, {
    userRole,
    metadata: { source: 'tenant_admin_quick_action' }
  })
}
```

**Benefits**:
- ✅ Consistent token transfer for all MFEs
- ✅ Proper context preservation
- ✅ Automatic URL cleaning

## Flow After Fixes

### Successful Navigation Flow:

1. **User clicks Admin link in Shell**
   - Shell detects Admin MFE route
   - Gets token from localStorage
   - Calls `ShellNavigationCoordinator.navigateToMFE('admin', path)`

2. **Navigation SDK adds token to URL**
   - URL: `http://localhost:3006/super-admin?token=<jwt>&_nav_ctx=<context>`
   - Token added as URL parameter for cross-origin transfer

3. **Admin MFE middleware intercepts request**
   - Detects `token` parameter
   - Validates token with backend `/auth/profile` endpoint
   - Verifies user role is `super-admin`
   - Sets cookie: `access_token=<jwt>`
   - Redirects to: `http://localhost:3006/super-admin?_token_just_set=1`

4. **Browser follows redirect with cookie**
   - Request includes cookie: `access_token=<jwt>`
   - URL has flag: `_token_just_set=1`

5. **Admin MFE middleware on redirect**
   - Detects `_token_just_set` flag
   - Skips validation (token was just validated)
   - Cleans URL to: `http://localhost:3006/super-admin`
   - Allows request to proceed

6. **Admin MFE page loads successfully**
   - User sees Admin dashboard
   - No logout occurs
   - ✅ Success!

## Testing Instructions

### Prerequisites
```bash
# Ensure dev servers are running
cd /Users/yuvrajsingh/Documents/hrms-frontend
pnpm dev

# Verify all MFEs are running:
# - Shell: http://localhost:3000
# - Admin MFE: http://localhost:3006
```

### Test Steps

1. **Login as Super Admin**
   ```
   URL: http://localhost:3000/auth/login
   Email: superadmin@lenstrack.etelios.com
   Password: Kadarkhan@123
   ```

2. **Verify Redirect to Tenant Admin**
   - Should land on: `http://localhost:3000/tenant-admin`
   - Should see "Company Dashboard" with Quick Actions

3. **Test Admin MFE Navigation**
   - Click "System Settings" in Quick Actions
   - OR click Sidebar → Admin Panel → Any link
   - Should navigate to: `http://localhost:3006/...`
   - Should see Admin MFE page WITHOUT logout

4. **Verify Token is Set**
   - Open Browser DevTools → Application → Cookies
   - Check `http://localhost:3006`
   - Should see `access_token` cookie with JWT value

5. **Test Browser Refresh**
   - Press F5 while on Admin MFE page
   - Should stay on same page WITHOUT logout
   - Cookie should persist

### Expected Console Logs

**Successful navigation will show:**
```
🔐 [Admin MFE] Token found in URL params, validating before cookie set
✅ [Admin MFE] Valid super-admin token, role: "super-admin"
✅ [Admin MFE] Token cookie set, redirecting to clean URL
✅ [Admin MFE] Token was just set, cleaning URL and proceeding
```

**Failed navigation will show:**
```
❌ [Admin MFE] Invalid token in URL params
OR
❌ [Admin MFE] Access denied for role: "employee"
```

## Configuration Requirements

### Environment Variables

**Shell (`.env.local`)**:
```env
NEXT_PUBLIC_SHELL_URL=http://localhost:3000
NEXT_PUBLIC_ADMIN_URL=http://localhost:3006
NEXT_PUBLIC_API_BASE_URL=http://98.70.245.87/api
```

**Admin MFE (`packages/admin-mfe/.env.local`)**:
```env
NEXT_PUBLIC_SHELL_URL=http://localhost:3000
NEXT_PUBLIC_API_BASE_URL=http://98.70.245.87/api
```

### Port Configuration

- **Shell**: 3000 (defined in `packages/shell/package.json`)
- **Admin MFE**: 3006 (defined in `packages/admin-mfe/package.json`)

## Troubleshooting

### Issue: Still Getting Logged Out

**Check 1: Verify token in URL**
- Open Network tab in DevTools
- Check the navigation URL
- Should have `?token=<long-jwt-string>`
- If no token, check `ShellNavigationCoordinator` is being called

**Check 2: Verify token validation**
- Check console for validation logs
- If "Invalid token", the token might be expired
- Login again to get fresh token

**Check 3: Verify role**
- Check console for role logs
- Should show: `"role": "super-admin"` or `"superadmin"`
- If different role, user doesn't have super-admin access

**Check 4: Verify cookie is set**
- DevTools → Application → Cookies → http://localhost:3006
- Should see `access_token` cookie
- If missing, middleware failed to set cookie

**Check 5: Backend connectivity**
- Check if backend API is reachable: `http://98.70.245.87/api/auth/profile`
- Middleware calls this to validate token
- If backend is down, validation will fail

### Issue: Infinite Redirect Loop

**Cause**: Middleware constantly redirecting

**Fix**: Check middleware logs for pattern:
```
🔐 [Admin MFE] Token found in URL params, validating...
❌ [Admin MFE] Invalid token in URL params
(repeats)
```

**Solution**: Token is invalid. Clear cookies and login again.

### Issue: Cookie Not Persisting

**Cause**: Browser settings or cookie attributes

**Fix**: Check cookie attributes in middleware:
```typescript
response.cookies.set('access_token', tokenParam, {
  path: '/',
  maxAge: 7 * 24 * 60 * 60, // 7 days
  sameSite: 'lax', // Important for localhost
  secure: false, // false for localhost
  httpOnly: false, // false to allow client-side read
})
```

## Files Modified

1. `packages/admin-mfe/middleware.ts` - Token validation + race condition fix
2. `packages/shell/app/tenant-admin/page.tsx` - Navigation SDK usage for all MFEs
3. `packages/shared/src/lib/navigation-sdk.ts` - Already supports Admin MFE

## Related Documentation

- [Navigation SDK Documentation](./NAVIGATION_FIXES_FINAL_SUMMARY.md)
- [Middleware Token Fix](./MIDDLEWARE_TOKEN_FIX.md)
- [Backend Implementation](./BACKEND_IMPLEMENTATION_CHANGES.md)

## Summary

The super admin logout issue was caused by:
1. ❌ Cookies not transferring between different ports (localhost:3000 → localhost:3006)
2. ❌ Race condition in middleware token validation
3. ❌ No token validation before cookie set

Fixed by:
1. ✅ Token transfer via URL params
2. ✅ Token validation before cookie set
3. ✅ Race condition prevention with flag
4. ✅ Consistent Navigation SDK usage for all MFEs

**Status**: ✅ FIXED - Super admin can now navigate to Admin MFE without logout

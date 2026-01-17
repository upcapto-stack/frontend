# Middleware Production Fixes - Summary

## Problem Statement

Production Next.js app with multiple micro-frontends was experiencing:
1. **Random 500 Internal Server Errors** in production
2. **Malformed redirect URLs** causing middleware crashes
3. **Environment variables not safely handled** in Edge Runtime
4. **Middleware running on static files** (`sw.js`, `_next/static`, assets)
5. **Backend token validation endpoints returning 404** (multiple endpoint guessing)
6. **Middleware crashing the app** instead of gracefully handling errors

## Root Causes Identified

1. **Multiple Auth Endpoints**: Code was trying 3 endpoints (`/auth/profile`, `/auth/me`, `/auth/verify-token`) causing unnecessary failures
2. **Relative URLs**: Using string concatenation for redirects instead of `new URL()` (Edge Runtime requirement)
3. **Unsafe Env Access**: `process.env.NEXT_PUBLIC_SHELL_URL` could be literal string `$(NEXT_PUBLIC_SHELL_URL)` from pipeline
4. **Missing Static File Exclusions**: Matcher didn't exclude `sw.js` and some asset files
5. **Error Handling**: Middleware could throw errors instead of gracefully redirecting

## Solutions Implemented

### 1. Shared Auth Library (`packages/shared/src/lib/auth-redirect.ts`)

#### Changes:
- ✅ **Single Endpoint**: Uses only `/auth/profile` (removed fallback guessing)
- ✅ **Absolute URLs**: Uses `new URL(path, base)` for Edge Runtime compatibility
- ✅ **Safe Env Access**: Validates `NEXT_PUBLIC_SHELL_URL` and provides fallbacks
- ✅ **Never Throws**: All functions wrapped in try-catch, always return valid values
- ✅ **Production-Safe**: Handles network errors gracefully, never crashes

#### Key Functions:
```typescript
// Before: Multiple endpoints, string concatenation
const possibleEndpoints = [
  `${apiBaseUrl}/auth/profile`,
  `${apiBaseUrl}/auth/me`,
  `${apiBaseUrl}/auth/verify-token`,
]

// After: Single endpoint, absolute URL construction
const authEndpoint = `${apiBaseUrl.replace(/\/$/, '')}/auth/profile`
const loginUrl = new URL('/auth/login', shellBase)
```

### 2. All MFE Middlewares (7 files)

#### Files Modified:
- `packages/hrms-mfe/middleware.ts`
- `packages/shell/middleware.ts`
- `packages/admin-mfe/middleware.ts`
- `packages/crm-mfe/middleware.ts`
- `packages/financial-mfe/middleware.ts`
- `packages/sales-mfe/middleware.ts`
- `packages/inventory-mfe/middleware.ts`

#### Changes Applied:

**A. Early Return for Static Files**
```typescript
// CRITICAL: Early return prevents middleware from running on static files
if (
  pathname.startsWith('/_next/') ||
  pathname.startsWith('/api/') ||
  pathname === '/favicon.ico' ||
  pathname === '/sw.js' ||
  pathname === '/manifest.json' ||
  pathname.match(/\.(png|jpg|jpeg|gif|svg|ico|webp|avif|woff|woff2|ttf|eot|css|js)$/i)
) {
  return NextResponse.next()
}
```

**B. Safe URL Construction**
```typescript
function getShellLoginUrlSafe(request: NextRequest): string {
  try {
    const { getShellLoginUrl } = require('@etelios/shared/lib/auth-redirect')
    return getShellLoginUrl(request.url)
  } catch (error) {
    // Fallback with absolute URL construction
    const loginUrl = new URL('/auth/login', shellBase)
    loginUrl.searchParams.set('returnUrl', request.url)
    return loginUrl.toString()
  }
}
```

**C. Never-Throw Error Handling**
```typescript
async function validateTokenAndRedirect(request: NextRequest): Promise<NextResponse | null> {
  try {
    // ... validation logic
    return null // Success
  } catch (error) {
    // NEVER throw - always redirect on error
    console.error('❌ Token validation error:', error)
    return NextResponse.redirect(getShellLoginUrlSafe(request))
  }
}
```

**D. Improved Matcher**
```typescript
export const config = {
  matcher: [
    // Excludes: api, _next/static, _next/image, _next/webpack-hmr, 
    // favicon.ico, sw.js, manifest.json, and all static assets
    '/((?!api|_next/static|_next/image|_next/webpack-hmr|favicon\\.ico|sw\\.js|manifest\\.json|.*\\.(png|jpg|jpeg|gif|svg|ico|webp|avif|woff|woff2|ttf|eot|css|js)$).*)',
  ],
}
```

### 3. Shell Middleware Specific Fixes

- ✅ **Preserved Role-Based Access Control**: All role routes maintained
- ✅ **Single Auth Endpoint**: Uses `/auth/profile` only
- ✅ **Production-Safe Error Handling**: Never crashes, always redirects on error
- ✅ **Static File Exclusion**: Early return prevents middleware execution on assets

## Key Improvements

### Before vs After

| Issue | Before | After |
|-------|--------|-------|
| **Auth Endpoints** | 3 endpoints (guessing) | 1 endpoint (`/auth/profile`) |
| **URL Construction** | String concatenation | `new URL(path, base)` |
| **Static Files** | Matcher didn't exclude `sw.js` | Early return + improved matcher |
| **Error Handling** | Could throw/crash | Always returns `NextResponse` |
| **Env Variables** | Direct access (could be literal) | Validated with fallbacks |
| **Production Safety** | Could cause 500 errors | Never crashes, graceful redirects |

## Testing Checklist

- [x] ✅ Shared package builds successfully
- [x] ✅ No linting errors in middleware files
- [x] ✅ All middleware files use absolute URLs
- [x] ✅ Static files excluded properly
- [x] ✅ Single auth endpoint used
- [x] ✅ Error handling never throws

## Production Deployment Notes

1. **Environment Variables**: Ensure `NEXT_PUBLIC_SHELL_URL` is set correctly in Azure App Service Configuration (not as literal `$(NEXT_PUBLIC_SHELL_URL)`)

2. **Backend Endpoint**: Backend must have `/auth/profile` endpoint available (this is the primary endpoint used)

3. **Static Files**: Middleware will no longer run on:
   - `sw.js` (Service Worker)
   - `_next/static/*` (Next.js static assets)
   - `_next/image/*` (Image optimization)
   - `favicon.ico`, `manifest.json`
   - All image/font/CSS/JS files

4. **Error Behavior**: If backend is unavailable or token invalid, middleware will redirect to Shell login (no 500 errors)

## Expected Results

After deployment:
- ✅ **No middleware runs on `sw.js` or static assets**
- ✅ **No malformed URL errors** (all URLs are absolute)
- ✅ **No 500 Internal Server Errors** from middleware
- ✅ **Consistent auth flow** across all micro-frontends
- ✅ **Single endpoint** reduces backend load and improves reliability

## Files Changed

1. `packages/shared/src/lib/auth-redirect.ts` - Core auth utilities
2. `packages/hrms-mfe/middleware.ts` - HRMS MFE middleware
3. `packages/shell/middleware.ts` - Shell MFE middleware
4. `packages/admin-mfe/middleware.ts` - Admin MFE middleware
5. `packages/crm-mfe/middleware.ts` - CRM MFE middleware
6. `packages/financial-mfe/middleware.ts` - Financial MFE middleware
7. `packages/sales-mfe/middleware.ts` - Sales MFE middleware
8. `packages/inventory-mfe/middleware.ts` - Inventory MFE middleware

## Next Steps

1. **Deploy to Production**: Push changes and run pipeline
2. **Monitor Logs**: Check for any middleware errors in production logs
3. **Verify Health**: Test authentication flow across all MFEs
4. **Check Static Files**: Verify `sw.js` and assets load without middleware interference

---

**Status**: ✅ All fixes applied and ready for production deployment

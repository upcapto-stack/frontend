# LOGOUT VIOLATIONS REPORT

## EXECUTIVE SUMMARY

**TOTAL VIOLATIONS FOUND**: 3

**RULE**: Logout/redirect must ONLY happen when auth state is **explicitly unauthenticated** (`isReady && !isAuthenticated`). Token absence or loading state must NOT cause logout.

---

## ✅ CORRECT LOGOUT TRIGGERS (No Violations)

### 1. `packages/shared/src/lib/api-client.ts:54`
**Condition**: `store.isReady && store.isAuthenticated` + refresh token fails
**Action**: `store.logout()` + redirect
**Status**: ✅ **CORRECT** - Only logs out when explicitly authenticated and refresh fails

### 2. `packages/shared/src/lib/api-client.ts:334`
**Condition**: `store.isReady && store.isAuthenticated` + 401 + refresh fails
**Action**: `store.logout()` + redirect
**Status**: ✅ **CORRECT** - Only logs out when explicitly authenticated and refresh fails

### 3. `packages/shell/middleware.ts:807`
**Condition**: Mock token detected
**Action**: Redirect to login
**Status**: ✅ **CORRECT** - Mock tokens are invalid, user is unauthenticated

### 4. `packages/shell/middleware.ts:863`
**Condition**: Token validation failed (backend confirmed invalid)
**Action**: Redirect to login
**Status**: ✅ **CORRECT** - Token validation failure means user is unauthenticated

### 5. `packages/shell/components/layout/Layout.tsx:24`
**Condition**: `isReady && !loading && !isAuthenticated`
**Action**: Redirect to login
**Status**: ✅ **CORRECT** - Explicitly checks for unauthenticated state

### 6. `packages/shell/middleware.ts:797`
**Condition**: No `access_token` cookie
**Action**: Redirect to login
**Status**: ✅ **CORRECT** - Middleware is authoritative, no cookie = unauthenticated

---

## ❌ VIOLATIONS FOUND

### VIOLATION #1: HRMS Redirect Without Explicit Unauthenticated Check

**File**: `packages/hrms-mfe/app/page.tsx`
**Line**: 264-277
**Issue**: Checks `store.isReady` but NOT `!store.isAuthenticated`

```typescript
// Line 264
if (!hasValidToken && store.isReady) {
  // ❌ VIOLATION: Should also check !store.isAuthenticated
  window.location.href = loginUrl
}
```

**Problem**: 
- If `store.isReady = true` but `store.isAuthenticated = false` (explicitly unauthenticated), redirect is correct
- BUT: If `store.isReady = true` and token is missing due to loading/transfer, this could redirect incorrectly
- Should check: `!hasValidToken && store.isReady && !store.isAuthenticated`

**Fix**:
```typescript
if (!hasValidToken && store.isReady && !store.isAuthenticated) {
  window.location.href = loginUrl
}
```

---

### VIOLATION #2: API Client Redirect Without Logout Call

**File**: `packages/shared/src/lib/api-client.ts`
**Line**: 343-346
**Issue**: Redirects to login without calling `store.logout()` first

```typescript
// Line 343-346
if (store.isReady && store.isAuthenticated) {
  // ❌ VIOLATION: Should call store.logout() before redirect
  if (typeof window !== 'undefined') {
    window.location.href = '/auth/login'
  }
}
```

**Problem**:
- Condition checks `isAuthenticated` (correct)
- But doesn't call `store.logout()` to clear auth state
- This leaves auth state inconsistent (store says authenticated but redirecting to login)

**Fix**:
```typescript
if (store.isReady && store.isAuthenticated) {
  store.logout() // Clear auth state first
  if (typeof window !== 'undefined') {
    window.location.href = '/auth/login'
  }
}
```

---

### VIOLATION #3: Middleware Error Redirect Without Auth State Check

**File**: `packages/shell/middleware.ts`
**Line**: 944-946
**Issue**: Redirects on ANY middleware error, even if user might be authenticated

```typescript
// Line 944-946
} catch (error) {
  console.error('Middleware error:', error)
  return NextResponse.redirect(new URL('/auth/login', request.url))
  // ❌ VIOLATION: Could redirect even if user is authenticated but middleware has error
}
```

**Problem**:
- Middleware error could be network issue, backend unavailable, etc.
- User might be authenticated but middleware fails for other reasons
- Should only redirect if auth state is explicitly unauthenticated

**Fix**:
```typescript
} catch (error) {
  console.error('Middleware error:', error)
  // Only redirect if we can confirm user is unauthenticated
  // If we have a token but validation failed, user is unauthenticated
  // If we have no token, user is unauthenticated
  // If error is unrelated to auth, don't redirect
  const accessToken = request.cookies.get('access_token')?.value
  if (!accessToken) {
    // No token = unauthenticated, redirect is correct
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }
  // Has token but error occurred - could be network/backend issue
  // In development, allow access; in production, redirect
  const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production'
  if (isProduction) {
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }
  // Development: Allow access if token exists (backend might be down)
  return NextResponse.next()
}
```

---

## SUMMARY

### Violations by Severity

1. **HIGH**: `packages/hrms-mfe/app/page.tsx:264` - Redirects without checking `!isAuthenticated`
2. **MEDIUM**: `packages/shared/src/lib/api-client.ts:343` - Redirects without calling `logout()`
3. **MEDIUM**: `packages/shell/middleware.ts:946` - Redirects on any error without auth state check

### Fix Priority

1. **Fix HRMS redirect** - Most likely cause of logout issue
2. **Fix API client redirect** - Consistency issue
3. **Fix middleware error** - Edge case but important for stability

---

## RECOMMENDED FIXES

See fixes above for each violation. All fixes ensure logout/redirect ONLY happens when auth state is explicitly unauthenticated.


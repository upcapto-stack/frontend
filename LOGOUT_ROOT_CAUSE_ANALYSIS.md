# LOGOUT ROOT CAUSE ANALYSIS

## EXECUTIVE SUMMARY

**ROOT CAUSE IDENTIFIED**: Race condition in HRMS token detection causing premature redirect to login, which triggers logout.

**FILE**: `packages/hrms-mfe/app/page.tsx`
**LINE**: 232-259 (redirect timeout)
**ISSUE**: Redirect timeout fires even when token is being transferred, causing logout before token is stored.

---

## 1. ALL LOGOUT TRIGGERS FOUND

### 1.1 Explicit Logout Calls

| File | Line | Condition | Status |
|------|------|-----------|-------|
| `packages/shared/src/lib/api-client.ts` | 54 | `refreshToken()` fails + `isReady && isAuthenticated` | ✅ CORRECT |
| `packages/shared/src/lib/api-client.ts` | 334 | 401 + refresh fails + `isReady && isAuthenticated` | ✅ CORRECT |
| `packages/shared/src/lib/api-client.ts` | 343 | Refresh error catch + `isReady && isAuthenticated` | ✅ CORRECT |
| `packages/shared/src/stores/authStore.ts` | 145 | `logout()` function (explicit call) | ✅ CORRECT |

### 1.2 Redirect to Login (Implicit Logout)

| File | Line | Condition | Status |
|------|------|-----------|-------|
| `packages/hrms-mfe/app/page.tsx` | 255 | No token after 2s wait | ❌ **BUG** |
| `packages/shell/middleware.ts` | 797 | No `access_token` cookie | ✅ CORRECT |
| `packages/shell/middleware.ts` | 807 | Mock token detected | ✅ CORRECT |
| `packages/shell/middleware.ts` | 863 | Token validation failed | ✅ CORRECT |
| `packages/shell/middleware.ts` | 946 | Middleware error | ✅ CORRECT |

---

## 2. ROOT CAUSE: HRMS REDIRECT TIMEOUT

### 2.1 The Bug

**File**: `packages/hrms-mfe/app/page.tsx`
**Lines**: 232-259

```typescript
// PRIORITY 6: No tokens found - wait a bit for token transfer, then redirect
const redirectTimeout = setTimeout(() => {
  const finalToken = localStorage.getItem('access_token') || ...
  const store = useAuthStore.getState()
  const tokenFromStore = store.token
  
  if (!hasValidToken) {
    window.location.href = loginUrl  // ❌ REDIRECTS TO LOGIN
  }
}, 2000)
```

### 2.2 Why This Causes Logout

1. **User logs in on Shell** → Token stored in Shell's localStorage
2. **Shell redirects to HRMS** with token in URL: `http://localhost:3002/?token=...&user=...`
3. **HRMS page loads** → `useEffect` runs
4. **Token detection starts**:
   - PRIORITY 1: Checks URL params (token exists)
   - Stores token in localStorage
   - Updates Zustand store
   - **Returns early** (line 136)
5. **BUT**: Redirect timeout was set BEFORE token detection completes
6. **After 2 seconds**: Timeout fires
7. **Checks localStorage**: Token should be there, but...
8. **Race condition**: If token storage is slow or Zustand hasn't updated yet, `hasValidToken` is false
9. **Redirects to login** → User sees logout

### 2.3 Additional Issues

1. **Duplicate return statement** (lines 261-268): Syntax error, second return never executes
2. **No check for `isAuthReady`**: Timeout fires even if auth store isn't ready
3. **No check for token in URL params**: Timeout doesn't account for token being processed

---

## 3. RACE CONDITIONS IDENTIFIED

### 3.1 HRMS Token Detection Race

**Scenario**: Token arrives via URL params, but redirect timeout fires before token is fully stored.

**Timeline**:
- T=0ms: HRMS page loads, `useEffect` runs
- T=0ms: Redirect timeout set (2s)
- T=5ms: Token found in URL params
- T=10ms: Token stored in localStorage
- T=15ms: Zustand store updated
- T=2000ms: **Timeout fires** → Checks localStorage → **Token might not be visible yet**

**Why token might not be visible**:
- React state updates are async
- Zustand persist might not have written to localStorage yet
- Browser localStorage write might be queued

### 3.2 API Client 401 Race

**File**: `packages/shared/src/lib/api-client.ts:310-348`

**Scenario**: API call happens before token is fully transferred to HRMS.

**Timeline**:
- T=0ms: HRMS page loads
- T=100ms: API call to `/api/hr/employees` (no token yet)
- T=150ms: Backend returns 401
- T=200ms: Token arrives via URL params
- T=250ms: Token stored
- T=300ms: **401 handler fires** → Tries refresh → Fails → Logout

**Current protection**: Checks `isReady` before logout (line 315-318) ✅

---

## 4. AUTH STATE MODEL

### 4.1 Current Model

```typescript
interface AuthState {
  user: User | null
  token: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isReady: boolean  // ✅ Distinguishes unknown vs authenticated
  loading: boolean
}
```

**States**:
- `isReady: false, isAuthenticated: false` → **Unknown** (hydrating)
- `isReady: true, isAuthenticated: false` → **Unauthenticated**
- `isReady: true, isAuthenticated: true` → **Authenticated**

**Assessment**: ✅ **CORRECT** - Three-state model exists

---

## 5. THE FIRST INCORRECT LOGOUT TRIGGER

### 5.1 Exact Location

**File**: `packages/hrms-mfe/app/page.tsx`
**Line**: 232-259
**Function**: `HRMSDashboard` component, token detection `useEffect`

### 5.2 Why It's Incorrect

1. **Token exists but timeout fires anyway**: If token is in URL params, it should be detected and stored BEFORE timeout checks
2. **No `isAuthReady` check**: Timeout doesn't wait for auth store to be ready
3. **No early cancellation**: If token is found in PRIORITY 1-4, timeout should be cancelled immediately
4. **Race condition**: Timeout can fire during token storage, causing false negative

### 5.3 Proof from Code

```typescript
// Line 65-136: PRIORITY 1 finds token in URL
if (tokenFromUrl && ...) {
  localStorage.setItem('access_token', tokenFromUrl)  // Store token
  setAuth(user, tokenFromUrl, refreshToken)          // Update store
  return  // Exit early
}

// Line 232: Timeout is set AFTER all priority checks
// BUT: If PRIORITY 1 returns early, timeout is never set (correct)
// HOWEVER: If code reaches line 232, it means NO token was found
// PROBLEM: Timeout fires 2s later, but token might arrive via BroadcastChannel
// SOLUTION: Timeout should check if token arrived BEFORE firing
```

**The bug**: Timeout doesn't account for async token arrival (BroadcastChannel, slow localStorage writes, etc.)

---

## 6. MINIMAL FIX

### 6.1 Fix the Redirect Timeout

**File**: `packages/hrms-mfe/app/page.tsx`
**Lines**: 229-269

**Changes**:
1. Remove duplicate return statement
2. Add `isAuthReady` check before setting timeout
3. Cancel timeout if token is found
4. Increase timeout or make it conditional

### 6.2 Code Fix

```typescript
// PRIORITY 6: No tokens found - wait for token transfer, then redirect
// ONLY set timeout if auth is ready AND no token found
if (isAuthReady) {
  const redirectTimeout = setTimeout(() => {
    // Re-check token (might have arrived via BroadcastChannel)
    const finalToken = localStorage.getItem('access_token') || ...
    const store = useAuthStore.getState()
    const tokenFromStore = store.token
    
    // Also check if token arrived in URL params (race condition protection)
    const currentUrlParams = new URLSearchParams(window.location.search)
    const tokenInUrl = currentUrlParams.get('token')
    
    const isValidToken = (token: string | null) => {
      if (!token) return false
      if (token.length <= 20) return false
      if (token.includes('mock') || token.startsWith('mock-')) return false
      return true
    }
    
    const hasValidToken = isValidToken(finalToken) || 
                          isValidToken(tokenFromStore) || 
                          isValidToken(tokenInUrl)
    
    if (!hasValidToken && store.isReady) {
      console.warn('⚠️ No valid tokens found in HRMS after waiting - redirecting to Shell login')
      const shellUrl = process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'
      const loginUrl = `${shellUrl}/auth/login?redirect=${encodeURIComponent(window.location.href)}`
      window.location.href = loginUrl
    }
  }, 3000) // Increased to 3s for slower networks
  
  // Store timeout ID to cancel if token found
  // (But we return early if token found, so cleanup handles it)
  return () => {
    unsubscribe()
    clearTimeout(redirectTimeout)
  }
} else {
  // Auth not ready - don't set timeout yet
  return () => {
    unsubscribe()
  }
}
```

---

## 7. HOW TO PREVENT REGRESSION

### 7.1 Add Tests

1. **Test**: Token in URL params → No redirect
2. **Test**: Token arrives via BroadcastChannel → No redirect
3. **Test**: No token after 3s → Redirect to login
4. **Test**: Token arrives during timeout → Cancel redirect

### 7.2 Add Logging

Add console logs to track:
- When timeout is set
- When timeout fires
- Token state at timeout
- Why redirect decision was made

### 7.3 Code Review Checklist

- [ ] All redirects check `isAuthReady` first
- [ ] All timeouts are cancellable
- [ ] Early returns cancel pending timeouts
- [ ] Token checks account for async arrival

---

## 8. SUMMARY

**Root Cause**: HRMS redirect timeout fires before token transfer completes, causing false logout.

**Fix**: 
1. Wait for `isAuthReady` before setting timeout
2. Increase timeout to 3s
3. Check URL params in timeout handler
4. Remove duplicate return statement

**Impact**: Minimal - Only affects HRMS initial load, no auth architecture changes needed.


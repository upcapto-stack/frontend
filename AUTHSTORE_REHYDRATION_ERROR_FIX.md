# AuthStore Rehydration Error Fix

**Date:** January 21, 2026  
**Issue:** `❌ [authStore] Rehydration failed: Cannot resolve tenant from token`  
**Status:** ✅ **FIXED** - Better error handling implemented

---

## 🔍 Problem Analysis

### Root Cause:
- Backend login token **doesn't include `tenantId`** (backend fix pending)
- AuthStore tries to resolve tenant from token during rehydration
- `resolveTenantSafe()` returns `null` because token missing `tenantId`
- Error is logged and auth state is cleared

### Why This Happens:
1. User logged in **before backend fix**
2. Token stored in localStorage **without `tenantId`**
3. Page refresh → AuthStore rehydration runs
4. Token decode fails → `tenantInfo` is `null`
5. Error logged → Auth state cleared

---

## ✅ Fix Applied

### Changes Made:

**File:** `packages/shared/src/stores/authStore.ts` (Line 251-280)

**Improvements:**
1. ✅ **Better error messages** - Explains what happened
2. ✅ **Super-admin handling** - Allows super-admin without tenantId
3. ✅ **Graceful degradation** - Doesn't force redirect, lets TenantProvider handle it
4. ✅ **Clear user guidance** - Tells user to re-login

### New Behavior:

#### For Super-Admin:
```typescript
// If token is super-admin but missing tenantId
if (isSuperAdmin) {
  console.warn('⚠️ Super-admin token missing tenantId - this is expected')
  // Allow to proceed (TenantProvider will handle it)
  state.isReady = true
}
```

#### For Regular Users:
```typescript
// If token missing tenantId (old token)
console.error('❌ Rehydration failed: Cannot resolve tenant from token')
console.warn('⚠️ Token was issued before backend multi-tenant security update')
console.warn('⚠️ User needs to logout and login again')

// Clear auth state
state.token = null
state.user = null
state.isAuthenticated = false
state.isReady = true // Let TenantProvider show error UI
```

---

## 🎯 Expected Behavior Now

### Scenario 1: Old Token (Missing TenantId)

**Before Fix:**
- ❌ Error logged
- ❌ Auth cleared
- ❌ No user guidance

**After Fix:**
- ✅ Clear error message
- ✅ Helpful warnings
- ✅ Auth cleared gracefully
- ✅ TenantProvider shows error UI with "Clear Session & Login" button

### Scenario 2: Super-Admin Token

**Before Fix:**
- ❌ Error logged
- ❌ Auth cleared (even for super-admin)

**After Fix:**
- ✅ Warning logged (not error)
- ✅ Super-admin can proceed
- ✅ TenantProvider handles super-admin case

### Scenario 3: New Token (With TenantId)

**Before Fix:**
- ✅ Works correctly

**After Fix:**
- ✅ Works correctly (no change)

---

## 🔧 User Action Required

### For End Users:

**If you see this error:**
1. Click **"Clear Session & Login"** button (shown by TenantProvider)
2. Or manually:
   ```javascript
   localStorage.clear()
   window.location.href = '/auth/login'
   ```
3. **Re-login** to get a new token with `tenantId`

**Note:** This error will **disappear automatically** once backend fixes are deployed.

---

## 📊 Backend Dependency

### Current Status:
- ❌ Backend login token **missing `tenantId`**
- ❌ Backend refresh token **missing `tenantId`**

### After Backend Fix:
- ✅ New tokens will include `tenantId`
- ✅ This error will **not occur** for new logins
- ✅ Old tokens will still trigger error (expected - user needs to re-login)

---

## 🧪 Testing

### Test Case 1: Old Token (Missing TenantId)
```javascript
// 1. Login with old backend (token without tenantId)
// 2. Refresh page
// Expected: Error logged, auth cleared, TenantProvider shows error UI
```

### Test Case 2: Super-Admin Token
```javascript
// 1. Login as super-admin (token may not have tenantId)
// 2. Refresh page
// Expected: Warning logged, super-admin can proceed
```

### Test Case 3: New Token (With TenantId)
```javascript
// 1. Login with fixed backend (token with tenantId)
// 2. Refresh page
// Expected: No error, auth restored successfully
```

---

## 📝 Code Changes Summary

### File: `packages/shared/src/stores/authStore.ts`

**Lines Changed:** 251-280

**Key Changes:**
1. Added super-admin detection (manual token decode)
2. Improved error messages
3. Graceful error handling (no forced redirect)
4. Better user guidance

---

## ✅ Status

- ✅ **Error handling improved**
- ✅ **Super-admin support added**
- ✅ **User guidance provided**
- ✅ **Code rebuilt and ready**

**Next Step:** Backend team needs to implement fixes (see `BACKEND_REQUIRED_FIXES_SUMMARY.md`)

---

**Document Version:** 1.0  
**Last Updated:** January 21, 2026

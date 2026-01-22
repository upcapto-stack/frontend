# Manual Testing Steps - Super Admin Token Fix

## Prerequisites

1. **Ensure all dev servers are running**:
   ```bash
   cd /Users/yuvrajsingh/Documents/hrms-frontend
   pnpm dev
   ```

2. **Verify backend is accessible**:
   ```bash
   curl -I http://98.70.245.87/api/auth/login
   ```

## Test Steps

### Step 1: Login as Super Admin

1. Open Chrome/Brave browser
2. Navigate to: `http://localhost:3000/auth/login`
3. Enter credentials:
   ```
   Email: superadmin@lenstrack.etelios.com
   Password: Kadarkhan@123
   ```
4. Click "LOGIN" button
5. **Expected**: Redirect to `http://localhost:3000/tenant-admin`

### Step 2: Verify Token is Set

1. Open DevTools (F12)
2. Go to **Application** tab → **Cookies** → `http://localhost:3000`
3. **Expected**: Should see `access_token` cookie with JWT value
4. Copy the token value (you'll need it to verify)

### Step 3: Test Navigation to Admin MFE

#### Option A: Via Sidebar
1. Click the hamburger menu (☰) on top-left
2. Click "Admin Panel" in sidebar
3. **Expected**: Navigate to `http://localhost:3006/...` WITHOUT logout

#### Option B: Via Quick Actions
1. On `/tenant-admin` dashboard page
2. Scroll down to "Quick Actions" section
3. Click "System Settings" card
4. **Expected**: Navigate to `http://localhost:3006/settings` WITHOUT logout

### Step 4: Verify Token Transfer

**When navigating to Admin MFE, watch the URL:**

1. **First URL** (with token):
   ```
   http://localhost:3006/super-admin?token=eyJhbGc...&_nav_ctx=...
   ```
   ✅ Token should be visible in URL params

2. **Second URL** (redirect with flag):
   ```
   http://localhost:3006/super-admin?_token_just_set=1
   ```
   ✅ Flag indicates token was just validated and set

3. **Final URL** (clean):
   ```
   http://localhost:3006/super-admin
   ```
   ✅ Clean URL, token now in cookie

### Step 5: Verify Console Logs

**Open Console tab in DevTools and look for:**

✅ **Success logs**:
```
🔐 [Admin MFE] Token found in URL params, validating before cookie set
✅ [Admin MFE] Valid super-admin token, role: "super-admin"
✅ [Admin MFE] Token cookie set, redirecting to clean URL
✅ [Admin MFE] Token was just set, cleaning URL and proceeding
```

❌ **Failure logs**:
```
❌ [Admin MFE] Invalid token in URL params
❌ [Admin MFE] Access denied for role: "..."
❌ Token validation error: ...
```

### Step 6: Verify Admin MFE Cookie

1. Open DevTools → Application → Cookies
2. Select `http://localhost:3006`
3. **Expected**: Should see `access_token` cookie
4. Cookie attributes:
   - Name: `access_token`
   - Value: JWT token (long string starting with `eyJ...`)
   - Path: `/`
   - SameSite: `Lax`
   - HttpOnly: ❌ (false - so client can read)
   - Secure: ❌ (false in development)
   - Max-Age: `604800` (7 days)

### Step 7: Test Browser Refresh

1. While on Admin MFE page (`http://localhost:3006/...`)
2. Press **F5** to refresh
3. **Expected**: Page should reload WITHOUT logout
4. Should stay on same page

### Step 8: Test Back Navigation

1. While on Admin MFE
2. Click browser **Back** button
3. **Expected**: Navigate back to Shell `/tenant-admin`
4. Should NOT logout

## Troubleshooting

### Issue: Login doesn't work

**Check**:
1. Backend API is running: `http://98.70.245.87/api`
2. Credentials are correct
3. Console shows login API call
4. Network tab shows `/api/auth/login` request

**Fix**:
- If backend is down, start it
- If credentials wrong, use correct ones
- Check console for errors

### Issue: Redirect loop on Admin MFE

**Symptom**: URL keeps changing, never loads

**Check Console for**:
```
❌ [Admin MFE] Invalid token in URL params
(repeats infinitely)
```

**Fix**:
1. Clear all cookies (DevTools → Application → Clear site data)
2. Logout and login again with fresh session
3. Check backend `/auth/profile` endpoint is working

### Issue: Token not in URL

**Symptom**: Navigate to Admin MFE but URL doesn't have `?token=...`

**Check**:
1. `ShellNavigationCoordinator` is being called
2. localStorage has `access_token`
3. Console shows Navigation SDK logs

**Fix**:
1. Check if `handleRouteClick` in `/tenant-admin/page.tsx` is using Navigation SDK
2. Verify token exists: `localStorage.getItem('access_token')` in console
3. Check Navigation SDK is imported correctly

### Issue: "Access denied" error

**Symptom**: Console shows `❌ Access denied for role: "..."`

**Check**:
1. User role from backend
2. Middleware role validation logic

**Fix**:
- User must have role: `super-admin` or `superadmin`
- Check backend user data: `/api/auth/profile`
- Other roles (admin, employee, etc.) won't work for Admin MFE

### Issue: Token validation fails

**Symptom**: Console shows `❌ Invalid token in URL params`

**Check**:
1. Token format (should be JWT: `eyJ...`)
2. Token expiration
3. Backend `/auth/profile` endpoint response

**Fix**:
1. Token might be expired - login again
2. Check backend is reachable
3. Verify token is valid JWT format

## Success Criteria

✅ All these should work:

1. Login with super admin credentials
2. Redirect to `/tenant-admin` dashboard
3. Navigate to Admin MFE via Sidebar or Quick Actions
4. Admin MFE loads without logout
5. Token is in cookie (check DevTools)
6. Browser refresh doesn't logout
7. Back button works correctly
8. Console shows success logs (no errors)

## Current Status

**Files Modified**:
1. ✅ `packages/admin-mfe/middleware.ts`
2. ✅ `packages/shell/app/tenant-admin/page.tsx`  
3. ✅ `packages/shared/src/lib/navigation-sdk.ts` (already supports admin)

**Changes Made**:
1. ✅ Token validation before cookie set
2. ✅ Race condition fix with `_token_just_set` flag
3. ✅ All MFEs use Navigation SDK
4. ✅ Role verification in middleware

**Expected Result**: 
✅ Super admin can navigate to Admin MFE without logout

---

**Note**: If you still face issues after following these steps, please share:
1. Console logs (screenshots)
2. Network tab (login API request/response)
3. Cookies screenshot (both ports)
4. Exact error messages

# Token Transfer Analysis - Browser Test Results

## Test Date: 2026-01-06

## Test Scenario
1. Login API tested with credentials: `admin@etelios.com` / `Admin@123456`
2. Manual HRMS navigation with token in URL params

## Findings

### ✅ Token Transfer Mechanism WORKS

Console logs from HRMS page (`http://localhost:3002`) show:

1. **Token Detection (PRIORITY 1 - URL Params)**
   ```
   ✅ [HRMS] PRIORITY 1 - Token received from URL params
   ✅ [HRMS] Token stored in localStorage
   ✅ [HRMS] User data decoded from URL params: admin@etelios.com
   ✅ [HRMS] User data stored in localStorage
   ✅ [HRMS] Refresh token received and stored from URL params
   ✅ [HRMS] Zustand store updated with token and user from URL
   🔒 [HRMS] Token and user data removed from URL for security
   ```

2. **Token Available for API Calls**
   ```
   ✅ Token available for API calls (re-checked)
   ✅ [api-client] Token found for /api/hrms/dashboard/stats...
   🔑 [api-client] Authorization header set
   ```

3. **API Calls Successful**
   - Dashboard stats API called with token
   - Recent activities API called with token
   - Departments API called with token

### ⚠️ Root Cause Identified

**Admin Role Redirect Logic:**
- Admin role users are redirected to `/tenant-admin` (Shell internal route)
- HR role users are redirected to HRMS (`http://localhost:3002`)
- Token transfer only happens when redirect is to HRMS or different origin

**Current Flow:**
1. Admin logs in → Redirect to `/tenant-admin` (same origin, no token in URL)
2. User manually navigates to HRMS → No token in URL → Token not transferred
3. User needs to login again or token needs to be passed via other mechanism

### Solution Options

#### Option 1: Change Admin Redirect to HRMS
Modify `packages/shell/app/api/auth/login/route.ts` to redirect admin users to HRMS:
```typescript
if (userRole === 'admin' || ...) {
  const hrmsUrl = process.env.NEXT_PUBLIC_HRMS_URL
  if (hrmsUrl) {
    redirectPath = `${hrmsUrl}/`  // Redirect to HRMS instead of /tenant-admin
  } else {
    redirectPath = '/tenant-admin'  // Fallback
  }
}
```

#### Option 2: Always Pass Token for Cross-Origin Navigation
Enhance Shell login to pass token even for same-origin redirects if HRMS is configured:
```typescript
// In packages/shell/app/auth/login/page.tsx
if (accessToken && hrmsUrl) {
  // Always pass token if HRMS is configured (even for same-origin)
  shouldPassToken = true
}
```

#### Option 3: Use BroadcastChannel for Token Transfer
Token is already broadcasted via BroadcastChannel, but HRMS needs to listen for it:
- ✅ Already implemented in `packages/shared/src/lib/token-transfer.ts`
- ✅ HRMS already listens for BroadcastChannel messages
- ⚠️ But BroadcastChannel only works for same-origin or when both tabs are open

### Recommended Fix

**Option 1** is the cleanest solution:
- Admin users should be redirected to HRMS (not `/tenant-admin`)
- Token will be automatically passed via URL params
- No additional code changes needed

### Verification Steps

1. ✅ Token transfer mechanism works (verified via manual navigation)
2. ✅ API calls work with token (verified via console logs)
3. ⚠️ Admin redirect needs to be changed to HRMS
4. ⚠️ Need to test full login flow from Shell to HRMS

## Next Steps

1. Update admin redirect logic to point to HRMS
2. Test full login flow: Shell login → HRMS redirect → Token transfer
3. Verify API calls work after redirect
4. Test with different roles (admin, hr, employee)


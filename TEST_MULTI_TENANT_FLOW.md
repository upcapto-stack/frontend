# Multi-Tenant Flow - Testing Guide

## ✅ Fixes Applied

### 1. **Shell Login Route** (`packages/shell/app/api/auth/login/route.ts`)
```typescript
// ✅ Extracts tenantId from login response
if (authResponse.user && !authResponse.user.tenantId) {
  // Priority 1: user.tenant.domain
  // Priority 2: user.company.domain
  // Priority 3: user.organizationId
  // Priority 4: Email domain (user@lenstrack.com → "lenstrack")
  authResponse.user.tenantId = extractedTenantId
}
```

### 2. **Shared API Client** (`packages/shared/src/lib/api-client.ts:289-292`)
```typescript
// ✅ Automatically adds X-Tenant-Id header
const user = store.user
if (user?.tenantId) {
  config.headers['X-Tenant-Id'] = user.tenantId
}
```

### 3. **HRMS MFE API Route** (`packages/hrms-mfe/lib/api-route-helpers.ts`)
```typescript
// ✅ NOW FORWARDS X-Tenant-Id to backend
const tenantId = request.headers.get('x-tenant-id')
headers: {
  ...(tenantId ? { 'X-Tenant-Id': tenantId } : {})
}
```

### 4. **Admin MFE API Route** (`packages/admin-mfe/lib/api-route-helpers.ts`)
```typescript
// ✅ NOW FORWARDS X-Tenant-Id to backend
const tenantId = request.headers.get('x-tenant-id')
headers: {
  ...(tenantId ? { 'X-Tenant-Id': tenantId } : {})
}
```

---

## 🧪 Testing Steps

### Step 1: Restart All Services
```bash
# Kill all services
pkill -f "next dev"

# Restart from workspace root
cd /Users/yuvrajsingh/Documents/hrms-frontend
pnpm dev
```

### Step 2: Clear Browser State
```javascript
// Open browser console and run:
localStorage.clear()
sessionStorage.clear()
// Then refresh page
location.reload()
```

### Step 3: Login
```
1. Go to: http://localhost:3000/auth/login
2. Login with tenant user credentials (e.g., user@lenstrack.com)
3. Check console for:
   ✅ "🏢 Tenant ID from user.tenant: lenstrack"
   OR
   ✅ "🏢 Tenant ID extracted from email: lenstrack"
```

### Step 4: Verify TenantId in Store
```javascript
// Open browser console:
useAuthStore.getState().user?.tenantId
// Expected: "lenstrack" (or your tenant domain)
```

### Step 5: Navigate to HRMS Employees
```
1. Go to: http://localhost:3002/employees
2. Open Network tab in DevTools
3. Find API call: GET /api/hr/employees
4. Check Request Headers:
   ✅ Authorization: Bearer eyJhbGc...
   ✅ X-Tenant-Id: lenstrack
```

### Step 6: Verify Backend Filtering
```
1. Check response data - should only show employees for "lenstrack"
2. No employees from other tenants should appear
3. Console should show:
   ✅ "🏢 [API Route] Forwarding X-Tenant-Id: lenstrack"
```

---

## 🔍 Debugging Checklist

### If employees from all tenants are showing:

#### Check 1: Is tenantId set in user object?
```javascript
// Browser console:
const user = useAuthStore.getState().user
console.log('User tenantId:', user?.tenantId)
console.log('Full user object:', user)
```

**Expected:** `user.tenantId = "lenstrack"` (or your tenant domain)

**If null/undefined:**
- Check login response structure
- Verify backend includes `tenant`, `company`, or `organizationId` in user object
- Or ensure email domain extraction is working

#### Check 2: Is X-Tenant-Id header being sent?
```javascript
// Open Network tab → Find API call → Headers tab
// Request Headers should include:
X-Tenant-Id: lenstrack
```

**If missing:**
- Check `api-client.ts` line 289-292
- Verify `user.tenantId` is set (see Check 1)
- Check browser console for errors

#### Check 3: Is API route forwarding the header?
```javascript
// Check server console (terminal running HRMS MFE):
// Should see:
🏢 [API Route] Forwarding X-Tenant-Id: lenstrack
```

**If missing:**
- Verify `api-route-helpers.ts` has the fix
- Restart HRMS MFE server: `pnpm --filter @etelios/hrms-mfe dev`

#### Check 4: Is backend using the header?
```bash
# Make direct curl request to backend:
curl -X GET 'https://98.70.245.87/api/hr/employees?page=1&limit=5' \
  -H 'Host: api.etelios.com' \
  -H 'Authorization: Bearer YOUR_TOKEN_HERE' \
  -H 'X-Tenant-Id: lenstrack' \
  -k

# Should return only lenstrack employees
```

**If all employees returned:**
- Backend is not filtering by X-Tenant-Id header
- Check backend code for tenant filtering logic
- Verify backend expects `X-Tenant-Id` header (not `tenantId` or other)

---

## 📊 Complete Flow Verification

```
┌─────────────────────────────────────────────────────────────┐
│ 1. Login (http://localhost:3000/auth/login)                │
│    Input: user@lenstrack.com                                │
│    ✅ Shell extracts: user.tenantId = "lenstrack"           │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. Store in Zustand (authStore)                            │
│    ✅ useAuthStore.user.tenantId = "lenstrack"              │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. Navigate to HRMS Employees                               │
│    URL: http://localhost:3002/employees                     │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ 4. Page makes API call using apiClient                     │
│    ✅ apiClient.interceptor adds:                           │
│       X-Tenant-Id: lenstrack (from user.tenantId)           │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ 5. Request to HRMS MFE API Route                            │
│    GET /api/hr/employees                                    │
│    Headers: { X-Tenant-Id: "lenstrack" }                    │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ 6. API Route forwards to Backend                            │
│    ✅ createFetchOptions adds:                              │
│       X-Tenant-Id: lenstrack (forwarded)                    │
│    Backend URL: https://98.70.245.87/api/hr/employees       │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ 7. Backend filters by tenantId                              │
│    ✅ WHERE tenantId = 'lenstrack'                           │
│    Returns: Only lenstrack employees                        │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ 8. Response back to Frontend                                │
│    ✅ Displays: Only "lenstrack" company employees           │
└─────────────────────────────────────────────────────────────┘
```

---

## 🐛 Common Issues

### Issue 1: "Cannot read property 'tenantId' of undefined"
**Cause:** User object not loaded yet
**Fix:** Page should wait for `useAuthReady()` before making API calls

### Issue 2: X-Tenant-Id header shows "undefined"
**Cause:** `user.tenantId` is undefined
**Fix:** Check login flow - ensure tenantId is extracted and stored

### Issue 3: Backend returns 400 "Tenant context required"
**Cause:** Backend expects X-Tenant-Id but not receiving it
**Fix:** Check API route is forwarding the header (Step 3 in debugging)

### Issue 4: Shows all employees even with correct header
**Cause:** Backend is not filtering by tenantId
**Fix:** Check backend code - ensure it reads X-Tenant-Id header and filters data

---

## ✅ Success Criteria

- [x] Login extracts and stores tenantId
- [x] Zustand store has user.tenantId
- [x] API client adds X-Tenant-Id header
- [x] HRMS API route forwards X-Tenant-Id to backend
- [x] Admin API route forwards X-Tenant-Id to backend
- [ ] **TEST:** HRMS employees page shows only tenant-specific data
- [ ] **TEST:** No data leakage between tenants

---

## 🎯 Next Action

**RESTART ALL SERVICES AND TEST:**
```bash
# 1. Kill all services
pkill -f "next dev"

# 2. Restart
cd /Users/yuvrajsingh/Documents/hrms-frontend
pnpm dev

# 3. Clear browser
# Open console → localStorage.clear() → location.reload()

# 4. Login again
# Go to http://localhost:3000/auth/login

# 5. Test HRMS employees
# Go to http://localhost:3002/employees
# Open Network tab → Check X-Tenant-Id header
```

---

**Last Updated:** 2026-01-20  
**Status:** ✅ Code Fixed - Ready for Testing

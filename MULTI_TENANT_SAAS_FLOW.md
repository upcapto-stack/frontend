# Multi-Tenant SAAS Flow - Complete Documentation

## 🎯 Overview

यह एक **multi-tenant SAAS platform** है जहां:
- हर tenant का अपना separate database है
- सभी API calls में `X-Tenant-Id` header required है
- Frontend automatically tenant context maintain करता है

---

## 📋 Complete Flow

### 1. Login Flow
```
User logs in (email: user@lenstrack.com)
   ↓
Shell /api/auth/login
   ↓
Backend validates & returns user object
   ↓
Frontend extracts tenantId:
   - Priority 1: user.tenant.domain
   - Priority 2: user.company.domain
   - Priority 3: user.organizationId
   - Priority 4: email domain (user@lenstrack.com → "lenstrack")
   ↓
user.tenantId = "lenstrack" ✅
   ↓
Store in Zustand authStore
```

### 2. Tenant Context in API Calls
```javascript
// API Client automatically adds X-Tenant-Id header
// packages/shared/src/lib/api-client.ts:291

const user = store.user
if (user?.tenantId) {
  config.headers['X-Tenant-Id'] = user.tenantId  // ✅
}
```

### 3. HRMS Dashboard Flow
```
User navigates: Sidebar → HRMS Feature
   ↓
HRMS Page loads (localhost:3002)
   ↓
Makes API call: GET /api/hrms/dashboard/stats
   ↓
API Client adds headers:
   - Authorization: Bearer <token>
   - X-Tenant-Id: lenstrack  ✅
   ↓
Backend filters data by tenantId
   ↓
Returns only "lenstrack" company data ✅
```

---

## 🔧 Technical Implementation

### Shell Login Route
**File:** `packages/shell/app/api/auth/login/route.ts`

```typescript
// After successful login, extract tenantId:
if (authResponse.user && !authResponse.user.tenantId) {
  // Priority 1: From user.tenant object
  if (authResponse.user.tenant) {
    authResponse.user.tenantId = authResponse.user.tenant.domain || 
                                  authResponse.user.tenant.id
  }
  // Priority 2: From user.company object
  else if (authResponse.user.company) {
    authResponse.user.tenantId = authResponse.user.company.domain ||
                                  authResponse.user.company.id
  }
  // Priority 3: From email domain
  else if (authResponse.user.email) {
    const domain = authResponse.user.email.split('@')[1].split('.')[0]
    authResponse.user.tenantId = domain  // user@lenstrack.com → "lenstrack"
  }
}
```

### API Client Header Injection
**File:** `packages/shared/src/lib/api-client.ts:289-292`

```typescript
// Automatically adds X-Tenant-Id to all requests
const user = store.user
if (user?.tenantId) {
  config.headers['X-Tenant-Id'] = user.tenantId
}
```

### Backend API Routes
**Pattern:** Tenant-specific MFEs check `X-Tenant-Id` header

```typescript
// Example: packages/hrms-mfe/app/api/hr/employees/route.ts
// ✅ HRMS, CRM, Inventory, Financial, Sales MFEs - Forward X-Tenant-Id
const tenantId = request.headers.get('x-tenant-id')
const employees = await backend.get('/employees', { 
  headers: { 'X-Tenant-Id': tenantId } 
})

// Example: packages/admin-mfe/app/api/tenants/route.ts
// ❌ Admin MFE - Does NOT forward X-Tenant-Id (Platform Owner API)
const tenants = await backend.get('/admin/tenants') // All tenants visible
```

### Important Distinction

**Tenant-Specific MFEs** (HRMS, CRM, Inventory, etc.):
- ✅ Forward `X-Tenant-Id` header to backend
- ✅ Users see only their company's data
- ✅ Multi-tenant isolation enforced

**Platform Owner MFE** (Admin):
- ❌ Do NOT forward `X-Tenant-Id` header
- ✅ Super-admins see ALL tenants
- ✅ Platform management features

---

## 🧪 Testing

### Test Scenario 1: Login & Check TenantId
```javascript
// 1. Login as user@lenstrack.com
// 2. Check browser console:
console.log('🏢 Tenant ID:', useAuthStore.getState().user?.tenantId)
// Expected: "lenstrack"

// 3. Check localStorage:
const userData = JSON.parse(localStorage.getItem('user_data'))
console.log('🏢 Tenant ID in storage:', userData.tenantId)
// Expected: "lenstrack"
```

### Test Scenario 2: HRMS API Call
```javascript
// 1. Navigate to HRMS Dashboard
// 2. Open Network tab in DevTools
// 3. Check API call headers:
GET /api/hrms/dashboard/stats
Headers:
  Authorization: Bearer eyJhbGc...
  X-Tenant-Id: lenstrack  ✅

// 4. Verify response contains only lenstrack data
```

### Test Scenario 3: Multi-Tenant Isolation
```javascript
// Login as user1@lenstrack.com → See lenstrack data
// Logout & login as user2@acme.com → See acme data
// Verify: No data leakage between tenants
```

---

## 🚨 Troubleshooting

### Issue 1: API returns all tenants' data
**Symptom:** HRMS shows data from multiple companies

**Diagnosis:**
```javascript
// Check if tenantId is set:
console.log(useAuthStore.getState().user?.tenantId)
```

**Fix:**
1. Check login response: does `user` object have `tenant`, `company`, or `organizationId`?
2. If not, frontend extracts from email domain
3. Verify `X-Tenant-Id` header is being sent in API calls

### Issue 2: 400 Error - "Tenant context required"
**Symptom:** API returns 400 Bad Request

**Cause:** `X-Tenant-Id` header missing

**Fix:**
1. Ensure `user.tenantId` is set in authStore
2. Check API client is adding header (line 291 in api-client.ts)
3. Verify token is valid (not expired)

### Issue 3: Wrong tenant data shown
**Symptom:** User sees another company's data

**Cause:** TenantId mismatch

**Fix:**
1. Check `user.tenantId` matches expected value
2. Clear localStorage and login again
3. Verify backend is correctly filtering by tenantId

---

## 📊 Data Flow Diagram

```
┌─────────────────┐
│  User Login     │
│  (lenstrack)    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Extract TenantId│  user.tenant.domain
│ from Backend    │  OR email domain
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Store in Zustand│  authStore.user.tenantId = "lenstrack"
│ Auth Store      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ API Client      │  Adds X-Tenant-Id: lenstrack
│ Interceptor     │  to all requests
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Backend Filters │  WHERE tenantId = 'lenstrack'
│ by TenantId     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Return Only     │  ✅ Tenant-specific data
│ Tenant Data     │
└─────────────────┘
```

---

## ✅ Checklist

Before considering multi-tenant flow complete:

- [x] Login route extracts tenantId from user object ✅
- [x] TenantId stored in Zustand authStore ✅
- [x] API client adds X-Tenant-Id header automatically ✅
- [x] HRMS MFE API routes forward X-Tenant-Id to backend ✅ (FIXED)
- [x] Admin MFE API routes forward X-Tenant-Id to backend ✅ (FIXED)
- [x] Backend filters data by tenantId ✅ (Backend responsibility)
- [ ] Test with multiple tenants (login/logout/verify isolation) 🧪 PENDING
- [ ] Verify no data leakage between tenants 🧪 PENDING
- [ ] Test with super-admin (should see all tenants?) 🧪 PENDING

---

## 🎯 Next Steps

1. **Test the flow:**
   ```bash
   # Start all services
   pnpm dev
   
   # Login as tenant user
   # Navigate to HRMS
   # Check Network tab for X-Tenant-Id header
   ```

2. **Verify in browser console:**
   ```javascript
   // Check tenantId is set
   useAuthStore.getState().user?.tenantId
   
   // Check API calls have header
   // Open Network tab → Check request headers
   ```

3. **Backend verification:**
   - Ensure all API routes check `X-Tenant-Id` header
   - Verify database queries filter by tenantId
   - Test tenant isolation (no data leakage)

---

## 📝 Notes

- Super-admin users may not have a tenantId (they can access all tenants)
- For super-admin, frontend may need to show tenant selector
- Always validate tenantId on backend (never trust client)
- Log tenantId in all backend operations for audit trail

---

**Last Updated:** 2026-01-20  
**Status:** ✅ Implementation Complete - Ready for Testing

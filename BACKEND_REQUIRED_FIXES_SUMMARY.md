# BACKEND REQUIRED FIXES - QUICK SUMMARY

**Date:** January 21, 2026  
**Priority:** 🚨 **CRITICAL** - Production Blocker  
**Estimated Time:** 4 hours

---

## 🎯 EXECUTIVE SUMMARY

**Frontend Status:** ✅ **100% READY** - Waiting for backend  
**Backend Status:** ⚠️ **60% COMPLETE** - Critical gaps exist

**Impact:** System is **UNUSABLE** until backend fixes are deployed.

---

## ❌ CRITICAL FIXES REQUIRED

### Fix #1: Login Token Missing TenantId ⚠️ **BLOCKS ALL USERS**

**File:** `microservices/auth-service/src/services/auth.service.js`  
**Line:** ~278  
**Time:** 15 minutes

**Current Code:**
```javascript
const accessToken = generateAccessToken({ 
  userId: user._id, 
  role: user.role,
  employee_id: user.employee_id
  // ❌ MISSING: tenantId
});
```

**Required Code:**
```javascript
// CRITICAL: Validate tenantId for non-super-admin
if (user.role !== 'superadmin' && user.role !== 'super-admin') {
  if (!user.tenantId) {
    throw new Error('User missing tenantId - cannot generate token')
  }
}

const accessToken = generateAccessToken({ 
  userId: user._id, 
  role: user.role,
  tenantId: user.tenantId, // ✅ ADD THIS
  employee_id: user.employee_id
});
```

**Impact:**
- ✅ Users can login successfully
- ✅ Frontend can extract tenantId from token
- ✅ App renders correctly

---

### Fix #2: Refresh Token Missing TenantId ⚠️ **BREAKS TOKEN REFRESH**

**File:** `microservices/auth-service/src/services/auth.service.js`  
**Line:** ~367  
**Time:** 10 minutes

**Current Code:**
```javascript
const accessToken = generateAccessToken({ userId: user._id, role: user.role });
// ❌ MISSING: tenantId
```

**Required Code:**
```javascript
const accessToken = generateAccessToken({ 
  userId: user._id, 
  role: user.role,
  tenantId: user.tenantId, // ✅ ADD THIS
  employee_id: user.employee_id
});
```

**Impact:**
- ✅ Token refresh works correctly
- ✅ Users don't get logged out on token expiry

---

### Fix #3: Auth Middleware Missing TenantId ⚠️ **BLOCKS VALIDATION**

**File:** `microservices/hr-service/src/middleware/auth.middleware.js`  
**Line:** ~186-199  
**Time:** 30 minutes

**Current Code:**
```javascript
req.user = {
  id: user._id,
  userId: user._id,
  email: user.email,
  role: roleName,
  // ❌ MISSING: tenantId from token
};
```

**Required Code:**
```javascript
// Extract tenantId from JWT token (preferred) or user document (fallback)
const tenantIdFromToken = decoded.tenantId;
const tenantIdFromUser = user.tenantId;
const tenantId = tenantIdFromToken || tenantIdFromUser;

req.user = {
  id: user._id,
  userId: user._id,
  email: user.email,
  role: roleName,
  tenantId: tenantId // ✅ ADD THIS
};
```

**Impact:**
- ✅ Validation middleware can compare header vs token
- ✅ `req.user.tenantId` is available for validation

---

### Fix #4: Create Tenant Validation Middleware 🚨 **SECURITY CRITICAL**

**File:** `microservices/hr-service/src/middleware/validateTenant.middleware.js`  
**Status:** **NEW FILE**  
**Time:** 2 hours

**Required Implementation:**
```javascript
const jwt = require('jsonwebtoken');
const logger = require('../config/logger');

function validateTenantMiddleware(options = {}) {
  const {
    exemptPaths = ['/api/auth/login', '/api/auth/register', '/health'],
    allowSuperAdminWithoutTenant = false,
  } = options;

  return (req, res, next) => {
    // Skip exempt paths
    if (exemptPaths.some(path => req.path.startsWith(path))) {
      return next();
    }

    // Extract tenantId from JWT token (set by auth middleware)
    const tokenTenantId = req.user?.tenantId;

    // Check if super-admin
    const isSuperAdmin = 
      req.user?.role === 'superadmin' || 
      req.user?.role === 'super-admin';

    // Super-admin exception
    if (isSuperAdmin && allowSuperAdminWithoutTenant) {
      req.tenantId = req.headers['x-tenant-id'] || null;
      return next();
    }

    // Extract X-Tenant-Id header
    const headerTenantId = 
      req.headers['x-tenant-id'] || 
      req.headers['X-Tenant-Id'] ||
      req.headers['X-TENANT-ID'];

    // CRITICAL: Header must be present
    if (!headerTenantId) {
      return res.status(400).json({
        success: false,
        error: 'TENANT_REQUIRED',
        message: 'X-Tenant-Id header is required for this endpoint',
        hint: 'This is a security requirement. Frontend should always send this header.',
      });
    }

    // CRITICAL: Token must have tenantId (for non-super-admin)
    if (!tokenTenantId && !isSuperAdmin) {
      return res.status(403).json({
        success: false,
        error: 'INVALID_TOKEN',
        message: 'Token missing tenantId claim. Please login again.',
        hint: 'Token was issued before multi-tenant security update. Logout and login again.',
      });
    }

    // SECURITY: Validate header matches token
    const normalizedHeader = headerTenantId.toLowerCase().trim();
    const normalizedToken = tokenTenantId ? tokenTenantId.toLowerCase().trim() : null;

    if (normalizedHeader !== normalizedToken && !isSuperAdmin) {
      logger.error('🚨 SECURITY ALERT: Tenant mismatch', {
        userId: req.user?.id,
        tokenTenantId: normalizedToken,
        headerTenantId: normalizedHeader,
        ip: req.ip,
      });

      return res.status(403).json({
        success: false,
        error: 'TENANT_MISMATCH',
        message: 'X-Tenant-Id header does not match JWT token',
        hint: 'Possible security violation. Logout and login again.',
      });
    }

    // SUCCESS: Store validated tenantId
    req.tenantId = normalizedHeader;
    next();
  };
}

module.exports = { validateTenantMiddleware };
```

**Impact:**
- ✅ Prevents cross-tenant data access
- ✅ Blocks header manipulation attacks
- ✅ Enforces security contract

---

### Fix #5: Apply Validation Middleware to Routes

**File:** `microservices/hr-service/src/routes/hr.routes.js`  
**Time:** 1 hour

**Required Changes:**
```javascript
const { validateTenantMiddleware } = require('../middleware/validateTenant.middleware');

// BEFORE
router.post('/employees',
  extractTenantId,
  authenticate,
  requireRole(['HR', 'Admin']),
  asyncHandler(createEmployee)
);

// AFTER
router.post('/employees',
  authenticate,              // 1. Authenticate (sets req.user with tenantId)
  validateTenantMiddleware(), // 2. Validate tenant (compares header vs token)
  extractTenantId,           // 3. Extract tenantId (already validated)
  requireRole(['HR', 'Admin']),
  asyncHandler(createEmployee)
);
```

**Apply to ALL routes:**
- `/api/hr/employees` (GET, POST, PUT, DELETE)
- `/api/hr/stores` (GET, POST, PUT, DELETE)
- `/api/hr/departments` (GET, POST, PUT, DELETE)
- `/api/hr/onboarding/*` (all onboarding routes)

---

## ✅ WHAT'S ALREADY WORKING

1. ✅ **Database Schema** - All models have `tenantId` field
2. ✅ **Query Filtering** - All queries filter by `tenantId`
3. ✅ **Register Token** - Includes `tenantId` correctly
4. ✅ **Frontend** - 100% ready and waiting

---

## 🧪 TESTING CHECKLIST

### Test 1: Login Token Contains TenantId
```javascript
// After login, decode token
const decoded = jwt.verify(accessToken, process.env.JWT_SECRET);
console.log('Token payload:', decoded);

// Verify
if (!decoded.tenantId && decoded.role !== 'superadmin') {
  throw new Error('FAILED: Token missing tenantId');
}
console.log('✅ PASS: Token contains tenantId');
```

### Test 2: Missing Header Returns 400
```bash
curl -X GET http://localhost:3000/api/hr/employees \
  -H "Authorization: Bearer $TOKEN"
# Expected: 400 Bad Request - "TENANT_REQUIRED"
```

### Test 3: Mismatched Tenant Returns 403
```bash
curl -X GET http://localhost:3000/api/hr/employees \
  -H "Authorization: Bearer $TOKEN_FOR_TENANT_A" \
  -H "X-Tenant-Id: tenant-b"
# Expected: 403 Forbidden - "TENANT_MISMATCH"
```

### Test 4: Valid Request Returns 200
```bash
curl -X GET http://localhost:3000/api/hr/employees \
  -H "Authorization: Bearer $TOKEN" \
  -H "X-Tenant-Id: lenstrack"
# Expected: 200 OK with tenant-specific data
```

---

## 📊 IMPLEMENTATION PRIORITY

### Phase 1: Token Generation (30 min) - **UNBLOCKS USERS**
- [ ] Fix login token
- [ ] Fix refresh token
- [ ] Test token generation

### Phase 2: Auth Middleware (30 min) - **ENABLES VALIDATION**
- [ ] Extract tenantId from token
- [ ] Set req.user.tenantId
- [ ] Test middleware

### Phase 3: Validation Middleware (2 hours) - **SECURITY FIX**
- [ ] Create validateTenantMiddleware
- [ ] Implement header vs token comparison
- [ ] Add error codes
- [ ] Test validation

### Phase 4: Apply Middleware (1 hour) - **COMPLETE PROTECTION**
- [ ] Add to all routes
- [ ] Update middleware order
- [ ] Test all endpoints

**Total Time:** ~4 hours

---

## 🚨 DEPLOYMENT IMPACT

### Before Fix:
- ❌ Users **CANNOT login** (token missing tenantId)
- ❌ App shows error UI
- ❌ System **UNUSABLE**

### After Fix:
- ✅ Users can login successfully
- ✅ Token refresh works
- ✅ Tenant validation prevents data leaks
- ✅ System **PRODUCTION READY**

---

## 📞 QUICK REFERENCE

### Files to Modify:
1. `microservices/auth-service/src/services/auth.service.js` - 2 changes
2. `microservices/hr-service/src/middleware/auth.middleware.js` - 1 change
3. `microservices/hr-service/src/middleware/validateTenant.middleware.js` - **NEW**
4. `microservices/hr-service/src/routes/hr.routes.js` - Add middleware

### Error Codes Required:
- `TENANT_REQUIRED` (400)
- `TENANT_MISMATCH` (403)
- `INVALID_TOKEN` (401)

---

**Status:** Ready for Implementation  
**Priority:** 🚨 **CRITICAL** - Production Blocker

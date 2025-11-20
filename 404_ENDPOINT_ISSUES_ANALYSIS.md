# 404 Endpoint Issues - Root Cause Analysis & Solutions

**Date:** 2025-11-20  
**Status:** Frontend ✅ Ready | Backend ⚠️ Needs Fix

---

## Executive Summary

All frontend endpoints are correctly configured to use `/api/hr/*` paths. The 404 errors are **backend API Gateway proxy issues**, not frontend configuration problems.

---

## Test Results Summary

### Without Authentication:
- **51 endpoints** return **404 Not Found**
- **3 endpoints** return **503 Service Unavailable** (Attendance service)
- **3 endpoints** work (health checks only)

### With Authentication:
- **Rate limited (429)** - Cannot test due to rate limiting from previous tests
- **Mock login timeout (408)** - Auth service not responding

---

## Root Causes Identified

### 1. ⚠️ **API Gateway Proxy Not Forwarding Requests** (PRIMARY ISSUE)

**Problem:**
- Frontend calls: `GET /api/hr/employees`
- API Gateway receives request but returns 404
- Request is not being forwarded to HR service

**Evidence:**
- All `/api/hr/*` endpoints return 404
- Error response shows API Gateway structure, not HR service
- Health endpoints work (they're handled by Gateway itself)

**Expected Behavior:**
```
Frontend → API Gateway (/api/hr/employees) → HR Service (/api/hr/employees) → Response
```

**Actual Behavior:**
```
Frontend → API Gateway (/api/hr/employees) → 404 Not Found ❌
```

**Solution Required (Backend):**
```javascript
// API Gateway proxy configuration should be:
app.use('/api/hr', proxyMiddleware({
  target: 'https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net',
  changeOrigin: true,
  pathRewrite: {
    // Keep the full path: /api/hr/employees → /api/hr/employees
    '^/api/hr': '/api/hr'  // Don't strip the path
  },
  onProxyReq: (proxyReq, req, res) => {
    // Forward all headers including Authorization
    if (req.headers.authorization) {
      proxyReq.setHeader('Authorization', req.headers.authorization);
    }
  }
}));
```

---

### 2. 🔒 **Authentication Required** (SECONDARY ISSUE)

**Problem:**
- Most HR endpoints require authentication
- Mock login endpoint times out (408)
- Cannot test with valid tokens

**Evidence:**
- Mock login: `POST /api/auth/mock-login` → 408 Request Timeout
- Regular login: `POST /api/auth/login` → 404 Not Found

**Solution Required (Backend):**
1. Fix mock login endpoint timeout
2. Ensure login endpoints are properly routed
3. Pre-create test users for easier testing

---

### 3. ⚠️ **Rate Limiting Too Aggressive**

**Problem:**
- After ~57 requests, backend returns 429 (Too Many Requests)
- Prevents comprehensive testing

**Solution Required (Backend):**
- Increase rate limits for testing
- Or add delays between requests in test scripts

---

### 4. 🔧 **HR Service May Be Running Wrong Code**

**Evidence:**
- Direct HR service test shows API Gateway JSON structure
- This suggests HR service might be running Gateway code instead of HR service code

**Solution Required (DevOps):**
1. Verify HR service App Service deployment
2. Check Dockerfile being used
3. Ensure correct repository/branch is deployed

---

## Frontend Status ✅

### All Frontend Endpoints Correctly Configured:

1. **API Routes:**
   - ✅ All use `/api/hr/*` (not `/api/hrms/*`)
   - ✅ Correctly forward Authorization headers
   - ✅ Proper fallback to mock data

2. **Endpoint Mappings:**
   - ✅ `/api/hr/employees` → Backend `/api/hr/employees`
   - ✅ `/api/hr/leave/*` → Backend `/api/hr/leave/*`
   - ✅ `/api/hr/payroll/*` → Backend `/api/hr/payroll/*`
   - ✅ `/api/transfers` → Backend `/api/transfers`

3. **Mock Data Fallback:**
   - ✅ Working correctly when backend unavailable
   - ✅ No breaking changes when backend is ready

---

## Backend Fixes Required

### Priority 1: Fix API Gateway Proxy (CRITICAL)

**File:** Backend API Gateway proxy configuration  
**Issue:** Proxy not forwarding `/api/hr/*` requests to HR service

**Fix:**
```javascript
// Ensure proxy middleware is correctly configured
const { createProxyMiddleware } = require('http-proxy-middleware');

// HR Service Proxy
app.use('/api/hr', createProxyMiddleware({
  target: process.env.HR_SERVICE_URL || 'https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net',
  changeOrigin: true,
  pathRewrite: {
    // Keep full path - don't strip /api/hr
    '^/api/hr': '/api/hr'
  },
  onProxyReq: (proxyReq, req, res) => {
    // Forward all headers
    Object.keys(req.headers).forEach(key => {
      proxyReq.setHeader(key, req.headers[key]);
    });
  },
  onError: (err, req, res) => {
    console.error('Proxy error:', err);
    res.status(503).json({ 
      error: 'HR Service unavailable',
      message: err.message 
    });
  }
}));
```

**Verification:**
```bash
# Test proxy forwarding
curl -X GET "https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/hr/health" \
  -H "Authorization: Bearer <token>"

# Should forward to: https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net/api/hr/health
```

---

### Priority 2: Fix Authentication Endpoints

**Issue:** Mock login times out, regular login returns 404

**Fix:**
1. Fix mock login endpoint timeout
2. Ensure `/api/auth/login` is properly routed
3. Pre-create test users:
   ```javascript
   // Test users to pre-create
   {
     email: 'hr@test.com',
     password: 'password',
     role: 'hr'
   }
   ```

---

### Priority 3: Verify Service Deployments

**Check:**
1. HR Service App Service → Verify correct Dockerfile
2. Auth Service App Service → Verify correct code deployed
3. API Gateway → Verify proxy configuration is deployed

---

## Testing Checklist

### After Backend Fixes:

- [ ] Test `/api/hr/employees` with authentication
- [ ] Test `/api/hr/leave/requests` with authentication
- [ ] Test `/api/hr/payroll/runs` with authentication
- [ ] Verify proxy forwards full path (not stripping `/api/hr`)
- [ ] Verify Authorization header is forwarded
- [ ] Test error handling (service unavailable)
- [ ] Test rate limiting (adjust if needed)

---

## Expected Behavior After Fixes

### With Proper Proxy Configuration:

```bash
# Request
GET /api/hr/employees
Headers: Authorization: Bearer <token>

# API Gateway should:
1. Receive request at /api/hr/employees
2. Forward to: https://hr-service/api/hr/employees
3. Include Authorization header
4. Return HR service response

# Response
200 OK
{
  "data": [...employees...],
  "total": 150,
  "page": 1
}
```

### Without Authentication:

```bash
# Request
GET /api/hr/employees
(No Authorization header)

# Response
401 Unauthorized
{
  "error": "Authentication required",
  "message": "Please provide a valid authentication token"
}
```

---

## Frontend Code Status

### ✅ All Correct - No Changes Needed

**Files Verified:**
- ✅ `packages/hrms-mfe/app/api/employees/route.ts` - Uses `/api/hr/employees`
- ✅ `packages/hrms-mfe/app/api/attendance/leave/route.ts` - Uses `/api/hr/leave/requests`
- ✅ `packages/hrms-mfe/app/api/payroll/process/route.ts` - Uses `/api/hr/payroll/runs`
- ✅ `packages/hrms-mfe/app/api/transfers/route.ts` - Uses `/api/transfers`
- ✅ All 37+ API route files correctly configured

**Mock Data Fallback:**
- ✅ Working correctly
- ✅ Will automatically switch to backend when available

---

## Next Steps

### Immediate (Backend Team):
1. **Fix API Gateway proxy configuration** - Forward `/api/hr/*` to HR service
2. **Fix authentication endpoints** - Mock login timeout, regular login 404
3. **Verify service deployments** - Ensure correct code is deployed

### Testing (After Backend Fixes):
1. Re-run comprehensive endpoint tests
2. Test with valid authentication tokens
3. Verify all endpoints return proper responses

### Frontend (No Action Required):
- ✅ Frontend is ready
- ✅ Will automatically use backend when available
- ✅ Mock data fallback working correctly

---

## Summary

| Component | Status | Action Required |
|-----------|--------|-----------------|
| **Frontend Endpoints** | ✅ Ready | None |
| **API Gateway Proxy** | ❌ Not Forwarding | Fix proxy config |
| **Authentication** | ⚠️ Timeout/404 | Fix auth endpoints |
| **HR Service** | ⚠️ May be wrong code | Verify deployment |
| **Mock Data Fallback** | ✅ Working | None |

**Conclusion:** Frontend is correctly configured. All 404 errors are backend API Gateway proxy issues that need to be fixed on the backend side.


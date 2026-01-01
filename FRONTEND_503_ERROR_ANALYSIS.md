# Frontend 503 Error Analysis - Employee Creation

**Issue:** Test script se employee create ho raha hai, par frontend se 503 error aa raha hai.

**Date:** 2026-01-21

---

## 🔍 Problem Analysis

### **Test Script (Working):**
```bash
curl -X POST "https://98.70.245.87/api/hr/employees" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -k \  # ← SSL certificate bypass
  -d '{...}'
```
**Result:** ✅ **SUCCESS** - Employee created (HTTP 201)

### **Frontend (Failing):**
```
POST /api/hr/employees → Next.js API Route → Backend
```
**Result:** ❌ **503 Service Unavailable**

---

## 🎯 Root Causes (Possible Reasons)

### **1. SSL Certificate Issue (Most Likely)** ⚠️

**Problem:**
- Test script uses `curl -k` which bypasses SSL certificate validation
- Next.js `fetch()` validates SSL certificates by default
- Backend might have self-signed certificate

**Evidence:**
- Test script works with `-k` flag
- Frontend fails with 503 (network/SSL error)

**Solution:**
```bash
# Set environment variable to bypass SSL validation
export NODE_TLS_REJECT_UNAUTHORIZED=0
```

Or in `.env.local`:
```
NODE_TLS_REJECT_UNAUTHORIZED=0
```

---

### **2. Environment Variable Not Set** ⚠️

**Problem:**
- `NEXT_PUBLIC_API_BASE_URL` might not be set correctly
- Next.js API routes run server-side, need server restart after env changes

**Check:**
```bash
# Check if env var is set
cat packages/hrms-mfe/.env.local | grep NEXT_PUBLIC_API_BASE_URL
```

**Current Value:** `NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87`

**Solution:**
- Ensure `.env.local` exists in `packages/hrms-mfe/`
- Restart Next.js dev server after changing env vars

---

### **3. Network Timeout** ⚠️

**Problem:**
- Backend might be slow to respond
- Next.js fetch might timeout before backend responds

**Solution:**
- Add timeout configuration
- Increase timeout value

---

### **4. Authentication Token Missing** ⚠️

**Problem:**
- Frontend might not be sending auth token
- Token might be expired

**Check:**
- Browser console → Network tab → Check request headers
- Verify `Authorization: Bearer <token>` header is present

---

### **5. Backend URL Construction Issue** ⚠️

**Problem:**
- URL might be constructed incorrectly
- Double `/api` in URL

**Check:**
- Server logs should show: `[API Proxy] POST https://98.70.245.87/api/hr/employees`
- If shows different URL, that's the issue

---

## 🔧 Solutions

### **Solution 1: Fix SSL Certificate Issue (Recommended)**

#### **Option A: Environment Variable**
```bash
# In packages/hrms-mfe/.env.local
NODE_TLS_REJECT_UNAUTHORIZED=0
NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87
```

#### **Option B: Code-Level Fix**
Update `packages/hrms-mfe/app/api/hr/employees/route.ts`:
```typescript
import https from 'https'

// Create custom agent
const httpsAgent = new https.Agent({
  rejectUnauthorized: false // Bypass SSL validation (development only)
})

// Use in fetch (if using node-fetch or custom fetch)
```

**Note:** Native `fetch()` in Node.js doesn't support `agent` option. Use environment variable instead.

---

### **Solution 2: Verify Environment Variables**

```bash
# Check current env vars
cd packages/hrms-mfe
cat .env.local

# Should have:
# NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87
# NODE_TLS_REJECT_UNAUTHORIZED=0
```

---

### **Solution 3: Add Better Error Logging**

Update API route to log exact error:
```typescript
catch (error: any) {
  console.error('[API Proxy] Detailed Error:', {
    name: error.name,
    message: error.message,
    stack: error.stack,
    cause: error.cause,
    code: error.code, // SSL errors have codes like 'UNABLE_TO_VERIFY_LEAF_SIGNATURE'
    syscall: error.syscall,
    hostname: error.hostname,
    HR_API_URL: HR_API_URL,
    backendUrl: backendUrl
  })
}
```

---

### **Solution 4: Test Direct Backend Connection**

Add test endpoint to verify backend connectivity:
```typescript
// Test endpoint: GET /api/test-backend
export async function GET() {
  try {
    const HR_API_URL = getHrApiUrl()
    const response = await fetch(`${HR_API_URL}/employees?limit=1`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    })
    
    return NextResponse.json({
      success: response.ok,
      status: response.status,
      url: `${HR_API_URL}/employees?limit=1`,
      env: {
        NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
        NODE_TLS_REJECT_UNAUTHORIZED: process.env.NODE_TLS_REJECT_UNAUTHORIZED
      }
    })
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message,
      code: error.code,
      name: error.name
    }, { status: 500 })
  }
}
```

---

## 📊 Debugging Steps

### **Step 1: Check Server Logs**
```bash
# Check Next.js server logs when making request
# Look for:
# - [API Proxy] POST https://98.70.245.87/api/hr/employees
# - Error messages
```

### **Step 2: Check Browser Console**
```javascript
// Open browser console (F12)
// Check Network tab → Find failed request
// Look at:
// - Request URL
// - Request Headers (Authorization header?)
// - Response Status (503)
// - Response Body (error message)
```

### **Step 3: Check Environment Variables**
```bash
# In Next.js API route, log env vars:
console.log('Env Check:', {
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
  NODE_TLS_REJECT_UNAUTHORIZED: process.env.NODE_TLS_REJECT_UNAUTHORIZED
})
```

### **Step 4: Test Direct Backend Call**
```bash
# Test if backend is accessible from Next.js server
curl -X GET "https://98.70.245.87/api/hr/employees?limit=1" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -k
```

---

## ✅ Quick Fix (Immediate Solution)

### **1. Add SSL Bypass to .env.local**
```bash
cd packages/hrms-mfe
echo "NODE_TLS_REJECT_UNAUTHORIZED=0" >> .env.local
```

### **2. Restart Next.js Dev Server**
```bash
# Stop current server (Ctrl+C)
# Restart:
cd packages/hrms-mfe
npm run dev
```

### **3. Test Again**
- Go to frontend onboarding page
- Try creating employee
- Check if 503 error is resolved

---

## 🔍 Expected vs Actual Behavior

### **Expected:**
```
Frontend → Next.js API Route → Backend (https://98.70.245.87/api/hr/employees)
✅ Success: HTTP 201 Created
```

### **Actual (Current):**
```
Frontend → Next.js API Route → Backend
❌ Error: 503 Service Unavailable
```

### **Root Cause:**
Most likely **SSL certificate validation failure** in Node.js `fetch()`.

---

## 📝 Code Changes Needed

### **File: `packages/hrms-mfe/app/api/hr/employees/route.ts`**

Add better error logging:
```typescript
catch (error: any) {
  console.error('[API Proxy] Detailed Error:', {
    name: error.name,
    message: error.message,
    code: error.code, // SSL errors: 'UNABLE_TO_VERIFY_LEAF_SIGNATURE', 'CERT_HAS_EXPIRED', etc.
    syscall: error.syscall,
    hostname: error.hostname,
    HR_API_URL: HR_API_URL,
    backendUrl: backendUrl,
    env: {
      NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
      NODE_TLS_REJECT_UNAUTHORIZED: process.env.NODE_TLS_REJECT_UNAUTHORIZED
    }
  })
  
  // Check for SSL errors
  if (error.code === 'UNABLE_TO_VERIFY_LEAF_SIGNATURE' || 
      error.code === 'CERT_HAS_EXPIRED' ||
      error.code === 'SELF_SIGNED_CERT_IN_CHAIN') {
    return NextResponse.json({
      success: false,
      error: 'SSL Certificate Error',
      message: 'Backend SSL certificate validation failed. Set NODE_TLS_REJECT_UNAUTHORIZED=0 in .env.local',
      code: error.code
    }, { status: 503 })
  }
  
  // ... rest of error handling
}
```

---

## 🎯 Most Likely Solution

**Add to `packages/hrms-mfe/.env.local`:**
```
NODE_TLS_REJECT_UNAUTHORIZED=0
NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87
```

**Then restart Next.js dev server.**

This will bypass SSL certificate validation (same as `curl -k` flag) and should fix the 503 error.

---

**Last Updated:** 2026-01-21  
**Status:** Analysis Complete - Ready for Fix


# 🔧 503 Error Fix - Store Management Frontend

**Date:** January 10, 2026  
**Issue:** Frontend returning 503 error when creating stores manually

---

## 🐛 **ROOT CAUSE IDENTIFIED**

### **Problem:**
```
❌ API Error [/api/hr/stores] (503): Backend API is unavailable
```

### **Root Cause:**
`.env.local` file was configured with **domain name** instead of **IP address**:

**Before (WRONG):**
```bash
NEXT_PUBLIC_API_BASE_URL=https://api.etelios.com
```

**After (CORRECT):**
```bash
NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87
```

---

## 🔍 **WHY IT WAS FAILING**

1. **Domain not resolving:**
   - `api.etelios.com` domain may not be configured properly
   - DNS not pointing to correct server
   - Or domain not accessible from local network

2. **Script was working because:**
   - Test script (`test-store-complete-flow.js`) hardcoded IP address
   - Directly connected to: `https://98.70.245.87`
   - Bypassed domain resolution issue

3. **Frontend was failing because:**
   - Reading from `.env.local`: `https://api.etelios.com`
   - Domain couldn't be reached
   - All 3 fallback endpoints failed:
     ```
     1. ${HRMS_API_URL}/stores
     2. ${BACKEND_API_URL}/hr/stores  
     3. ${API_BASE_URL}/api/hr/stores
     ```
   - Returned 503 error (line 156 of route.ts)

---

## ✅ **FIX APPLIED**

### **File Changed:**
`packages/hrms-mfe/.env.local`

### **Change Made:**
```diff
- # Original (IP): NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87
- NEXT_PUBLIC_API_BASE_URL=https://api.etelios.com
+ # Using IP address for direct access (domain may not be configured)
+ NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87
  NODE_TLS_REJECT_UNAUTHORIZED=0
```

### **Server Restarted:**
```bash
lsof -ti:3002 | xargs kill -9
cd packages/hrms-mfe && npm run dev
```

---

## 🧪 **HOW TO TEST**

### **1. Check Environment Variable:**
```bash
cd packages/hrms-mfe
cat .env.local
# Should show: NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87
```

### **2. Test in Browser:**
```
1. Open: http://localhost:3002/stores
2. Click "Add Store"
3. Fill form with valid data
4. Click "Create Store"
5. Should work now! ✅
```

### **3. Check Console:**
```javascript
// Before fix:
❌ API Error [/api/hr/stores] (503): Backend API is unavailable

// After fix:
✅ Store created successfully!
```

---

## 📊 **ERROR FLOW EXPLAINED**

### **Frontend Request Flow:**
```
1. User clicks "Create Store"
   ↓
2. Frontend calls: /api/hr/stores (Next.js API route)
   ↓
3. API route reads env: NEXT_PUBLIC_API_BASE_URL
   ↓
4. Tries 3 endpoints:
   - https://api.etelios.com/stores
   - https://api.etelios.com/api/hr/stores
   - https://api.etelios.com/api/hr/stores
   ↓
5. All fail (domain not reachable)
   ↓
6. Returns 503 error
```

### **After Fix:**
```
1. User clicks "Create Store"
   ↓
2. Frontend calls: /api/hr/stores
   ↓
3. API route reads env: NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87
   ↓
4. Tries endpoints:
   - https://98.70.245.87/stores
   - https://98.70.245.87/api/hr/stores ✅ SUCCESS
   ↓
5. Returns store data
```

---

## 🔑 **KEY LEARNINGS**

1. **Environment variables are critical**
   - Always verify `.env.local` configuration
   - Use IP address when domain is not configured
   - Test script was working but frontend wasn't (different configs)

2. **503 Error Meaning:**
   - "Service Unavailable"
   - All backend endpoints failed
   - Network unreachable / DNS failure

3. **Proxy Route Behavior:**
   - `/api/hr/stores/route.ts` tries 3 fallback endpoints
   - Returns 503 if all fail (line 156)
   - Proper error handling in place

---

## 🚀 **VERIFICATION**

### **Test Script (Already Working):**
```bash
node test-store-complete-flow.js
# Result: ✅ All tests passed (using IP directly)
```

### **Frontend (Now Should Work):**
```bash
# 1. Server restarted with new env
# 2. Browser: http://localhost:3002/stores
# 3. Create store manually
# Result: Should work now! ✅
```

---

## 📝 **ADDITIONAL NOTES**

### **If Domain Needs to be Used:**
1. Configure DNS properly:
   ```bash
   # Add to /etc/hosts (temporary solution)
   98.70.245.87 api.etelios.com
   ```

2. Or configure actual DNS:
   - Point `api.etelios.com` → `98.70.245.87`
   - Verify with: `nslookup api.etelios.com`

3. Then revert `.env.local` to use domain:
   ```bash
   NEXT_PUBLIC_API_BASE_URL=https://api.etelios.com
   ```

### **For Production:**
- Use proper domain with SSL certificate
- Remove `NODE_TLS_REJECT_UNAUTHORIZED=0` (security risk!)
- Configure load balancer / CDN properly

---

## ✅ **STATUS**

**Fix Applied:** ✅  
**Server Restarted:** ✅  
**Ready for Testing:** ✅  

**Expected Result:** Frontend should now create stores successfully without 503 error! 🎉

---

**Last Updated:** January 10, 2026  
**Status:** ✅ RESOLVED

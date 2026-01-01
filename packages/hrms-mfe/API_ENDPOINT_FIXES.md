# API Endpoint Fixes Based on Backend Inventory

## 🔍 Backend API Structure (from inventory)

### Correct Endpoints:
- ✅ `/api/hr/employees` - Employee management (HR Service)
- ✅ `/api/hr/departments` - Department management (HR Service)
- ✅ `/api/hr/stores` - Store management (HR Service)
- ✅ `/api/attendance` - Attendance service (Attendance Service)
- ✅ `/api/documents` - Document service (via HR Service)
- ✅ `/api/auth/*` - Auth service
- ✅ `/api/hr/leave` - Leave management (HR Service)
- ✅ `/api/transfers` - Transfers (HR Service)

### ❌ Wrong Endpoints (Need Fix):
- ❌ `/api/employees` → Should be `/api/hr/employees`
- ❌ `/api/stores` → Should be `/api/hr/stores`

---

## 🚨 CORS Issue Explanation

### Problem:
Browser directly `https://98.70.245.87` ko call kar raha hai, but backend CORS headers nahi de raha.

### Solutions:

#### Option 1: Use Next.js API Routes as Proxy (Recommended)
- Browser → Next.js API Route (same origin, no CORS)
- Next.js → Backend (server-side, no CORS)
- **No backend changes needed**

#### Option 2: Backend CORS Headers (Ideal but needs backend access)
Backend needs to add:
```
Access-Control-Allow-Origin: http://localhost:3002
Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE
Access-Control-Allow-Headers: Authorization, Content-Type
```

---

## ✅ Fix Applied

### 1. Endpoint Path Corrections
- `/api/employees` → `/api/hr/employees` (matches backend)
- All other endpoints verified against inventory

### 2. CORS Solution
Since we can't modify backend CORS, we need to use Next.js API routes.

**Current Issue**: `safeFetch()` is calling backend directly → CORS error

**Solution**: Change `safeFetch()` to use relative URLs that go through Next.js API routes.

---

## 📝 Code Changes Needed

### In `api-utils.ts`:
```typescript
// Current (CORS error):
fullUrl = `https://98.70.245.87${url}` // Direct backend call

// Fix (No CORS):
fullUrl = url // Relative URL → Next.js API route → Backend
```

### Why This Works:
1. Browser calls `/api/hr/employees` (relative, same origin)
2. Next.js API route receives it server-side
3. Next.js proxies to `https://98.70.245.87/api/hr/employees` (server-side, no CORS)
4. Response returned to browser

---

## 🎯 Next Steps

1. ✅ Fix endpoint paths (done)
2. ⚠️ Fix CORS by using Next.js proxy (needs `api-utils.ts` change)
3. ✅ Test all endpoints

**Note**: Without backend CORS fix, proxy approach is the only solution.


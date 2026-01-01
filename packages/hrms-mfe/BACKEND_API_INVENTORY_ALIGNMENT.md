# Backend API Inventory Alignment

## ✅ Endpoint Path Fixes Applied

Based on the backend API inventory, all endpoint paths have been corrected:

### Fixed Endpoints:
- ✅ `/api/employees` → `/api/hr/employees` (matches backend)
- ✅ All other endpoints verified against inventory

### Files Updated:
1. `app/employees/onboarding/step2/page.tsx`
2. `app/transfers/page.tsx`
3. `app/roster/workforce/page.tsx`
4. `app/hr/departments/create/page.tsx`
5. `app/hr/departments/[id]/edit/page.tsx`
6. `app/compliance/assign/page.tsx`
7. `app/tasks/board/page.tsx`
8. `app/letters/page.tsx`
9. `app/incentive/create-performance/page.tsx`
10. `app/incentive/create-department/page.tsx`
11. `app/hr/org-chart/page.tsx`
12. `app/hr/employees/page.tsx`
13. `app/employees/page.tsx`

---

## 🚨 CORS Issue - Two Solutions

### Current Problem:
Browser directly `https://98.70.245.87` ko call kar raha hai → CORS error

### Solution 1: Next.js API Routes as Proxy (Recommended)

**Change `api-utils.ts`:**
```typescript
// Current (CORS error):
fullUrl = `https://98.70.245.87${url}`

// Fix (No CORS):
fullUrl = url // Relative URL → Next.js API route → Backend
```

**Flow:**
```
Browser → /api/hr/employees (Next.js, same origin)
       → Next.js server → https://98.70.245.87/api/hr/employees (no CORS)
       → Response → Browser
```

**Pros:**
- ✅ Works immediately
- ✅ No backend changes
- ✅ Already have API routes

### Solution 2: Backend CORS Headers

**Backend needs to add:**
```javascript
Access-Control-Allow-Origin: http://localhost:3002
Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE
Access-Control-Allow-Headers: Authorization, Content-Type
```

**Pros:**
- ✅ Direct calls (faster)
- ✅ Standard solution

**Cons:**
- ❌ Needs backend team
- ❌ Backend code changes

---

## 📊 Backend API Structure (from inventory)

### Auth Service (Port 3001):
- `/api/auth/*` - Authentication endpoints

### HR Service (Port 3002):
- `/api/hr/employees` - Employee management
- `/api/hr/departments` - Department management
- `/api/hr/stores` - Store management
- `/api/hr/onboarding/*` - Onboarding workflows
- `/api/hr/leave` - Leave management
- `/api/transfers` - Transfers
- `/api/hr-letter/*` - HR letters
- `/api/admin/*` - Admin operations

### Attendance Service (Port 3003):
- `/api/attendance/*` - Attendance operations
- `/api/geofencing/*` - Geofencing

### Documents (via HR Service):
- `/api/documents/*` - Document management

---

## ✅ Next Steps

1. ✅ Endpoint paths fixed (done)
2. ⚠️ CORS fix needed (choose Solution 1 or 2)
3. ✅ Test all endpoints

**Recommendation**: Use Solution 1 (Next.js proxy) for immediate fix.


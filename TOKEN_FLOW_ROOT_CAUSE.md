# TOKEN FLOW ROOT CAUSE ANALYSIS

## EXECUTIVE SUMMARY

**ROOT CAUSE IDENTIFIED**: Token is lost at 2 critical points:
1. **Refresh token flow** - Missing `credentials: 'include'` 
2. **API route forwarding** - Missing `credentials: 'include'` when forwarding to backend

**IMPACT**: Tokens don't reach microservices, causing 401 errors and false logouts.

---

## 1. TOKEN FLOW TRACE

### Current Flow:
```
Browser (apiClient)
  ↓ Authorization: Bearer <token> (✅ SET)
  ↓ withCredentials: true (✅ SET)
  ↓
Next.js API Route (/api/hr/departments)
  ↓ getAuthHeader(request) (✅ READS HEADER)
  ↓ createFetchOptions(request) (✅ FORWARDS HEADER)
  ↓ fetch(backendUrl, { headers: { Authorization } }) (❌ MISSING credentials: 'include')
  ↓
Backend Microservice
  ❌ NO TOKEN RECEIVED (if cookies required)
```

### Problem:
- API routes forward `Authorization` header ✅
- BUT: Missing `credentials: 'include'` when forwarding to backend
- Backend may require cookies for CORS/authentication
- Result: Token in header but cookies not sent → 401

---

## 2. ROOT CAUSES

### ROOT CAUSE #1: Refresh Token Missing Credentials

**File**: `packages/shared/src/lib/api-client.ts:42-48`
**Issue**: `refreshToken()` function doesn't include `credentials: 'include'`

```typescript
// CURRENT (WRONG):
const response = await fetch(refreshEndpoint, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ refreshToken: refreshTokenValue }),
  // ❌ MISSING: credentials: 'include'
})
```

**Impact**: Refresh token requests don't send cookies, causing refresh to fail.

---

### ROOT CAUSE #2: API Route Forwarding Missing Credentials

**File**: `packages/hrms-mfe/lib/api-route-helpers.ts:80-99`
**Issue**: `createFetchOptions()` doesn't include `credentials: 'include'`

```typescript
// CURRENT (WRONG):
export function createFetchOptions(request: NextRequest, options: RequestInit = {}): RequestInit {
  const authHeader = getAuthHeader(request)
  return {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(authHeader ? { 'Authorization': authHeader } : {}),
      ...options.headers,
    },
    signal: AbortSignal.timeout(30000),
    // ❌ MISSING: credentials: 'include'
  }
}
```

**Impact**: When API routes forward requests to backend, cookies are not sent, causing 401 errors.

---

## 3. VERIFICATION

### Checked:
- ✅ `apiClient` sets `Authorization` header correctly
- ✅ `apiClient` sets `withCredentials: true` correctly
- ✅ API routes read `Authorization` header correctly
- ✅ API routes forward `Authorization` header correctly
- ❌ API routes DON'T forward `credentials: 'include'`
- ❌ Refresh token doesn't include `credentials: 'include'`

---

## 4. FIXES REQUIRED

### Fix #1: Add credentials to refresh token
### Fix #2: Add credentials to createFetchOptions

---

## 5. EXPECTED BEHAVIOR AFTER FIX

```
Browser (apiClient)
  ↓ Authorization: Bearer <token> ✅
  ↓ withCredentials: true ✅
  ↓
Next.js API Route
  ↓ getAuthHeader(request) ✅
  ↓ createFetchOptions(request) ✅
  ↓ credentials: 'include' ✅ (NEW)
  ↓
Backend Microservice
  ✅ Authorization header received
  ✅ Cookies received (if required)
  ✅ Request authenticated
```

---

## STATUS: READY TO FIX


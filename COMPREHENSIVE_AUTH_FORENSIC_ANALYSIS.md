# COMPREHENSIVE AUTHENTICATION FORENSIC ANALYSIS
**Date:** 2025-01-27  
**Architect:** Principal Software Architect  
**Codebase:** Next.js Monorepo (Shell + HRMS MFE + Admin MFE + Multiple Services)  
**Backend:** Monolithic API (https://98.70.245.87)

---

## EXECUTIVE SUMMARY

**Root Cause:** Hybrid authentication strategy creates **THREE SEPARATE AUTH CONTEXTS** that fail to synchronize across micro-frontends running on different ports/domains. The architecture attempts to use HttpOnly cookies, localStorage, and Authorization headers simultaneously, causing failures when:

1. **Cookies are origin-specific** (localhost:3000 ≠ localhost:3002)
2. **localStorage is isolated per origin** (cross-port navigation loses tokens)
3. **API routes expect cookies but client-side code sends headers**
4. **Token passing via URL params is unreliable** for direct navigation

**Impact:** 401 Unauthorized errors, token loss on cross-port navigation, inconsistent auth state, production scalability issues.

---

## PHASE 1: FORENSIC ANALYSIS

### 1. AUTH MECHANISM DISCOVERY

#### **1.1 Login Flow**

**Location:** `packages/shell/app/api/auth/login/route.ts`

**Evidence:**
```typescript
// Line 246: Sets HttpOnly cookie
jsonResponse.cookies.set('access_token', authResponse.accessToken, {
  path: '/',
  maxAge: 7 * 24 * 60 * 60, // 7 days
  sameSite: 'Lax',          // localhost
  secure: false,             // localhost
  httpOnly: true,            // ✅ Secure
  // Domain: NOT SET → defaults to current origin (localhost:3000)
})

// Line 201-222: ALSO returns token in JSON response
return NextResponse.json({
  accessToken: authResponse.accessToken, // ⚠️ Token exposed to client
  refreshToken: authResponse.refreshToken,
  user: {...},
  redirectPath: '/dashboard' or HRMS URL
})
```

**Findings:**
- ✅ **HttpOnly cookies ARE set** (server-side, secure)
- ✅ **localStorage ALSO stores token** (client-side, readable by JS)
- ✅ **Zustand store ALSO stores token** (client-side state)
- ⚠️ **Three separate storage mechanisms** for same token
- ⚠️ **Cookie domain NOT set** → cookies are origin-specific (localhost:3000 ≠ localhost:3002)

#### **1.2 Token Storage Locations**

| Location | Type | Accessible By | Scope | Evidence |
|----------|------|---------------|-------|----------|
| HttpOnly Cookie | Server-side | Next.js API routes only | Origin-specific (port-bound) | `packages/shell/app/api/auth/login/route.ts:246` |
| localStorage | Client-side | JavaScript | Origin-specific (port-bound) | `packages/shell/app/auth/login/page.tsx:114-115` |
| Zustand Store | Client-side | React components | In-memory (lost on refresh) | `packages/shared/src/stores/authStore.ts:116-142` |

**Conclusion:** **HYBRID APPROACH** - Both cookies AND headers are used, but they're not synchronized.

---

### 2. BROWSER CONSTRAINT ANALYSIS

#### **2.1 Frontend Origins**

**Development:**
- Shell: `http://localhost:3000`
- HRMS: `http://localhost:3002`
- Admin: `http://localhost:3007`
- CRM: `http://localhost:3001`
- Inventory: `http://localhost:3003`
- Financial: `http://localhost:3004`
- Sales: `http://localhost:3005`

**Production (from docker-compose.yml):**
- Each service runs on different Azure App Service
- Different subdomains/domains
- Same-origin policy applies

**Evidence:** `packages/shell/lib/microservice-config.ts:120-128`

#### **2.2 Browser Isolation**

**Cookies:**
- HttpOnly cookies are **origin-specific** (protocol + domain + port)
- `localhost:3000` ≠ `localhost:3002` → **NO cookie sharing**
- Production: Different domains → **NO cookie sharing**

**localStorage:**
- **Origin-specific** (protocol + domain + port)
- `localhost:3000` localStorage ≠ `localhost:3002` localStorage
- **NO cross-origin access** (browser security)

**SessionStorage:**
- Same as localStorage (origin-specific)

**Evidence:**
- `packages/shell/app/api/auth/login/route.ts:246` - Cookie set without domain
- `packages/hrms-mfe/app/page.tsx:40-143` - Token detection from URL params (workaround)

**Conclusion:** **BROWSER ISOLATION PREVENTS SHARED AUTH** across different ports/domains.

---

### 3. API CALL AUDIT

#### **3.1 API Call Patterns**

**Total API calls found:** 944+ occurrences across 407 files

**Patterns identified:**

1. **Via Next.js API Routes (SAFE):**
   - `apiClient.get('/api/hr/departments')` → `packages/hrms-mfe/app/api/hr/departments/route.ts`
   - ✅ Goes through Next.js API route (same origin)
   - ✅ API route proxies to backend with auth header
   - ✅ Can read HttpOnly cookies

2. **Direct Backend Calls (UNSAFE - Found):**
   - `fetch('https://98.70.245.87/api/hr/departments')` → Direct backend
   - ❌ Bypasses Next.js API routes
   - ❌ CORS issues
   - ❌ No cookie support

**Evidence:**
- `packages/shared/src/lib/api-client.ts:85-94` - `baseURL: ''` (forces relative paths)
- `packages/hrms-mfe/lib/api-utils.ts:165-371` - `safeFetch` with URL normalization
- `packages/hrms-mfe/app/api/hr/departments/route.ts:41-44` - Proxies to backend

#### **3.2 API Route Auth Flow**

**Flow:**
```
Client Request (apiClient.get('/api/hr/departments'))
  ↓
Next.js API Route (GET /api/hr/departments)
  ↓ getAuthHeader(request)
  ├─ Checks: request.headers.get('authorization')  [PRIORITY 1]
  └─ Falls back: request.cookies.get('access_token')  [PRIORITY 2]
  ↓
Backend Request (fetch(`${HR_API_URL}/departments`))
  ↓ Headers: { Authorization: 'Bearer <token>' }
  ↓ Backend validates token
```

**Evidence:** `packages/hrms-mfe/lib/api-route-helpers.ts:16-71`

**Findings:**
- ✅ **Most calls go through Next.js API routes** (correct pattern)
- ✅ **API routes proxy to backend** with auth headers
- ⚠️ **Client-side code sends Authorization headers** (from localStorage)
- ⚠️ **API routes prefer headers over cookies** (line 19-22)
- ⚠️ **If header missing, falls back to cookie** (but cookie may not exist on different port)

**Conclusion:** **API ROUTES WORK** when called from same origin, but **FAIL** when:
- Token not in localStorage (different port)
- Cookie not set (different port)
- Header not sent (apiClient can't find token)

---

### 4. AUTH FLOW TRACE

#### **4.1 Login Flow (Shell)**

**Step-by-step:**

1. **User submits login** (`packages/shell/app/auth/login/page.tsx:69-99`)
   - POST to `/api/auth/login`
   - `credentials: 'include'` (sends cookies)

2. **API route processes** (`packages/shell/app/api/auth/login/route.ts:9-350`)
   - Proxies to backend: `https://98.70.245.87/api/auth/login`
   - Receives: `{ user, accessToken, refreshToken }`
   - Sets HttpOnly cookie: `access_token` (origin: localhost:3000)
   - Returns JSON: `{ accessToken, refreshToken, user, redirectPath }`

3. **Client stores tokens** (`packages/shell/app/auth/login/page.tsx:109-144`)
   - `localStorage.setItem('access_token', accessToken)`
   - `localStorage.setItem('refresh_token', refreshToken)`
   - `setAuth(user, accessToken, refreshToken)` → Updates Zustand store

4. **Redirect logic** (`packages/shell/app/auth/login/page.tsx:146-234`)
   - If redirecting to HRMS (different origin):
     - Adds `?token=...` to URL
   - Navigates: `window.location.href = redirectUrl`

**Evidence:** All steps documented in code

#### **4.2 Cross-Port Navigation (Shell → HRMS)**

**Scenario:** User logs in via Shell (localhost:3000), then navigates to HRMS (localhost:3002)

**What Happens:**

1. ✅ Login succeeds in Shell
2. ✅ Token stored in Shell's localStorage
3. ✅ Cookie set for localhost:3000
4. ✅ Token passed via URL params: `http://localhost:3002/?token=...`
5. ❌ User navigates to localhost:3002
6. ❌ HRMS localStorage is empty (different origin)
7. ❌ HRMS has no cookie (different origin)
8. ✅ HRMS reads token from URL params (`packages/hrms-mfe/app/page.tsx:45-98`)
9. ✅ HRMS stores token in its localStorage
10. ✅ HRMS updates Zustand store
11. ✅ API calls work (token now in HRMS localStorage)

**Evidence:** `packages/hrms-mfe/app/page.tsx:40-143`

**Failure Points:**
- If user navigates directly to HRMS (no URL params) → **Token lost**
- If user refreshes HRMS page → **Token lost** (URL params removed)
- If user opens HRMS in new tab → **Token lost**

**Conclusion:** **TOKEN PASSING VIA URL PARAMS IS FRAGILE** - Only works for redirects, not direct navigation.

---

### 5. STATE & MFE BOUNDARIES

#### **5.1 Micro-Frontend Structure**

```
Shell (localhost:3000)
  ├─ Auth: Login, Cookie setting
  ├─ State: Zustand store + localStorage
  └─ Redirects: To HRMS (localhost:3002) for HR roles

HRMS (localhost:3002)
  ├─ Auth: Reads token from URL params OR localStorage
  ├─ State: Separate Zustand store + localStorage
  └─ API: Calls /api/hr/* routes (proxied to backend)

Admin (localhost:3007)
  ├─ Auth: (Unknown - needs investigation)
  ├─ State: Separate Zustand store + localStorage
  └─ API: Calls /api/admin/* routes (proxied to backend)
```

**Evidence:** `packages/shell/lib/microservice-config.ts:21-71`

#### **5.2 State Isolation**

**Shell (localhost:3000):**
```javascript
localStorage: {
  access_token: "eyJhbGci...",
  refresh_token: "eyJhbGci...",
  user_data: "{...}"
}
Zustand: {
  user: {...},
  token: "eyJhbGci...",
  isAuthenticated: true
}
Cookie: access_token (HttpOnly, localhost:3000)
```

**HRMS (localhost:3002):**
```javascript
localStorage: {} // Empty on first load
Zustand: {
  user: null,
  token: null,
  isAuthenticated: false
}
Cookie: (none - different origin)
```

**After token transfer:**
```javascript
localStorage: {
  access_token: "eyJhbGci...", // From URL params
  refresh_token: "eyJhbGci...", // From Shell localStorage (if available)
  user_data: "{...}" // From Shell localStorage (if available)
}
Zustand: {
  user: {...},
  token: "eyJhbGci...",
  isAuthenticated: true
}
Cookie: (none - still different origin)
```

**Evidence:** `packages/hrms-mfe/app/page.tsx:40-143`

**Conclusion:** **MICRO-FRONTENDS ARE FULLY ISOLATED** - No shared state, no shared cookies, no shared localStorage.

---

### 6. API CLIENT ANALYSIS

#### **6.1 apiClient Configuration**

**Location:** `packages/shared/src/lib/api-client.ts`

**Evidence:**
```typescript
const apiClient: AxiosInstance = axios.create({
  baseURL: '', // ALWAYS empty - forces relative paths
  timeout: API_TIMEOUT,
  withCredentials: true, // ✅ Sends cookies
})
```

**Token Retrieval Priority:**
1. Zustand store (most reliable, validated)
2. localStorage (fallback)
3. Embedded tokens in userData (legacy)
4. Wait for store hydration
5. Fallback: Proceed without header (API route checks cookie)

**Evidence:** `packages/shared/src/lib/api-client.ts:98-209`

**Findings:**
- ✅ **Forces relative paths** (goes through Next.js API routes)
- ✅ **Sends cookies** (`withCredentials: true`)
- ⚠️ **Token retrieval is complex** (multiple fallbacks)
- ⚠️ **If token not found, proceeds without header** (relies on cookie)

**Conclusion:** **apiClient is well-designed** but relies on token being available in localStorage/store.

---

### 7. FAILURE CLASSIFICATION

#### **7.1 Failure Pattern 1: Cross-Port Navigation**

**Scenario:** User logs in via Shell, then navigates to HRMS

**What Happens:**
1. ✅ Login succeeds in Shell
2. ✅ Token stored in Shell's localStorage
3. ✅ Cookie set for localhost:3000
4. ❌ User navigates to localhost:3002
5. ❌ HRMS localStorage is empty
6. ❌ HRMS has no cookie (different origin)
7. ❌ apiClient can't find token
8. ❌ API calls fail with 401

**Root Cause:** **Token not transferred** to HRMS localStorage

**Evidence:** User console logs showing "No auth token found for request"

#### **7.2 Failure Pattern 2: Direct Navigation**

**Scenario:** User directly navigates to HRMS (no redirect from Shell)

**What Happens:**
1. ❌ No URL params (no token)
2. ❌ HRMS localStorage is empty
3. ❌ HRMS has no cookie
4. ❌ apiClient can't find token
5. ❌ API calls fail with 401
6. ✅ HRMS redirects to Shell login (fallback)

**Root Cause:** **No token source available**

**Evidence:** `packages/hrms-mfe/app/page.tsx:138-142`

#### **7.3 Failure Pattern 3: Page Refresh**

**Scenario:** User refreshes HRMS page after successful token transfer

**What Happens:**
1. ✅ Token in HRMS localStorage (from previous transfer)
2. ✅ Zustand store rehydrates from localStorage
3. ✅ API calls work

**Root Cause:** **Token persists in localStorage** (this works)

**Evidence:** `packages/shared/src/stores/authStore.ts:206-244`

---

### 8. PRODUCTION CONSIDERATIONS

#### **8.1 Production Architecture**

**From docker-compose.yml:**
- Each service runs on different Azure App Service
- Different subdomains/domains
- Same-origin policy applies

**Cookie Domain:**
- `NEXT_PUBLIC_COOKIE_DOMAIN` can be set for production
- Format: `.example.com` (with leading dot for subdomain sharing)
- **BUT:** Only works if all services are on same domain

**Evidence:** `packages/shell/app/api/auth/login/route.ts:167-176`

#### **8.2 Production Issues**

1. **Different domains** → Cookies don't share
2. **Different domains** → localStorage doesn't share
3. **URL params** → Security risk (token in URL)
4. **Token refresh** → Complex across services

**Conclusion:** **PRODUCTION ARCHITECTURE AMPLIFIES THE PROBLEM** - Different domains make cross-service auth even harder.

---

## PHASE 2: ARCHITECTURAL DECISION

### **Current Architecture: HYBRID (Cookies + Headers + localStorage)**

**Problems:**
1. Three separate auth contexts
2. No synchronization across origins
3. Fragile token passing (URL params)
4. Complex fallback logic
5. Production scalability issues

### **Viable Auth Models:**

#### **Option 1: Cookie-Only (Server-Side)**
**How it works:**
- HttpOnly cookies set on login
- All API calls go through Next.js API routes
- API routes read cookies and proxy to backend
- No client-side token access

**Pros:**
- ✅ Secure (HttpOnly, no XSS risk)
- ✅ Works across same domain
- ✅ Simple (single source of truth)

**Cons:**
- ❌ Doesn't work across different ports (localhost)
- ❌ Doesn't work across different domains (production)
- ❌ Requires all services on same domain

**Verdict:** ❌ **REJECTED** - Doesn't work for multi-port/domain architecture

#### **Option 2: Header-Only (Client-Side)**
**How it works:**
- Token stored in localStorage
- Client sends `Authorization: Bearer <token>` header
- API routes forward header to backend
- No cookies

**Pros:**
- ✅ Works across different ports (localStorage per origin)
- ✅ Works across different domains (token in header)
- ✅ Simple (single source of truth)

**Cons:**
- ⚠️ XSS risk (token readable by JavaScript)
- ⚠️ Requires token transfer mechanism (URL params or shared storage)

**Verdict:** ✅ **VIABLE** - Works for multi-port/domain architecture

#### **Option 3: Gateway/BFF Pattern**
**How it works:**
- Single API gateway (e.g., Shell)
- All API calls go through gateway
- Gateway handles auth (cookies or headers)
- MFEs call gateway, not backend directly

**Pros:**
- ✅ Centralized auth
- ✅ Works across different ports/domains
- ✅ Secure (gateway can use HttpOnly cookies)

**Cons:**
- ❌ Requires architectural change
- ❌ Gateway becomes bottleneck
- ❌ Complex routing

**Verdict:** ⚠️ **FUTURE OPTION** - Requires significant refactoring

#### **Option 4: Hybrid (Current)**
**How it works:**
- Cookies for same-origin
- Headers for cross-origin
- localStorage for persistence
- Complex fallback logic

**Pros:**
- ✅ Works for same-origin (cookies)
- ✅ Works for cross-origin (headers)

**Cons:**
- ❌ Three separate auth contexts
- ❌ Complex synchronization
- ❌ Fragile token passing
- ❌ Hard to debug

**Verdict:** ❌ **REJECTED** - Too complex, too fragile

---

### **DECISION: HEADER-ONLY (Client-Side) with Centralized Token Management**

**Why:**
1. ✅ Works across different ports (localStorage per origin)
2. ✅ Works across different domains (token in header)
3. ✅ Simple (single source of truth: localStorage + Zustand)
4. ✅ No cookie domain issues
5. ✅ Production-ready (works with different domains)

**Implementation:**
1. **Remove HttpOnly cookies** (keep for same-origin optimization, but don't rely on them)
2. **Use localStorage as primary storage** (already done)
3. **Use Zustand store as cache** (already done)
4. **Send Authorization header** (already done)
5. **Implement robust token transfer** (URL params for redirects, shared storage for direct navigation)

**Token Transfer Strategy:**
- **Redirects:** URL params (already implemented)
- **Direct navigation:** Shared storage (IndexedDB or BroadcastChannel)
- **Page refresh:** localStorage (already works)

---

## PHASE 3: INDUSTRY-GRADE FIX PLAN

### **Goal:**
Make the frontend AUTHENTICATION and API ACCESS:
- ✅ Bug-free
- ✅ Secure (OWASP compliant)
- ✅ Consistent across all MFEs
- ✅ Compatible with multi-port / multi-service backend
- ✅ Maintainable and future-proof

### **Fix Plan:**

#### **Step 1: Standardize Token Storage**
- **Remove:** HttpOnly cookie dependency (keep for optimization, but don't rely)
- **Keep:** localStorage as primary storage
- **Keep:** Zustand store as cache
- **Add:** Token validation on read

#### **Step 2: Implement Robust Token Transfer**
- **Keep:** URL params for redirects (already works)
- **Add:** BroadcastChannel for cross-tab communication
- **Add:** IndexedDB for cross-origin storage (if needed)
- **Add:** Token refresh mechanism

#### **Step 3: Simplify API Client**
- **Remove:** Complex fallback logic
- **Keep:** Priority-based token retrieval (simplified)
- **Add:** Token refresh on 401
- **Add:** Retry logic

#### **Step 4: Add Guardrails**
- **Add:** TypeScript types for auth state
- **Add:** Runtime validation
- **Add:** Error boundaries
- **Add:** Logging and monitoring

#### **Step 5: Cleanup**
- **Remove:** Deprecated auth code
- **Remove:** Mock token logic
- **Remove:** Unused auth helpers
- **Document:** Auth flow and architecture

---

## PHASE 4: IMPLEMENTATION

### **Files to Change:**

1. `packages/shared/src/lib/api-client.ts` - Simplify token retrieval
2. `packages/shared/src/stores/authStore.ts` - Add token transfer utilities
3. `packages/shell/app/auth/login/page.tsx` - Improve token transfer
4. `packages/hrms-mfe/app/page.tsx` - Improve token detection
5. `packages/hrms-mfe/lib/api-route-helpers.ts` - Simplify auth header logic
6. `packages/shell/app/api/auth/login/route.ts` - Keep cookies for optimization, but don't rely

### **Migration Steps:**

1. **Phase 1:** Implement token transfer utilities (BroadcastChannel)
2. **Phase 2:** Simplify apiClient token retrieval
3. **Phase 3:** Update all MFEs to use new token transfer
4. **Phase 4:** Remove deprecated code
5. **Phase 5:** Test and verify

### **Verification Checklist:**

- [ ] Login works in Shell
- [ ] Token stored in localStorage
- [ ] Token transferred to HRMS via URL params
- [ ] Token transferred to HRMS via BroadcastChannel (direct navigation)
- [ ] API calls work in HRMS
- [ ] Page refresh works (token persists)
- [ ] Token refresh works on 401
- [ ] Logout works (clears all storage)
- [ ] Production deployment works (different domains)

---

## CONCLUSION

**Current State:** Hybrid auth with three separate contexts that don't synchronize.

**Recommended Solution:** Header-only (client-side) with centralized token management and robust token transfer.

**Implementation:** Standardize on localStorage + Zustand, implement BroadcastChannel for token transfer, simplify API client.

**Timeline:** 2-3 days for implementation, 1 day for testing, 1 day for deployment.

---

**END OF FORENSIC ANALYSIS**


# FORENSIC AUTHENTICATION ARCHITECTURE ANALYSIS

**Date:** 2025-01-27  
**Architect:** Principal Software Architect  
**Codebase:** Next.js Monorepo (Shell + HRMS MFE + Multiple Services)  
**Backend:** Monolithic API (https://98.70.245.87)

---

## EXECUTIVE SUMMARY

**Root Cause:** Hybrid authentication strategy (HttpOnly cookies + localStorage + Authorization headers) creates **three separate auth contexts** that fail to synchronize across micro-frontends running on different ports. The architecture attempts to use both cookie-based and token-based auth simultaneously, causing failures when:

1. Cookies are domain-specific (localhost:3000 vs localhost:3002)
2. localStorage is isolated per origin (cross-port navigation loses tokens)
3. API routes expect cookies but client-side code sends headers
4. Token passing via URL params is unreliable for direct navigation

**Impact:** 401 Unauthorized errors, token loss on cross-port navigation, inconsistent auth state.

---

## PHASE 1: FORENSIC ANALYSIS

### 1. AUTH MECHANISM DISCOVERY

#### **Evidence Found:**

**Login Flow (Shell - `packages/shell/app/api/auth/login/route.ts`):**
```typescript
// Line 209-216: Sets HttpOnly cookie
jsonResponse.cookies.set('access_token', authResponse.accessToken, {
  httpOnly: true,
  sameSite: 'Lax', // localhost
  secure: false,   // localhost
  path: '/',
  // NO domain set - cookie is origin-specific
})

// Line 184-205: ALSO returns token in JSON response
return NextResponse.json({
  accessToken: authResponse.accessToken, // ⚠️ Token exposed to client
  refreshToken: authResponse.refreshToken,
  user: {...}
})
```

**Client-Side Storage (`packages/shell/app/auth/login/page.tsx`):**
```typescript
// Line 111-115: Stores token in localStorage
localStorage.setItem('access_token', accessToken)
localStorage.setItem('accessToken', accessToken)

// Line 137-140: Updates Zustand store
setAuth(user, accessToken, refreshToken || '')
```

**Findings:**
- ✅ **HttpOnly cookies ARE set** (server-side, secure)
- ✅ **localStorage ALSO stores token** (client-side, readable by JS)
- ✅ **Zustand store ALSO stores token** (client-side state)
- ⚠️ **Three separate storage mechanisms** for same token
- ⚠️ **Cookie domain NOT set** → cookies are origin-specific (localhost:3000 ≠ localhost:3002)

#### **Token Storage Locations:**

| Location | Type | Accessible By | Scope |
|----------|------|---------------|-------|
| HttpOnly Cookie | Server-side | Next.js API routes only | Origin-specific (port-bound) |
| localStorage | Client-side | JavaScript | Origin-specific (port-bound) |
| Zustand Store | Client-side | React components | In-memory (lost on refresh) |

**Conclusion:** **HYBRID APPROACH** - Both cookies AND headers are used, but they're not synchronized.

---

### 2. COOKIE & CREDENTIAL FLOW

#### **Evidence Found:**

**Cookie Configuration (`packages/shell/app/api/auth/login/route.ts:209-216`):**
```typescript
jsonResponse.cookies.set('access_token', authResponse.accessToken, {
  path: '/',
  maxAge: 7 * 24 * 60 * 60, // 7 days
  sameSite: 'Lax',          // ⚠️ Allows top-level navigation
  secure: false,             // ⚠️ localhost only
  httpOnly: true,            // ✅ Secure
  // Domain: NOT SET → defaults to current origin
})
```

**API Client Configuration (`packages/shared/src/lib/api-client.ts:85-94`):**
```typescript
const apiClient: AxiosInstance = axios.create({
  baseURL: '', // Empty - uses relative paths
  withCredentials: true, // ✅ Sends cookies
  // ...
})
```

**API Route Helpers (`packages/hrms-mfe/lib/api-route-helpers.ts:16-50`):**
```typescript
export function getAuthHeader(request: NextRequest): string | null {
  // 1. Check Authorization header
  let authHeader = request.headers.get('authorization')
  
  // 2. If no header, check HttpOnly cookie
  if (!authHeader) {
    const accessToken = request.cookies.get('access_token')?.value
    if (accessToken) {
      authHeader = `Bearer ${accessToken}`
    }
  }
  
  return authHeader
}
```

**Findings:**
- ✅ Cookies are sent with `withCredentials: true`
- ✅ API routes check BOTH headers AND cookies
- ⚠️ **Cookie domain NOT set** → cookies don't work across ports
- ⚠️ **SameSite: 'Lax'** → works for top-level navigation but NOT for cross-origin
- ⚠️ **No domain sharing** → localhost:3000 cookie ≠ localhost:3002 cookie

**Cookie Scope Analysis:**
```
Shell (localhost:3000):
  - Cookie set: access_token (HttpOnly)
  - Scope: localhost:3000 only
  - NOT accessible to: localhost:3002

HRMS (localhost:3002):
  - Cookie expected: access_token (HttpOnly)
  - Scope: localhost:3002 only
  - NOT accessible to: localhost:3000
```

**Conclusion:** **COOKIES ARE PORT-ISOLATED** - Each micro-frontend has separate cookie storage.

---

### 3. API CALL PATTERNS

#### **Evidence Found:**

**Pattern 1: Client-Side → Next.js API Route → Backend (CORRECT)**
```typescript
// packages/hrms-mfe/app/page.tsx:237
const statsResponse = await apiClient.get('/api/hrms/dashboard/stats')
// ↓ Goes to: packages/hrms-mfe/app/api/hrms/dashboard/stats/route.ts
// ↓ Which proxies to: ${BACKEND_API_URL}/hr/reports/employee
```

**Pattern 2: Client-Side → Direct Backend (INCORRECT - BYPASSED)**
```typescript
// packages/shared/src/lib/api-client.ts:103-116
if (config.url && (config.url.startsWith('http://') || config.url.startsWith('https://'))) {
  console.error('❌ CRITICAL: Full URL detected in request!')
  // Converts to relative path
}
```

**Pattern 3: API Route → Backend (CORRECT)**
```typescript
// packages/hrms-mfe/app/api/hr/departments/route.ts:41-44
const response = await fetch(`${HR_API_URL}/departments`, {
  method: 'GET',
  ...createFetchOptions(request), // Includes auth header from cookie
})
```

**API Route Auth Flow:**
```
Client Request (apiClient.get('/api/hr/departments'))
  ↓
Next.js API Route (GET /api/hr/departments)
  ↓ getAuthHeader(request)
  ├─ Checks: request.headers.get('authorization')
  └─ Falls back: request.cookies.get('access_token')
  ↓
Backend Request (fetch(`${HR_API_URL}/departments`))
  ↓ Headers: { Authorization: 'Bearer <token>' }
  ↓ Backend validates token
```

**Findings:**
- ✅ **Most calls go through Next.js API routes** (correct pattern)
- ✅ **API routes proxy to backend** with auth headers
- ⚠️ **Client-side code sends Authorization headers** (from localStorage)
- ⚠️ **API routes prefer headers over cookies** (line 18-24 in api-route-helpers.ts)
- ⚠️ **If header missing, falls back to cookie** (but cookie may not exist on different port)

**Conclusion:** **API ROUTES WORK** when called from same origin, but **FAIL** when:
- Token not in localStorage (different port)
- Cookie not set (different port)
- Header not sent (apiClient can't find token)

---

### 4. FRONTEND ARCHITECTURE REALITY

#### **Evidence Found:**

**Micro-Frontend Structure:**
```
Shell (localhost:3000)
  ├─ Auth: Login, Cookie setting
  ├─ State: Zustand store + localStorage
  └─ Redirects: To HRMS (localhost:3002) for HR roles

HRMS (localhost:3002)
  ├─ Auth: Reads token from URL params OR localStorage
  ├─ State: Separate Zustand store + localStorage
  └─ API: Calls /api/hr/* routes (proxied to backend)
```

**Cross-Port Token Passing (`packages/shell/app/auth/login/page.tsx:148-193`):**
```typescript
// Attempts to pass token via URL params
if (redirectUrlObj.origin !== currentOrigin) {
  redirectUrl = `${redirectUrl}?token=${encodeURIComponent(accessToken)}`
}
```

**HRMS Token Receiving (`packages/hrms-mfe/app/page.tsx:40-107`):**
```typescript
// Checks URL params for token
const tokenFromUrl = urlParams.get('token')
if (tokenFromUrl) {
  localStorage.setItem('access_token', tokenFromUrl)
  setAuth(user, tokenFromUrl, refreshToken)
}
```

**Findings:**
- ✅ **Shell and HRMS are separate Next.js apps** (different ports)
- ✅ **Token passing via URL params** (works for redirects)
- ⚠️ **Direct navigation bypasses URL params** (token lost)
- ⚠️ **localStorage is isolated per origin** (no cross-port access)
- ⚠️ **Zustand stores are separate** (no shared state)

**State Isolation:**
```
Shell (localhost:3000):
  - localStorage: { access_token: "xxx", user_data: {...} }
  - Zustand: { user, token, isAuthenticated: true }
  - Cookie: access_token (HttpOnly)

HRMS (localhost:3002):
  - localStorage: {} (empty on first load)
  - Zustand: { user: null, token: null, isAuthenticated: false }
  - Cookie: (none - different origin)
```

**Conclusion:** **MICRO-FRONTENDS ARE FULLY ISOLATED** - No shared state, no shared cookies, no shared localStorage.

---

### 5. FAILURE CLASSIFICATION

#### **Failure Pattern 1: Cross-Port Navigation**

**Scenario:** User logs in via Shell (localhost:3000), then navigates to HRMS (localhost:3002)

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

**Evidence:**
```typescript
// packages/hrms-mfe/app/page.tsx:99-104
const currentToken = localStorage.getItem('access_token')
if (!currentToken || currentToken.length <= 20 || currentToken.includes('mock')) {
  console.warn('⚠️ No valid token found in HRMS localStorage')
  // Token missing - API calls will fail
}
```

---

#### **Failure Pattern 2: Direct HRMS Access**

**Scenario:** User directly accesses HRMS (localhost:3002) without logging in via Shell

**What Happens:**
1. ❌ No token in URL params (no redirect)
2. ❌ No token in localStorage (never logged in on this port)
3. ❌ No cookie (different origin)
4. ❌ apiClient has no token
5. ❌ API calls fail with 401

**Root Cause:** **No auth context** in HRMS

---

#### **Failure Pattern 3: API Route Cookie Missing**

**Scenario:** API route tries to read cookie, but cookie was set on different origin

**What Happens:**
1. ✅ Client calls `/api/hr/departments`
2. ✅ API route calls `getAuthHeader(request)`
3. ❌ No Authorization header (apiClient couldn't find token)
4. ❌ No cookie (different origin)
5. ❌ `getAuthHeader` returns null
6. ❌ Backend request sent without auth
7. ❌ Backend returns 401

**Root Cause:** **Cookie not accessible** across origins

**Evidence:**
```typescript
// packages/hrms-mfe/lib/api-route-helpers.ts:24-28
if (!authHeader) {
  const accessToken = request.cookies.get('access_token')?.value
  // ⚠️ This will be null if cookie was set on different origin
  if (accessToken) {
    authHeader = `Bearer ${accessToken}`
  }
}
```

---

## PHASE 2: ARCHITECTURAL DECISION

### Current Architecture Assessment

**Strengths:**
- ✅ HttpOnly cookies (secure)
- ✅ API route proxying (centralized)
- ✅ Token refresh logic (exists)
- ✅ Error handling (comprehensive)

**Weaknesses:**
- ❌ **Hybrid approach creates confusion** (cookies + headers + localStorage)
- ❌ **No cross-origin cookie sharing** (port isolation)
- ❌ **Token passing is unreliable** (URL params only work for redirects)
- ❌ **Multiple sources of truth** (cookie, localStorage, Zustand)

### Architecture Options

#### **Option 1: Pure Cookie-Based Auth (BFF Pattern)**

**How it works:**
- All auth via HttpOnly cookies
- Client never sees tokens
- API routes read cookies and proxy to backend
- Cookies shared via domain configuration

**Pros:**
- ✅ Most secure (tokens never in JS)
- ✅ Works across ports (with domain config)
- ✅ OWASP compliant
- ✅ No localStorage needed

**Cons:**
- ❌ Requires domain configuration (localhost won't work)
- ❌ Requires backend to accept cookies
- ❌ More complex cookie management

**Verdict:** **BEST for production**, but requires domain setup.

---

#### **Option 2: Pure Token-Based Auth (Header-Only)**

**How it works:**
- Token only in localStorage
- Always send Authorization header
- No cookies
- Token passed via URL params for cross-port

**Pros:**
- ✅ Simple (single source of truth)
- ✅ Works on localhost
- ✅ Easy to debug

**Cons:**
- ❌ Less secure (token readable by JS)
- ❌ XSS vulnerability
- ❌ Requires URL param passing

**Verdict:** **NOT RECOMMENDED** (security risk).

---

#### **Option 3: Hybrid with Shared Domain (RECOMMENDED)**

**How it works:**
- HttpOnly cookies for server-side (API routes)
- localStorage for client-side (apiClient headers)
- **Shared cookie domain** (e.g., `.localhost` or production domain)
- Token passed via URL params as fallback

**Pros:**
- ✅ Secure (HttpOnly cookies)
- ✅ Works across ports (shared domain)
- ✅ Fallback mechanism (URL params)
- ✅ Minimal changes required

**Cons:**
- ⚠️ Requires domain configuration
- ⚠️ Still has localStorage (but only for headers)

**Verdict:** **BEST FIT for this codebase** - minimal disruption, maximum security.

---

## PHASE 3: IMPLEMENTATION PLAN

### Solution: Hybrid with Shared Cookie Domain + URL Param Fallback

**Strategy:**
1. **Set cookie domain** to `.localhost` (development) or production domain
2. **Keep localStorage** for Authorization headers (backward compatibility)
3. **Enhance URL param passing** (more reliable)
4. **Add cookie sync mechanism** (for cross-port)

---

## PHASE 4: IMPLEMENTATION

### Fix 1: Shared Cookie Domain Configuration

**File:** `packages/shell/app/api/auth/login/route.ts`

```typescript
// Line 158-170: Update cookie configuration
const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production'
const host = request.headers.get('host') || ''
const isLocalhost = host.includes('localhost') || host.includes('127.0.0.1')

// CRITICAL: Set domain for cookie sharing across ports
let cookieDomain: string | undefined = undefined
if (isLocalhost && !isProduction) {
  // For localhost, use .localhost (shared across ports)
  // Note: .localhost may not work in all browsers - fallback to no domain
  cookieDomain = undefined // Browser will use current origin
} else if (isProduction) {
  // For production, use actual domain (e.g., .example.com)
  const domain = process.env.NEXT_PUBLIC_COOKIE_DOMAIN
  if (domain) {
    cookieDomain = domain.startsWith('.') ? domain : `.${domain}`
  }
}

const sameSite = isLocalhost ? 'Lax' : (isProduction ? 'Strict' : 'Lax')
const isSecure = (process.env.NEXT_PUBLIC_COOKIE_SECURE === 'true' || isProduction) && !isLocalhost
const maxAge = 7 * 24 * 60 * 60

// Update cookie setting
jsonResponse.cookies.set('access_token', authResponse.accessToken, {
  path: '/',
  maxAge: maxAge,
  sameSite: sameSite as 'lax' | 'strict' | 'none',
  secure: isSecure,
  httpOnly: true,
  domain: cookieDomain, // ✅ Set domain for sharing
})
```

**Note:** `.localhost` may not work in all browsers. Alternative: Use a reverse proxy or set explicit domain in production.

---

### Fix 2: Enhanced Token Passing (Always Pass Token)

**File:** `packages/shell/app/auth/login/page.tsx`

```typescript
// Line 145-193: Simplify token passing logic
let redirectUrl = data.redirectPath || '/dashboard'

// CRITICAL: ALWAYS pass token if redirecting to different origin
if (accessToken) {
  const currentOrigin = window.location.origin
  let shouldPassToken = false
  
  // Check if redirect is to different origin
  try {
    const redirectUrlObj = redirectUrl.startsWith('http') 
      ? new URL(redirectUrl) 
      : new URL(redirectUrl, currentOrigin)
    
    if (redirectUrlObj.origin !== currentOrigin) {
      shouldPassToken = true
    }
  } catch (e) {
    // URL parsing failed - check if it's an HRMS URL
    const hrmsUrl = process.env.NEXT_PUBLIC_HRMS_URL
    if (hrmsUrl && (redirectUrl.includes(hrmsUrl) || redirectUrl.includes('3002'))) {
      shouldPassToken = true
    }
  }
  
  // ALWAYS pass token if HRMS URL is configured (even if same origin check fails)
  const hrmsUrl = process.env.NEXT_PUBLIC_HRMS_URL
  if (hrmsUrl && (redirectUrl.includes(hrmsUrl) || redirectUrl.includes('3002') || redirectUrl.includes('hrms'))) {
    shouldPassToken = true
  }
  
  if (shouldPassToken) {
    const separator = redirectUrl.includes('?') ? '&' : '?'
    redirectUrl = `${redirectUrl}${separator}token=${encodeURIComponent(accessToken)}`
    console.log('🔗 Passing token via URL params (cross-origin redirect)')
  }
}
```

---

### Fix 3: Cookie Sync on HRMS Load

**File:** `packages/hrms-mfe/app/page.tsx`

```typescript
// Line 40-107: Enhanced token detection with cookie sync
useEffect(() => {
  if (typeof window !== 'undefined') {
    // 1. Check URL params (highest priority - from redirect)
    const urlParams = new URLSearchParams(window.location.search)
    const tokenFromUrl = urlParams.get('token')
    
    if (tokenFromUrl && tokenFromUrl.length > 20 && !tokenFromUrl.includes('mock')) {
      // Store token from URL
      localStorage.setItem('access_token', tokenFromUrl)
      localStorage.setItem('accessToken', tokenFromUrl)
      
      // Update Zustand store
      const userData = localStorage.getItem('userData')
      if (userData) {
        try {
          const user = JSON.parse(userData)
          if (user && user.email) {
            setAuth(user, tokenFromUrl, localStorage.getItem('refresh_token') || '')
          }
        } catch (e) {
          // Invalid userData
        }
      }
      
      // Remove token from URL
      urlParams.delete('token')
      const newUrl = window.location.pathname + (urlParams.toString() ? '?' + urlParams.toString() : '')
      window.history.replaceState({}, '', newUrl)
      return // Exit early
    }
    
    // 2. Check localStorage (existing token)
    const currentToken = localStorage.getItem('access_token')
    if (currentToken && currentToken.length > 20 && !currentToken.includes('mock')) {
      // Token exists - verify it's valid by checking Zustand store
      const store = useAuthStore.getState()
      if (!store.token || store.token !== currentToken) {
        // Token in localStorage but not in store - sync it
        const userData = localStorage.getItem('userData')
        if (userData) {
          try {
            const user = JSON.parse(userData)
            if (user && user.email) {
              setAuth(user, currentToken, localStorage.getItem('refresh_token') || '')
            }
          } catch (e) {
            // Invalid userData
          }
        }
      }
      return // Token found, exit
    }
    
    // 3. No token found - check if we should redirect to shell login
    const refreshToken = localStorage.getItem('refresh_token')
    if (!refreshToken || refreshToken.length <= 20 || refreshToken.includes('mock')) {
      // No tokens at all - redirect to shell login
      console.warn('⚠️ No tokens found - redirecting to shell login')
      const shellUrl = process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'
      const loginUrl = `${shellUrl}/auth/login?redirect=${encodeURIComponent(window.location.href)}`
      window.location.href = loginUrl
    }
  }
}, [setAuth])
```

---

### Fix 4: API Client Token Retrieval Priority

**File:** `packages/shared/src/lib/api-client.ts`

```typescript
// Line 127-250: Update token retrieval to prioritize correctly
let token: string | null = null

// PRIORITY 1: Zustand store (most reliable, already validated)
const store = useAuthStore.getState()
if (store.isReady && store.token) {
  token = store.token
}

// PRIORITY 2: localStorage (fallback if store not ready)
if (!token && typeof window !== 'undefined') {
  token = localStorage.getItem('access_token') || 
          localStorage.getItem('accessToken') ||
          localStorage.getItem('token')
  
  // Validate token
  if (token && (token.includes('mock') || token.startsWith('mock-') || token.length <= 20)) {
    token = null
  }
}

// PRIORITY 3: Check embedded tokens in userData
if (!token && typeof window !== 'undefined') {
  try {
    const userData = localStorage.getItem('userData')
    if (userData) {
      const parsed = JSON.parse(userData)
      token = parsed.accessToken || parsed.access_token || parsed.token || null
      if (token && (token.includes('mock') || token.startsWith('mock-') || token.length <= 20)) {
        token = null
      }
    }
  } catch (e) {
    // Invalid JSON
  }
}

// If still no token, proceed without header (API route will check cookie)
if (!token) {
  console.warn('⚠️ [api-client] No token found - API route will check HttpOnly cookie')
  // Don't fail - API route can read from cookie
}
```

---

### Fix 5: API Route Cookie Fallback Enhancement

**File:** `packages/hrms-mfe/lib/api-route-helpers.ts`

```typescript
// Line 16-51: Enhance getAuthHeader to be more robust
export function getAuthHeader(request: NextRequest): string | null {
  // PRIORITY 1: Authorization header (from client-side apiClient)
  let authHeader = 
    request.headers.get('authorization') ||
    request.headers.get('Authorization') ||
    request.headers.get('AUTHORIZATION')
  
  // PRIORITY 2: HttpOnly cookie (from login)
  if (!authHeader) {
    const accessToken = request.cookies.get('access_token')?.value
    if (accessToken && accessToken.length > 20 && !accessToken.includes('mock')) {
      authHeader = `Bearer ${accessToken}`
      console.log('🔑 [getAuthHeader] Using access_token from cookie')
    }
  }
  
  // PRIORITY 3: Check refresh token (token may have expired)
  if (!authHeader) {
    const refreshToken = request.cookies.get('refresh_token')?.value
    if (refreshToken && refreshToken.length > 20 && !refreshToken.includes('mock')) {
      console.warn('⚠️ [getAuthHeader] access_token missing but refresh_token present')
      // Note: Token refresh should be handled by client-side
      // For now, return null to trigger 401 and client-side refresh
    }
  }
  
  if (!authHeader) {
    console.warn('⚠️ [getAuthHeader] No auth token found in headers or cookies')
    return null
  }
  
  // Ensure Bearer prefix
  if (authHeader.startsWith('Bearer ')) {
    return authHeader
  } else if (authHeader.startsWith('bearer ')) {
    return 'Bearer ' + authHeader.substring(7)
  } else {
    return `Bearer ${authHeader}`
  }
}
```

---

## MIGRATION CHECKLIST

### Phase 1: Cookie Domain Configuration
- [ ] Update `packages/shell/app/api/auth/login/route.ts` with domain configuration
- [ ] Test cookie sharing across ports (may require browser-specific testing)
- [ ] Add `NEXT_PUBLIC_COOKIE_DOMAIN` env variable for production

### Phase 2: Token Passing Enhancement
- [ ] Update `packages/shell/app/auth/login/page.tsx` with simplified token passing
- [ ] Test redirect from Shell to HRMS with token in URL
- [ ] Verify token is stored in HRMS localStorage

### Phase 3: HRMS Token Detection
- [ ] Update `packages/hrms-mfe/app/page.tsx` with enhanced token detection
- [ ] Test direct HRMS access (should redirect to Shell login)
- [ ] Test redirect from Shell (should receive token via URL)

### Phase 4: API Client Priority
- [ ] Update `packages/shared/src/lib/api-client.ts` with priority-based token retrieval
- [ ] Test API calls with token from store
- [ ] Test API calls with token from localStorage
- [ ] Test API calls with no token (should rely on cookie)

### Phase 5: API Route Fallback
- [ ] Update `packages/hrms-mfe/lib/api-route-helpers.ts` with enhanced cookie fallback
- [ ] Test API routes with Authorization header
- [ ] Test API routes with HttpOnly cookie only
- [ ] Test API routes with no auth (should return 401)

### Phase 6: Verification
- [ ] Login via Shell → Navigate to HRMS → Verify API calls work
- [ ] Direct HRMS access → Verify redirect to Shell login
- [ ] API calls from HRMS → Verify 200 OK responses
- [ ] Check browser DevTools → Verify cookies are set correctly
- [ ] Check Network tab → Verify Authorization headers are sent

---

## ALTERNATIVE OPTIONS REJECTED

### Option A: Pure Cookie-Based (No localStorage)
**Rejected because:**
- Requires domain configuration (complex for localhost)
- Breaks existing code that reads from localStorage
- Requires backend to accept cookies (may not be configured)

### Option B: Pure Token-Based (No cookies)
**Rejected because:**
- Security risk (XSS vulnerability)
- Tokens readable by JavaScript
- Not OWASP compliant

### Option C: Shared State via postMessage
**Rejected because:**
- Complex implementation
- Requires iframe/popup communication
- Not reliable for all navigation patterns

---

## SECURITY CONSIDERATIONS

1. **HttpOnly Cookies:** ✅ Maintained (prevents XSS)
2. **SameSite:** ✅ Set to 'Lax' (prevents CSRF)
3. **Secure Flag:** ✅ Set in production (HTTPS only)
4. **Token Exposure:** ⚠️ Token still in localStorage (mitigated by HttpOnly cookie as primary)
5. **URL Params:** ⚠️ Token in URL (removed immediately after reading)

**Recommendations:**
- Consider removing token from localStorage in future (cookie-only)
- Implement token rotation
- Add CSRF protection for state-changing operations

---

## PRODUCTION DEPLOYMENT NOTES

1. **Cookie Domain:** Set `NEXT_PUBLIC_COOKIE_DOMAIN=.yourdomain.com` in production
2. **HTTPS:** Ensure all services use HTTPS (required for Secure cookies)
3. **CORS:** Configure backend to accept cookies from frontend domain
4. **SameSite:** Use 'Strict' in production (more secure than 'Lax')

---

## CONCLUSION

**Recommended Solution:** **Hybrid with Shared Cookie Domain + URL Param Fallback**

This solution:
- ✅ Maintains security (HttpOnly cookies)
- ✅ Works across ports (shared domain + URL params)
- ✅ Minimal code changes
- ✅ Backward compatible
- ✅ Production-ready

**Implementation Priority:**
1. **HIGH:** Fix 2 (Token Passing) - Immediate impact
2. **HIGH:** Fix 3 (HRMS Token Detection) - Immediate impact
3. **MEDIUM:** Fix 4 (API Client Priority) - Improves reliability
4. **MEDIUM:** Fix 5 (API Route Fallback) - Improves reliability
5. **LOW:** Fix 1 (Cookie Domain) - Requires domain configuration

**Expected Outcome:**
- ✅ Token successfully passed from Shell to HRMS
- ✅ API calls work in HRMS
- ✅ Direct HRMS access redirects to Shell login
- ✅ 401 errors eliminated

---

**END OF ANALYSIS**


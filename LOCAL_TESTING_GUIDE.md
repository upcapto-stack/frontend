# LOCAL TESTING GUIDE - Cookie Domain & Auth

## IMPORTANT: Localhost Cookie Domain Limitation

**⚠️ Browser Restriction:** Browsers do NOT allow cookie domain sharing on `localhost` or `127.0.0.1`.

**Why?**
- `localhost:3000` and `localhost:3002` are **different origins**
- Cookies cannot be shared across different ports on localhost
- `.localhost` domain is not supported by browsers

**Solution:** Token passing via URL parameters (already implemented ✅)

---

## LOCAL TESTING STEPS

### Step 1: Start All Services

```bash
# Terminal 1: Shell (Port 3000)
cd packages/shell
npm run dev

# Terminal 2: HRMS (Port 3002)
cd packages/hrms-mfe
npm run dev

# Terminal 3: Admin (Port 3006) - Optional
cd packages/admin-mfe
npm run dev
```

**Expected Output:**
- Shell: `http://localhost:3000`
- HRMS: `http://localhost:3002`
- Admin: `http://localhost:3006`

---

### Step 2: Verify Environment Variables

**Check `.env.local` files:**

```bash
# packages/shell/.env.local
NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87
NEXT_PUBLIC_SHELL_URL=http://localhost:3000
NEXT_PUBLIC_HRMS_URL=http://localhost:3002

# packages/hrms-mfe/.env.local
NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87
NEXT_PUBLIC_SHELL_URL=http://localhost:3000
NEXT_PUBLIC_HRMS_URL=http://localhost:3002
```

**Important:** 
- ❌ **DO NOT** set `NEXT_PUBLIC_COOKIE_DOMAIN` in local env
- ✅ Token passing via URL params will handle auth

---

### Step 3: Test Login Flow

#### 3.1: Login via Shell

1. **Open Shell:**
   ```
   http://localhost:3000/auth/login
   ```

2. **Enter Credentials:**
   ```
   Email: admin@etelios.com
   Password: Admin@123456
   ```

3. **Click Login**

4. **Expected Behavior:**
   - ✅ Login successful
   - ✅ Token stored in Shell's `localStorage`
   - ✅ Token stored in Shell's Zustand store
   - ✅ Redirect to dashboard or HRMS

5. **Check Browser Console (Shell):**
   ```
   ✅ Token stored in localStorage: access_token=eyJhbGc...
   ✅ Zustand store updated
   🔗 Passing token via URL params (cross-origin redirect)
   ```

---

#### 3.2: Verify Token in Shell localStorage

1. **Open DevTools (F12)**
2. **Go to Application → Local Storage → http://localhost:3000**
3. **Check for:**
   ```
   access_token: eyJhbGciOiJIUzI1NiIs... (long JWT token)
   refresh_token: eyJhbGciOiJIUzI1NiIs... (long JWT token)
   userData: {"id":"...","email":"admin@etelios.com",...}
   ```

4. **Expected:** All tokens present ✅

---

#### 3.3: Navigate to HRMS (Token Transfer Test)

**Option A: Automatic Redirect (After Login)**

1. After login, if redirect is to HRMS:
   ```
   http://localhost:3002?token=eyJhbGciOiJIUzI1NiIs...
   ```

2. **Check Browser Console (HRMS):**
   ```
   ✅ Token received from URL params, stored in localStorage
   ✅ Zustand store updated with token from URL
   🔒 Token removed from URL for security
   ```

3. **Check URL:**
   - Token should be **removed** from URL after reading
   - URL should be: `http://localhost:3002` (no token param)

**Option B: Manual Navigation**

1. **Manually navigate to HRMS:**
   ```
   http://localhost:3002
   ```

2. **If no token in URL:**
   - HRMS will check `localStorage`
   - If not found, will check parent window (if in iframe)
   - If still not found, will redirect to Shell login

3. **Expected Console (HRMS):**
   ```
   ⚠️ No valid token found in HRMS localStorage
   ⚠️ If you logged in via shell, please navigate from shell after login
   ❌ No tokens found - redirecting to Shell login: http://localhost:3000/auth/login
   ```

**Solution:** Always navigate from Shell after login (token will be passed via URL params)

---

#### 3.4: Verify Token in HRMS localStorage

1. **After token transfer, open DevTools (F12)**
2. **Go to Application → Local Storage → http://localhost:3002**
3. **Check for:**
   ```
   access_token: eyJhbGciOiJIUzI1NiIs... (same token as Shell)
   refresh_token: eyJhbGciOiJIUzI1NiIs... (same token as Shell)
   userData: {"id":"...","email":"admin@etelios.com",...}
   ```

4. **Expected:** All tokens present ✅

---

### Step 4: Test API Calls from HRMS

#### 4.1: Check Dashboard API Calls

1. **Open HRMS Dashboard:**
   ```
   http://localhost:3002
   ```

2. **Open DevTools → Network Tab**

3. **Check API Calls:**
   ```
   GET /api/hr/departments → 200 OK ✅
   GET /api/hr/employees → 200 OK ✅
   GET /api/hr/stores → 200 OK ✅
   ```

4. **Check Request Headers:**
   ```
   Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
   ```

5. **Expected:** All API calls successful (200 OK) ✅

---

#### 4.2: Check Console for API Client Logs

**Expected Console Output:**
```
✅ [api-client] Token found for /api/hr/departments... (eyJhbGc...)
🔑 [api-client] Authorization header set: {hasHeader: true, ...}
🔍 [api-client] Request config: {url: "/api/hr/departments", hasToken: true, ...}
```

**If Token Missing:**
```
❌ [api-client] CRITICAL: No auth token found for request: /api/hr/departments
❌ [api-client] Debugging info: {storeState: {hasToken: false}, ...}
```

**Solution:** Check if token was transferred correctly (Step 3.3)

---

### Step 5: Test Cookie Behavior (Localhost)

#### 5.1: Check Cookies in DevTools

1. **After Login, Open DevTools → Application → Cookies**

2. **Check Shell Cookies (`http://localhost:3000`):**
   ```
   access_token: eyJhbGciOiJIUzI1NiIs... (HttpOnly ✅)
   refresh_token: eyJhbGciOiJIUzI1NiIs... (HttpOnly ✅)
   access_token_check: "set" (Non-HttpOnly, for verification)
   ```

3. **Check Cookie Attributes:**
   ```
   Domain: localhost (NOT .localhost - browser restriction)
   Path: /
   HttpOnly: ✅ (access_token, refresh_token)
   Secure: ❌ (localhost doesn't use HTTPS)
   SameSite: Lax
   ```

4. **Expected:** Cookies set for `localhost:3000` only ✅

---

#### 5.2: Check HRMS Cookies

1. **Navigate to HRMS:**
   ```
   http://localhost:3002
   ```

2. **Open DevTools → Application → Cookies → http://localhost:3002**

3. **Expected:**
   ```
   ❌ NO access_token cookie (different origin)
   ❌ NO refresh_token cookie (different origin)
   ```

4. **Why?** Cookies are origin-specific. `localhost:3000` ≠ `localhost:3002`

5. **Solution:** Token is in `localStorage` (transferred via URL params) ✅

---

### Step 6: Test Cookie Domain Code Path (Even Though It Won't Work)

#### 6.1: Verify Code Detects Localhost

1. **Check Login Route Code:**
   ```typescript
   // packages/shell/app/api/auth/login/route.ts
   const isLocalhost = host.includes('localhost') || host.includes('127.0.0.1')
   ```

2. **Expected Behavior:**
   - `isLocalhost = true` ✅
   - `cookieDomain = undefined` ✅ (not set for localhost)
   - Cookie set without domain attribute ✅

3. **Verify in Console:**
   ```
   🍪 Cookie configuration: {
     host: "localhost:3000",
     isLocalhost: true,
     cookieDomain: undefined,
     sameSite: "Lax"
   }
   ```

---

#### 6.2: Test Production Code Path (Simulation)

**To test production code path locally, you can temporarily modify:**

```typescript
// packages/shell/app/api/auth/login/route.ts
// TEMPORARY: Force production mode for testing
const isLocalhost = false // Force production mode
const isProduction = true // Force production mode
const domain = process.env.NEXT_PUBLIC_COOKIE_DOMAIN || '.example.com' // Test domain
```

**Then check:**
1. Cookie domain is set correctly
2. Cookie attributes match production config

**⚠️ IMPORTANT:** Revert changes after testing!

---

## COMPLETE TEST CHECKLIST

### ✅ Pre-Test Setup

- [ ] All services running (Shell, HRMS, Admin)
- [ ] Environment variables configured
- [ ] Backend API accessible (`https://98.70.245.87`)
- [ ] Browser DevTools open (Console + Network + Application)

---

### ✅ Login Flow Test

- [ ] Login via Shell (`http://localhost:3000/auth/login`)
- [ ] Login successful (200 OK)
- [ ] Token stored in Shell localStorage
- [ ] Token stored in Shell Zustand store
- [ ] Console shows token storage logs

---

### ✅ Token Transfer Test

- [ ] Navigate to HRMS (automatic or manual)
- [ ] Token passed via URL params (check URL)
- [ ] Token received in HRMS (check console)
- [ ] Token stored in HRMS localStorage
- [ ] Token removed from URL (security)
- [ ] HRMS Zustand store updated

---

### ✅ API Calls Test

- [ ] HRMS dashboard loads
- [ ] API calls successful (200 OK)
- [ ] Authorization header present in requests
- [ ] No 401 Unauthorized errors
- [ ] Data displayed correctly

---

### ✅ Cookie Behavior Test

- [ ] Cookies set in Shell (`localhost:3000`)
- [ ] Cookies NOT set in HRMS (`localhost:3002`) - Expected ✅
- [ ] Cookie attributes correct (HttpOnly, SameSite)
- [ ] Cookie domain NOT set (localhost restriction) - Expected ✅

---

### ✅ Error Handling Test

- [ ] Invalid token rejected
- [ ] Missing token redirects to login
- [ ] Expired token triggers refresh
- [ ] Network errors handled gracefully

---

## TROUBLESHOOTING

### Issue: Token not transferred to HRMS

**Symptoms:**
- HRMS shows "No valid token found"
- API calls return 401 Unauthorized

**Solutions:**
1. Check if token is in Shell localStorage
2. Check if redirect includes token in URL params
3. Check HRMS console for token reception logs
4. Verify URL params are being read correctly

---

### Issue: API calls failing with 401

**Symptoms:**
- All API calls return 401 Unauthorized
- Console shows "No auth token found"

**Solutions:**
1. Verify token in HRMS localStorage
2. Check `apiClient` token retrieval logic
3. Verify Authorization header in Network tab
4. Check if token is valid (not expired)

---

### Issue: Cookies not visible in DevTools

**Symptoms:**
- Cookies tab shows empty
- HttpOnly cookies not visible

**Solutions:**
1. HttpOnly cookies are NOT visible in `document.cookie` (expected ✅)
2. Check DevTools → Application → Cookies (not Console)
3. Verify cookies are set in Network tab → Response Headers
4. Check `Set-Cookie` header in login response

---

### Issue: Token removed from URL but not stored

**Symptoms:**
- Token in URL disappears
- Token not in HRMS localStorage

**Solutions:**
1. Check HRMS console for token reception logs
2. Verify token validation (not mock, sufficient length)
3. Check if `setAuth` is being called
4. Verify Zustand store is updated

---

## EXPECTED CONSOLE OUTPUT

### Shell Login (Success)

```
✅ Login successful
✅ Token stored in localStorage: access_token=eyJhbGc...
✅ Zustand store updated
🔗 Passing token via URL params (cross-origin redirect)
Redirecting to: http://localhost:3002?token=eyJhbGc...
```

### HRMS Token Reception (Success)

```
✅ Token received from URL params, stored in localStorage
✅ Zustand store updated with token from URL
🔒 Token removed from URL for security
✅ Token found in localStorage after checks, proceeding.
```

### API Client (Success)

```
✅ [api-client] Token found for /api/hr/departments... (eyJhbGc...)
🔑 [api-client] Authorization header set: {hasHeader: true, ...}
🔍 [api-client] Request config: {url: "/api/hr/departments", hasToken: true, ...}
```

---

## QUICK TEST COMMANDS

### Test Login API Directly

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"emailOrEmployeeId":"admin@etelios.com","password":"Admin@123456"}'
```

**Expected:** JSON response with `accessToken` and `refreshToken`

---

### Test HRMS API with Token

```bash
# Get token from localStorage (browser console)
TOKEN="your_token_here"

curl -X GET http://localhost:3002/api/hr/departments \
  -H "Authorization: Bearer $TOKEN"
```

**Expected:** JSON response with departments list

---

## SUMMARY

### ✅ What Works Locally

1. **Token Storage:** localStorage (Shell + HRMS)
2. **Token Transfer:** URL parameters (cross-port)
3. **API Calls:** Authorization header (Bearer token)
4. **Auth Flow:** Login → Redirect → Dashboard

### ❌ What Doesn't Work Locally

1. **Cookie Domain Sharing:** Browser restriction (localhost)
2. **Cross-Port Cookies:** Different origins (localhost:3000 ≠ localhost:3002)

### ✅ Solution

**Token passing via URL parameters** handles cross-port auth locally. This is the correct approach for localhost development.

---

## NEXT STEPS

1. ✅ Test locally using URL params (current implementation)
2. ✅ Verify all API calls work
3. ✅ Test production with cookie domain (when deployed)
4. ✅ Monitor production logs for cookie domain behavior

---

**END OF LOCAL TESTING GUIDE**


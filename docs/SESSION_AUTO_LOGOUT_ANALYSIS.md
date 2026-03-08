# Session Auto-Logout Analysis (Production)

**Purpose:** Production mein users thodi der baad automatically logout ho jaate hain. Is document mein codebase se identify kiye gaye causes aur recommended fixes likhe gaye hain.

---

## Summary of Causes

| # | Cause | Location | Likely timing |
|---|--------|----------|----------------|
| 1 | Dashboard 5s redirect (no token + auth ready) | HRMS `app/page.tsx` | **~5 seconds** |
| 2 | TenantContext 30s token/expiry check | `TenantContext.tsx` | **~30 seconds** or after token expiry |
| 3 | JWT expiry with no grace period | `tenant-resolver.ts` | Access token `exp` ke baad |
| 4 | 401 + refresh fail → redirect | `api-client.ts`, HRMS `api-client-standardized.ts` | Next API call after token expiry |
| 5 | Token only in cookie vs localStorage | Middleware vs app both check different sources | Page load / refresh |
| 6 | No proactive token refresh | No code refreshes before `exp` | After access token TTL (e.g. 15 min) |

---

## 1. Dashboard 5-Second Redirect (Strong candidate for “thodi der me”)

**File:** `packages/hrms-mfe/app/page.tsx`

**Behaviour:**
- Jab dashboard load hota hai aur URL mein `token`/`code` nahi hota, aur auth store **ready** ho chuka hota hai, to ek **5 second** timeout set hota hai.
- 5s ke baad dobara check: `localStorage` / store mein valid token hai ya nahi.
- Agar **nahi** hai aur store **explicitly unauthenticated** hai, to production mein **Shell login** pe redirect kar diya jata hai.

**Relevant code (concept):**
```ts
if (isAuthReady && !hasAuthParamsInUrl) {
  redirectTimeout = setTimeout(() => {
    const finalToken = localStorage.getItem('access_token') || ...
    if (!hasValidToken && store.isReady && !store.isAuthenticated) {
      // Production: Redirect to Shell login
      window.location.href = loginUrl
    }
  }, 5000)
}
```

**Kab problem hoti hai:**
- User HRMS pe direct open karta hai (new tab / bookmark) bina URL params ke. Agar Shell se token **cookie** ya kisi aur tarah se aata hai lekin **localStorage** abhi tak set nahi hua (e.g. slow script, different subdomain), to 5s ke baad redirect.
- Auth store **ready** jaldi ho jata hai (e.g. purani empty state) lekin token transfer (BroadcastChannel / sync) thoda late hota hai → 5s ke andar token nahi milta → logout.

**Recommendation:**
- 5s ko increase karna (e.g. 10–15s) **ya** redirect tabhi karna jab token **bilkul** nahi mila **aur** cookie bhi nahi (middleware already cookie check karti hai).
- Redirect se pehle ek baar `/api/auth/profile` ya cookie-based check karke confirm karna ki really “no valid session” hai.

---

## 2. TenantContext – 30 Second Token Check

**File:** `packages/shared/src/contexts/TenantContext.tsx`

**Behaviour:**
- Har **30 second** pe:
  - Agar `localStorage` se `access_token` **remove** ho chuka hai (lekin pehle tha) → **redirectToShellLogin()**.
  - Agar token **expired** hai (JWT `exp` < now) → **redirectToShellLogin()**.
  - Token change (e.g. refresh ke baad) → tenant revalidate.

**Relevant code:**
```ts
setInterval(() => {
  const currentToken = localStorage.getItem('access_token')
  if (!currentToken && lastTokenRef.current) {
    redirectToShellLogin()
    return
  }
  if (currentToken) {
    const resolved = resolveTenantFromToken(currentToken, ...)
    // resolveTenantFromToken throws TOKEN_EXPIRED if payload.exp < now
  } catch (err) {
    if (err.code === TenantResolutionError.TOKEN_EXPIRED) {
      redirectToShellLogin()
    }
  }
}, 30000)
```

**Kab problem hoti hai:**
- Access token ki TTL chhoti hai (e.g. 15 min) aur **proactive refresh** nahi hai. Jis 30s interval pe token pehli baar **expired** dikhta hai, usi pe logout.
- Koi code/extension/localStorage clear karta hai → next 30s pe “token removed” → logout.
- Clock skew: server time aage, client time peeche → token jaldi “expired” dikh sakta hai.

**Recommendation:**
- Token **expire hone se pehle** refresh karna (e.g. `exp - 60` seconds pe refresh trigger).
- Expiry check mein chhoti **grace period** (e.g. 30–60s) consider karna taaki refresh response aane tak thoda buffer ho (optional, security balance karke).
- “Token removed” case mein ek baar refresh try karna; agar refresh bhi fail to hi redirect.

---

## 3. JWT Expiry – No Grace Period

**File:** `packages/shared/src/lib/tenant-resolver.ts`

**Behaviour:**
- `resolveTenantFromToken()` JWT decode karke `payload.exp` check karta hai.
- Agar `payload.exp < now` (strict, no buffer) → **TOKEN_EXPIRED** throw → TenantContext catch karke **redirectToShellLogin()** kar deta hai.

**Relevant code:**
```ts
if (payload.exp) {
  const now = Math.floor(Date.now() / 1000)
  if (payload.exp < now) {
    throw new TenantResolverError(TenantResolutionError.TOKEN_EXPIRED, 'Token has expired')
  }
}
```

**Kab problem hoti hai:**
- Token exactly expire hote hi next 30s check pe logout. Refresh agar 401 ke baad hi trigger hota hai (reactive) to beech mein 30s check pe bhi expiry dikh sakti hai.

**Recommendation:**
- Proactive refresh (exp se 1–2 min pehle) implement karna taaki 30s check hamesha valid token dekhe.
- Optional: expiry check mein 30–60s grace (e.g. `payload.exp < now - 60`) sirf isliye ki refresh response aa raha ho; security team se agree karke.

---

## 4. 401 + Refresh Fail → Redirect

**Files:**
- `packages/shared/src/lib/api-client.ts`
- `packages/hrms-mfe/lib/api-client-standardized.ts`

**Behaviour:**
- Koi bhi API call **401** return karti hai to:
  - Pehle **refresh token** se naya access token lene ki try hoti hai.
  - Agar refresh **fail** (network, 401, invalid refresh) → **redirectToShellLogin()**.

**Kab problem hoti hai:**
- Refresh token expire/invalid ho chuka ho.
- Backend `/api/auth/refresh` down/slow ya CORS/proxy issue.
- Production mein refresh endpoint wrong (e.g. relative `/api/auth/refresh` alag domain pe resolve ho).

**Recommendation:**
- Refresh endpoint URL production config mein verify karna (same origin / proxy sahi ho).
- Refresh fail pe ek baar retry (e.g. 1 retry after 2s) phir redirect.
- Logging: refresh fail reason (network vs 401 vs timeout) log karna taaki production logs se confirm ho sake.

---

## 5. Cookie vs localStorage Mismatch

**Behaviour:**
- **Middleware** (`packages/hrms-mfe/middleware.ts`) token **cookie** se leti hai (and optionally header/URL). Cookie nahi + production → redirect.
- **App (TenantContext, dashboard)** token **localStorage** se leti hai.
- Shell token **localStorage** (and optionally cookie) set karti hai. HRMS pe aate waqt token URL/code se aata hai, phir dashboard **localStorage** + **sync-token** (cookie) set karta hai.

**Kab problem hoti hai:**
- Cookie set nahi hui (e.g. SameSite, domain, path) lekin localStorage hai → middleware redirect kar sakti hai on next request.
- Ulti: cookie hai lekin localStorage clear (e.g. incognito, other tab) → dashboard 5s / TenantContext “token removed” se redirect.

**Recommendation:**
- Middleware aur app dono ke liye token source align karna: e.g. cookie primary, fallback localStorage (jahan possible).
- Cookie set karte waqt domain/path/SameSite production ke liye verify karna (HTTPS, same-site navigation).

---

## 6. No Proactive Token Refresh

**Current behaviour:**
- Refresh **sirf** 401 aane pe trigger hota hai (api-client).
- Koi interval nahi jo “token exp se 1–2 min pehle refresh karo” run kare.

**Result:**
- Short-lived access token (e.g. 15 min) + 30s TenantContext check → 15 min ke baad next 30s cycle mein expiry → logout.

**Recommendation:**
- **Proactive refresh:** JWT decode karke `exp` nikaalo; `exp - 120` (2 min) pe ya har 10–12 min pe refresh call karo (whichever is earlier). Naya token localStorage + store + cookie (sync-token) mein daal do.
- Isse 30s wala check hamesha valid (ya refresh-in-progress) token dekhega.

---

## Recommended Fix Order

1. **Short-term (quick):**
   - Dashboard 5s redirect: condition tighten karo (e.g. cookie bhi check karo) ya timeout 10–15s karo; production logs se confirm karo ki 5s pe redirect ho raha hai ya nahi.
   - 401 + refresh: production mein refresh endpoint aur logs verify karo.

2. **Medium-term:**
   - **Proactive token refresh** add karo (exp se 1–2 min pehle ya fixed interval).
   - TenantContext: “token removed” pe pehle refresh try, phir redirect.

3. **Long-term:**
   - Token source (cookie vs localStorage) ek strategy pe align karo across middleware and app.
   - Optional: expiry grace period (security review ke saath).

---

## Files Reference

| Area | File |
|------|------|
| Dashboard 5s redirect | `packages/hrms-mfe/app/page.tsx` |
| TenantContext 30s check | `packages/shared/src/contexts/TenantContext.tsx` |
| JWT expiry check | `packages/shared/src/lib/tenant-resolver.ts` |
| 401 + refresh (shared) | `packages/shared/src/lib/api-client.ts` |
| 401 + refresh (HRMS) | `packages/hrms-mfe/lib/api-client-standardized.ts` |
| Redirect helper | `packages/shared/src/lib/auth-redirect.ts` |
| Middleware (cookie) | `packages/hrms-mfe/middleware.ts` |
| Token sync (cookie) | `packages/hrms-mfe/app/page.tsx` (sync-token call) |

---

*Document codebase analysis se banaya gaya hai. Production logs (redirect timing, refresh failures) se in causes ko validate karna useful rahega.*

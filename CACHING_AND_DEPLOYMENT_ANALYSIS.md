# Caching and Deployment Analysis Report

## Investigation Date: 2026-01-17

---

## 1. Module Federation Analysis

### Current Status: **DISABLED**

**Finding:**
- Module Federation is **completely disabled** in HRMS MFE
- Code: `if (false && !isServer && !dev)` - condition is always false
- Location: `packages/hrms-mfe/next.config.js:89`

**Implications:**
- ✅ **No Module Federation remote entry points** - Shell doesn't load HRMS via Module Federation
- ✅ **Direct URL navigation** - Shell navigates to HRMS using direct URLs
- ✅ **No remoteEntry.js file** - Not generated because Module Federation is disabled

**Shell Navigation Method:**
- Shell uses `buildHRMSUrlWithToken()` function
- Direct URL: `https://etelios-hrms-appservice-b9evgmcugfecqeb.centralindia-01.azurewebsites.net/employees`
- Token passed via URL params (secure code method)

**Conclusion:**
- ✅ Module Federation is NOT the issue (it's disabled)
- ✅ Shell correctly navigates to HRMS App Service URL
- ✅ No remote entry point caching issues

---

## 2. MFE URL Configuration

### Shell HRMS URL Source:
```typescript
// packages/shell/lib/microservice-urls.ts
export function getHRMSUrl(): string {
  return getMicroserviceUrl(
    process.env.NEXT_PUBLIC_HRMS_URL,  // Build-time env var
    'HRMS',
    3002
  )
}
```

### Production URL:
- **Environment Variable:** `NEXT_PUBLIC_HRMS_URL`
- **Expected Value:** `https://etelios-hrms-appservice-b9evgmcugfecqeb.centralindia-01.azurewebsites.net`
- **Set At:** BUILD TIME (Azure Pipeline Variables)
- **Current Status:** ✅ Correctly configured (based on App Service name)

**Verification:**
- Shell builds with `NEXT_PUBLIC_HRMS_URL` at build time
- URLs are embedded in Shell's JavaScript bundles
- If Shell was rebuilt with old URL, it would use old URL

**Action Required:**
- ✅ Verify Shell App Service has latest build
- ✅ Verify Shell's `NEXT_PUBLIC_HRMS_URL` matches HRMS App Service URL

---

## 3. CDN/Proxy Caching Analysis

### Cache Headers Configuration:

**HRMS MFE:**
- ❌ **No cache headers configured** in `middleware.ts`
- ❌ **No cache headers** in `next.config.js`
- ⚠️ **Default Next.js behavior:** Static assets cached by browser/CDN

**Shell:**
- ✅ Security headers configured
- ❌ **No Cache-Control headers** for static assets
- ⚠️ **Service Worker** caches static assets (`public/sw.js`)

### Static Asset Caching:

**Next.js Default Behavior:**
- `/_next/static/chunks/*.js` - **Immutable** (1 year cache)
- `/_next/static/css/*.css` - **Immutable** (1 year cache)
- These are **content-hashed** (e.g., `chunk-abc123.js`)

**Problem:**
- If browser/CDN caches old chunks, new chunks won't load
- Service Worker may cache old static assets
- CDN/proxy may cache based on URL pattern

### CDN Configuration Found:
- File: `packages/shell/next.config.cdn.js`
- Status: **NOT USED** (separate config file)
- Cache headers: `public, max-age=31536000, immutable` for static assets

---

## 4. Next.js Static Assets Analysis

### Build ID Generation:
```javascript
// packages/hrms-mfe/next.config.js
generateBuildId: async () => {
  if (process.env.BUILD_ID) {
    return process.env.BUILD_ID;  // From Docker build (592)
  }
  return `build-${Date.now()}`;
}
```

**Current Build ID:** `592` (from Docker BUILD_ID)

### Asset Versioning:
- ✅ Next.js uses **content hashing** for static assets
- ✅ Each build generates **unique chunk filenames**
- ✅ Old chunks are **not overwritten** (new filenames)

**Example:**
- Build 591: `chunk-abc123.js`
- Build 592: `chunk-def456.js` (different hash)

### Build Manifest:
- Location: `/.next/BUILD_ID` (not publicly accessible)
- Contains: Build ID, chunk mappings, route mappings
- Used by: Next.js runtime to load correct chunks

**Issue:**
- If HTML references old chunk names, old chunks load
- If HTML is cached, it references old chunks
- Browser may cache HTML and load old chunks

---

## 5. Service Worker Caching

### Service Worker Found:
- Location: `packages/shell/public/sw.js`
- Strategy: **Cache First** for static assets
- Impact: **High** - Aggressively caches static files

**Caching Strategy:**
```javascript
// Static assets - Cache First
if (isStaticAsset(url.pathname)) {
  event.respondWith(cacheFirst(request, STATIC_CACHE_NAME));
}
```

**Problem:**
- Service Worker caches `/_next/static/chunks/*.js`
- Even with new build, Service Worker serves cached files
- Service Worker must be **updated** to clear old cache

---

## 6. Root Cause Analysis

### Primary Issues Identified:

#### Issue 1: Service Worker Caching (HIGH PRIORITY)
- **Impact:** Service Worker caches static assets aggressively
- **Solution:** Update Service Worker version or clear cache
- **Location:** `packages/shell/public/sw.js`

#### Issue 2: Browser Cache (MEDIUM PRIORITY)
- **Impact:** Browser caches HTML and static assets
- **Solution:** Hard refresh, clear cache, or use cache-busting
- **Mitigation:** Content-hashed filenames (already implemented)

#### Issue 3: CDN/Proxy Caching (LOW PRIORITY)
- **Impact:** CDN may cache based on URL patterns
- **Solution:** Configure cache headers or purge CDN cache
- **Status:** No CDN explicitly configured (Azure App Service may have CDN)

#### Issue 4: HTML Caching (MEDIUM PRIORITY)
- **Impact:** HTML page cached, references old chunk names
- **Solution:** Add cache headers to HTML responses
- **Current:** No cache headers on HTML

---

## 7. Recommendations

### Immediate Actions:

1. **Clear Service Worker Cache:**
   ```javascript
   // In browser console:
   navigator.serviceWorker.getRegistrations().then(registrations => {
     registrations.forEach(reg => reg.unregister())
   })
   ```

2. **Add Cache Headers to HTML:**
   ```javascript
   // In next.config.js headers():
   {
     source: '/:path*',
     headers: [
       {
         key: 'Cache-Control',
         value: 'no-cache, no-store, must-revalidate',
       },
     ],
   }
   ```

3. **Update Service Worker Version:**
   - Change Service Worker version to force update
   - Clear old cache on Service Worker update

4. **Verify Shell Build:**
   - Check Shell App Service is using latest build
   - Verify Shell's `NEXT_PUBLIC_HRMS_URL` is correct

### Long-term Solutions:

1. **Implement Cache Headers:**
   - HTML: `no-cache, must-revalidate`
   - Static assets: `public, max-age=31536000, immutable` (already content-hashed)
   - API: `no-cache` or short cache

2. **Service Worker Strategy:**
   - Use Network First for HTML
   - Use Cache First for static assets (with version check)
   - Implement cache versioning

3. **Build ID Verification:**
   - Expose BUILD_ID in HTML meta tag
   - Client-side check for BUILD_ID mismatch
   - Force reload if BUILD_ID changes

---

## 8. Verification Checklist

- [ ] Service Worker cache cleared
- [ ] Browser cache cleared (hard refresh)
- [ ] Shell App Service using latest build
- [ ] Shell's NEXT_PUBLIC_HRMS_URL matches HRMS URL
- [ ] HTML cache headers configured
- [ ] Static asset cache headers configured
- [ ] Service Worker version updated

---

## 9. Expected Behavior After Fixes

1. ✅ HTML loads fresh (no cache)
2. ✅ HTML references new chunk names (from build 592)
3. ✅ Browser loads new chunks (content-hashed)
4. ✅ Service Worker doesn't interfere
5. ✅ Changes visible immediately

---

**Status:** Analysis Complete  
**Next Steps:** Implement cache header fixes and Service Worker updates

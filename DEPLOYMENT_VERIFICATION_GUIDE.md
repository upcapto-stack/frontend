# Deployment Verification Guide

## ✅ PROOF: Docker Source Code is Correct

**Forensic Test Result**: Build failed with intentional error `HRMS SOURCE TEST – SHOULD FAIL`
- **Conclusion**: Docker IS using correct/latest source code
- **Issue Location**: Deployment/Caching/Runtime layers (NOT build)

---

## Verification Steps

### 1. Check Health Endpoint (BUILD_ID Verification)

**HRMS Health Endpoint:**
```bash
curl https://etelios-hrms-appservice-b9evgmcugfecqeb.centralindia-01.azurewebsites.net/api/health
```

**Expected Response:**
```json
{
  "status": "healthy",
  "timestamp": "2026-01-17T...",
  "service": "hrms",
  "buildId": "593",  // ← Should match latest build number
  "buildNumber": "593",
  "uptime": 123.45,
  "environment": "production",
  "memory": {
    "used": 45,
    "total": 128
  }
}
```

**What to Check:**
- ✅ `buildId` should match latest Azure Pipeline build number
- ✅ If `buildId` is old → App Service is running old image
- ✅ If `buildId` is `unknown` → BUILD_ID not injected properly

---

### 2. Check Azure App Service Container Logs

**Command:**
```bash
az webapp log tail \
  --name "Etelios-HRMS-Appservice" \
  --resource-group "Etelios-rg" \
  --output table
```

**Expected Output:**
```
🚀 Starting HRMS App Service...
📦 BUILD_ID: 593
🔢 BUILD_NUMBER: 593
🌐 PORT: 3002
```

**What to Check:**
- ✅ BUILD_ID should match latest build number
- ✅ If BUILD_ID is old → Container didn't restart or pulled old image
- ✅ If BUILD_ID missing → Startup script not working

---

### 3. Verify App Service Image Tag

**Command:**
```bash
az webapp config show \
  --name "Etelios-HRMS-Appservice" \
  --resource-group "Etelios-rg" \
  --query "linuxFxVersion"
```

**Expected Output:**
```
DOCKER|eteliosacr-hvawabdbgge7e0fu.azurecr.io/etelios-hrms-hrms:593
```

**What to Check:**
- ✅ Tag should be numeric (e.g., `:593`) NOT `:latest`
- ✅ Tag should match latest build number
- ✅ If tag is `:latest` → Azure Pipeline not using build ID tag

---

### 4. Check ACR Image Tags

**Command:**
```bash
az acr repository show-tags \
  --name eteliosacr-hvawabdbgge7e0fu \
  --repository etelios-hrms-hrms \
  --orderby time_desc \
  --output table
```

**Expected Output:**
```
TAG     CREATED
593     2026-01-17T07:45:00Z
592     2026-01-17T07:30:00Z
591     2026-01-17T07:15:00Z
latest  2026-01-17T07:45:00Z
```

**What to Check:**
- ✅ Latest numeric tag should exist
- ✅ `latest` tag should point to same image as numeric tag
- ✅ If numeric tag missing → Pipeline not tagging correctly

---

### 5. Restart App Service (Force Image Pull)

**Command:**
```bash
az webapp restart \
  --name "Etelios-HRMS-Appservice" \
  --resource-group "Etelios-rg"
```

**Why:**
- Forces App Service to pull latest image from ACR
- Clears any container-level caching
- Ensures fresh container start

**After Restart:**
1. Wait 30-60 seconds for container to start
2. Check health endpoint again (should show new BUILD_ID)
3. Check container logs (should show new BUILD_ID)

---

### 6. Clear Browser Cache

**Manual Steps:**
1. Open browser DevTools (F12)
2. Go to Application tab → Storage
3. Click "Clear site data"
4. Or use Hard Refresh: `Ctrl+Shift+R` (Windows) / `Cmd+Shift+R` (Mac)

**Service Worker Cache:**
```javascript
// In browser console:
navigator.serviceWorker.getRegistrations().then(registrations => {
  registrations.forEach(reg => {
    reg.unregister().then(() => {
      console.log('Service Worker unregistered');
      caches.keys().then(cacheNames => {
        cacheNames.forEach(cacheName => {
          caches.delete(cacheName).then(() => {
            console.log('Cache deleted:', cacheName);
          });
        });
      });
    });
  });
});
```

---

### 7. Verify Cache Headers

**Check HTML Response Headers:**
```bash
curl -I https://etelios-hrms-appservice-b9evgmcugfecqeb.centralindia-01.azurewebsites.net/
```

**Expected Headers:**
```
HTTP/1.1 200 OK
Cache-Control: no-cache, no-store, must-revalidate
Pragma: no-cache
Expires: 0
```

**What to Check:**
- ✅ `Cache-Control: no-cache` for HTML pages
- ✅ Static assets should have `Cache-Control: public, max-age=31536000, immutable`
- ✅ If headers missing → `next.config.js` headers not applied

---

## Troubleshooting

### Issue: Health Endpoint Shows Old BUILD_ID

**Possible Causes:**
1. App Service not restarted after deployment
2. Container using cached image
3. BUILD_ID not injected in Dockerfile

**Solution:**
```bash
# 1. Restart App Service
az webapp restart --name "Etelios-HRMS-Appservice" --resource-group "Etelios-rg"

# 2. Check if image tag is correct
az webapp config show --name "Etelios-HRMS-Appservice" --resource-group "Etelios-rg" --query "linuxFxVersion"

# 3. Verify Dockerfile has BUILD_ID injection
grep -A 2 "ARG BUILD_ID" packages/hrms-mfe/Dockerfile.prod
```

---

### Issue: UI Changes Not Visible

**Possible Causes:**
1. Browser cache serving old HTML
2. Service Worker caching static assets
3. CDN/proxy caching (if using Azure Front Door/CDN)

**Solution:**
1. Clear browser cache (see Step 6)
2. Unregister Service Worker (see Step 6)
3. Check cache headers (see Step 7)
4. Use Incognito/Private window to test

---

### Issue: Build Passes But No Changes

**Possible Causes:**
1. App Service using `:latest` tag (cached)
2. Container not restarting
3. Next.js build cache not cleared

**Solution:**
1. Verify Azure Pipeline uses build ID tag (not `latest`)
2. Check `azure-pipelines.yml`:
   ```yaml
   containers: '$(containerRegistry)/$(imageRepository):$(tag)'
   # Should use $(tag) which is $(Build.BuildId)
   ```
3. Verify Dockerfile clears `.next/cache` before build

---

## Quick Verification Checklist

- [ ] Health endpoint shows correct BUILD_ID
- [ ] Container logs show correct BUILD_ID on startup
- [ ] App Service image tag is numeric (not `latest`)
- [ ] ACR has latest numeric tag
- [ ] App Service restarted after deployment
- [ ] Browser cache cleared
- [ ] Service Worker unregistered
- [ ] Cache headers correct (no-cache for HTML)
- [ ] UI changes visible in Incognito window

---

## Expected Behavior After Fix

1. ✅ Every build creates unique Docker image with BUILD_ID
2. ✅ Azure Pipeline deploys using build ID tag
3. ✅ App Service pulls fresh image (no caching)
4. ✅ Health endpoint shows BUILD_ID
5. ✅ Container logs show BUILD_ID on startup
6. ✅ UI updates immediately after deployment

---

## Next Steps

1. **Run Verification Steps** (1-7 above)
2. **Identify Issue Layer**:
   - If BUILD_ID is old → Deployment issue
   - If BUILD_ID is correct but UI old → Caching issue
   - If BUILD_ID is `unknown` → Build issue
3. **Apply Fixes** based on identified issue
4. **Re-verify** after fixes

---

**Last Updated**: 2026-01-17  
**Status**: Docker source verified ✅ | Deployment verification pending ⏳

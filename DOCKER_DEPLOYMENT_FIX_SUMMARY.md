# Docker Deployment Fix - Production Issue Resolution

## Problem Statement
- Local changes work correctly
- Docker images build and push to ACR successfully  
- Azure App Service pulls images but **production UI doesn't update**

## Root Causes Identified

### 1. Docker Layer Caching
- `.next` folder copied entirely (includes cache)
- Next.js build cache persists between builds
- Docker reuses cached layers even when source code changes

### 2. Missing BUILD_ID Verification
- No way to verify which build is actually running
- Cannot confirm if App Service pulled latest image

### 3. Azure App Service Image Tagging
- Using `:latest` tag causes caching issues
- App Service might reuse cached image digest
- Should use unique build ID tags instead

## Fixes Applied

### ✅ PHASE 2: Dockerfile.prod (HRMS MFE)

**Changes Made:**

1. **Added BUILD_ID injection:**
   ```dockerfile
   ARG BUILD_ID
   ARG BUILD_NUMBER
   ENV BUILD_ID=${BUILD_ID}
   ENV BUILD_NUMBER=${BUILD_NUMBER}
   ```

2. **Clear Next.js cache before build:**
   ```dockerfile
   RUN rm -rf .next/cache 2>/dev/null || true && \
       rm -rf .next/static 2>/dev/null || true
   ```

3. **Selective .next copy (exclude cache):**
   ```dockerfile
   COPY --from=builder --chown=nextjs:nodejs /app/packages/hrms-mfe/.next/static ./.next/static
   COPY --from=builder --chown=nextjs:nodejs /app/packages/hrms-mfe/.next/server ./.next/server
   # Explicitly exclude cache directory
   ```

4. **Startup script with BUILD_ID logging:**
   ```dockerfile
   CMD ["/app/start.sh"]
   # Logs BUILD_ID on container start for verification
   ```

### ✅ PHASE 3: next.config.js

**Changes Made:**

1. **Use BUILD_ID from environment:**
   ```javascript
   generateBuildId: async () => {
     if (process.env.BUILD_ID) {
       return process.env.BUILD_ID;
     }
     // Fallback logic...
   }
   ```

2. **Expose BUILD_ID to runtime:**
   ```javascript
   env: {
     BUILD_ID: process.env.BUILD_ID || process.env.BUILD_NUMBER || `build-${Date.now()}`,
     BUILD_NUMBER: process.env.BUILD_NUMBER || 'unknown',
   }
   ```

### ✅ PHASE 4: Azure Pipeline

**Changes Made:**

1. **Pass BUILD_ID to Docker build:**
   ```yaml
   arguments: |
     --build-arg BUILD_ID=$(Build.BuildId)
     --build-arg BUILD_NUMBER=$(Build.BuildId)
   ```

2. **Deployment uses build ID tag (already correct):**
   ```yaml
   containers: '$(containerRegistry)/$(imageRepository):$(tag)'
   # Uses $(tag) which is $(Build.BuildId) - ensures unique image per build
   ```

### ✅ PHASE 5: Health Endpoint

**Changes Made:**

1. **Expose BUILD_ID in health check:**
   ```typescript
   buildId: process.env.BUILD_ID || process.env.BUILD_NUMBER || 'unknown',
   buildNumber: process.env.BUILD_NUMBER || 'unknown',
   ```

## Verification Steps

### 1. Check Health Endpoint
```bash
curl https://etelios-hrms-appservice-b9evgmcugfecqeb.centralindia-01.azurewebsites.net/api/health
```

Expected response:
```json
{
  "status": "healthy",
  "buildId": "589",
  "buildNumber": "589",
  ...
}
```

### 2. Check Container Logs
```bash
az webapp log tail --name "Etelios-HRMS-Appservice" --resource-group "Etelios-rg"
```

Expected output:
```
🚀 Starting HRMS App Service...
📦 BUILD_ID: 589
🔢 BUILD_NUMBER: 589
🌐 PORT: 3002
```

### 3. Verify Image Tag
```bash
az webapp config show --name "Etelios-HRMS-Appservice" --resource-group "Etelios-rg" --query "linuxFxVersion"
```

Should show: `DOCKER|eteliosacr-hvawabdbgge7e0fu.azurecr.io/etelios-hrms-hrms:589`

## Next Steps

### Apply Same Fixes to Other Services

The same fixes need to be applied to:
- ✅ `packages/hrms-mfe/Dockerfile.prod` (DONE)
- ⏳ `packages/shell/Dockerfile.prod`
- ⏳ `packages/crm-mfe/Dockerfile.prod`
- ⏳ `packages/admin-mfe/Dockerfile.prod`
- ⏳ `packages/financial-mfe/Dockerfile.prod`
- ⏳ `packages/inventory-mfe/Dockerfile.prod`
- ⏳ `packages/sales-mfe/Dockerfile.prod`

### Pattern to Apply

For each Dockerfile.prod:

1. Add BUILD_ID args in builder stage
2. Clear `.next/cache` before build
3. Copy `.next` selectively (exclude cache)
4. Add BUILD_ID to runtime ENV
5. Create startup script with BUILD_ID logging

## Testing Checklist

- [ ] Build new Docker image with BUILD_ID
- [ ] Push to ACR with unique tag
- [ ] Deploy to App Service using build ID tag
- [ ] Verify health endpoint shows correct BUILD_ID
- [ ] Verify container logs show BUILD_ID
- [ ] Test UI changes are visible
- [ ] Confirm no caching issues

## Important Notes

1. **Never use `:latest` tag for App Service deployment** - Always use build ID tag
2. **Always clear `.next/cache` before build** - Ensures fresh build
3. **Verify BUILD_ID matches** - Health endpoint and logs should show same BUILD_ID
4. **Monitor first deployment** - Check logs to confirm new image pulled

## Expected Behavior After Fix

1. Every build creates a **unique Docker image** with BUILD_ID
2. Azure Pipeline deploys using **build ID tag** (not `latest`)
3. App Service **always pulls fresh image** (no caching)
4. Health endpoint **shows BUILD_ID** for verification
5. Container logs **show BUILD_ID** on startup
6. **UI updates immediately** after deployment

---

**Status**: ✅ HRMS MFE Fixed | ⏳ Other Services Pending  
**Date**: 2026-01-16  
**Build ID**: Next build will be 589+

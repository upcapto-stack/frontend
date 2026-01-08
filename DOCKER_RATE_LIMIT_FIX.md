# 🔧 DOCKER HUB RATE LIMIT FIX

**Error:** `429 Too Many Requests - You have reached your unauthenticated pull rate limit`

**Solution:** 3 options to fix Docker Hub rate limiting in Azure Pipelines

---

## 🚀 SOLUTION 1: Docker Hub Authentication (Recommended & Quick)

### Step 1: Create Docker Hub Service Connection

1. **Go to Azure DevOps:**
   - Project Settings → Service connections → New service connection

2. **Select Docker Registry:**
   - Choose "Docker Registry"
   - Click Next

3. **Fill in Details:**
   - **Registry type:** Docker Hub
   - **Docker ID:** Your Docker Hub username
   - **Password:** Your Docker Hub password or access token
   - **Service connection name:** `DockerHub` (exactly this name, as used in pipeline)
   - Check "Grant access permission to all pipelines"
   - Click "Save"

### Step 2: Verify Pipeline

The pipeline is already updated to use Docker Hub login. Just run it!

```yaml
# Already added in azure-pipelines.yml
- task: Docker@2
  displayName: Login to Docker Hub
  inputs:
    command: login
    containerRegistry: 'DockerHub'
  continueOnError: true
```

### Step 3: Run Pipeline

```bash
git add azure-pipelines.yml DOCKER_RATE_LIMIT_FIX.md
git commit -m "fix: add Docker Hub authentication to avoid rate limiting"
git push origin main
```

**✅ DONE! No more rate limit errors.**

---

## 🔐 Docker Hub Account Setup (If you don't have one)

### Option A: Use Free Docker Hub Account

1. **Sign up:** https://hub.docker.com/signup
2. **Verify email**
3. **Get credentials:**
   - Username: Your Docker Hub username
   - Password: Your password

**Rate Limits:**
- Authenticated pulls: **200 pulls per 6 hours**
- Unauthenticated pulls: **100 pulls per 6 hours per IP**

---

### Option B: Create Docker Hub Access Token (More Secure)

1. **Login to Docker Hub:** https://hub.docker.com
2. **Go to Account Settings → Security**
3. **Click "New Access Token"**
4. **Name:** `Azure-DevOps-Pipeline`
5. **Permissions:** Read-only is enough
6. **Copy the token** (you won't see it again!)

**Use this token as password in Azure service connection.**

---

## 🎯 SOLUTION 2: Use Azure Container Registry Base Images (Alternative)

Instead of pulling from Docker Hub, use Azure Container Registry mirror.

### Step 1: Import Node Image to ACR

```bash
# Import node:18-alpine to your ACR
az acr import \
  --name eteliosacr \
  --source docker.io/library/node:18-alpine \
  --image node:18-alpine

# Verify
az acr repository show-tags \
  --name eteliosacr \
  --repository node \
  --output table
```

### Step 2: Update Dockerfiles

Update all `Dockerfile.prod` files to use ACR image:

**Before:**
```dockerfile
FROM node:18-alpine AS base
```

**After:**
```dockerfile
FROM eteliosacr-hvawabdbgge7e0fu.azurecr.io/node:18-alpine AS base
```

**Files to update:**
- `packages/shell/Dockerfile.prod`
- `packages/hrms-mfe/Dockerfile.prod`
- `packages/crm-mfe/Dockerfile.prod`
- `packages/inventory-mfe/Dockerfile.prod`
- `packages/financial-mfe/Dockerfile.prod`
- `packages/sales-mfe/Dockerfile.prod`
- `packages/admin-mfe/Dockerfile.prod`

---

## ⚡ SOLUTION 3: Enable Build Cache (Performance Boost)

Add caching to Azure Pipeline to reduce pulls:

```yaml
# Add before Docker build step
- task: Cache@2
  displayName: Cache Docker layers
  inputs:
    key: 'docker | "$(Agent.OS)" | $(servicePath)/Dockerfile.prod'
    path: $(Pipeline.Workspace)/docker-cache
    cacheHitVar: CACHE_RESTORED

- task: Docker@2
  displayName: Build $(serviceName) image
  inputs:
    command: build
    repository: $(imageRepository)
    dockerfile: '$(Build.SourcesDirectory)/$(servicePath)/Dockerfile.prod'
    containerRegistry: $(dockerRegistryServiceConnection)
    buildContext: '$(Build.SourcesDirectory)'
    arguments: |
      --cache-from $(containerRegistry)/$(imageRepository):latest
      --build-arg BUILDKIT_INLINE_CACHE=1
      --build-arg NEXT_PUBLIC_API_BASE_URL=$(NEXT_PUBLIC_API_BASE_URL)
      # ... other build args
    tags: |
      $(tag)
      latest
```

---

## 🛠️ QUICK FIX SCRIPT

Ab main tumhare liye ek script bana deta hoon jo sabhi Dockerfiles update kar dega ACR image use karne ke liye:

```bash
#!/bin/bash
# Fix Docker Hub rate limit by using Azure ACR

ACR_NAME="eteliosacr-hvawabdbgge7e0fu.azurecr.io"

# Update all Dockerfile.prod files
find packages -name "Dockerfile.prod" -type f | while read file; do
  echo "Updating $file..."
  sed -i '' "s|FROM node:18-alpine|FROM ${ACR_NAME}/node:18-alpine|g" "$file"
done

echo "✅ All Dockerfiles updated to use ACR base image!"
echo ""
echo "Next steps:"
echo "1. Import node:18-alpine to ACR:"
echo "   az acr import --name eteliosacr --source docker.io/library/node:18-alpine --image node:18-alpine"
echo ""
echo "2. Commit and push:"
echo "   git add packages/*/Dockerfile.prod"
echo "   git commit -m 'fix: use ACR base images to avoid Docker Hub rate limit'"
echo "   git push origin main"
```

---

## 📊 COMPARISON OF SOLUTIONS

| Solution | Setup Time | Rate Limit | Cost | Recommended |
|----------|-----------|------------|------|-------------|
| **Docker Hub Login** | 5 min | 200 pulls/6hrs | Free | ✅ YES |
| **ACR Base Images** | 15 min | No limit | ACR storage | ⭐ BEST |
| **Build Cache** | 10 min | Reduced pulls | Free | 👍 GOOD |

---

## 🎯 RECOMMENDED APPROACH (Combo)

Use **both** for best results:

1. ✅ **Docker Hub Authentication** (Quick fix - 5 min)
2. ✅ **ACR Base Images** (Long-term solution - 15 min)
3. ✅ **Build Cache** (Performance boost - 10 min)

---

## 📝 STEP-BY-STEP IMPLEMENTATION

### 🔹 Phase 1: Immediate Fix (5 minutes)

**Add Docker Hub credentials to Azure DevOps:**

1. Go to Azure DevOps → Project Settings
2. Service connections → New → Docker Registry
3. Docker Hub / username / password
4. Name: `DockerHub`
5. Save
6. ✅ Run pipeline again

---

### 🔹 Phase 2: Long-term Solution (15 minutes)

**Import images to ACR:**

```bash
# Login to Azure
az login

# Set ACR name
ACR_NAME="eteliosacr"

# Import node:18-alpine
az acr import \
  --name $ACR_NAME \
  --source docker.io/library/node:18-alpine \
  --image node:18-alpine

# Import node:18-alpine-slim (if using)
az acr import \
  --name $ACR_NAME \
  --source docker.io/library/node:18-alpine-slim \
  --image node:18-alpine-slim

# Verify
az acr repository list --name $ACR_NAME --output table
```

**Update Dockerfiles:**

```bash
# Run the script (will update all Dockerfile.prod files)
chmod +x fix-docker-rate-limit.sh
./fix-docker-rate-limit.sh

# Or manually update each file:
# packages/shell/Dockerfile.prod
# packages/hrms-mfe/Dockerfile.prod
# packages/crm-mfe/Dockerfile.prod
# packages/inventory-mfe/Dockerfile.prod
# packages/financial-mfe/Dockerfile.prod
# packages/sales-mfe/Dockerfile.prod
# packages/admin-mfe/Dockerfile.prod
```

**Commit and push:**

```bash
git add packages/*/Dockerfile.prod
git commit -m "fix: use ACR base images to avoid Docker Hub rate limit"
git push origin main
```

---

### 🔹 Phase 3: Performance Optimization (10 minutes)

Add this to `azure-pipelines.yml` before build step:

```yaml
- task: Cache@2
  displayName: Cache Docker layers
  inputs:
    key: 'docker | "$(Agent.OS)" | $(servicePath)/Dockerfile.prod | $(Build.SourcesDirectory)/package.json'
    path: $(Pipeline.Workspace)/.docker-cache
    restoreKeys: |
      docker | "$(Agent.OS)" | $(servicePath)/Dockerfile.prod
      docker | "$(Agent.OS)"
```

---

## ✅ VERIFICATION

### Test Docker Hub Authentication

```bash
# In Azure Pipeline logs, you should see:
✅ Login to Docker Hub - Succeeded
✅ Build shell image - Succeeded (faster, no rate limit)
```

### Test ACR Base Images

```bash
# In build logs, you should see:
#1 [internal] load metadata for eteliosacr-hvawabdbgge7e0fu.azurecr.io/node:18-alpine
✅ DONE 0.5s (no rate limit error)
```

---

## 🚨 TROUBLESHOOTING

### Issue: Still getting rate limit error after Docker Hub login

**Check:**
1. Service connection name is exactly `DockerHub`
2. Credentials are correct
3. "Grant access permission to all pipelines" is checked
4. Pipeline has `continueOnError: true` (so it doesn't fail)

**Fix:**
```bash
# Verify service connection
Azure DevOps → Project Settings → Service connections → DockerHub → Test connection
```

---

### Issue: ACR image not found

**Check:**
1. Image was imported successfully:
   ```bash
   az acr repository show-tags --name eteliosacr --repository node --output table
   ```

2. ACR name in Dockerfile is correct:
   ```dockerfile
   FROM eteliosacr-hvawabdbgge7e0fu.azurecr.io/node:18-alpine
   ```

3. Pipeline has access to ACR (should already be configured)

---

### Issue: Build is slow

**Solution:** Add build cache (Phase 3)

---

## 📚 RELATED DOCUMENTATION

- [Docker Hub Rate Limiting](https://docs.docker.com/docker-hub/download-rate-limit/)
- [Azure Container Registry](https://docs.microsoft.com/azure/container-registry/)
- [Azure Pipeline Caching](https://docs.microsoft.com/azure/devops/pipelines/release/caching)

---

## 🎯 FINAL CHECKLIST

- [ ] Docker Hub service connection created in Azure DevOps
- [ ] `DockerHub` name matches in pipeline
- [ ] Pipeline updated with Docker login step
- [ ] (Optional) Node image imported to ACR
- [ ] (Optional) Dockerfiles updated to use ACR image
- [ ] (Optional) Build cache enabled
- [ ] Pipeline runs successfully without rate limit errors
- [ ] All 7 services build and deploy successfully

---

## 📞 QUICK HELP

**Still facing issues?**

Check Azure Pipeline logs:
```
Pipeline → Latest run → Logs → "Login to Docker Hub" step
```

Look for:
- ✅ `Login Succeeded`
- ❌ `Error: unauthorized`
- ❌ `Error: invalid credentials`

---

**END OF FIX GUIDE**

# Azure App Service - Build Variables Setup Guide

## Problem
Azure App Service पर deploy करने पर microservices localhost URLs पर redirect हो रहे थे क्योंकि `NEXT_PUBLIC_*` environment variables build time पर set नहीं थे।

## Solution

### Step 1: Azure DevOps Pipeline Variables Set करें

Azure DevOps में **Pipeline Variables** add करें:

1. **Azure DevOps** → **Pipelines** → **Library** → **Variable Groups** (या Pipeline → Edit → Variables)

2. **New Variable Group** बनाएं: `frontend-build-variables`

3. **Variables add करें:**

```
NEXT_PUBLIC_API_BASE_URL = https://your-backend-api.azurewebsites.net/api
NEXT_PUBLIC_CRM_URL = https://etelios-hrms-crm.azurewebsites.net
NEXT_PUBLIC_HRMS_URL = https://etelios-hrms-hrms.azurewebsites.net
NEXT_PUBLIC_INVENTORY_URL = https://etelios-hrms-inventory.azurewebsites.net
NEXT_PUBLIC_FINANCIAL_URL = https://etelios-hrms-financial.azurewebsites.net
NEXT_PUBLIC_SALES_URL = https://etelios-hrms-sales.azurewebsites.net
NEXT_PUBLIC_ADMIN_URL = https://etelios-hrms-admin.azurewebsites.net
```

### Step 2: Pipeline में Variable Group Link करें

`azure-pipelines.yml` में variable group reference add करें:

```yaml
variables:
  - group: frontend-build-variables  # Add this line
  dockerRegistryServiceConnection: 'e46d6136-8e5a-489e-8b54-340a3e6d8f4b'
  containerRegistry: 'eteliosacr-hvawabdbgge7e0fu.azurecr.io'
  # ... rest of variables
```

### Step 3: Dockerfile में ARG Statements Add किए गए

`packages/shell/Dockerfile.prod` में build arguments add किए गए हैं:

```dockerfile
ARG NEXT_PUBLIC_API_BASE_URL
ARG NEXT_PUBLIC_CRM_URL
ARG NEXT_PUBLIC_HRMS_URL
# ... etc

ENV NEXT_PUBLIC_API_BASE_URL=${NEXT_PUBLIC_API_BASE_URL}
ENV NEXT_PUBLIC_CRM_URL=${NEXT_PUBLIC_CRM_URL}
# ... etc
```

### Step 4: Pipeline में Build Arguments Pass किए गए

`azure-pipelines.yml` में build arguments add किए गए हैं:

```yaml
arguments: |
  --build-arg NEXT_PUBLIC_API_BASE_URL=$(NEXT_PUBLIC_API_BASE_URL)
  --build-arg NEXT_PUBLIC_CRM_URL=$(NEXT_PUBLIC_CRM_URL)
  # ... etc
```

## Important Notes

### ✅ Build Time vs Runtime

- **`NEXT_PUBLIC_*` variables** → **Build time** पर embed होते हैं
- Azure App Service **Application Settings** → **Runtime** पर available होते हैं
- इसलिए **build time** पर variables pass करना **जरूरी** है

### ✅ Variable Names

Azure DevOps में variable names **exactly match** करने चाहिए:
- `NEXT_PUBLIC_CRM_URL` (not `CRM_URL`)
- `NEXT_PUBLIC_HRMS_URL` (not `HRMS_URL`)

### ✅ After Setting Variables

1. **Pipeline को re-run करें** - नई images build होंगी
2. **Azure App Service restart करें** - नई images pull होंगी
3. **Verify करें** - Browser में check करें कि localhost redirect नहीं हो रहा

## Verification

### Check Build Logs

Pipeline build logs में check करें:
```
Step 35/36 : RUN pnpm run build
...
NEXT_PUBLIC_CRM_URL=https://etelios-hrms-crm.azurewebsites.net
NEXT_PUBLIC_HRMS_URL=https://etelios-hrms-hrms.azurewebsites.net
```

### Check Browser Network Tab

1. Azure App Service URL open करें
2. Browser DevTools → Network tab
3. Microservice links click करें
4. Verify करें कि requests Azure URLs पर जा रहे हैं, localhost पर नहीं

## Troubleshooting

### Issue: Still redirecting to localhost

**Solution:**
1. Pipeline variables correctly set हैं?
2. Pipeline re-run किया?
3. Azure App Service restart किया?
4. Browser cache clear किया?

### Issue: Variables not found in build

**Solution:**
1. Variable group pipeline में linked है?
2. Variable names exactly match कर रहे हैं?
3. Variables marked as "Settable at queue time" हैं?

## Summary

✅ **Dockerfile.prod** - ARG statements added
✅ **azure-pipelines.yml** - Build arguments added
✅ **Azure DevOps** - Pipeline variables set करें
✅ **Rebuild** - Pipeline run करें
✅ **Restart** - Azure App Service restart करें

Ab microservices Azure URLs पर redirect होंगे, localhost पर नहीं! 🎉


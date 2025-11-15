# 🔴 PIPELINE VARIABLES MISSING - EXACT ISSUE

## ✅ Dockerfile - CORRECT

**File:** `packages/shell/Dockerfile.prod`

```dockerfile
# Lines 32-38: ARG statements ✅
ARG NEXT_PUBLIC_API_BASE_URL
ARG NEXT_PUBLIC_CRM_URL
ARG NEXT_PUBLIC_HRMS_URL
ARG NEXT_PUBLIC_INVENTORY_URL
ARG NEXT_PUBLIC_FINANCIAL_URL
ARG NEXT_PUBLIC_SALES_URL
ARG NEXT_PUBLIC_ADMIN_URL

# Lines 45-51: ENV statements ✅
ENV NEXT_PUBLIC_API_BASE_URL=${NEXT_PUBLIC_API_BASE_URL}
ENV NEXT_PUBLIC_CRM_URL=${NEXT_PUBLIC_CRM_URL}
ENV NEXT_PUBLIC_HRMS_URL=${NEXT_PUBLIC_HRMS_URL}
# ... etc
```

**Status:** ✅ Dockerfile sahi hai!

---

## ❌ Pipeline - VARIABLES MISSING

**File:** `azure-pipelines.yml`

### Current Code (WRONG):

```yaml
# Lines 30-37: Variables section
variables:
  dockerRegistryServiceConnection: 'e46d6136-8e5a-489e-8b54-340a3e6d8f4b'
  containerRegistry: 'eteliosacr-hvawabdbgge7e0fu.azurecr.io'
  tag: '$(Build.BuildId)'
  vmImageName: 'ubuntu-latest'
  # ❌ NEXT_PUBLIC_* variables MISSING!

# Lines 94-101: Build arguments (trying to use undefined variables)
arguments: |
  --build-arg NEXT_PUBLIC_API_BASE_URL=$(NEXT_PUBLIC_API_BASE_URL)  # ❌ Undefined!
  --build-arg NEXT_PUBLIC_CRM_URL=$(NEXT_PUBLIC_CRM_URL)  # ❌ Undefined!
  --build-arg NEXT_PUBLIC_HRMS_URL=$(NEXT_PUBLIC_HRMS_URL)  # ❌ Undefined!
  # ... etc
```

### Problem:

1. Pipeline `$(NEXT_PUBLIC_HRMS_URL)` use kar raha hai
2. But `variables:` section mein ye define nahi hai
3. Result: Empty/undefined values pass honge
4. Docker build mein ARG = undefined
5. Next.js bundle mein `undefined` embed hoga
6. Code mein fallback: `undefined || 'localhost'` = `'localhost'`

---

## 🔧 SOLUTION

### Option 1: Add Variables in Pipeline (Direct)

```yaml
variables:
  dockerRegistryServiceConnection: 'e46d6136-8e5a-489e-8b54-340a3e6d8f4b'
  containerRegistry: 'eteliosacr-hvawabdbgge7e0fu.azurecr.io'
  tag: '$(Build.BuildId)'
  vmImageName: 'ubuntu-latest'
  
  # ✅ ADD THESE:
  NEXT_PUBLIC_API_BASE_URL: 'https://your-backend-api.azurewebsites.net/api'
  NEXT_PUBLIC_CRM_URL: 'https://etelios-hrms-crm.azurewebsites.net'
  NEXT_PUBLIC_HRMS_URL: 'https://etelios-hrms-hrms.azurewebsites.net'
  NEXT_PUBLIC_INVENTORY_URL: 'https://etelios-hrms-inventory.azurewebsites.net'
  NEXT_PUBLIC_FINANCIAL_URL: 'https://etelios-hrms-financial.azurewebsites.net'
  NEXT_PUBLIC_SALES_URL: 'https://etelios-hrms-sales.azurewebsites.net'
  NEXT_PUBLIC_ADMIN_URL: 'https://etelios-hrms-admin.azurewebsites.net'
```

**Note:** Hardcoding values in YAML is not recommended for production. Use Option 2 instead.

---

### Option 2: Use Variable Group (RECOMMENDED)

#### Step 1: Create Variable Group in Azure DevOps

1. Go to **Azure DevOps** → **Pipelines** → **Library**
2. Click **+ Variable group**
3. Name: `frontend-build-variables`
4. Add variables:
   - `NEXT_PUBLIC_API_BASE_URL` = `https://your-backend-api.azurewebsites.net/api`
   - `NEXT_PUBLIC_CRM_URL` = `https://etelios-hrms-crm.azurewebsites.net`
   - `NEXT_PUBLIC_HRMS_URL` = `https://etelios-hrms-hrms.azurewebsites.net`
   - `NEXT_PUBLIC_INVENTORY_URL` = `https://etelios-hrms-inventory.azurewebsites.net`
   - `NEXT_PUBLIC_FINANCIAL_URL` = `https://etelios-hrms-financial.azurewebsites.net`
   - `NEXT_PUBLIC_SALES_URL` = `https://etelios-hrms-sales.azurewebsites.net`
   - `NEXT_PUBLIC_ADMIN_URL` = `https://etelios-hrms-admin.azurewebsites.net`

#### Step 2: Reference Variable Group in Pipeline

```yaml
variables:
  # ✅ ADD THIS LINE:
  - group: frontend-build-variables
  
  # Existing variables:
  dockerRegistryServiceConnection: 'e46d6136-8e5a-489e-8b54-340a3e6d8f4b'
  containerRegistry: 'eteliosacr-hvawabdbgge7e0fu.azurecr.io'
  tag: '$(Build.BuildId)'
  vmImageName: 'ubuntu-latest'
```

**Note:** Variable group se variables automatically available ho jayenge, `$(NEXT_PUBLIC_HRMS_URL)` kaam karega.

---

### Option 3: Set in Pipeline Variables (UI)

1. Go to **Azure DevOps** → **Pipelines** → Your Pipeline → **Edit**
2. Click **Variables** button (top right)
3. Add variables:
   - `NEXT_PUBLIC_API_BASE_URL`
   - `NEXT_PUBLIC_CRM_URL`
   - `NEXT_PUBLIC_HRMS_URL`
   - etc.
4. Set values for each
5. Save

**Note:** Variables UI se set karne se bhi `$(NEXT_PUBLIC_HRMS_URL)` kaam karega.

---

## 🔍 VERIFICATION

### Check 1: Pipeline Run Logs

Pipeline run ke logs mein check karo:

```
##[section]Starting: Build and push shell image
##[command]docker build --build-arg NEXT_PUBLIC_HRMS_URL=https://etelios-hrms-hrms.azurewebsites.net ...
```

Agar values empty dikh rahe hain, to variables set nahi hain.

### Check 2: Docker Build Logs

```
Step 35/36 : RUN pnpm run build
...
NEXT_PUBLIC_HRMS_URL=https://etelios-hrms-hrms.azurewebsites.net
```

Agar undefined ya empty dikh raha hai, to build arguments pass nahi ho rahe.

### Check 3: Browser Console

Production app mein browser console:

```javascript
console.log(process.env.NEXT_PUBLIC_HRMS_URL)
// Should show: "https://etelios-hrms-hrms.azurewebsites.net"
// If undefined, build time pe set nahi hua
```

---

## 📋 SUMMARY

**Issue:**
- ✅ Dockerfile correct hai
- ❌ Pipeline mein `NEXT_PUBLIC_*` variables define nahi hain
- ❌ Build arguments empty/undefined pass ho rahe hain
- ❌ Next.js bundle mein undefined embed ho raha hai
- ❌ Code mein localhost fallback use ho raha hai

**Solution:**
1. Azure DevOps mein Variable Group banao
2. Pipeline mein variable group reference add karo
3. Ya Pipeline Variables UI se set karo
4. Pipeline re-run karo
5. New Docker images build hongi with correct values

---

**Report End**




# 🚀 Separate App Service Deployment Checklist

## Pipeline aur Dockerfile Configuration Guide

### ✅ 1. Azure Pipeline Variables (Variable Group: `frontend-build-variables-prod`)

**Location:** Azure DevOps → Pipelines → Library → Variable groups → `frontend-build-variables-prod`

**Required Variables (8 total - MUST HAVE):**

| Variable Name | Actual Value | Description |
|--------------|--------------|-------------|
| `NEXT_PUBLIC_API_BASE_URL` | `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api` | Backend API base URL ✅ |
| `NEXT_PUBLIC_SHELL_URL` | `https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net` | Shell App Service URL |
| `NEXT_PUBLIC_CRM_URL` | `https://etelios-crm-appservice-ekh3eqbjdbdhhcdb.centralindia-01.azurewebsites.net` | CRM App Service URL |
| `NEXT_PUBLIC_HRMS_URL` | `https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net` | HRMS App Service URL |
| `NEXT_PUBLIC_INVENTORY_URL` | `https://etelios-inventory-appservice-h3gpdha9c2htcphy.centralindia-01.azurewebsites.net` | Inventory App Service URL |
| `NEXT_PUBLIC_FINANCIAL_URL` | `https://etelios-financial-appservice-grdfd2d9ekd7bhdn.centralindia-01.azurewebsites.net` | Financial App Service URL |
| `NEXT_PUBLIC_SALES_URL` | `https://etelios-sales-appservice-fqbgh6cvcxdzdngv.centralindia-01.azurewebsites.net` | Sales App Service URL |
| `NEXT_PUBLIC_ADMIN_URL` | `https://etelios-admin-appservice-gfgyakdtdcgph6a3.centralindia-01.azurewebsites.net` | Admin App Service URL |

**Optional Service-Specific Variables (HRMS ke liye):**

| Variable Name | Example Value | Description |
|--------------|---------------|-------------|
| `NEXT_PUBLIC_HRMS_API_URL` | `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/hrms` | HRMS-specific API endpoint |
| `NEXT_PUBLIC_PAYROLL_API_URL` | `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/payroll` | Payroll service API (optional) |
| `NEXT_PUBLIC_HR_SERVICE_URL` | `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/hr` | HR service API (optional) |
| `NEXT_PUBLIC_ATTENDANCE_SERVICE_URL` | `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/attendance` | Attendance service API (optional) |
| `NEXT_PUBLIC_FINANCIAL_SERVICE_URL` | `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/financial` | Financial service API (optional) |

**Important Notes:**
- ✅ Sabhi URLs **full HTTPS URLs** hain (no trailing slash)
- ✅ Ye variables **BUILD TIME** mein use hote hain (Next.js requirement)
- ✅ Variable group ko pipeline se link karna zaroori hai

---

### ✅ 2. Pipeline Configuration (`azure-pipelines.yml`)

**Current Status:** ✅ Already configured correctly

**Build Arguments (Lines 131-139):**
```yaml
arguments: |
  --build-arg NEXT_PUBLIC_API_BASE_URL=$(NEXT_PUBLIC_API_BASE_URL)
  --build-arg NEXT_PUBLIC_CRM_URL=$(NEXT_PUBLIC_CRM_URL)
  --build-arg NEXT_PUBLIC_HRMS_URL=$(NEXT_PUBLIC_HRMS_URL)
  --build-arg NEXT_PUBLIC_INVENTORY_URL=$(NEXT_PUBLIC_INVENTORY_URL)
  --build-arg NEXT_PUBLIC_FINANCIAL_URL=$(NEXT_PUBLIC_FINANCIAL_URL)
  --build-arg NEXT_PUBLIC_SALES_URL=$(NEXT_PUBLIC_SALES_URL)
  --build-arg NEXT_PUBLIC_ADMIN_URL=$(NEXT_PUBLIC_ADMIN_URL)
  --build-arg NEXT_PUBLIC_SHELL_URL=$(NEXT_PUBLIC_SHELL_URL)
```

**App Service Names (Lines 51-64):** ✅ Updated with actual names
```yaml
- name: shellAppServiceName
  value: 'etelios-shell-appservice-ewgde3dpewhubzhs'
- name: crmAppServiceName
  value: 'etelios-crm-appservice-ekh3eqbjdbdhhcdb'
- name: hrmsAppServiceName
  value: 'etelios-hrms-appservice-b9evgmcugfecgqeb'
- name: inventoryAppServiceName
  value: 'etelios-inventory-appservice-h3gpdha9c2htcphy'
- name: financialAppServiceName
  value: 'etelios-financial-appservice-grdfd2d9ekd7bhdn'
- name: salesAppServiceName
  value: 'etelios-sales-appservice-fqbgh6cvcxdzdngv'
- name: adminAppServiceName
  value: 'etelios-admin-appservice-gfgyakdtdcgph6a3'
```

**Verification:**
- ✅ Sabhi 8 build args present hain
- ✅ Sabhi 7 app service names defined hain
- ✅ Resource group name set hai

---

### ✅ 3. Dockerfile.prod Configuration

**Current Status:** ✅ All Dockerfiles already have required ARGs and ENVs

**Required in ALL Dockerfile.prod files:**

#### 3.1 Build Arguments (ARG section)
```dockerfile
ARG NEXT_PUBLIC_API_BASE_URL
ARG NEXT_PUBLIC_CRM_URL
ARG NEXT_PUBLIC_HRMS_URL
ARG NEXT_PUBLIC_INVENTORY_URL
ARG NEXT_PUBLIC_FINANCIAL_URL
ARG NEXT_PUBLIC_SALES_URL
ARG NEXT_PUBLIC_ADMIN_URL
ARG NEXT_PUBLIC_SHELL_URL
```

#### 3.2 Environment Variables (ENV section)
```dockerfile
ENV NEXT_PUBLIC_API_BASE_URL=${NEXT_PUBLIC_API_BASE_URL}
ENV NEXT_PUBLIC_CRM_URL=${NEXT_PUBLIC_CRM_URL}
ENV NEXT_PUBLIC_HRMS_URL=${NEXT_PUBLIC_HRMS_URL}
ENV NEXT_PUBLIC_INVENTORY_URL=${NEXT_PUBLIC_INVENTORY_URL}
ENV NEXT_PUBLIC_FINANCIAL_URL=${NEXT_PUBLIC_FINANCIAL_URL}
ENV NEXT_PUBLIC_SALES_URL=${NEXT_PUBLIC_SALES_URL}
ENV NEXT_PUBLIC_ADMIN_URL=${NEXT_PUBLIC_ADMIN_URL}
ENV NEXT_PUBLIC_SHELL_URL=${NEXT_PUBLIC_SHELL_URL}
```

#### 3.3 Port Configuration (Service-specific)

| Service | Port | EXPOSE | ENV PORT |
|---------|------|--------|----------|
| Shell | 3000 | `EXPOSE 3000` | `ENV PORT=3000` |
| CRM | 3001 | `EXPOSE 3001` | `ENV PORT=3001` |
| HRMS | 3002 | `EXPOSE 3002` | `ENV PORT=3002` |
| Inventory | 3003 | `EXPOSE 3003` | `ENV PORT=3003` |
| Financial | 3004 | `EXPOSE 3004` | `ENV PORT=3004` |
| Sales | 3005 | `EXPOSE 3005` | `ENV PORT=3005` |
| Admin | 3006 | `EXPOSE 3006` | `ENV PORT=3006` |

**Files to Verify:**
- ✅ `packages/shell/Dockerfile.prod`
- ✅ `packages/crm-mfe/Dockerfile.prod`
- ✅ `packages/hrms-mfe/Dockerfile.prod`
- ✅ `packages/inventory-mfe/Dockerfile.prod`
- ✅ `packages/financial-mfe/Dockerfile.prod`
- ✅ `packages/sales-mfe/Dockerfile.prod`
- ✅ `packages/admin-mfe/Dockerfile.prod`

---

### ✅ 4. Azure App Service Configuration

**Location:** Azure Portal → App Service → Configuration → Application settings

#### 4.1 Shell App Service (`etelios-hrms-shell`)

**Required Settings:**
```
NODE_ENV = production
NEXT_TELEMETRY_DISABLED = 1
PORT = 3000
WEBSITES_PORT = 3000
HOSTNAME = 0.0.0.0
NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_SHELL_URL = https://etelios-hrms-shell.azurewebsites.net
NEXT_PUBLIC_CRM_URL = https://etelios-hrms-crm.azurewebsites.net
NEXT_PUBLIC_HRMS_URL = https://etelios-hrms-hrms.azurewebsites.net
NEXT_PUBLIC_INVENTORY_URL = https://etelios-hrms-inventory.azurewebsites.net
NEXT_PUBLIC_FINANCIAL_URL = https://etelios-hrms-financial.azurewebsites.net
NEXT_PUBLIC_SALES_URL = https://etelios-hrms-sales.azurewebsites.net
NEXT_PUBLIC_ADMIN_URL = https://etelios-hrms-admin.azurewebsites.net
```

#### 4.2 CRM App Service (`etelios-hrms-crm`)

**Required Settings:**
```
NODE_ENV = production
NEXT_TELEMETRY_DISABLED = 1
PORT = 3001
WEBSITES_PORT = 3001
HOSTNAME = 0.0.0.0
NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_CRM_URL = https://etelios-hrms-crm.azurewebsites.net
NEXT_PUBLIC_SHELL_URL = https://etelios-hrms-shell.azurewebsites.net
```

#### 4.3 HRMS App Service (`etelios-hrms-hrms`)

**Required Settings:**
```
NODE_ENV = production
NEXT_TELEMETRY_DISABLED = 1
PORT = 3002
WEBSITES_PORT = 3002
HOSTNAME = 0.0.0.0
NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_HRMS_URL = https://etelios-hrms-hrms.azurewebsites.net
  NEXT_PUBLIC_HRMS_API_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/hrms
NEXT_PUBLIC_SHELL_URL = https://etelios-hrms-shell.azurewebsites.net
```

#### 4.4 Inventory App Service (`etelios-hrms-inventory`)

**Required Settings:**
```
NODE_ENV = production
NEXT_TELEMETRY_DISABLED = 1
PORT = 3003
WEBSITES_PORT = 3003
HOSTNAME = 0.0.0.0
NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_INVENTORY_URL = https://etelios-hrms-inventory.azurewebsites.net
NEXT_PUBLIC_SHELL_URL = https://etelios-hrms-shell.azurewebsites.net
```

#### 4.5 Financial App Service (`etelios-hrms-financial`)

**Required Settings:**
```
NODE_ENV = production
NEXT_TELEMETRY_DISABLED = 1
PORT = 3004
WEBSITES_PORT = 3004
HOSTNAME = 0.0.0.0
NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_FINANCIAL_URL = https://etelios-hrms-financial.azurewebsites.net
NEXT_PUBLIC_SHELL_URL = https://etelios-hrms-shell.azurewebsites.net
```

#### 4.6 Sales App Service (`etelios-hrms-sales`)

**Required Settings:**
```
NODE_ENV = production
NEXT_TELEMETRY_DISABLED = 1
PORT = 3005
WEBSITES_PORT = 3005
HOSTNAME = 0.0.0.0
NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_SALES_URL = https://etelios-hrms-sales.azurewebsites.net
NEXT_PUBLIC_SHELL_URL = https://etelios-hrms-shell.azurewebsites.net
```

#### 4.7 Admin App Service (`etelios-hrms-admin`)

**Required Settings:**
```
NODE_ENV = production
NEXT_TELEMETRY_DISABLED = 1
PORT = 3006
WEBSITES_PORT = 3006
HOSTNAME = 0.0.0.0
NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_ADMIN_URL = https://etelios-hrms-admin.azurewebsites.net
NEXT_PUBLIC_SHELL_URL = https://etelios-hrms-shell.azurewebsites.net
```

---

### ✅ 5. Quick Verification Checklist

#### Pipeline Variables
- [ ] Variable group `frontend-build-variables-prod` exists
- [ ] All 8 variables set with correct production URLs
- [ ] Variable group linked to pipeline

#### Pipeline Configuration
- [ ] All 8 build args in `azure-pipelines.yml` (lines 131-139)
- [ ] All 7 app service names defined (lines 51-64)
- [ ] Resource group name set correctly

#### Dockerfiles
- [ ] All 7 Dockerfile.prod files have 8 ARG statements
- [ ] All 7 Dockerfile.prod files have 8 ENV statements
- [ ] Correct PORT and EXPOSE for each service

#### App Services
- [ ] All 7 App Services created in Azure
- [ ] Each App Service has correct PORT and WEBSITES_PORT
- [ ] Each App Service has NEXT_PUBLIC_SHELL_URL set
- [ ] Each App Service has its own NEXT_PUBLIC_*_URL set
- [ ] Shell App Service has all 7 microservice URLs

---

### 📝 Important Notes

1. **Build Time vs Runtime:**
   - `NEXT_PUBLIC_*` variables **MUST** be set at BUILD TIME (Dockerfile ARG/ENV)
   - App Service Configuration settings are for runtime only (not used for Next.js build)

2. **URL Format:**
   - ✅ Correct: `https://etelios-hrms-shell.azurewebsites.net`
   - ❌ Wrong: `https://etelios-hrms-shell.azurewebsites.net/` (no trailing slash)

3. **Variable Group:**
   - Variable group name: `frontend-build-variables-prod`
   - Must be linked in pipeline YAML: `- group: frontend-build-variables-prod`

4. **Deployment Order:**
   - Deploy all services in parallel (pipeline already configured)
   - Shell can be deployed first or last (doesn't matter)

---

### 🔍 Current Status

✅ **Pipeline:** All build args present  
✅ **Dockerfiles:** All ARGs and ENVs present  
✅ **Code:** All URLs use environment variables  
✅ **Configuration:** Ready for deployment  

**Next Steps:**
1. Create Variable Group in Azure DevOps
2. Set all 8 variables with production URLs
3. Update App Service names in pipeline if different
4. Run pipeline to deploy

---

**Last Updated:** 2025-01-27


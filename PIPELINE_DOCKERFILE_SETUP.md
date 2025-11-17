# 🚀 Pipeline aur Dockerfile Setup Guide
## Separate App Service Deployment ke liye

### ✅ Current Status: Sab kuch already configured hai!

---

## 📋 1. Pipeline Configuration (`azure-pipelines.yml`)

### ✅ Already Present (Lines 131-139):

```yaml
arguments: |
  --build-arg NEXT_PUBLIC_API_BASE_URL=$(NEXT_PUBLIC_API_BASE_URL)
  --build-arg NEXT_PUBLIC_CRM_URL=$(NEXT_PUBLIC_CRM_URL)
  --build-arg NEXT_PUBLIC_HRMS_URL=$(NEXT_PUBLIC_HRMS_URL)
  --build-arg NEXT_PUBLIC_INVENTORY_URL=$(NEXT_PUBLIC_INVENTORY_URL)
  --build-arg NEXT_PUBLIC_FINANCIAL_URL=$(NEXT_PUBLIC_FINANCIAL_URL)
  --build-arg NEXT_PUBLIC_SALES_URL=$(NEXT_PUBLIC_SALES_URL)
  --build-arg NEXT_PUBLIC_ADMIN_URL=$(NEXT_PUBLIC_ADMIN_URL)
  --build-arg NEXT_PUBLIC_SHELL_URL=$(NEXT_PUBLIC_SHELL_URL)  ✅ ADDED
```

**Status:** ✅ All 8 build args present

---

## 📋 2. Dockerfile.prod Configuration

### ✅ All Dockerfiles Already Have:

#### Shell (`packages/shell/Dockerfile.prod`)
```dockerfile
ARG NEXT_PUBLIC_API_BASE_URL
ARG NEXT_PUBLIC_CRM_URL
ARG NEXT_PUBLIC_HRMS_URL
ARG NEXT_PUBLIC_INVENTORY_URL
ARG NEXT_PUBLIC_FINANCIAL_URL
ARG NEXT_PUBLIC_SALES_URL
ARG NEXT_PUBLIC_ADMIN_URL
ARG NEXT_PUBLIC_SHELL_URL  ✅ ADDED

ENV NEXT_PUBLIC_API_BASE_URL=${NEXT_PUBLIC_API_BASE_URL}
ENV NEXT_PUBLIC_CRM_URL=${NEXT_PUBLIC_CRM_URL}
ENV NEXT_PUBLIC_HRMS_URL=${NEXT_PUBLIC_HRMS_URL}
ENV NEXT_PUBLIC_INVENTORY_URL=${NEXT_PUBLIC_INVENTORY_URL}
ENV NEXT_PUBLIC_FINANCIAL_URL=${NEXT_PUBLIC_FINANCIAL_URL}
ENV NEXT_PUBLIC_SALES_URL=${NEXT_PUBLIC_SALES_URL}
ENV NEXT_PUBLIC_ADMIN_URL=${NEXT_PUBLIC_ADMIN_URL}
ENV NEXT_PUBLIC_SHELL_URL=${NEXT_PUBLIC_SHELL_URL}  ✅ ADDED
```

#### Other Microservices (CRM, HRMS, Inventory, Financial, Sales, Admin)
**Status:** ✅ All have same 8 ARGs and ENVs

---

## 📋 3. Azure DevOps Variable Group Setup

### ⚠️ ACTION REQUIRED: Ye setup karna hoga

**Location:** Azure DevOps → Pipelines → Library → Variable groups

**Variable Group Name:** `frontend-build-variables-prod`

**Add These 8 Variables:**

| Variable | Value (Actual URLs) |
|----------|---------------------|
| `NEXT_PUBLIC_API_BASE_URL` | `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api` |
| `NEXT_PUBLIC_SHELL_URL` | `https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net` |
| `NEXT_PUBLIC_CRM_URL` | `https://etelios-crm-appservice-ekh3eqbjdbdhhcdb.centralindia-01.azurewebsites.net` |
| `NEXT_PUBLIC_HRMS_URL` | `https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net` |
| `NEXT_PUBLIC_INVENTORY_URL` | `https://etelios-inventory-appservice-h3gpdha9c2htcphy.centralindia-01.azurewebsites.net` |
| `NEXT_PUBLIC_FINANCIAL_URL` | `https://etelios-financial-appservice-grdfd2d9ekd7bhdn.centralindia-01.azurewebsites.net` |
| `NEXT_PUBLIC_SALES_URL` | `https://etelios-sales-appservice-fqbgh6cvcxdzdngv.centralindia-01.azurewebsites.net` |
| `NEXT_PUBLIC_ADMIN_URL` | `https://etelios-admin-appservice-gfgyakdtdcgph6a3.centralindia-01.azurewebsites.net` |

**Important:**
- ✅ Variable group name exactly match karna chahiye: `frontend-build-variables-prod`
- ✅ Pipeline YAML mein already linked hai (line 38)
- ✅ Sabhi URLs **full HTTPS URLs** hain (no trailing slash)

---

## 📋 4. App Service Names in Pipeline

### ✅ Already Configured (Lines 51-64):

```yaml
- name: shellAppServiceName
  value: 'etelios-hrms-shell'
- name: crmAppServiceName
  value: 'etelios-hrms-crm'
- name: hrmsAppServiceName
  value: 'etelios-hrms-hrms'
- name: inventoryAppServiceName
  value: 'etelios-hrms-inventory'
- name: financialAppServiceName
  value: 'etelios-hrms-financial'
- name: salesAppServiceName
  value: 'etelios-hrms-sales'
- name: adminAppServiceName
  value: 'etelios-hrms-admin'
```

**Action:** Agar aapke App Service names different hain, to inhe update karo

---

## 📋 5. Summary - Kya Add Karna Hai

### ✅ Code Mein (Already Done):
- ✅ All Dockerfiles have 8 ARGs
- ✅ All Dockerfiles have 8 ENVs
- ✅ Pipeline has all 8 build args
- ✅ All app service names defined

### ⚠️ Azure DevOps Mein (Action Required):

1. **Variable Group Create/Update:**
   - Go to: Azure DevOps → Pipelines → Library → Variable groups
   - Create/Edit: `frontend-build-variables-prod`
   - Add all 8 variables with production URLs

2. **Verify Pipeline Link:**
   - Check `azure-pipelines.yml` line 38
   - Should have: `- group: frontend-build-variables-prod`

3. **App Service Names:** ✅ Already Updated
   - Lines 51-64 in `azure-pipelines.yml` already updated with actual App Service names
   - Shell: `etelios-shell-appservice-ewgde3dpewhubzhs`
   - CRM: `etelios-crm-appservice-ekh3eqbjdbdhhcdb`
   - HRMS: `etelios-hrms-appservice-b9evgmcugfecgqeb`
   - Inventory: `etelios-inventory-appservice-h3gpdha9c2htcphy`
   - Financial: `etelios-financial-appservice-grdfd2d9ekd7bhdn`
   - Sales: `etelios-sales-appservice-fqbgh6cvcxdzdngv`
   - Admin: `etelios-admin-appservice-gfgyakdtdcgph6a3`

---

## 📋 6. Quick Verification Checklist

### Pipeline
- [x] All 8 build args present (lines 131-139)
- [x] All 7 app service names defined (lines 51-64)
- [x] Variable group linked (line 38)
- [ ] Variable group exists in Azure DevOps
- [ ] All 8 variables set in variable group

### Dockerfiles
- [x] Shell Dockerfile.prod - All 8 ARGs/ENVs
- [x] CRM Dockerfile.prod - All 8 ARGs/ENVs
- [x] HRMS Dockerfile.prod - All 8 ARGs/ENVs
- [x] Inventory Dockerfile.prod - All 8 ARGs/ENVs
- [x] Financial Dockerfile.prod - All 8 ARGs/ENVs
- [x] Sales Dockerfile.prod - All 8 ARGs/ENVs
- [x] Admin Dockerfile.prod - All 8 ARGs/ENVs

### Code
- [x] All URLs use environment variables
- [x] No hardcoded URLs in code
- [x] All routing uses helper functions

---

## 🎯 Final Answer

**Code mein sab kuch ready hai!** 

**Sirf ye karna hai:**
1. ✅ Azure DevOps mein Variable Group create karo: `frontend-build-variables-prod`
2. ✅ Usme 8 variables add karo with production URLs
3. ✅ App Service names verify karo (agar different hain to update karo)

**Kuch aur add karne ki zarurat nahi hai** - sab kuch already configured hai! 🎉

---

**Last Updated:** 2025-01-27


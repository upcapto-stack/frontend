# 🚀 App Service URLs - Production Configuration

**Last Updated:** 2025-01-27  
**Region:** Central India (centralindia-01)

---

## 📋 App Service Names & URLs

### ✅ All App Services Created

| Service | App Service Name | URL |
|---------|------------------|-----|
| **Shell** | `etelios-shell-appservice-ewgde3dpewhubzhs` | https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net |
| **CRM** | `etelios-crm-appservice-ekh3eqbjdbdhhcdb` | https://etelios-crm-appservice-ekh3eqbjdbdhhcdb.centralindia-01.azurewebsites.net |
| **HRMS** | `etelios-hrms-appservice-b9evgmcugfecgqeb` | https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net |
| **Inventory** | `etelios-inventory-appservice-h3gpdha9c2htcphy` | https://etelios-inventory-appservice-h3gpdha9c2htcphy.centralindia-01.azurewebsites.net |
| **Financial** | `etelios-financial-appservice-grdfd2d9ekd7bhdn` | https://etelios-financial-appservice-grdfd2d9ekd7bhdn.centralindia-01.azurewebsites.net |
| **Sales** | `etelios-sales-appservice-fqbgh6cvcxdzdngv` | https://etelios-sales-appservice-fqbgh6cvcxdzdngv.centralindia-01.azurewebsites.net |
| **Admin** | `etelios-admin-appservice-gfgyakdtdcgph6a3` | https://etelios-admin-appservice-gfgyakdtdcgph6a3.centralindia-01.azurewebsites.net |

---

## 🔧 Azure DevOps Variable Group Configuration

### Variable Group: `frontend-build-variables-prod`

**Copy these exact values to Azure DevOps Variable Group:**

```
NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_SHELL_URL = https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net
NEXT_PUBLIC_CRM_URL = https://etelios-crm-appservice-ekh3eqbjdbdhhcdb.centralindia-01.azurewebsites.net
NEXT_PUBLIC_HRMS_URL = https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net
NEXT_PUBLIC_INVENTORY_URL = https://etelios-inventory-appservice-h3gpdha9c2htcphy.centralindia-01.azurewebsites.net
NEXT_PUBLIC_FINANCIAL_URL = https://etelios-financial-appservice-grdfd2d9ekd7bhdn.centralindia-01.azurewebsites.net
NEXT_PUBLIC_SALES_URL = https://etelios-sales-appservice-fqbgh6cvcxdzdngv.centralindia-01.azurewebsites.net
NEXT_PUBLIC_ADMIN_URL = https://etelios-admin-appservice-gfgyakdtdcgph6a3.centralindia-01.azurewebsites.net
```

**⚠️ Important Notes:**
- ✅ **Backend API Gateway:** `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net` (Operational)
- Remove trailing slashes (`/`) from URLs
- Use HTTPS (not HTTP)
- All URLs are case-sensitive

---

## 📝 App Service Application Settings

### For Each App Service, Add These Settings:

**Shell App Service (`etelios-shell-appservice-ewgde3dpewhubzhs`):**
```
NODE_ENV = production
NEXT_TELEMETRY_DISABLED = 1
PORT = 3000
WEBSITES_PORT = 3000
HOSTNAME = 0.0.0.0
NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_SHELL_URL = https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net
NEXT_PUBLIC_CRM_URL = https://etelios-crm-appservice-ekh3eqbjdbdhhcdb.centralindia-01.azurewebsites.net
NEXT_PUBLIC_HRMS_URL = https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net
NEXT_PUBLIC_INVENTORY_URL = https://etelios-inventory-appservice-h3gpdha9c2htcphy.centralindia-01.azurewebsites.net
NEXT_PUBLIC_FINANCIAL_URL = https://etelios-financial-appservice-grdfd2d9ekd7bhdn.centralindia-01.azurewebsites.net
NEXT_PUBLIC_SALES_URL = https://etelios-sales-appservice-fqbgh6cvcxdzdngv.centralindia-01.azurewebsites.net
NEXT_PUBLIC_ADMIN_URL = https://etelios-admin-appservice-gfgyakdtdcgph6a3.centralindia-01.azurewebsites.net
```

**CRM App Service (`etelios-crm-appservice-ekh3eqbjdbdhhcdb`):**
```
NODE_ENV = production
NEXT_TELEMETRY_DISABLED = 1
PORT = 3001
WEBSITES_PORT = 3001
HOSTNAME = 0.0.0.0
NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_SHELL_URL = https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net
NEXT_PUBLIC_CRM_URL = https://etelios-crm-appservice-ekh3eqbjdbdhhcdb.centralindia-01.azurewebsites.net
NEXT_PUBLIC_HRMS_URL = https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net
NEXT_PUBLIC_INVENTORY_URL = https://etelios-inventory-appservice-h3gpdha9c2htcphy.centralindia-01.azurewebsites.net
NEXT_PUBLIC_FINANCIAL_URL = https://etelios-financial-appservice-grdfd2d9ekd7bhdn.centralindia-01.azurewebsites.net
NEXT_PUBLIC_SALES_URL = https://etelios-sales-appservice-fqbgh6cvcxdzdngv.centralindia-01.azurewebsites.net
NEXT_PUBLIC_ADMIN_URL = https://etelios-admin-appservice-gfgyakdtdcgph6a3.centralindia-01.azurewebsites.net
```

**HRMS App Service (`etelios-hrms-appservice-b9evgmcugfecgqeb`):**
```
NODE_ENV = production
NEXT_TELEMETRY_DISABLED = 1
PORT = 3002
WEBSITES_PORT = 3002
HOSTNAME = 0.0.0.0
NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_SHELL_URL = https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net
NEXT_PUBLIC_CRM_URL = https://etelios-crm-appservice-ekh3eqbjdbdhhcdb.centralindia-01.azurewebsites.net
NEXT_PUBLIC_HRMS_URL = https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net
NEXT_PUBLIC_INVENTORY_URL = https://etelios-inventory-appservice-h3gpdha9c2htcphy.centralindia-01.azurewebsites.net
NEXT_PUBLIC_FINANCIAL_URL = https://etelios-financial-appservice-grdfd2d9ekd7bhdn.centralindia-01.azurewebsites.net
NEXT_PUBLIC_SALES_URL = https://etelios-sales-appservice-fqbgh6cvcxdzdngv.centralindia-01.azurewebsites.net
NEXT_PUBLIC_ADMIN_URL = https://etelios-admin-appservice-gfgyakdtdcgph6a3.centralindia-01.azurewebsites.net
```

**Inventory App Service (`etelios-inventory-appservice-h3gpdha9c2htcphy`):**
```
NODE_ENV = production
NEXT_TELEMETRY_DISABLED = 1
PORT = 3003
WEBSITES_PORT = 3003
HOSTNAME = 0.0.0.0
NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_SHELL_URL = https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net
NEXT_PUBLIC_CRM_URL = https://etelios-crm-appservice-ekh3eqbjdbdhhcdb.centralindia-01.azurewebsites.net
NEXT_PUBLIC_HRMS_URL = https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net
NEXT_PUBLIC_INVENTORY_URL = https://etelios-inventory-appservice-h3gpdha9c2htcphy.centralindia-01.azurewebsites.net
NEXT_PUBLIC_FINANCIAL_URL = https://etelios-financial-appservice-grdfd2d9ekd7bhdn.centralindia-01.azurewebsites.net
NEXT_PUBLIC_SALES_URL = https://etelios-sales-appservice-fqbgh6cvcxdzdngv.centralindia-01.azurewebsites.net
NEXT_PUBLIC_ADMIN_URL = https://etelios-admin-appservice-gfgyakdtdcgph6a3.centralindia-01.azurewebsites.net
```

**Financial App Service (`etelios-financial-appservice-grdfd2d9ekd7bhdn`):**
```
NODE_ENV = production
NEXT_TELEMETRY_DISABLED = 1
PORT = 3004
WEBSITES_PORT = 3004
HOSTNAME = 0.0.0.0
NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_SHELL_URL = https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net
NEXT_PUBLIC_CRM_URL = https://etelios-crm-appservice-ekh3eqbjdbdhhcdb.centralindia-01.azurewebsites.net
NEXT_PUBLIC_HRMS_URL = https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net
NEXT_PUBLIC_INVENTORY_URL = https://etelios-inventory-appservice-h3gpdha9c2htcphy.centralindia-01.azurewebsites.net
NEXT_PUBLIC_FINANCIAL_URL = https://etelios-financial-appservice-grdfd2d9ekd7bhdn.centralindia-01.azurewebsites.net
NEXT_PUBLIC_SALES_URL = https://etelios-sales-appservice-fqbgh6cvcxdzdngv.centralindia-01.azurewebsites.net
NEXT_PUBLIC_ADMIN_URL = https://etelios-admin-appservice-gfgyakdtdcgph6a3.centralindia-01.azurewebsites.net
```

**Sales App Service (`etelios-sales-appservice-fqbgh6cvcxdzdngv`):**
```
NODE_ENV = production
NEXT_TELEMETRY_DISABLED = 1
PORT = 3005
WEBSITES_PORT = 3005
HOSTNAME = 0.0.0.0
NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_SHELL_URL = https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net
NEXT_PUBLIC_CRM_URL = https://etelios-crm-appservice-ekh3eqbjdbdhhcdb.centralindia-01.azurewebsites.net
NEXT_PUBLIC_HRMS_URL = https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net
NEXT_PUBLIC_INVENTORY_URL = https://etelios-inventory-appservice-h3gpdha9c2htcphy.centralindia-01.azurewebsites.net
NEXT_PUBLIC_FINANCIAL_URL = https://etelios-financial-appservice-grdfd2d9ekd7bhdn.centralindia-01.azurewebsites.net
NEXT_PUBLIC_SALES_URL = https://etelios-sales-appservice-fqbgh6cvcxdzdngv.centralindia-01.azurewebsites.net
NEXT_PUBLIC_ADMIN_URL = https://etelios-admin-appservice-gfgyakdtdcgph6a3.centralindia-01.azurewebsites.net
```

**Admin App Service (`etelios-admin-appservice-gfgyakdtdcgph6a3`):**
```
NODE_ENV = production
NEXT_TELEMETRY_DISABLED = 1
PORT = 3006
WEBSITES_PORT = 3006
HOSTNAME = 0.0.0.0
NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_SHELL_URL = https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net
NEXT_PUBLIC_CRM_URL = https://etelios-crm-appservice-ekh3eqbjdbdhhcdb.centralindia-01.azurewebsites.net
NEXT_PUBLIC_HRMS_URL = https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net
NEXT_PUBLIC_INVENTORY_URL = https://etelios-inventory-appservice-h3gpdha9c2htcphy.centralindia-01.azurewebsites.net
NEXT_PUBLIC_FINANCIAL_URL = https://etelios-financial-appservice-grdfd2d9ekd7bhdn.centralindia-01.azurewebsites.net
NEXT_PUBLIC_SALES_URL = https://etelios-sales-appservice-fqbgh6cvcxdzdngv.centralindia-01.azurewebsites.net
NEXT_PUBLIC_ADMIN_URL = https://etelios-admin-appservice-gfgyakdtdcgph6a3.centralindia-01.azurewebsites.net
```

---

## ✅ Pipeline Configuration Status

**Pipeline File:** `azure-pipelines.yml`

**App Service Names (Lines 51-64):** ✅ Updated
- Shell: `etelios-shell-appservice-ewgde3dpewhubzhs`
- CRM: `etelios-crm-appservice-ekh3eqbjdbdhhcdb`
- HRMS: `etelios-hrms-appservice-b9evgmcugfecgqeb`
- Inventory: `etelios-inventory-appservice-h3gpdha9c2htcphy`
- Financial: `etelios-financial-appservice-grdfd2d9ekd7bhdn`
- Sales: `etelios-sales-appservice-fqbgh6cvcxdzdngv`
- Admin: `etelios-admin-appservice-gfgyakdtdcgph6a3`

**Build Arguments (Lines 131-139):** ✅ All 8 variables configured

---

## 🧪 Health Check URLs

Test these endpoints after deployment:

```bash
# Shell
curl https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net/api/health

# CRM
curl https://etelios-crm-appservice-ekh3eqbjdbdhhcdb.centralindia-01.azurewebsites.net/api/health

# HRMS
curl https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net/api/health

# Inventory
curl https://etelios-inventory-appservice-h3gpdha9c2htcphy.centralindia-01.azurewebsites.net/api/health

# Financial
curl https://etelios-financial-appservice-grdfd2d9ekd7bhdn.centralindia-01.azurewebsites.net/api/health

# Sales
curl https://etelios-sales-appservice-fqbgh6cvcxdzdngv.centralindia-01.azurewebsites.net/api/health

# Admin
curl https://etelios-admin-appservice-gfgyakdtdcgph6a3.centralindia-01.azurewebsites.net/api/health
```

---

## 📋 Quick Checklist

- [x] Pipeline updated with actual App Service names
- [ ] Variable Group `frontend-build-variables-prod` created/updated in Azure DevOps
- [ ] All 8 variables added to Variable Group with correct URLs
- [ ] All 7 App Services configured with Application Settings
- [x] Backend API URL updated: `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api`
- [ ] Pipeline executed successfully
- [ ] All services deployed and accessible
- [ ] Health checks passing

---

**Note:** ✅ Backend API URL is already configured: `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api`


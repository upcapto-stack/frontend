# URLs Kahan Se Milenge - Complete Guide

## 📍 Overview

Yeh URLs **Azure Portal** se milenge. Har service ka URL Azure App Service name se automatically generate hota hai.

---

## 🔵 1. Micro Frontend URLs (NEXT_PUBLIC_*_URL)

### Kahan Se Milenge:
**Azure Portal → App Services → Har App Service ka Name**

### Format:
```
https://{app-service-name}.azurewebsites.net
```

### Step-by-Step:

1. **Azure Portal** mein jao
2. **Resource Groups** → `etelios-hrms-rg` (ya aapka resource group name)
3. **App Services** section mein jao
4. Har App Service ka **name** dekho

### Expected App Service Names:

| Service | App Service Name | URL |
|---------|-----------------|-----|
| Shell | `etelios-hrms-shell` | `https://etelios-hrms-shell.azurewebsites.net` |
| CRM | `etelios-hrms-crm` | `https://etelios-hrms-crm.azurewebsites.net` |
| HRMS | `etelios-hrms-hrms` | `https://etelios-hrms-hrms.azurewebsites.net` |
| Inventory | `etelios-hrms-inventory` | `https://etelios-hrms-inventory.azurewebsites.net` |
| Financial | `etelios-hrms-financial` | `https://etelios-hrms-financial.azurewebsites.net` |
| Sales | `etelios-hrms-sales` | `https://etelios-hrms-sales.azurewebsites.net` |
| Admin | `etelios-hrms-admin` | `https://etelios-hrms-admin.azurewebsites.net` |

### Configuration:

**Shell App** mein yeh URLs set karein:
```bash
NEXT_PUBLIC_CRM_URL=https://etelios-hrms-crm.azurewebsites.net
NEXT_PUBLIC_HRMS_URL=https://etelios-hrms-hrms.azurewebsites.net
NEXT_PUBLIC_INVENTORY_URL=https://etelios-hrms-inventory.azurewebsites.net
NEXT_PUBLIC_FINANCIAL_URL=https://etelios-hrms-financial.azurewebsites.net
NEXT_PUBLIC_SALES_URL=https://etelios-hrms-sales.azurewebsites.net
NEXT_PUBLIC_ADMIN_URL=https://etelios-hrms-admin.azurewebsites.net
```

**Note:** Agar aapke App Service names different hain, to unhe use karein.

---

## 🔴 2. Backend API URLs (NEXT_PUBLIC_*_API_URL)

### Kahan Se Milenge:
**Backend API Service ka URL** (jo backend team ne deploy kiya hai)

### Format:
```
https://{backend-api-service-name}.azurewebsites.net/api/{module}
```

### Step-by-Step:

1. **Backend API Service** ka URL pata karein
2. Format: `https://{backend-service-name}.azurewebsites.net/api`

### Example (Aapke case mein):

Aapka backend API URL:
```
https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net
```

### Configuration:

#### Shell App:
```bash
NEXT_PUBLIC_API_BASE_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
```

#### CRM MFE:
```bash
NEXT_PUBLIC_API_BASE_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_CRM_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/crm
```

#### HRMS MFE:
```bash
NEXT_PUBLIC_API_BASE_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_HRMS_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/hrms
NEXT_PUBLIC_PAYROLL_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/payroll
```

#### Inventory MFE:
```bash
NEXT_PUBLIC_API_BASE_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_INVENTORY_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/inventory
```

#### Financial MFE:
```bash
NEXT_PUBLIC_API_BASE_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_FINANCIAL_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/financial
```

#### Sales MFE:
```bash
NEXT_PUBLIC_API_BASE_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_SALES_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/sales
```

#### Admin MFE:
```bash
NEXT_PUBLIC_API_BASE_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_ADMIN_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/admin
```

---

## 🔍 Kaise Find Karein URLs

### Method 1: Azure Portal se

1. **Azure Portal** → **Resource Groups**
2. Aapka resource group select karein
3. **App Services** section mein jao
4. Har App Service ka **Overview** page kholo
5. **URL** section mein **Default domain** dikhega

**Example:**
```
App Service Name: etelios-hrms-crm
Default Domain: https://etelios-hrms-crm.azurewebsites.net
```

### Method 2: App Service Properties se

1. **App Service** → **Properties**
2. **Default hostname** field mein URL dikhega

### Method 3: Backend Team se Pucho

Agar backend API URL nahi pata:
1. Backend team se pucho ki backend API service ka name kya hai
2. Ya backend API ka URL kya hai
3. Format: `https://{backend-service-name}.azurewebsites.net/api`

---

## 📋 Quick Reference Table

### Micro Frontend URLs (Azure App Services):

| Variable | Kahan Se Milega | Example |
|----------|----------------|---------|
| `NEXT_PUBLIC_CRM_URL` | Azure App Service: `etelios-hrms-crm` | `https://etelios-hrms-crm.azurewebsites.net` |
| `NEXT_PUBLIC_HRMS_URL` | Azure App Service: `etelios-hrms-hrms` | `https://etelios-hrms-hrms.azurewebsites.net` |
| `NEXT_PUBLIC_INVENTORY_URL` | Azure App Service: `etelios-hrms-inventory` | `https://etelios-hrms-inventory.azurewebsites.net` |
| `NEXT_PUBLIC_FINANCIAL_URL` | Azure App Service: `etelios-hrms-financial` | `https://etelios-hrms-financial.azurewebsites.net` |
| `NEXT_PUBLIC_SALES_URL` | Azure App Service: `etelios-hrms-sales` | `https://etelios-hrms-sales.azurewebsites.net` |
| `NEXT_PUBLIC_ADMIN_URL` | Azure App Service: `etelios-hrms-admin` | `https://etelios-hrms-admin.azurewebsites.net` |

### Backend API URLs (Backend Service):

| Variable | Kahan Se Milega | Example |
|----------|----------------|---------|
| `NEXT_PUBLIC_API_BASE_URL` | Backend API Service | `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api` |
| `NEXT_PUBLIC_CRM_API_URL` | Backend API + `/api/crm` | `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/crm` |
| `NEXT_PUBLIC_HRMS_API_URL` | Backend API + `/api/hrms` | `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/hrms` |
| `NEXT_PUBLIC_INVENTORY_API_URL` | Backend API + `/api/inventory` | `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/inventory` |
| `NEXT_PUBLIC_FINANCIAL_API_URL` | Backend API + `/api/financial` | `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/financial` |
| `NEXT_PUBLIC_SALES_API_URL` | Backend API + `/api/sales` | `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/sales` |
| `NEXT_PUBLIC_ADMIN_API_URL` | Backend API + `/api/admin` | `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/admin` |

---

## ⚠️ Important Notes

1. **App Service Names Unique Hone Chahiye:**
   - Azure mein har App Service ka name globally unique hota hai
   - Agar name already use ho raha hai, to Azure automatically unique name generate karta hai

2. **Backend API URL:**
   - Backend team se confirm karein ki backend API service ka exact URL kya hai
   - Format: `https://{service-name}.azurewebsites.net/api`

3. **Custom Domains:**
   - Agar aap custom domain use kar rahe hain, to unhe use karein
   - Example: `https://crm.etelios.com` instead of `https://etelios-hrms-crm.azurewebsites.net`

4. **HTTPS Always:**
   - Production mein hamesha HTTPS use karein
   - HTTP mat use karein

---

## ✅ Checklist

- [ ] Azure Portal mein sab App Services check kiye
- [ ] Har App Service ka URL note kiya
- [ ] Backend API URL backend team se confirm kiya
- [ ] Sab URLs HTTPS format mein hain
- [ ] Shell App mein sab MFE URLs set kiye
- [ ] Har MFE mein backend API URL set kiya

---

## 🆘 Agar URLs Nahi Mile

1. **Azure Portal** check karein - App Services deployed hain ya nahi
2. **Backend Team** se pucho - Backend API service ka URL
3. **DevOps Team** se pucho - Infrastructure details
4. **Resource Group** check karein - Sab services same resource group mein hain ya nahi


# Azure App Service Manual Configuration Guide

## 📋 Overview
Agar App Service auto-configure nahi ho rahi, to yeh guide follow karein.

---

## 🔧 Step 1: Azure Portal mein App Services Check karein

### 1.1 App Services List
Azure Portal → Resource Groups → `etelios-hrms-rg` → App Services

Aapko 7 App Services dikhni chahiye:
- `etelios-hrms-shell` (Port 3000)
- `etelios-hrms-crm` (Port 3001)
- `etelios-hrms-hrms` (Port 3002)
- `etelios-hrms-inventory` (Port 3003)
- `etelios-hrms-financial` (Port 3004)
- `etelios-hrms-sales` (Port 3005)
- `etelios-hrms-admin` (Port 3006)

---

## ⚙️ Step 2: Har App Service ke liye Configuration

### 2.1 Container Settings

Har App Service ke liye:

1. **App Service** → **Deployment Center** → **Settings**
2. **Container Type**: Docker Container
3. **Image Source**: Azure Container Registry
4. **Registry**: `eteliosacr-hvawabdbgge7e0fu.azurecr.io`
5. **Image**: `etelios-hrms-{service-name}:latest`
6. **Tag**: `latest`
7. **Continuous Deployment**: Enable (optional)

**Example for Shell:**
- Image: `eteliosacr-hvawabdbgge7e0fu.azurecr.io/etelios-hrms-shell:latest`

---

### 2.2 Application Settings (Environment Variables)

Har App Service ke liye **Configuration** → **Application settings** mein yeh add karein:

#### 🔵 Shell App (etelios-hrms-shell)
```
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3000
WEBSITES_PORT=3000
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.azurewebsites.net/api
NEXT_PUBLIC_CRM_URL=https://etelios-hrms-crm.azurewebsites.net
NEXT_PUBLIC_HRMS_URL=https://etelios-hrms-hrms.azurewebsites.net
NEXT_PUBLIC_INVENTORY_URL=https://etelios-hrms-inventory.azurewebsites.net
NEXT_PUBLIC_FINANCIAL_URL=https://etelios-hrms-financial.azurewebsites.net
NEXT_PUBLIC_SALES_URL=https://etelios-hrms-sales.azurewebsites.net
NEXT_PUBLIC_ADMIN_URL=https://etelios-hrms-admin.azurewebsites.net
NEXT_PUBLIC_APP_NAME=Etelios
NEXT_PUBLIC_APP_ENV=production
```

#### 🟢 CRM MFE (etelios-hrms-crm)
```
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3001
WEBSITES_PORT=3001
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.azurewebsites.net/api
NEXT_PUBLIC_CRM_API_URL=https://your-backend-api.azurewebsites.net/api/crm
```

#### 🟡 HRMS MFE (etelios-hrms-hrms)
```
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3002
WEBSITES_PORT=3002
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.azurewebsites.net/api
NEXT_PUBLIC_HRMS_API_URL=https://your-backend-api.azurewebsites.net/api/hrms
NEXT_PUBLIC_PAYROLL_API_URL=https://your-backend-api.azurewebsites.net/api/payroll
```

#### 🟠 Inventory MFE (etelios-hrms-inventory)
```
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3003
WEBSITES_PORT=3003
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.azurewebsites.net/api
NEXT_PUBLIC_INVENTORY_API_URL=https://your-backend-api.azurewebsites.net/api/inventory
```

#### 🔴 Financial MFE (etelios-hrms-financial)
```
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3004
WEBSITES_PORT=3004
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.azurewebsites.net/api
NEXT_PUBLIC_FINANCIAL_API_URL=https://your-backend-api.azurewebsites.net/api/financial
```

#### 🟣 Sales MFE (etelios-hrms-sales)
```
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3005
WEBSITES_PORT=3005
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.azurewebsites.net/api
NEXT_PUBLIC_SALES_API_URL=https://your-backend-api.azurewebsites.net/api/sales
```

#### ⚫ Admin MFE (etelios-hrms-admin)
```
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3006
WEBSITES_PORT=3006
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.azurewebsites.net/api
NEXT_PUBLIC_ADMIN_API_URL=https://your-backend-api.azurewebsites.net/api/admin
```

---

### 2.3 General Settings

Har App Service ke liye **Configuration** → **General settings**:

1. **Stack**: Docker
2. **Always On**: **ON** (Important!)
3. **ARR Affinity**: **OFF** (for load balancing)
4. **HTTP Version**: 2.0
5. **HTTPS Only**: **ON** (production ke liye)

---

### 2.4 Startup Command

Har App Service ke liye **Configuration** → **General settings** → **Startup Command**:

```
node server.js
```

Yeh command Dockerfile.prod mein already set hai, but verify karein.

---

## 🔐 Step 3: Container Registry Authentication

### 3.1 Managed Identity Setup (Recommended)

1. **App Service** → **Identity** → **System assigned**
2. **Status**: **ON**
3. **Save** karein

### 3.2 Container Registry Access

1. **Container Registry** → **Access control (IAM)**
2. **Add** → **Add role assignment**
3. **Role**: **AcrPull**
4. **Assign access to**: **Managed Identity**
5. **Select**: App Service ka managed identity
6. **Save** karein

**Ya phir:**

**Container Registry** → **Settings** → **Access keys** → **Admin user**: **Enable**

---

## 🚀 Step 4: Deployment Verification

### 4.1 Check Logs

Har App Service ke liye:
1. **App Service** → **Log stream**
2. Check karein ki container start ho raha hai ya nahi
3. Errors check karein

### 4.2 Health Check

Har App Service ka URL test karein:
- Shell: `https://etelios-hrms-shell.azurewebsites.net`
- CRM: `https://etelios-hrms-crm.azurewebsites.net`
- HRMS: `https://etelios-hrms-hrms.azurewebsites.net`
- etc.

---

## 📝 Step 5: Azure CLI se Quick Configuration

Agar Azure CLI use karna chahte hain:

```bash
# Resource Group aur Registry name set karein
RESOURCE_GROUP="etelios-hrms-rg"
REGISTRY_NAME="eteliosacr-hvawabdbgge7e0fu"

# Shell App Configuration
az webapp config appsettings set \
  --resource-group $RESOURCE_GROUP \
  --name etelios-hrms-shell \
  --settings \
    NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    WEBSITES_PORT=3000 \
    HOSTNAME=0.0.0.0

# HRMS App Configuration
az webapp config appsettings set \
  --resource-group $RESOURCE_GROUP \
  --name etelios-hrms-hrms \
  --settings \
    NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3002 \
    WEBSITES_PORT=3002 \
    HOSTNAME=0.0.0.0

# Baaki apps ke liye same pattern follow karein
```

---

## 🔍 Common Issues aur Solutions

### Issue 1: Container Start nahi ho raha
**Solution:**
- Check **Log stream** for errors
- Verify **Container Registry** credentials
- Check **Image name** aur **tag** correct hai

### Issue 2: Port Error
**Solution:**
- Verify `WEBSITES_PORT` environment variable set hai
- Check Dockerfile mein `EXPOSE` command correct port pe hai

### Issue 3: 502 Bad Gateway
**Solution:**
- Check **Always On** enabled hai
- Verify **Startup Command** correct hai: `node server.js`
- Check container logs for application errors

### Issue 4: Environment Variables nahi load ho rahe
**Solution:**
- **Save** button click karein after adding settings
- **Restart** App Service
- Check variable names correct hain (case-sensitive)

---

## ✅ Verification Checklist

Har App Service ke liye verify karein:

- [ ] Container image correctly configured
- [ ] Port environment variable set (`WEBSITES_PORT`)
- [ ] `NODE_ENV=production` set
- [ ] `NEXT_TELEMETRY_DISABLED=1` set
- [ ] API URLs correctly configured
- [ ] Always On enabled
- [ ] Startup command: `node server.js`
- [ ] Container Registry access configured
- [ ] App Service running (Status: Running)
- [ ] Health check URL accessible

---

## 📞 Next Steps

1. **Test har microservice** individually
2. **Check logs** for any errors
3. **Verify API connectivity** from frontend to backend
4. **Monitor** App Service metrics
5. **Set up alerts** for failures

---

## 🆘 Help

Agar koi issue aaye:
1. **Log Stream** check karein
2. **Application Insights** enable karein (optional)
3. **Kudu Console** use karein for debugging: `https://{app-name}.scm.azurewebsites.net`

---

**Note:** Yeh configuration production ke liye hai. Development ke liye different values use karein.


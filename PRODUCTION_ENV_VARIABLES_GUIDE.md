# Production Environment Variables Guide

## 📋 Overview
यह guide production के लिए सभी environment variables की complete list है।

---

## 🔵 SHELL APP (etelios-hrms-shell) - Port 3000

### Required Variables:
```bash
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3000
WEBSITES_PORT=3000
HOSTNAME=0.0.0.0

# Backend API (Replace with your actual backend URL)
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.azurewebsites.net/api
NEXT_PUBLIC_API_URL=https://your-backend-api.azurewebsites.net/api

# Micro Frontend URLs
NEXT_PUBLIC_CRM_URL=https://etelios-hrms-crm.azurewebsites.net
NEXT_PUBLIC_HRMS_URL=https://etelios-hrms-hrms.azurewebsites.net
NEXT_PUBLIC_INVENTORY_URL=https://etelios-hrms-inventory.azurewebsites.net
NEXT_PUBLIC_FINANCIAL_URL=https://etelios-hrms-financial.azurewebsites.net
NEXT_PUBLIC_SALES_URL=https://etelios-hrms-sales.azurewebsites.net
NEXT_PUBLIC_ADMIN_URL=https://etelios-hrms-admin.azurewebsites.net

# App Configuration
NEXT_PUBLIC_APP_NAME=Etelios
NEXT_PUBLIC_APP_ENV=production
```

---

## 🟢 CRM MFE (etelios-hrms-crm) - Port 3001

```bash
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3001
WEBSITES_PORT=3001
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.azurewebsites.net/api
NEXT_PUBLIC_CRM_API_URL=https://your-backend-api.azurewebsites.net/api/crm
```

---

## 🟡 HRMS MFE (etelios-hrms-hrms) - Port 3002

```bash
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3002
WEBSITES_PORT=3002
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.azurewebsites.net/api
NEXT_PUBLIC_HRMS_API_URL=https://your-backend-api.azurewebsites.net/api/hrms
NEXT_PUBLIC_PAYROLL_API_URL=https://your-backend-api.azurewebsites.net/api/payroll
```

---

## 🟠 INVENTORY MFE (etelios-hrms-inventory) - Port 3003

```bash
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3003
WEBSITES_PORT=3003
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.azurewebsites.net/api
NEXT_PUBLIC_INVENTORY_API_URL=https://your-backend-api.azurewebsites.net/api/inventory
```

---

## 🔴 FINANCIAL MFE (etelios-hrms-financial) - Port 3004

```bash
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3004
WEBSITES_PORT=3004
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.azurewebsites.net/api
NEXT_PUBLIC_FINANCIAL_API_URL=https://your-backend-api.azurewebsites.net/api/financial
```

---

## 🟣 SALES MFE (etelios-hrms-sales) - Port 3005

```bash
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3005
WEBSITES_PORT=3005
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.azurewebsites.net/api
NEXT_PUBLIC_SALES_API_URL=https://your-backend-api.azurewebsites.net/api/sales
```

---

## ⚫ ADMIN MFE (etelios-hrms-admin) - Port 3006

```bash
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3006
WEBSITES_PORT=3006
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.azurewebsites.net/api
NEXT_PUBLIC_ADMIN_API_URL=https://your-backend-api.azurewebsites.net/api/admin
```

---

## 🔍 Azure Auto-Generated Variables (DO NOT SET MANUALLY)

ये variables Azure automatically set करता है, इन्हें manually set न करें:

### Application Insights Variables:
- `APPINSIGHTS_INSTRUMENTATIONKEY` - Application Insights tracking key
- `APPINSIGHTS_PROFILERFEATURE_VERSION` - Profiler version
- `APPINSIGHTS_SNAPSHOTFEATURE_VERSION` - Snapshot debugger version
- `APPLICATIONINSIGHTS_CONFIGURATION_CONTENT` - App Insights config
- `APPLICATIONINSIGHTS_CONNECTION_STRING` - Connection string for App Insights
- `ApplicationInsightsAgent_EXTENSION_VERSION` - Extension version
- `InstrumentationEngine_EXTENSION_VERSION` - Instrumentation engine version
- `SnapshotDebugger_EXTENSION_VERSION` - Snapshot debugger extension version
- `XDT_MicrosoftApplicationInsights_BaseExtensions` - Base extensions
- `XDT_MicrosoftApplicationInsights_Mode` - Insights mode

### Diagnostic Variables:
- `DiagnosticServices_EXTENSION_VERSION` - Diagnostic services version
- `WEBSITE_HTTPLOGGING_RETENTION_DAYS` - Log retention days (default: 7)

### Docker Variables:
- `DOCKER_ENABLE_CI` - Continuous Integration flag (true/false)

### Storage Variables:
- `WEBSITES_ENABLE_APP_SERVICE_STORAGE` - Enable persistent storage (true/false)

---

## 📝 Variable Descriptions

### Core Variables:

| Variable | Description | Example |
|----------|-------------|---------|
| `NODE_ENV` | Node.js environment | `production` |
| `NEXT_TELEMETRY_DISABLED` | Disable Next.js telemetry | `1` |
| `PORT` | Application port | `3000` (shell), `3001` (crm), etc. |
| `WEBSITES_PORT` | Azure App Service port | Same as PORT |
| `HOSTNAME` | Server hostname | `0.0.0.0` |

### API URLs:

| Variable | Description | Format |
|----------|-------------|--------|
| `NEXT_PUBLIC_API_BASE_URL` | Base backend API URL | `https://api.example.com/api` |
| `NEXT_PUBLIC_API_URL` | General API URL | `https://api.example.com/api` |
| `NEXT_PUBLIC_CRM_API_URL` | CRM API endpoint | `{API_BASE}/api/crm` |
| `NEXT_PUBLIC_HRMS_API_URL` | HRMS API endpoint | `{API_BASE}/api/hrms` |
| `NEXT_PUBLIC_PAYROLL_API_URL` | Payroll API endpoint | `{API_BASE}/api/payroll` |
| `NEXT_PUBLIC_INVENTORY_API_URL` | Inventory API endpoint | `{API_BASE}/api/inventory` |
| `NEXT_PUBLIC_FINANCIAL_API_URL` | Financial API endpoint | `{API_BASE}/api/financial` |
| `NEXT_PUBLIC_SALES_API_URL` | Sales API endpoint | `{API_BASE}/api/sales` |
| `NEXT_PUBLIC_ADMIN_API_URL` | Admin API endpoint | `{API_BASE}/api/admin` |

### Micro Frontend URLs:

| Variable | Description | Format |
|----------|-------------|--------|
| `NEXT_PUBLIC_CRM_URL` | CRM MFE URL | `https://etelios-hrms-crm.azurewebsites.net` |
| `NEXT_PUBLIC_HRMS_URL` | HRMS MFE URL | `https://etelios-hrms-hrms.azurewebsites.net` |
| `NEXT_PUBLIC_INVENTORY_URL` | Inventory MFE URL | `https://etelios-hrms-inventory.azurewebsites.net` |
| `NEXT_PUBLIC_FINANCIAL_URL` | Financial MFE URL | `https://etelios-hrms-financial.azurewebsites.net` |
| `NEXT_PUBLIC_SALES_URL` | Sales MFE URL | `https://etelios-hrms-sales.azurewebsites.net` |
| `NEXT_PUBLIC_ADMIN_URL` | Admin MFE URL | `https://etelios-hrms-admin.azurewebsites.net` |

---

## ⚠️ Important Notes

1. **Replace Placeholders**: `your-backend-api.azurewebsites.net` को अपने actual backend URL से replace करें

2. **HTTPS Only**: Production में हमेशा HTTPS use करें

3. **Port Matching**: `PORT` और `WEBSITES_PORT` हमेशा same होने चाहिए

4. **API Base URL**: `NEXT_PUBLIC_API_BASE_URL` में `/api` suffix include करें

5. **API URLs Pattern**: 
   - Base: `https://api.example.com/api`
   - Service APIs: `{BASE}/api/{service}` (e.g., `/api/crm`, `/api/hrms`)

6. **Build Time vs Runtime**: 
   - `NEXT_PUBLIC_*` variables build time पर embed होती हैं
   - Build के बाद change करने से काम नहीं करेगा
   - Docker build के समय pass करें

---

## 🚀 Quick Setup Checklist

- [ ] Backend API URL set किया
- [ ] सभी MFE URLs correct हैं
- [ ] PORT और WEBSITES_PORT match कर रहे हैं
- [ ] `NODE_ENV=production` सभी services में set है
- [ ] `NEXT_TELEMETRY_DISABLED=1` set है
- [ ] HTTPS URLs use हो रहे हैं
- [ ] Azure auto-generated variables manually set नहीं किए गए

---

## 📞 Support

अगर कोई issue हो, तो:
1. Azure Portal → App Service → Configuration → Application Settings check करें
2. Logs check करें: Azure Portal → App Service → Log stream
3. Health check करें: `https://your-app.azurewebsites.net/api/health`


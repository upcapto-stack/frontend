# 🚀 Production API URL Configuration

## ✅ Production API Gateway URL

**Base URL:**
```
http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net
```

**API Base URL (with /api):**
```
http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
```

## 📋 Azure App Service Configuration

### Environment Variable

Azure App Service → **Configuration** → **Application settings** में add करें:

```
Name: NEXT_PUBLIC_API_BASE_URL
Value: http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
```

### Azure CLI Command

```bash
az webapp config appsettings set \
  --resource-group YOUR_RESOURCE_GROUP \
  --name YOUR_APP_SERVICE_NAME \
  --settings NEXT_PUBLIC_API_BASE_URL="http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api"
```

## 🔗 Service Endpoints

सभी services automatically इसी base URL से construct होंगे:

| Service | Endpoint | Full URL |
|---------|----------|----------|
| **HRMS** | `/api/hr` | `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/hr` |
| **CRM** | `/api/crm` | `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/crm` |
| **Inventory** | `/api/inventory` | `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/inventory` |
| **Sales** | `/api/sales` | `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/sales` |
| **Financial** | `/api/financial` | `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/financial` |
| **Payroll** | `/api/payroll` | `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/payroll` |
| **Attendance** | `/api/attendance` | `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/attendance` |
| **Auth** | `/api/auth` | `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/auth` |

## ✅ Health Check

API Gateway health check:
```
GET http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/health
```

Response:
```json
{
  "service": "Etelios API Gateway",
  "version": "1.0.0",
  "status": "operational",
  "baseUrl": "http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net",
  "endpoints": {
    "health": "/health",
    "api": "/api",
    "admin": "/admin/services"
  }
}
```

## 🎯 Quick Setup

1. **Azure Portal** में जाएं
2. App Service → **Configuration**
3. **Application settings** → **+ New application setting**
4. Add करें:
   - **Name:** `NEXT_PUBLIC_API_BASE_URL`
   - **Value:** `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api`
5. **Save** करें
6. **Restart** App Service

## ✅ Verification

Deploy के बाद verify करें:

1. **Browser Console** check करें - कोई URL warnings नहीं होनी चाहिए
2. **Network Tab** में API calls check करें - सभी calls सही URL से हो रहे हों
3. **Health Check** करें:
   ```bash
   curl http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/health
   ```

---

**Status:** ✅ Production Ready  
**API Gateway:** Operational  
**Last Verified:** 2025-11-25


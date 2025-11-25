# 🔧 Environment Variables Configuration Summary

## ✅ Single Base URL Configuration

**सभी APIs एक ही base URL से चलेंगी!**

### Required Environment Variable (सिर्फ एक ही!)

```env
NEXT_PUBLIC_API_BASE_URL=http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
```

**Production URL:** `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api`

### How It Works

सभी services automatically इसी base URL से construct होंगे:

| Service | Endpoint | Full URL |
|---------|----------|----------|
| HRMS | `/api/hr` | `{BASE_URL}/hr` |
| CRM | `/api/crm` | `{BASE_URL}/crm` |
| Inventory | `/api/inventory` | `{BASE_URL}/inventory` |
| Sales | `/api/sales` | `{BASE_URL}/sales` |
| Financial | `/api/financial` | `{BASE_URL}/financial` |
| Payroll | `/api/payroll` | `{BASE_URL}/payroll` |
| Attendance | `/api/attendance` | `{BASE_URL}/attendance` |
| Auth | `/api/auth` | `{BASE_URL}/auth` |

### Example (Production)

Azure App Service में set करें:
```
NEXT_PUBLIC_API_BASE_URL=http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
```

तो automatically ये URLs बनेंगी:
- HRMS: `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/hr`
- CRM: `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/crm`
- Inventory: `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/inventory`
- Sales: `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/sales`
- Financial: `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/financial`
- Payroll: `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/payroll`
- Attendance: `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/attendance`
- Auth: `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/auth`

---

## 📁 Files Updated

सभी config files update कर दी गई हैं:

1. ✅ `packages/shell/lib/microservice-registry.ts`
2. ✅ `packages/shell/lib/api-client.ts`
3. ✅ `packages/hrms-mfe/lib/api-config.ts`
4. ✅ `packages/crm-mfe/lib/api-config.ts`
5. ✅ `packages/sales-mfe/lib/api-config.ts`
6. ✅ `packages/inventory-mfe/lib/config/api-config.ts`
7. ✅ `packages/admin-mfe/lib/api.ts`

---

## 🚀 Azure App Service Setup

### Quick Setup (Azure Portal)

1. Azure Portal → App Service → **Configuration**
2. **Application settings** → **+ New application setting**
3. Add:
   ```
   Name: NEXT_PUBLIC_API_BASE_URL
   Value: https://your-api-url.com/api
   ```
4. **Save** करें
5. **Restart** App Service

### Azure CLI Command

```bash
az webapp config appsettings set \
  --resource-group YOUR_RESOURCE_GROUP \
  --name YOUR_APP_SERVICE_NAME \
  --settings NEXT_PUBLIC_API_BASE_URL="https://your-api-url.com/api"
```

---

## ✅ Verification

### Check करें कि सही से काम कर रहा है:

1. **Browser Console** में check करें:
   - Environment variable warnings नहीं आनी चाहिए
   - API calls सही URL से हो रहे हों

2. **Network Tab** में check करें:
   - सभी API calls `{BASE_URL}/api/{service}` format में होनी चाहिए

3. **Logs Check करें:**
   ```bash
   az webapp log tail --name <app-name> --resource-group <rg-name>
   ```

---

## 🎯 Important Notes

1. **सिर्फ एक variable:** `NEXT_PUBLIC_API_BASE_URL` set करना है
2. **No separate URLs:** अलग-अलग service URLs की जरूरत नहीं
3. **Automatic construction:** सभी services automatically construct होंगे
4. **Restart required:** Variable change के बाद App Service restart करें
5. **Build time:** Next.js में `NEXT_PUBLIC_*` variables build time में inject होते हैं

---

## 📚 Documentation

- **Azure Setup Guide:** `AZURE_APP_SERVICE_ENV_SETUP.md`
- **Backend Documentation:** `BACKEND_DOCUMENTATION_PART_*.md` (7 parts)

---

**Status:** ✅ Ready for Production  
**Last Updated:** 2024-01-15


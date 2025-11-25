# 🔧 Azure App Service Environment Variables Setup Guide

## 📋 Overview

Azure App Service में environment variables `.env` file की जगह **Configuration Settings** में set करने होते हैं। यह guide आपको step-by-step बताता है कि कैसे set करें।

---

## 🚀 Azure Portal में Environment Variables Set करना

### Method 1: Azure Portal (Recommended)

1. **Azure Portal** में जाएं: https://portal.azure.com
2. अपना **App Service** select करें
3. Left sidebar में **Configuration** (या **Settings** → **Configuration**) पर click करें
4. **Application settings** tab में जाएं
5. **+ New application setting** button click करें
6. नीचे दिए गए variables add करें:

---

## 📝 Required Environment Variables

### Main API Base URL (Required - सिर्फ यही एक variable चाहिए!)
```
NEXT_PUBLIC_API_BASE_URL = http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
```

**Production URL:** `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api`

**Important:** सभी services automatically इसी base URL से construct होंगे:
- `/api/hr` → `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/hr`
- `/api/crm` → `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/crm`
- `/api/inventory` → `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/inventory`
- `/api/sales` → `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/sales`
- `/api/financial` → `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/financial`
- `/api/payroll` → `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/payroll`
- `/api/attendance` → `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/attendance`
- `/api/auth` → `http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/auth`

### Optional Configuration
```
NEXT_PUBLIC_API_TIMEOUT = 30000
NEXT_PUBLIC_API_TIMEOUT_GET = 8000
NEXT_PUBLIC_API_TIMEOUT_POST = 15000
NEXT_PUBLIC_USE_MOCK_API = false
NEXT_PUBLIC_WS_URL = https://your-websocket-url.com  # Only if WebSocket is on different URL
```

---

## 🔄 Method 2: Azure CLI से Set करना

### Install Azure CLI
```bash
# Windows
winget install -e --id Microsoft.AzureCLI

# macOS
brew install azure-cli

# Linux
curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash
```

### Login करें
```bash
az login
```

### Environment Variable Set करें (सिर्फ एक ही!)
```bash
# Resource group और app service name set करें
RESOURCE_GROUP="your-resource-group"
APP_SERVICE_NAME="your-app-service-name"

# Main API Base URL - Production URL
az webapp config appsettings set \
  --resource-group $RESOURCE_GROUP \
  --name $APP_SERVICE_NAME \
  --settings NEXT_PUBLIC_API_BASE_URL="http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api"
```

**Production Value:**
```
NEXT_PUBLIC_API_BASE_URL=http://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
```

**That's it!** सिर्फ यही एक variable set करना है। सभी services (`/api/hr`, `/api/crm`, `/api/inventory`, etc.) automatically इसी base URL से construct होंगे।

### Optional: WebSocket URL (अगर different URL है)
```bash
az webapp config appsettings set \
  --resource-group $RESOURCE_GROUP \
  --name $APP_SERVICE_NAME \
  --settings NEXT_PUBLIC_WS_URL="https://your-websocket-url.com"
```

---

## 🔍 Method 3: Azure DevOps Pipeline में Set करना

### YAML Pipeline Example
```yaml
variables:
  - group: 'app-service-env-vars'  # Variable group in Azure DevOps
  - name: NEXT_PUBLIC_API_BASE_URL
    value: 'https://your-api-url.com/api'  # Set your API URL here

stages:
- stage: Deploy
  jobs:
  - job: DeployApp
    steps:
    - task: AzureWebApp@1
      inputs:
        azureSubscription: 'your-azure-subscription'
        appName: 'your-app-service-name'
        package: '$(Pipeline.Workspace)/**/*.zip'
        appSettings: |
          [
            {
              "name": "NEXT_PUBLIC_API_BASE_URL",
              "value": "$(NEXT_PUBLIC_API_BASE_URL)",
              "slotSetting": false
            }
          ]
```

**Note:** सिर्फ `NEXT_PUBLIC_API_BASE_URL` set करना है। सभी services automatically construct होंगे।

---

## ✅ Verification Steps

### 1. Azure Portal में Check करें
- Configuration → Application settings में सभी variables दिखने चाहिए
- **Deployment slot setting** check करें (अगर slots use कर रहे हैं)

### 2. App Service Restart करें
Environment variables change करने के बाद **App Service restart** करना जरूरी है:
- Azure Portal → App Service → **Restart** button
- या Azure CLI: `az webapp restart --name <app-name> --resource-group <rg-name>`

### 3. Logs Check करें
```bash
# Real-time logs देखें
az webapp log tail --name <app-name> --resource-group <rg-name>

# या Azure Portal में
# App Service → Log stream
```

### 4. Browser Console में Check करें
- Browser DevTools → Console
- Environment variables load होने पर warnings नहीं आनी चाहिए

---

## 🎯 Important Notes

### 1. NEXT_PUBLIC_ Prefix
- Frontend में use होने वाले variables में `NEXT_PUBLIC_` prefix जरूरी है
- यह Next.js को बताता है कि ये variables client-side accessible हैं

### 2. Build Time vs Runtime
- Next.js में `NEXT_PUBLIC_*` variables **build time** में inject होते हैं
- अगर variables change करते हैं, तो **rebuild** करना पड़ेगा

### 3. Deployment Slots
- अगर **staging/production slots** use कर रहे हैं, तो हर slot के लिए अलग variables set करें
- **Deployment slot setting** checkbox check करें

### 4. Security
- Sensitive data (API keys, secrets) के लिए **Azure Key Vault** use करें
- Key Vault references: `@Microsoft.KeyVault(SecretUri=...)`

---

## 🔐 Azure Key Vault Integration (Optional)

### Key Vault में Secret Store करें
```bash
az keyvault secret set \
  --vault-name "your-keyvault-name" \
  --name "API-BASE-URL" \
  --value "https://your-api-url.com/api"
```

### App Service में Reference करें
```bash
az webapp config appsettings set \
  --resource-group $RESOURCE_GROUP \
  --name $APP_SERVICE_NAME \
  --settings \
    NEXT_PUBLIC_API_BASE_URL="@Microsoft.KeyVault(SecretUri=https://your-keyvault.vault.azure.net/secrets/API-BASE-URL/)"
```

---

## 🐛 Troubleshooting

### Problem: Variables नहीं load हो रहे
**Solution:**
1. App Service restart करें
2. Build logs check करें
3. Variable names में typo check करें
4. `NEXT_PUBLIC_` prefix check करें

### Problem: Old values use हो रहे हैं
**Solution:**
1. Browser cache clear करें
2. App Service restart करें
3. Rebuild करें (अगर build-time variables हैं)

### Problem: CORS errors
**Solution:**
1. Backend में CORS settings check करें
2. Azure App Service CORS settings check करें
3. Allowed origins में frontend URL add करें

---

## 📚 Additional Resources

- [Azure App Service Configuration](https://docs.microsoft.com/en-us/azure/app-service/configure-common)
- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)
- [Azure CLI Reference](https://docs.microsoft.com/en-us/cli/azure/webapp/config/appsettings)

---

## ✅ Checklist

- [ ] Azure Portal में Configuration settings open की
- [ ] सभी required environment variables add किए
- [ ] Variable names में `NEXT_PUBLIC_` prefix check किया
- [ ] App Service restart किया
- [ ] Logs check किए
- [ ] Browser console में errors check किए
- [ ] API calls test किए

---

**Document Version**: 1.0  
**Last Updated**: 2024-01-15  
**Status**: Ready for Azure Deployment


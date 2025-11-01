# 🚀 Azure DevOps Deployment - Quick Start

## Step 1: Azure Login

आपने Azure DevOps login URL provide किया है। अगर आप already logged in हैं, तो Step 2 पर जाएं।

अगर नहीं, तो:
1. Browser में यह URL open करें: [Microsoft Login](https://login.microsoftonline.com)
2. Azure DevOps project में login करें

या terminal में:
```bash
az login
```

## Step 2: Azure Resources Setup

Run this command:

```bash
bash deploy-azure-devops.sh
```

यह script:
- ✅ Resource Group बनाएगा
- ✅ Container Registry बनाएगा  
- ✅ App Service Plan बनाएगा
- ✅ सभी 7 microfrontends के लिए App Services बनाएगा
- ✅ Environment variables configure करेगा

**Note**: Script run करते समय Backend API URL input करना होगा।

## Step 3: Azure DevOps Pipeline Setup

### 3.1 Service Connection (One Time Setup)

1. Azure DevOps में जाएं: `https://dev.azure.com/Hindempire-devops1/etelios`
2. **Project Settings** → **Service Connections**
3. **New Service Connection** → **Azure Resource Manager**
4. Name: `Azure-Service-Connection` (exactly यही नाम)
5. Authentication: **Workload Identity federation (automatic)**
6. Subscription और Resource Group select करें
7. **Save**

### 3.2 Variable Group (One Time Setup)

1. Azure DevOps में जाएं: **Pipelines** → **Library**
2. **+ Variable Group**
3. Name: `ETELIOS-AZURE-VARIABLES`
4. Variables add करें:

| Variable Name | Value |
|--------------|-------|
| `REGISTRY_NAME` | `eteliosregistry` (या आपका registry name) |
| `RESOURCE_GROUP` | `etelios-hrms-rg` (या आपका resource group) |
| `LOCATION` | `eastus` |

5. **Save**

### 3.3 Create Pipeline

1. Azure DevOps में जाएं: **Pipelines** → **Pipelines**
2. **New Pipeline** → **Azure Repos Git** (या GitHub)
3. Repository select करें: `etelios-frontend`
4. **Existing Azure Pipelines YAML file**
5. Branch: `main` या `develop`
6. Path: `azure-pipelines.yml`
7. **Continue** → **Run**

## Step 4: Verify Deployment

Pipeline complete होने के बाद:

1. **Pipelines** → अपना pipeline → Latest run देखें
2. सभी stages (Build, Deploy, Health Check) ✅ होनी चाहिए
3. Health Check stage में services की status check होगी

## Application URLs

Deployment के बाद ये URLs available होंगी:

- 🌐 **Shell (Main)**: `https://etelios-hrms-shell.azurewebsites.net`
- 📊 **CRM**: `https://etelios-hrms-crm.azurewebsites.net`
- 👥 **HRMS**: `https://etelios-hrms-hrms.azurewebsites.net`
- 📦 **Inventory**: `https://etelios-hrms-inventory.azurewebsites.net`
- 💰 **Financial**: `https://etelios-hrms-financial.azurewebsites.net`
- 🛒 **Sales**: `https://etelios-hrms-sales.azurewebsites.net`
- ⚙️ **Admin**: `https://etelios-hrms-admin.azurewebsites.net`

## Troubleshooting

### ❌ Pipeline Build Fails

**Problem**: Docker build fails

**Solution**:
- Check `Dockerfile.prod` paths
- Verify `buildContext` in pipeline YAML
- Check logs में specific error

### ❌ Service Connection Error

**Problem**: "Service connection not found" या permission error

**Solution**:
- Service Connection name exactly `Azure-Service-Connection` होना चाहिए
- Service connection को Resource Group का **Contributor** role दें
- **Verify and save** करें

### ❌ App Service Not Starting

**Problem**: Container pull fails या app crash

**Solution**:
```bash
# Check logs
az webapp log tail --name etelios-hrms-shell --resource-group etelios-hrms-rg

# Check container settings
az webapp config container show --name etelios-hrms-shell --resource-group etelios-hrms-rg
```

### ❌ Environment Variables Missing

**Problem**: App running लेकिन APIs fail

**Solution**:
```bash
# Update environment variables
az webapp config appsettings set \
  --name etelios-hrms-shell \
  --resource-group etelios-hrms-rg \
  --settings NEXT_PUBLIC_API_BASE_URL=https://your-api.azurewebsites.net/api
```

## Manual Deployment (If Needed)

अगर pipeline नहीं चल रहा, तो manually deploy करें:

```bash
# Login to ACR
az acr login --name eteliosregistry

# Build और push (example for shell)
cd packages/shell
docker build -f Dockerfile.prod -t eteliosregistry.azurecr.io/etelios-hrms-shell:latest .
docker push eteliosregistry.azurecr.io/etelios-hrms-shell:latest

# Restart app service
az webapp restart --name etelios-hrms-shell --resource-group etelios-hrms-rg
```

## Next Steps

✅ Setup complete होने के बाद:

1. **Custom Domain** setup करें (optional)
2. **SSL Certificate** configure करें
3. **Monitoring** और **Alerts** setup करें
4. **CI/CD** triggers configure करें (auto-deploy on push)

## Support & Resources

- 📄 **Detailed Guide**: `AZURE_DEVOPS_SETUP.md`
- 🔧 **Setup Script**: `deploy-azure-devops.sh`
- 🔄 **Pipeline File**: `azure-pipelines.yml`

---

**Ready to deploy?** Run `bash deploy-azure-devops.sh` और फिर Azure DevOps में pipeline setup करें! 🚀


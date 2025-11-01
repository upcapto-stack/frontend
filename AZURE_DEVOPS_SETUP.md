# Azure DevOps CI/CD Setup Guide

यह guide Azure DevOps में ETELIOS HRMS Frontend को deploy करने में आपकी मदद करेगी।

## Prerequisites

1. ✅ Azure CLI installed
2. ✅ Azure subscription access
3. ✅ Azure DevOps project access
4. ✅ Repository access in Azure DevOps

## Quick Start

### Step 1: Azure Resources Setup

Run the setup script:

```bash
bash deploy-azure-devops.sh
```

यह script:
- Resource Group बनाएगा
- Container Registry (ACR) बनाएगा
- App Service Plan बनाएगा
- सभी microfrontends के लिए App Services बनाएगा
- Environment variables configure करेगा

### Step 2: Azure DevOps Configuration

#### 2.1 Service Connection Setup

1. Azure DevOps में जाएं: `Project Settings → Service Connections`
2. **New Service Connection** पर क्लिक करें
3. **Azure Resource Manager** select करें
4. Name: `Azure-Service-Connection` (exactly यही नाम)
5. **Service Principal (automatic)** select करें
6. Subscription और Resource Group select करें
7. **Verify and Save**

#### 2.2 Variable Group Setup

1. Azure DevOps में जाएं: `Pipelines → Library`
2. **+ Variable Group** पर क्लिक करें
3. Name: `ETELIOS-AZURE-VARIABLES`
4. Variables add करें:
   ```
   REGISTRY_NAME = eteliosregistry (या आपका registry name)
   RESOURCE_GROUP = etelios-hrms-rg (या आपका resource group)
   LOCATION = eastus (या आपका location)
   ```
5. **Save**

#### 2.3 Pipeline Creation

1. Azure DevOps में जाएं: `Pipelines → Pipelines`
2. **New Pipeline** पर क्लिक करें
3. **Azure Repos Git** या **GitHub** select करें
4. अपना repository select करें
5. **Existing Azure Pipelines YAML file** select करें
6. Branch: `main` या `develop`
7. Path: `azure-pipelines.yml`
8. **Continue** और **Run**

### Step 3: Verify Deployment

Pipeline run होने के बाद, health check stage सभी services की status check करेगी।

## Pipeline Structure

Pipeline 3 stages में divide है:

1. **Build Stage**: सभी microfrontends के Docker images build करता है
2. **Deploy Stage**: सभी App Services पर deploy करता है
3. **Health Check Stage**: Deployed services की health check करता है

## Manual Deployment

अगर आप manually deploy करना चाहते हैं:

### Build और Push Images

```bash
# Login to ACR
az acr login --name eteliosregistry

# Build और push करें (example for shell)
cd packages/shell
docker build -f Dockerfile.prod -t eteliosregistry.azurecr.io/etelios-hrms-shell:latest .
docker push eteliosregistry.azurecr.io/etelios-hrms-shell:latest
```

### Update App Service

```bash
# Restart app service
az webapp restart --name etelios-hrms-shell --resource-group etelios-hrms-rg

# View logs
az webapp log tail --name etelios-hrms-shell --resource-group etelios-hrms-rg
```

## Environment Variables

प्रत्येक App Service के लिए environment variables configure करें:

### Shell App (Port 3000)
```
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3000
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=https://your-api.azurewebsites.net/api
NEXT_PUBLIC_CRM_URL=https://etelios-hrms-crm.azurewebsites.net
NEXT_PUBLIC_HRMS_URL=https://etelios-hrms-hrms.azurewebsites.net
NEXT_PUBLIC_INVENTORY_URL=https://etelios-hrms-inventory.azurewebsites.net
NEXT_PUBLIC_FINANCIAL_URL=https://etelios-hrms-financial.azurewebsites.net
NEXT_PUBLIC_SALES_URL=https://etelios-hrms-sales.azurewebsites.net
NEXT_PUBLIC_ADMIN_URL=https://etelios-hrms-admin.azurewebsites.net
```

### Other MFEs
प्रत्येक MFE के लिए अपना PORT और API URL configure करें।

## Troubleshooting

### Pipeline Failures

1. **Build failures**: Check Dockerfile paths और build context
2. **Deploy failures**: Verify Service Connection permissions
3. **Image push failures**: Check ACR credentials और permissions

### App Service Issues

1. **App not starting**: Check logs: `az webapp log tail`
2. **Port conflicts**: Verify WEBSITES_PORT environment variable
3. **Container pull errors**: Check ACR credentials in App Service

### Common Commands

```bash
# Check resource status
az group show --name etelios-hrms-rg

# List all app services
az webapp list --resource-group etelios-hrms-rg --query "[].{Name:name, State:state}" -o table

# Check app service logs
az webapp log tail --name etelios-hrms-shell --resource-group etelios-hrms-rg

# Update environment variable
az webapp config appsettings set \
  --name etelios-hrms-shell \
  --resource-group etelios-hrms-rg \
  --settings NEW_VAR=value

# Restart app
az webapp restart --name etelios-hrms-shell --resource-group etelios-hrms-rg
```

## Application URLs

Deployment के बाद, आपकी applications इन URLs पर available होंगी:

- Shell: `https://etelios-hrms-shell.azurewebsites.net`
- CRM: `https://etelios-hrms-crm.azurewebsites.net`
- HRMS: `https://etelios-hrms-hrms.azurewebsites.net`
- Inventory: `https://etelios-hrms-inventory.azurewebsites.net`
- Financial: `https://etelios-hrms-financial.azurewebsites.net`
- Sales: `https://etelios-hrms-sales.azurewebsites.net`
- Admin: `https://etelios-hrms-admin.azurewebsites.net`

## Support

अगर किसी भी step में problem आए, तो:
1. Azure Portal में resources check करें
2. Azure DevOps में pipeline logs देखें
3. App Service logs check करें

---

**Note**: Azure DevOps में authentication के लिए आपको Microsoft login URL का उपयोग करना होगा जो आपने provide किया है।


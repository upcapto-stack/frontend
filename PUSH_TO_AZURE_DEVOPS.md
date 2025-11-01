# 🚀 Azure DevOps में Push करने के Steps

## Step 1: Personal Access Token (PAT) बनाएं

1. Azure DevOps में जाएं: https://dev.azure.com/Hindempire-devops1
2. Top-right corner में **User Settings** → **Personal Access Tokens**
3. **New Token** पर क्लिक करें
4. Settings:
   - **Name**: `etelios-frontend-deployment`
   - **Organization**: `Hindempire-devops1`
   - **Expiration**: आपकी choice (recommended: 90 days)
   - **Scopes**: Select करें:
     - ✅ **Code (Read & Write)**
     - ✅ **Build (Read & Execute)**
     - ✅ **Project and Team (Read & Write)**

5. **Create** पर क्लिक करें
6. **Token को copy करें** (यह सिर्फ एक बार दिखेगा!)

## Step 2: Git Remote Update करें

Terminal में ये commands run करें:

```bash
# PAT token के साथ remote update करें
git remote set-url origin https://Hindempire-devops1:YOUR_PAT_TOKEN@dev.azure.com/Hindempire-devops1/etelios/_git/etelios-frontend
```

**Note**: `YOUR_PAT_TOKEN` को अपने actual PAT token से replace करें।

## Step 3: Code Push करें

```bash
# Push करें
git push origin main
```

अगर authentication problem आए, तो:

```bash
# Alternative: Interactive login
git push https://Hindempire-devops1@dev.azure.com/Hindempire-devops1/etelios/_git/etelios-frontend main
```

## Step 4: Azure DevOps में Pipeline Setup

### 4.1 Service Connection बनाएं

1. Azure DevOps में जाएं: `https://dev.azure.com/Hindempire-devops1/etelios`
2. **Project Settings** (bottom left) → **Service Connections**
3. **Create Service Connection** → **Azure Resource Manager**
4. **Workload Identity federation (automatic)** select करें
5. Settings:
   - **Connection name**: `Azure-Service-Connection` (exactly यही नाम)
   - **Subscription**: आपका Azure subscription
   - **Resource Group**: `etelios-hrms-rg` (या आपका resource group)
6. **Verify and Save**

### 4.2 Variable Group बनाएं

1. **Pipelines** → **Library**
2. **+ Variable Group**
3. Name: `ETELIOS-AZURE-VARIABLES`
4. Variables add करें:

| Variable Name | Value | Description |
|--------------|-------|-------------|
| `REGISTRY_NAME` | `eteliosregistry` | Container Registry name |
| `RESOURCE_GROUP` | `etelios-hrms-rg` | Azure Resource Group |
| `LOCATION` | `eastus` | Azure region |

5. **Save**

### 4.3 Pipeline Create करें

1. **Pipelines** → **Pipelines** → **New Pipeline**
2. **Azure Repos Git** select करें
3. Repository: `etelios-frontend` select करें
4. **Existing Azure Pipelines YAML file** select करें
5. Branch: `main`
6. Path: `azure-pipelines.yml`
7. **Continue** → **Run**

## Step 5: Azure Resources Setup (अगर नहीं बने हैं)

```bash
# Azure login करें
az login

# Deployment script run करें
bash deploy-azure-devops.sh
```

## Troubleshooting

### ❌ Push fails with authentication error

**Solution**: 
- PAT token verify करें
- Token की expiration date check करें
- Scopes verify करें (Code Read & Write होना चाहिए)

### ❌ Pipeline fails - Service Connection not found

**Solution**:
- Service Connection का नाम exactly `Azure-Service-Connection` होना चाहिए
- Service Connection को verify करें

### ❌ Pipeline fails - Variable Group not found

**Solution**:
- Variable Group का नाम exactly `ETELIOS-AZURE-VARIABLES` होना चाहिए
- Variables verify करें

---

**Important**: PAT token को कभी भी code में commit न करें! यह sensitive information है।


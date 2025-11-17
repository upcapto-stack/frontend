# 🔧 Pipeline Service Connection Fix

**Issue:** Pipeline validation error - `AzureWebAppContainer` task requires AzureRM service connection, not Docker Registry connection.

**Error Message:**
```
Job BuildAllServices: Step AzureWebAppContainer input azureSubscription expects a service connection of type AzureRM but the provided service connection eteliosacr-3774 is of type dockerregistry.
```

---

## ✅ Fix Applied

### Problem
- `AzureWebAppContainer@1` task was using `dockerRegistryServiceConnection` (Docker Registry type)
- This task requires an **Azure Resource Manager (AzureRM)** service connection

### Solution
1. Added new variable `azureSubscription` for AzureRM service connection
2. Updated `AzureWebAppContainer@1` task to use `azureSubscription` instead of `dockerRegistryServiceConnection`

---

## 🔧 Required Action

### Create AzureRM Service Connection in Azure DevOps

1. **Go to Azure DevOps**
   - Navigate to: **Project Settings** → **Service connections**
   - Click **"New service connection"**

2. **Select Service Connection Type**
   - Choose: **Azure Resource Manager**
   - Click **"Next"**

3. **Configure Service Connection**
   - **Authentication method:** Service principal (automatic) or Managed identity
   - **Scope level:** Subscription or Management group
   - **Subscription:** Select your Azure subscription
   - **Resource group:** `etelios-hrms-rg` (or your resource group)
   - **Service connection name:** `etelios-azure-rm` (or your preferred name)
   - Click **"Save"**

4. **Update Pipeline Variable**
   - In `azure-pipelines.yml`, update line 45:
   ```yaml
   - name: azureSubscription
     value: 'etelios-azure-rm'  # Replace with your actual AzureRM service connection name
   ```

---

## 📋 Current Configuration

### Service Connections Used

1. **Docker Registry Connection** (`dockerRegistryServiceConnection`)
   - **Type:** Docker Registry
   - **Used for:** Building and pushing Docker images to ACR
   - **Current value:** `e46d6136-8e5a-489e-8b54-340a3e6d8f4b`

2. **Azure Resource Manager Connection** (`azureSubscription`) ⚠️ **NEEDS TO BE CREATED**
   - **Type:** Azure Resource Manager (AzureRM)
   - **Used for:** Deploying containers to Azure App Services
   - **Current value:** `eteliosacr-3774` (This is wrong - it's a Docker Registry connection)
   - **Action Required:** Create new AzureRM service connection and update this value

---

## ✅ Verification

After creating the AzureRM service connection:

1. **Update Pipeline Variable**
   - Replace `eteliosacr-3774` with your actual AzureRM service connection name

2. **Validate Pipeline**
   - Pipeline should validate successfully
   - No more service connection type errors

3. **Test Deployment**
   - Run pipeline
   - Deployment step should work correctly

---

## 📝 Notes

- **Two different service connections are needed:**
  - Docker Registry connection → For ACR (build/push)
  - AzureRM connection → For App Services (deploy)

- **Service connection names are case-sensitive**

- **Permissions required for AzureRM service connection:**
  - Contributor role on Resource Group
  - App Service Contributor role (for deploying to App Services)

---

**Last Updated:** 2025-01-27


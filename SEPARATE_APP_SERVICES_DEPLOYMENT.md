# Separate App Services Deployment Guide
## DevOps Team Implementation Document

**Document Version:** 1.0  
**Last Updated:** 2024  
**Prepared For:** DevOps Team  
**Project:** Etelios ERP Multi-Tenant System - Micro Frontend Architecture

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [Architecture Overview](#architecture-overview)
3. [Prerequisites](#prerequisites)
4. [What Has Been Completed in Code](#what-has-been-completed-in-code)
5. [DevOps Team Tasks](#devops-team-tasks)
6. [Step-by-Step Implementation Guide](#step-by-step-implementation-guide)
7. [Configuration Checklist](#configuration-checklist)
8. [Verification and Testing](#verification-and-testing)
9. [Troubleshooting Guide](#troubleshooting-guide)
10. [Rollback Procedures](#rollback-procedures)
11. [Monitoring and Maintenance](#monitoring-and-maintenance)

---

## Executive Summary

This document provides comprehensive instructions for deploying the Etelios ERP Multi-Tenant System to Azure using a **separate App Service architecture**. Each microservice will be deployed to its own independent Azure App Service, providing better isolation, scalability, and independent deployment capabilities.

### Key Points

- **7 Microservices** to be deployed as separate App Services
- **Azure Container Registry (ACR)** for Docker image storage
- **Azure DevOps Pipeline** for automated CI/CD
- **Independent scaling** and resource allocation per service
- **Zero-downtime deployment** capability

### Expected Timeline

- **Initial Setup:** 2-4 hours
- **First Deployment:** 1-2 hours
- **Verification:** 1 hour
- **Total:** 4-7 hours

---

## Architecture Overview

### System Architecture

The application follows a **micro frontend architecture** with the following services:

| Service | Port | App Service Name | Image Repository | Purpose |
|---------|------|------------------|------------------|---------|
| **Shell** (Main Host) | 3000 | `etelios-hrms-shell` | `etelios-hrms-shell` | Main orchestrator, tenant admin dashboard |
| **CRM** | 3001 | `etelios-hrms-crm` | `etelios-hrms-crm` | Customer Relationship Management |
| **HRMS** | 3002 | `etelios-hrms-hrms` | `etelios-hrms-hrms` | Human Resource Management System |
| **Inventory** | 3003 | `etelios-hrms-inventory` | `etelios-hrms-inventory` | Inventory and Purchase Management |
| **Financial** | 3004 | `etelios-hrms-financial` | `etelios-hrms-financial` | Financial Management and Accounting |
| **Sales** | 3005 | `etelios-hrms-sales` | `etelios-hrms-sales` | Sales and POS Management |
| **Admin** | 3006 | `etelios-hrms-admin` | `etelios-hrms-admin` | System Administration |

### Technology Stack

- **Framework:** Next.js 14+ (App Router)
- **Package Manager:** pnpm (workspace-based monorepo)
- **Containerization:** Docker (multi-stage builds)
- **Container Registry:** Azure Container Registry (ACR)
- **CI/CD:** Azure DevOps Pipelines
- **Hosting:** Azure App Services (Linux)

### Deployment Flow

```
Code Push → Azure DevOps Pipeline → Build Docker Images → Push to ACR → Deploy to App Services
```

---

## Prerequisites

### Required Azure Resources

Before starting, ensure the following Azure resources are available:

- [ ] **Azure Subscription** with appropriate permissions
- [ ] **Resource Group** (e.g., `etelios-hrms-rg`)
- [ ] **Azure Container Registry (ACR)** 
  - Registry Name: `eteliosacr-hvawabdbgge7e0fu.azurecr.io`
  - Service Connection ID: `e46d6136-8e5a-489e-8b54-340a3e6d8f4b`
- [ ] **Azure DevOps Project** with pipeline access
- [ ] **Variable Group** in Azure DevOps: `frontend-build-variables-prod`

### Required Permissions

The DevOps team member executing this deployment needs:

- [ ] **Contributor** or **Owner** role on the Resource Group
- [ ] **AcrPush** role on the Container Registry
- [ ] **Pipeline permissions** in Azure DevOps
- [ ] **App Service Contributor** role for creating/updating App Services

### Required Tools

- [ ] Azure CLI installed and configured
- [ ] Access to Azure Portal
- [ ] Access to Azure DevOps portal
- [ ] Docker (for local testing, optional)

---

## What Has Been Completed in Code

The development team has already completed the following:

### ✅ Code Changes Completed

1. **Dockerfile Configuration**
   - All 7 `Dockerfile.prod` files configured with build arguments
   - Multi-stage builds optimized for production
   - Environment variables properly configured

2. **Azure Pipeline Configuration**
   - `azure-pipelines.yml` configured for parallel builds
   - Build, push, and deploy stages defined
   - Matrix strategy for building all services simultaneously

3. **Environment Variable Support**
   - All `NEXT_PUBLIC_*` variables configured as build arguments
   - Runtime environment variable support
   - Proper fallback mechanisms

4. **Docker Compose Configuration**
   - `docker-compose.prod.yml` updated for separate app services
   - Environment variable placeholders configured

### 📋 What DevOps Team Needs to Do

The following tasks are **NOT** completed in code and must be done by the DevOps team:

1. **Create 7 Azure App Services** in Azure Portal
2. **Configure App Service settings** (container, environment variables)
3. **Set up Azure DevOps Variable Group** with actual URLs
4. **Update pipeline variables** with App Service names
5. **Configure service connections** (if not already done)
6. **Test and verify** the deployment

---

## DevOps Team Tasks

### Task 1: Create Azure App Services

**Priority:** High  
**Estimated Time:** 30-45 minutes  
**Status:** ☐ Not Started | ☐ In Progress | ☐ Completed

#### Instructions

1. **Navigate to Azure Portal**
   - Go to: https://portal.azure.com
   - Select your subscription
   - Navigate to the Resource Group: `etelios-hrms-rg` (or create if it doesn't exist)

2. **Create App Service for Shell**
   - Click **"Create a resource"** → Search **"Web App"** → Click **"Create"**
   - **Basics Tab:**
     - **Subscription:** Select your subscription
     - **Resource Group:** `etelios-hrms-rg` (or create new)
     - **Name:** `etelios-hrms-shell` (must be globally unique)
     - **Publish:** Docker Container
     - **Operating System:** Linux
     - **Region:** Choose appropriate region (e.g., Central India, East US)
     - **App Service Plan:** Create new or select existing
       - **Plan Name:** `etelios-hrms-plan` (or your preferred name)
       - **SKU and size:** B1 Basic (minimum) or higher based on requirements
   - **Docker Tab:**
     - **Options:** Single Container
     - **Image Source:** Azure Container Registry (will configure after first deployment)
     - **Registry:** `eteliosacr-hvawabdbgge7e0fu.azurecr.io`
     - **Image:** `etelios-hrms-shell:latest`
     - **Tag:** `latest`
   - Click **"Review + create"** → **"Create"**

3. **Repeat Step 2** for the remaining 6 services:
   - `etelios-hrms-crm`
   - `etelios-hrms-hrms`
   - `etelios-hrms-inventory`
   - `etelios-hrms-financial`
   - `etelios-hrms-sales`
   - `etelios-hrms-admin`

4. **Note Down URLs**
   - After creation, each App Service will have a URL: `https://app-service-name.azurewebsites.net`
   - **Document all 7 URLs** in a secure location
   - Example format:
     ```
     Shell: https://etelios-hrms-shell.azurewebsites.net
     CRM: https://etelios-hrms-crm.azurewebsites.net
     HRMS: https://etelios-hrms-hrms.azurewebsites.net
     Inventory: https://etelios-hrms-inventory.azurewebsites.net
     Financial: https://etelios-hrms-financial.azurewebsites.net
     Sales: https://etelios-hrms-sales.azurewebsites.net
     Admin: https://etelios-hrms-admin.azurewebsites.net
     ```

#### Verification

- [ ] All 7 App Services created successfully
- [ ] All App Services are in "Running" state
- [ ] URLs documented and accessible
- [ ] Resource Group contains all 7 App Services

---

### Task 2: Configure Azure DevOps Variable Group

**Priority:** High  
**Estimated Time:** 15-20 minutes  
**Status:** ☐ Not Started | ☐ In Progress | ☐ Completed

#### Instructions

1. **Navigate to Azure DevOps**
   - Go to: https://dev.azure.com
   - Select your organization and project

2. **Create/Update Variable Group**
   - Go to **Pipelines** → **Library** → **Variable groups**
   - Find or create: `frontend-build-variables-prod`
   - Click **"Edit"** or **"+ Variable group"**

3. **Add Required Variables**

   Add the following variables (replace placeholders with actual values):

   | Variable Name | Value | Example | Notes |
   |--------------|-------|---------|-------|
   | `NEXT_PUBLIC_API_BASE_URL` | Backend API URL | `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api` | Backend API endpoint |
   | `NEXT_PUBLIC_CRM_URL` | CRM App Service URL | `https://etelios-hrms-crm.azurewebsites.net` | From Task 1 |
   | `NEXT_PUBLIC_HRMS_URL` | HRMS App Service URL | `https://etelios-hrms-hrms.azurewebsites.net` | From Task 1 |
   | `NEXT_PUBLIC_INVENTORY_URL` | Inventory App Service URL | `https://etelios-hrms-inventory.azurewebsites.net` | From Task 1 |
   | `NEXT_PUBLIC_FINANCIAL_URL` | Financial App Service URL | `https://etelios-hrms-financial.azurewebsites.net` | From Task 1 |
   | `NEXT_PUBLIC_SALES_URL` | Sales App Service URL | `https://etelios-hrms-sales.azurewebsites.net` | From Task 1 |
   | `NEXT_PUBLIC_ADMIN_URL` | Admin App Service URL | `https://etelios-hrms-admin.azurewebsites.net` | From Task 1 |
   | `NEXT_PUBLIC_SHELL_URL` | Shell App Service URL | `https://etelios-hrms-shell.azurewebsites.net` | From Task 1 |

4. **Security Settings**
   - For sensitive values, check **"Keep this value secret"**
   - Click **"Save"**

#### Verification

- [ ] Variable group `frontend-build-variables-prod` exists
- [ ] All 8 variables are set with correct values
- [ ] Variable group is linked to the pipeline (check pipeline YAML)

---

### Task 3: Update Pipeline Variables

**Priority:** High  
**Estimated Time:** 10 minutes  
**Status:** ☐ Not Started | ☐ In Progress | ☐ Completed

#### Instructions

1. **Locate Pipeline File**
   - File: `azure-pipelines.yml` (in repository root)
   - Or update via Azure DevOps UI: **Pipelines** → **Edit** → **Variables**

2. **Update App Service Names**

   In `azure-pipelines.yml`, update the following variables (lines 50-67):

   ```yaml
   variables:
     - name: shellAppServiceName
       value: 'etelios-hrms-shell'  # Update if different
     - name: crmAppServiceName
       value: 'etelios-hrms-crm'  # Update if different
     - name: hrmsAppServiceName
       value: 'etelios-hrms-hrms'  # Update if different
     - name: inventoryAppServiceName
       value: 'etelios-hrms-inventory'  # Update if different
     - name: financialAppServiceName
       value: 'etelios-hrms-financial'  # Update if different
     - name: salesAppServiceName
       value: 'etelios-hrms-sales'  # Update if different
     - name: adminAppServiceName
       value: 'etelios-hrms-admin'  # Update if different
     - name: resourceGroupName
       value: 'etelios-hrms-rg'  # Update if different
   ```

3. **Verify Service Connection**
   - Ensure `dockerRegistryServiceConnection` value is correct: `e46d6136-8e5a-489e-8b54-340a3e6d8f4b`
   - Verify container registry: `eteliosacr-hvawabdbgge7e0fu.azurecr.io`

#### Verification

- [ ] All App Service names match actual Azure App Service names
- [ ] Resource group name is correct
- [ ] Service connection ID is valid

---

### Task 4: Configure App Service Container Settings

**Priority:** High  
**Estimated Time:** 20-30 minutes  
**Status:** ☐ Not Started | ☐ In Progress | ☐ Completed

#### Instructions

For **each of the 7 App Services**, perform the following:

1. **Navigate to App Service**
   - Azure Portal → Resource Group → Select App Service (e.g., `etelios-hrms-shell`)

2. **Configure Deployment Center**
   - Go to **Deployment Center** (left sidebar)
   - **Settings Tab:**
     - **Source:** Azure Container Registry
     - **Registry:** `eteliosacr-hvawabdbgge7e0fu.azurecr.io`
     - **Image:** `etelios-hrms-{service-name}` (e.g., `etelios-hrms-shell`)
     - **Tag:** `latest`
     - **Continuous Deployment:** Enable (optional, for auto-deploy on new images)
   - Click **"Save"**

3. **Configure Application Settings**
   - Go to **Configuration** → **Application settings**
   - Click **"+ New application setting"** for each variable below

   **For Shell App Service (`etelios-hrms-shell`):**
   ```
   NODE_ENV = production
   NEXT_TELEMETRY_DISABLED = 1
   PORT = 3000
   WEBSITES_PORT = 3000
   HOSTNAME = 0.0.0.0
   NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
   NEXT_PUBLIC_CRM_URL = https://etelios-hrms-crm.azurewebsites.net
   NEXT_PUBLIC_HRMS_URL = https://etelios-hrms-hrms.azurewebsites.net
   NEXT_PUBLIC_INVENTORY_URL = https://etelios-hrms-inventory.azurewebsites.net
   NEXT_PUBLIC_FINANCIAL_URL = https://etelios-hrms-financial.azurewebsites.net
   NEXT_PUBLIC_SALES_URL = https://etelios-hrms-sales.azurewebsites.net
   NEXT_PUBLIC_ADMIN_URL = https://etelios-hrms-admin.azurewebsites.net
   NEXT_PUBLIC_SHELL_URL = https://etelios-hrms-shell.azurewebsites.net
   ```

   **For CRM App Service (`etelios-hrms-crm`):**
   ```
   NODE_ENV = production
   NEXT_TELEMETRY_DISABLED = 1
   PORT = 3001
   WEBSITES_PORT = 3001
   HOSTNAME = 0.0.0.0
   NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
   NEXT_PUBLIC_CRM_URL = https://etelios-hrms-crm.azurewebsites.net
   NEXT_PUBLIC_SHELL_URL = https://etelios-hrms-shell.azurewebsites.net
   ```

   **For HRMS App Service (`etelios-hrms-hrms`):**
   ```
   NODE_ENV = production
   NEXT_TELEMETRY_DISABLED = 1
   PORT = 3002
   WEBSITES_PORT = 3002
   HOSTNAME = 0.0.0.0
   NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
   NEXT_PUBLIC_HRMS_URL = https://etelios-hrms-hrms.azurewebsites.net
   NEXT_PUBLIC_HRMS_API_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/hrms
   NEXT_PUBLIC_SHELL_URL = https://etelios-hrms-shell.azurewebsites.net
   ```

   **For Inventory App Service (`etelios-hrms-inventory`):**
   ```
   NODE_ENV = production
   NEXT_TELEMETRY_DISABLED = 1
   PORT = 3003
   WEBSITES_PORT = 3003
   HOSTNAME = 0.0.0.0
   NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
   NEXT_PUBLIC_INVENTORY_URL = https://etelios-hrms-inventory.azurewebsites.net
   NEXT_PUBLIC_SHELL_URL = https://etelios-hrms-shell.azurewebsites.net
   ```

   **For Financial App Service (`etelios-hrms-financial`):**
   ```
   NODE_ENV = production
   NEXT_TELEMETRY_DISABLED = 1
   PORT = 3004
   WEBSITES_PORT = 3004
   HOSTNAME = 0.0.0.0
   NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
   NEXT_PUBLIC_FINANCIAL_URL = https://etelios-hrms-financial.azurewebsites.net
   NEXT_PUBLIC_SHELL_URL = https://etelios-hrms-shell.azurewebsites.net
   ```

   **For Sales App Service (`etelios-hrms-sales`):**
   ```
   NODE_ENV = production
   NEXT_TELEMETRY_DISABLED = 1
   PORT = 3005
   WEBSITES_PORT = 3005
   HOSTNAME = 0.0.0.0
   NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
   NEXT_PUBLIC_SALES_URL = https://etelios-hrms-sales.azurewebsites.net
   NEXT_PUBLIC_SHELL_URL = https://etelios-hrms-shell.azurewebsites.net
   ```

   **For Admin App Service (`etelios-hrms-admin`):**
   ```
   NODE_ENV = production
   NEXT_TELEMETRY_DISABLED = 1
   PORT = 3006
   WEBSITES_PORT = 3006
   HOSTNAME = 0.0.0.0
   NEXT_PUBLIC_API_BASE_URL = https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
   NEXT_PUBLIC_ADMIN_URL = https://etelios-hrms-admin.azurewebsites.net
   NEXT_PUBLIC_SHELL_URL = https://etelios-hrms-shell.azurewebsites.net
   ```

4. **Save Configuration**
   - Click **"Save"** after adding all settings
   - App Service will restart automatically

#### Verification

- [ ] All 7 App Services have container settings configured
- [ ] All environment variables are set correctly
- [ ] Port numbers match the service (3000-3006)
- [ ] URLs are correct and match actual App Service URLs

---

### Task 5: Run Initial Pipeline Deployment

**Priority:** High  
**Estimated Time:** 30-45 minutes  
**Status:** ☐ Not Started | ☐ In Progress | ☐ Completed

#### Instructions

1. **Trigger Pipeline**
   - Go to Azure DevOps → **Pipelines** → Select your pipeline
   - Click **"Run pipeline"**
   - Select branch: `main` or `develop`
   - Click **"Run"**

2. **Monitor Build Process**
   - Pipeline will build all 7 services in parallel
   - Monitor each job for errors
   - Expected duration: 15-30 minutes

3. **Verify Build Success**
   - All 7 build jobs should complete successfully
   - Images should be pushed to ACR
   - Deployment jobs should complete

4. **Check Deployment Status**
   - Go to Azure Portal → App Services
   - Verify all 7 App Services are running
   - Check **Deployment Center** → **Logs** for deployment status

#### Verification

- [ ] Pipeline completed successfully
- [ ] All 7 Docker images built and pushed to ACR
- [ ] All 7 App Services deployed successfully
- [ ] No errors in pipeline logs

---

## Step-by-Step Implementation Guide

### Phase 1: Preparation (30 minutes)

1. **Review Prerequisites**
   - [ ] Verify Azure subscription access
   - [ ] Verify Azure DevOps access
   - [ ] Verify Container Registry access
   - [ ] Document current infrastructure state

2. **Gather Information**
   - [ ] Backend API URL
   - [ ] Resource group name
   - [ ] Container registry details
   - [ ] Service connection IDs

### Phase 2: Infrastructure Setup (1-2 hours)

1. **Create App Services** (Task 1)
   - [ ] Create Shell App Service
   - [ ] Create CRM App Service
   - [ ] Create HRMS App Service
   - [ ] Create Inventory App Service
   - [ ] Create Financial App Service
   - [ ] Create Sales App Service
   - [ ] Create Admin App Service
   - [ ] Document all URLs

2. **Configure Azure DevOps** (Tasks 2-3)
   - [ ] Create/Update Variable Group
   - [ ] Set all environment variables
   - [ ] Update pipeline variables
   - [ ] Verify service connections

### Phase 3: Configuration (1 hour)

1. **Configure App Services** (Task 4)
   - [ ] Configure container settings for all 7 services
   - [ ] Set application settings for all 7 services
   - [ ] Verify port configurations
   - [ ] Test container registry connectivity

### Phase 4: Deployment (1-2 hours)

1. **Initial Deployment** (Task 5)
   - [ ] Run pipeline
   - [ ] Monitor build process
   - [ ] Verify deployments
   - [ ] Check App Service logs

### Phase 5: Verification (1 hour)

1. **Testing and Validation**
   - [ ] Test each App Service endpoint
   - [ ] Verify cross-service communication
   - [ ] Check health endpoints
   - [ ] Test user workflows

---

## Configuration Checklist

Use this checklist to track your progress:

### Infrastructure Setup
- [ ] Resource Group created/verified
- [ ] Container Registry accessible
- [ ] All 7 App Services created
- [ ] All App Service URLs documented

### Azure DevOps Configuration
- [ ] Variable Group `frontend-build-variables-prod` created/updated
- [ ] All 8 environment variables set in Variable Group
- [ ] Pipeline variables updated in `azure-pipelines.yml`
- [ ] Service connections verified

### App Service Configuration
- [ ] Shell App Service configured
- [ ] CRM App Service configured
- [ ] HRMS App Service configured
- [ ] Inventory App Service configured
- [ ] Financial App Service configured
- [ ] Sales App Service configured
- [ ] Admin App Service configured

### Deployment
- [ ] Pipeline executed successfully
- [ ] All images built and pushed to ACR
- [ ] All App Services deployed
- [ ] Deployment logs reviewed

### Verification
- [ ] All App Services accessible via URL
- [ ] Health endpoints responding
- [ ] Cross-service communication working
- [ ] Application functional end-to-end

---

## Verification and Testing

### Health Check Endpoints

Test each App Service health endpoint:

```bash
# Shell
curl https://etelios-hrms-shell.azurewebsites.net/api/health

# CRM
curl https://etelios-hrms-crm.azurewebsites.net/api/health

# HRMS
curl https://etelios-hrms-hrms.azurewebsites.net/api/health

# Inventory
curl https://etelios-hrms-inventory.azurewebsites.net/api/health

# Financial
curl https://etelios-hrms-financial.azurewebsites.net/api/health

# Sales
curl https://etelios-hrms-sales.azurewebsites.net/api/health

# Admin
curl https://etelios-hrms-admin.azurewebsites.net/api/health
```

**Expected Response:** HTTP 200 OK with JSON response

### Functional Testing

1. **Access Shell Application**
   - Navigate to: `https://etelios-hrms-shell.azurewebsites.net`
   - Verify tenant admin dashboard loads
   - Check browser console for errors

2. **Test Navigation to Microservices**
   - Click on CRM card → Should redirect to CRM App Service
   - Click on HRMS card → Should redirect to HRMS App Service
   - Verify URLs are correct

3. **Test Back Navigation**
   - From any microservice, click "Back" button
   - Should return to Shell App Service

4. **Verify Environment Variables**
   - Check browser Network tab
   - Verify API calls are going to correct backend URL
   - Verify microservice URLs are correct

### Performance Testing

- [ ] Page load times acceptable (< 3 seconds)
- [ ] No 404 errors in browser console
- [ ] No CORS errors
- [ ] Images and assets loading correctly

---

## Troubleshooting Guide

### Common Issues and Solutions

#### Issue 1: App Service Not Starting

**Symptoms:**
- App Service shows "Stopped" or "Error" status
- Container fails to start

**Solutions:**
1. Check **Log stream** in App Service
2. Verify container image exists in ACR
3. Check **Application settings** for correct PORT and HOSTNAME
4. Verify container registry credentials

#### Issue 2: 404 Errors on Routes

**Symptoms:**
- Pages return 404 Not Found
- Routes not working

**Solutions:**
1. Verify `basePath` is not set in `next.config.js` (should be `undefined`)
2. Check App Service **Path mappings** in Configuration
3. Verify deployment completed successfully
4. Check Next.js build logs

#### Issue 3: Environment Variables Not Working

**Symptoms:**
- Wrong URLs being used
- API calls failing

**Solutions:**
1. Verify variables in **Application settings** (not just Variable Group)
2. Check variable names match exactly (case-sensitive)
3. Restart App Service after changing variables
4. Verify build-time variables in pipeline logs

#### Issue 4: Cross-Service Communication Failing

**Symptoms:**
- Navigation between services not working
- CORS errors

**Solutions:**
1. Verify all `NEXT_PUBLIC_*_URL` variables are set correctly
2. Check URLs are full URLs (https://), not relative paths
3. Verify App Services are accessible from browser
4. Check browser console for specific errors

#### Issue 5: Pipeline Build Failing

**Symptoms:**
- Docker build fails
- Image push fails

**Solutions:**
1. Check build logs for specific error
2. Verify Dockerfile syntax
3. Check ACR permissions
4. Verify service connection is valid
5. Check for missing dependencies in package.json

### Log Locations

- **Pipeline Logs:** Azure DevOps → Pipelines → Select run → View logs
- **App Service Logs:** Azure Portal → App Service → Log stream
- **Container Logs:** Azure Portal → App Service → Deployment Center → Logs
- **Application Logs:** Azure Portal → App Service → Log stream

---

## Rollback Procedures

### Rollback to Previous Image

1. **Via Azure Portal:**
   - Go to App Service → **Deployment Center**
   - Click **"..."** → **"Browse registry"**
   - Select previous image tag
   - Click **"Deploy"**

2. **Via Azure CLI:**
   ```bash
   az webapp config container set \
     --name <app-service-name> \
     --resource-group <resource-group> \
     --docker-custom-image-name <registry>/<image>:<previous-tag>
   ```

### Rollback Pipeline Deployment

1. Go to Azure DevOps → Pipelines
2. Find previous successful run
3. Click **"..."** → **"Rerun"**
4. Monitor deployment

### Emergency Stop

If immediate rollback is needed:

1. **Stop App Service:**
   ```bash
   az webapp stop --name <app-service-name> --resource-group <resource-group>
   ```

2. **Revert to previous configuration:**
   - Restore previous Application settings
   - Deploy previous image version

---

## Monitoring and Maintenance

### Daily Monitoring

- [ ] Check App Service status (all should be "Running")
- [ ] Review error logs for any issues
- [ ] Monitor resource usage (CPU, Memory)
- [ ] Check deployment status

### Weekly Maintenance

- [ ] Review pipeline execution history
- [ ] Check for security updates
- [ ] Review cost analysis
- [ ] Update documentation if needed

### Monthly Maintenance

- [ ] Review and optimize App Service plans
- [ ] Check for unused resources
- [ ] Review and update environment variables
- [ ] Performance optimization review

### Monitoring Tools

- **Azure Monitor:** App Service metrics and logs
- **Application Insights:** Application performance monitoring (if configured)
- **Azure DevOps:** Pipeline execution and deployment history
- **Azure Portal:** Resource health and status

---

## Support and Escalation

### For Issues Related to:

**Code/Application:**
- Contact: Development Team
- Escalation: Technical Lead

**Infrastructure/Azure:**
- Contact: DevOps Team Lead
- Escalation: Cloud Architect

**Pipeline/CI/CD:**
- Contact: DevOps Engineer
- Escalation: DevOps Team Lead

### Documentation Updates

If you find issues or improvements in this document:
1. Update the document
2. Notify the team
3. Update version number
4. Document changes in changelog

---

## Appendix

### A. Environment Variable Reference

Complete list of all environment variables used:

| Variable | Required | Build Time | Runtime | Description |
|----------|----------|------------|---------|-------------|
| `NODE_ENV` | Yes | No | Yes | Environment (production) |
| `NEXT_TELEMETRY_DISABLED` | Yes | No | Yes | Disable Next.js telemetry |
| `PORT` | Yes | No | Yes | Application port (3000-3006) |
| `WEBSITES_PORT` | Yes | No | Yes | Azure App Service port |
| `HOSTNAME` | Yes | No | Yes | Hostname (0.0.0.0) |
| `NEXT_PUBLIC_API_BASE_URL` | Yes | Yes | Yes | Backend API URL |
| `NEXT_PUBLIC_CRM_URL` | Yes | Yes | Yes | CRM App Service URL |
| `NEXT_PUBLIC_HRMS_URL` | Yes | Yes | Yes | HRMS App Service URL |
| `NEXT_PUBLIC_INVENTORY_URL` | Yes | Yes | Yes | Inventory App Service URL |
| `NEXT_PUBLIC_FINANCIAL_URL` | Yes | Yes | Yes | Financial App Service URL |
| `NEXT_PUBLIC_SALES_URL` | Yes | Yes | Yes | Sales App Service URL |
| `NEXT_PUBLIC_ADMIN_URL` | Yes | Yes | Yes | Admin App Service URL |
| `NEXT_PUBLIC_SHELL_URL` | Yes | Yes | Yes | Shell App Service URL |

### B. Azure CLI Commands Reference

```bash
# List all App Services
az webapp list --resource-group etelios-hrms-rg --output table

# Get App Service URL
az webapp show --name <app-service-name> --resource-group <resource-group> --query defaultHostName

# Restart App Service
az webapp restart --name <app-service-name> --resource-group <resource-group>

# View App Service logs
az webapp log tail --name <app-service-name> --resource-group <resource-group>

# Update App Service setting
az webapp config appsettings set --name <app-service-name> --resource-group <resource-group> --settings KEY=VALUE

# List container images in ACR
az acr repository list --name eteliosacr-hvawabdbgge7e0fu --output table
```

### C. Useful Links

- Azure Portal: https://portal.azure.com
- Azure DevOps: https://dev.azure.com
- Container Registry: https://eteliosacr-hvawabdbgge7e0fu.azurecr.io
- Azure App Service Documentation: https://docs.microsoft.com/azure/app-service/

---

## Document Control

**Prepared By:** Development Team  
**Reviewed By:** [DevOps Team Lead Name]  
**Approved By:** [Technical Lead Name]  
**Last Review Date:** [Date]  
**Next Review Date:** [Date + 3 months]

**Change Log:**

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2024 | Development Team | Initial document creation |

---

**END OF DOCUMENT**

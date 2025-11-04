#!/bin/bash

# ============================================
# Azure Deployment Script
# ============================================
# This script helps prepare and deploy to Azure
# Run: bash deploy-azure-ready.sh

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}🚀 Azure Deployment Preparation${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo ""

# Check if Azure CLI is installed
if ! command -v az &> /dev/null; then
    echo -e "${RED}❌ Azure CLI is not installed.${NC}"
    echo -e "${YELLOW}Install it from: https://docs.microsoft.com/en-us/cli/azure/install-azure-cli${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Azure CLI found${NC}"
echo ""

# Check if logged in
echo -e "${BLUE}Checking Azure login status...${NC}"
if ! az account show &> /dev/null; then
    echo -e "${YELLOW}⚠️  Not logged in to Azure. Please login:${NC}"
    echo -e "${YELLOW}   az login${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Logged in to Azure${NC}"
echo ""

# Get current subscription
SUBSCRIPTION=$(az account show --query name -o tsv)
echo -e "${BLUE}Current Subscription: ${SUBSCRIPTION}${NC}"
echo ""

# Configuration
read -p "Enter Resource Group name (default: etelios-hrms-rg): " RESOURCE_GROUP
RESOURCE_GROUP=${RESOURCE_GROUP:-etelios-hrms-rg}

read -p "Enter Location (default: eastus): " LOCATION
LOCATION=${LOCATION:-eastus}

read -p "Enter Backend API URL (e.g., https://your-backend-api.azurewebsites.net): " BACKEND_API_URL
if [ -z "$BACKEND_API_URL" ]; then
    echo -e "${RED}❌ Backend API URL is required!${NC}"
    exit 1
fi

# Remove trailing slash if present
BACKEND_API_URL=${BACKEND_API_URL%/}

# Extract base URL without /api
if [[ $BACKEND_API_URL == */api ]]; then
    BACKEND_API_BASE=${BACKEND_API_URL%/api}
    BACKEND_API_FULL=$BACKEND_API_URL
else
    BACKEND_API_BASE=$BACKEND_API_URL
    BACKEND_API_FULL="${BACKEND_API_URL}/api"
fi

echo ""
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}📋 Deployment Configuration${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo -e "Resource Group: ${GREEN}${RESOURCE_GROUP}${NC}"
echo -e "Location: ${GREEN}${LOCATION}${NC}"
echo -e "Backend API URL: ${GREEN}${BACKEND_API_FULL}${NC}"
echo ""

read -p "Continue with deployment? (y/n): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${YELLOW}Deployment cancelled.${NC}"
    exit 0
fi

echo ""
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}📦 Step 1: Creating Resource Group${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"

if az group show --name $RESOURCE_GROUP &> /dev/null; then
    echo -e "${YELLOW}Resource group already exists.${NC}"
else
    az group create --name $RESOURCE_GROUP --location $LOCATION
    echo -e "${GREEN}✅ Resource group created${NC}"
fi

echo ""
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}📋 Step 2: Environment Variables Configuration${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo ""

# Create environment variables file for reference
ENV_FILE="azure-env-variables.txt"
cat > $ENV_FILE << EOF
# ============================================
# Azure App Service Environment Variables
# ============================================
# Copy these to Azure Portal → App Service → Configuration → Application Settings

# ============================================
# SHELL APP (Port 3000)
# ============================================
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3000
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=${BACKEND_API_FULL}
NEXT_PUBLIC_CRM_URL=https://crm-mfe.azurewebsites.net
NEXT_PUBLIC_HRMS_URL=https://hrms-mfe.azurewebsites.net
NEXT_PUBLIC_INVENTORY_URL=https://inventory-mfe.azurewebsites.net
NEXT_PUBLIC_FINANCIAL_URL=https://financial-mfe.azurewebsites.net
NEXT_PUBLIC_SALES_URL=https://sales-mfe.azurewebsites.net
NEXT_PUBLIC_ADMIN_URL=https://admin-mfe.azurewebsites.net
NEXT_PUBLIC_APP_NAME=Etelios
NEXT_PUBLIC_APP_ENV=production
NEXT_PUBLIC_COOKIE_SECURE=true
NEXT_PUBLIC_COOKIE_SAME_SITE=strict

# ============================================
# HRMS MFE (Port 3002)
# ============================================
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3002
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=${BACKEND_API_BASE}
NEXT_PUBLIC_HRMS_API_URL=${BACKEND_API_FULL}/hrms

# ============================================
# CRM MFE (Port 3001)
# ============================================
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3001
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=${BACKEND_API_BASE}
NEXT_PUBLIC_CRM_API_URL=${BACKEND_API_FULL}/crm

# ============================================
# INVENTORY MFE (Port 3003)
# ============================================
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3003
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=${BACKEND_API_BASE}
NEXT_PUBLIC_INVENTORY_API_URL=${BACKEND_API_FULL}/inventory

# ============================================
# FINANCIAL MFE (Port 3004)
# ============================================
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3004
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=${BACKEND_API_BASE}
NEXT_PUBLIC_FINANCE_API_URL=${BACKEND_API_FULL}/finance

# ============================================
# SALES MFE (Port 3005)
# ============================================
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3005
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=${BACKEND_API_BASE}
NEXT_PUBLIC_SALES_API_URL=${BACKEND_API_FULL}/sales

# ============================================
# ADMIN MFE (Port 3006)
# ============================================
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3006
HOSTNAME=0.0.0.0
NEXT_PUBLIC_API_BASE_URL=${BACKEND_API_BASE}
NEXT_PUBLIC_ADMIN_API_URL=${BACKEND_API_FULL}/admin
EOF

echo -e "${GREEN}✅ Environment variables file created: ${ENV_FILE}${NC}"
echo -e "${YELLOW}⚠️  Update MFE URLs in ${ENV_FILE} after creating App Services${NC}"
echo ""

echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}📝 Next Steps:${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo ""
echo -e "1. ${YELLOW}Create Container Registry:${NC}"
echo -e "   az acr create --resource-group $RESOURCE_GROUP --name eteliosregistry --sku Basic"
echo ""
echo -e "2. ${YELLOW}Build and push Docker images (for each package):${NC}"
echo -e "   cd packages/shell"
echo -e "   docker build -f Dockerfile.prod -t eteliosregistry.azurecr.io/shell:latest ."
echo -e "   az acr login --name eteliosregistry"
echo -e "   docker push eteliosregistry.azurecr.io/shell:latest"
echo ""
echo -e "3. ${YELLOW}Create App Service Plan:${NC}"
echo -e "   az appservice plan create --name etelios-plan --resource-group $RESOURCE_GROUP --sku B1 --is-linux"
echo ""
echo -e "4. ${YELLOW}Create App Services and set environment variables from ${ENV_FILE}${NC}"
echo ""
echo -e "5. ${YELLOW}Update MFE URLs in Shell app after creating all App Services${NC}"
echo ""

echo -e "${GREEN}✅ Preparation complete!${NC}"
echo -e "${BLUE}📄 See ${ENV_FILE} for environment variables${NC}"
echo -e "${BLUE}📄 See AZURE_DEPLOYMENT_READY.md for detailed guide${NC}"








#!/bin/bash

# ============================================
# Azure DevOps Deployment Setup Script
# ============================================
# This script helps set up Azure DevOps CI/CD for ETELIOS HRMS
# Run: bash deploy-azure-devops.sh

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}🚀 Azure DevOps CI/CD Setup for ETELIOS HRMS${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo ""

# Check if Azure CLI is installed
if ! command -v az &> /dev/null; then
    echo -e "${RED}❌ Azure CLI is not installed.${NC}"
    echo -e "${YELLOW}Install it from: https://docs.microsoft.com/en-us/cli/azure/install-azure-cli${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Azure CLI found${NC}"

# Check Azure login
echo -e "${BLUE}Checking Azure login status...${NC}"
if ! az account show &> /dev/null; then
    echo -e "${YELLOW}⚠️  Not logged in to Azure. Please login:${NC}"
    echo -e "${YELLOW}   az login${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Logged in to Azure${NC}"
echo ""

# Configuration
read -p "Enter Resource Group name (default: etelios-hrms-rg): " RESOURCE_GROUP
RESOURCE_GROUP=${RESOURCE_GROUP:-etelios-hrms-rg}

read -p "Enter Container Registry name (default: eteliosregistry): " REGISTRY_NAME
REGISTRY_NAME=${REGISTRY_NAME:-eteliosregistry}

read -p "Enter Location (default: eastus): " LOCATION
LOCATION=${LOCATION:-eastus}

read -p "Enter Backend API URL: " BACKEND_API_URL
if [ -z "$BACKEND_API_URL" ]; then
    echo -e "${RED}❌ Backend API URL is required!${NC}"
    exit 1
fi

# Remove trailing slash
BACKEND_API_URL=${BACKEND_API_URL%/}
if [[ $BACKEND_API_URL == */api ]]; then
    BACKEND_API_FULL=$BACKEND_API_URL
    BACKEND_API_BASE=${BACKEND_API_URL%/api}
else
    BACKEND_API_FULL="${BACKEND_API_URL}/api"
    BACKEND_API_BASE=$BACKEND_API_URL
fi

echo ""
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}📋 Configuration Summary${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo -e "Resource Group: ${GREEN}${RESOURCE_GROUP}${NC}"
echo -e "Container Registry: ${GREEN}${REGISTRY_NAME}${NC}"
echo -e "Location: ${GREEN}${LOCATION}${NC}"
echo -e "Backend API: ${GREEN}${BACKEND_API_FULL}${NC}"
echo ""

read -p "Continue with setup? (y/n): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${YELLOW}Setup cancelled.${NC}"
    exit 0
fi

echo ""
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}📦 Step 1: Creating Azure Resources${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"

# Create resource group
echo -e "${BLUE}Creating resource group...${NC}"
if az group show --name $RESOURCE_GROUP &> /dev/null; then
    echo -e "${YELLOW}Resource group already exists.${NC}"
else
    az group create --name $RESOURCE_GROUP --location $LOCATION
    echo -e "${GREEN}✅ Resource group created${NC}"
fi

# Create container registry
echo -e "${BLUE}Creating container registry...${NC}"
if az acr show --name $REGISTRY_NAME --resource-group $RESOURCE_GROUP &> /dev/null; then
    echo -e "${YELLOW}Container registry already exists.${NC}"
else
    az acr create --resource-group $RESOURCE_GROUP --name $REGISTRY_NAME --sku Basic
    echo -e "${GREEN}✅ Container registry created${NC}"
fi

# Get registry login server
REGISTRY_LOGIN_SERVER=$(az acr show --name $REGISTRY_NAME --resource-group $RESOURCE_GROUP --query loginServer -o tsv)
echo -e "${GREEN}✅ Registry Login Server: ${REGISTRY_LOGIN_SERVER}${NC}"

# Create App Service Plan
PLAN_NAME="etelios-hrms-plan"
echo -e "${BLUE}Creating App Service Plan...${NC}"
if az appservice plan show --name $PLAN_NAME --resource-group $RESOURCE_GROUP &> /dev/null; then
    echo -e "${YELLOW}App Service Plan already exists.${NC}"
else
    az appservice plan create \
        --name $PLAN_NAME \
        --resource-group $RESOURCE_GROUP \
        --sku B2 \
        --is-linux
    echo -e "${GREEN}✅ App Service Plan created${NC}"
fi

# Create Web Apps for each microfrontend
APPS=(
    "shell:3000"
    "crm:3001"
    "hrms:3002"
    "inventory:3003"
    "financial:3004"
    "sales:3005"
    "admin:3006"
)

echo ""
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}📦 Step 2: Creating App Services${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"

for app_config in "${APPS[@]}"; do
    IFS=':' read -r app_name app_port <<< "$app_config"
    APP_FULL_NAME="etelios-hrms-${app_name}"
    
    echo -e "${BLUE}Creating ${APP_FULL_NAME}...${NC}"
    
    if az webapp show --name $APP_FULL_NAME --resource-group $RESOURCE_GROUP &> /dev/null; then
        echo -e "${YELLOW}Web App ${APP_FULL_NAME} already exists.${NC}"
    else
        az webapp create \
            --resource-group $RESOURCE_GROUP \
            --plan $PLAN_NAME \
            --name $APP_FULL_NAME \
            --deployment-container-image-name "${REGISTRY_LOGIN_SERVER}/etelios-hrms-${app_name}:latest"
        
        # Configure port
        az webapp config appsettings set \
            --resource-group $RESOURCE_GROUP \
            --name $APP_FULL_NAME \
            --settings WEBSITES_PORT=$app_port
        
        # Configure container registry
        REGISTRY_PASSWORD=$(az acr credential show --name $REGISTRY_NAME --query "passwords[0].value" -o tsv)
        
        az webapp config container set \
            --name $APP_FULL_NAME \
            --resource-group $RESOURCE_GROUP \
            --docker-custom-image-name "${REGISTRY_LOGIN_SERVER}/etelios-hrms-${app_name}:latest" \
            --docker-registry-server-url "https://${REGISTRY_LOGIN_SERVER}" \
            --docker-registry-server-user $REGISTRY_NAME \
            --docker-registry-server-password $REGISTRY_PASSWORD
        
        echo -e "${GREEN}✅ ${APP_FULL_NAME} created${NC}"
    fi
done

echo ""
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}⚙️  Step 3: Configuring Environment Variables${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"

# Configure environment variables for each app
declare -A APP_ENV_VARS
APP_ENV_VARS[shell]="NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0 NEXT_PUBLIC_API_BASE_URL=${BACKEND_API_FULL} NEXT_PUBLIC_CRM_URL=https://etelios-hrms-crm.azurewebsites.net NEXT_PUBLIC_HRMS_URL=https://etelios-hrms-hrms.azurewebsites.net NEXT_PUBLIC_INVENTORY_URL=https://etelios-hrms-inventory.azurewebsites.net NEXT_PUBLIC_FINANCIAL_URL=https://etelios-hrms-financial.azurewebsites.net NEXT_PUBLIC_SALES_URL=https://etelios-hrms-sales.azurewebsites.net NEXT_PUBLIC_ADMIN_URL=https://etelios-hrms-admin.azurewebsites.net"
APP_ENV_VARS[crm]="NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3001 HOSTNAME=0.0.0.0 NEXT_PUBLIC_API_BASE_URL=${BACKEND_API_BASE} NEXT_PUBLIC_CRM_API_URL=${BACKEND_API_FULL}/crm"
APP_ENV_VARS[hrms]="NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3002 HOSTNAME=0.0.0.0 NEXT_PUBLIC_API_BASE_URL=${BACKEND_API_BASE} NEXT_PUBLIC_HRMS_API_URL=${BACKEND_API_FULL}/hrms"
APP_ENV_VARS[inventory]="NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3003 HOSTNAME=0.0.0.0 NEXT_PUBLIC_API_BASE_URL=${BACKEND_API_BASE} NEXT_PUBLIC_INVENTORY_API_URL=${BACKEND_API_FULL}/inventory"
APP_ENV_VARS[financial]="NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3004 HOSTNAME=0.0.0.0 NEXT_PUBLIC_API_BASE_URL=${BACKEND_API_BASE} NEXT_PUBLIC_FINANCE_API_URL=${BACKEND_API_FULL}/finance"
APP_ENV_VARS[sales]="NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3005 HOSTNAME=0.0.0.0 NEXT_PUBLIC_API_BASE_URL=${BACKEND_API_BASE} NEXT_PUBLIC_SALES_API_URL=${BACKEND_API_FULL}/sales"
APP_ENV_VARS[admin]="NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3006 HOSTNAME=0.0.0.0 NEXT_PUBLIC_API_BASE_URL=${BACKEND_API_BASE} NEXT_PUBLIC_ADMIN_API_URL=${BACKEND_API_FULL}/admin"

for app_name in "${!APP_ENV_VARS[@]}"; do
    APP_FULL_NAME="etelios-hrms-${app_name}"
    echo -e "${BLUE}Configuring ${APP_FULL_NAME}...${NC}"
    
    az webapp config appsettings set \
        --resource-group $RESOURCE_GROUP \
        --name $APP_FULL_NAME \
        --settings ${APP_ENV_VARS[$app_name]}
    
    echo -e "${GREEN}✅ ${APP_FULL_NAME} environment variables configured${NC}"
done

echo ""
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}📝 Step 4: Azure DevOps Configuration Instructions${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo ""

echo -e "${YELLOW}Next steps to complete Azure DevOps setup:${NC}"
echo ""
echo -e "1. ${BLUE}Push the azure-pipelines.yml file to your repository${NC}"
echo ""
echo -e "2. ${BLUE}Create Service Connection in Azure DevOps:${NC}"
echo -e "   - Go to Project Settings → Service Connections"
echo -e "   - Create new Azure Resource Manager connection"
echo -e "   - Name it: ${GREEN}Azure-Service-Connection${NC}"
echo -e "   - Use Service Principal (automatic)"
echo ""
echo -e "3. ${BLUE}Create Variable Group in Azure DevOps:${NC}"
echo -e "   - Go to Pipelines → Library"
echo -e "   - Create variable group: ${GREEN}ETELIOS-AZURE-VARIABLES${NC}"
echo -e "   - Add these variables:"
echo -e "     * ${GREEN}REGISTRY_NAME${NC} = ${REGISTRY_NAME}"
echo -e "     * ${GREEN}RESOURCE_GROUP${NC} = ${RESOURCE_GROUP}"
echo -e "     * ${GREEN}LOCATION${NC} = ${LOCATION}"
echo ""
echo -e "4. ${BLUE}Grant permissions to Service Connection:${NC}"
echo -e "   - The service connection needs contributor access to:"
echo -e "     * Resource Group: ${RESOURCE_GROUP}"
echo -e "     * Container Registry: ${REGISTRY_NAME}"
echo ""
echo -e "5. ${BLUE}Create Pipeline in Azure DevOps:${NC}"
echo -e "   - Go to Pipelines → Pipelines → New Pipeline"
echo -e "   - Select your repository"
echo -e "   - Choose 'Existing Azure Pipelines YAML file'"
echo -e "   - Select: ${GREEN}azure-pipelines.yml${NC}"
echo -e "   - Run the pipeline!"
echo ""

echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}📋 Application URLs${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo ""
for app_config in "${APPS[@]}"; do
    IFS=':' read -r app_name app_port <<< "$app_config"
    APP_FULL_NAME="etelios-hrms-${app_name}"
    APP_URL=$(az webapp show --name $APP_FULL_NAME --resource-group $RESOURCE_GROUP --query defaultHostName -o tsv 2>/dev/null || echo "Not deployed yet")
    echo -e "${BLUE}${app_name^}:${NC} https://${APP_URL}"
done
echo ""

echo -e "${GREEN}✅ Azure resources setup completed!${NC}"
echo -e "${BLUE}📄 Follow the instructions above to complete Azure DevOps setup${NC}"








#!/bin/bash

# Azure App Services Manual Configuration Script
# This script configures all 7 App Services with required settings

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

print_status() { echo -e "${BLUE}[INFO]${NC} $1"; }
print_success() { echo -e "${GREEN}[SUCCESS]${NC} $1"; }
print_error() { echo -e "${RED}[ERROR]${NC} $1"; }
print_warning() { echo -e "${YELLOW}[WARNING]${NC} $1"; }

# Configuration
RESOURCE_GROUP="${RESOURCE_GROUP:-etelios-hrms-rg}"
REGISTRY_NAME="${REGISTRY_NAME:-eteliosacr-hvawabdbgge7e0fu}"
BACKEND_API_URL="${BACKEND_API_URL:-https://your-backend-api.azurewebsites.net}"

# App Services configuration
declare -A APP_SERVICES
APP_SERVICES[shell]="3000"
APP_SERVICES[crm]="3001"
APP_SERVICES[hrms]="3002"
APP_SERVICES[inventory]="3003"
APP_SERVICES[financial]="3004"
APP_SERVICES[sales]="3005"
APP_SERVICES[admin]="3006"

echo ""
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}🔧 Azure App Services Configuration Script${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo ""

# Check if Azure CLI is installed
if ! command -v az &> /dev/null; then
    print_error "Azure CLI is not installed. Please install it first."
    exit 1
fi

# Check if logged in
if ! az account show &> /dev/null; then
    print_error "Not logged in to Azure. Please run: az login"
    exit 1
fi

print_success "Azure CLI is installed and you are logged in"
echo ""

# Function to configure App Service
configure_app_service() {
    local service_name=$1
    local port=$2
    local app_full_name="etelios-hrms-${service_name}"
    
    print_status "Configuring ${app_full_name}..."
    
    # Check if App Service exists
    if ! az webapp show --name $app_full_name --resource-group $RESOURCE_GROUP &> /dev/null; then
        print_warning "App Service ${app_full_name} does not exist. Skipping..."
        return
    fi
    
    # Set port
    az webapp config appsettings set \
        --resource-group $RESOURCE_GROUP \
        --name $app_full_name \
        --settings WEBSITES_PORT=$port \
        --output none
    
    # Set common environment variables
    local env_vars="NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=$port HOSTNAME=0.0.0.0"
    env_vars="${env_vars} NEXT_PUBLIC_API_BASE_URL=${BACKEND_API_URL}/api"
    
    # Set service-specific URLs for Shell
    if [ "$service_name" == "shell" ]; then
        env_vars="${env_vars} NEXT_PUBLIC_CRM_URL=https://etelios-hrms-crm.azurewebsites.net"
        env_vars="${env_vars} NEXT_PUBLIC_HRMS_URL=https://etelios-hrms-hrms.azurewebsites.net"
        env_vars="${env_vars} NEXT_PUBLIC_INVENTORY_URL=https://etelios-hrms-inventory.azurewebsites.net"
        env_vars="${env_vars} NEXT_PUBLIC_FINANCIAL_URL=https://etelios-hrms-financial.azurewebsites.net"
        env_vars="${env_vars} NEXT_PUBLIC_SALES_URL=https://etelios-hrms-sales.azurewebsites.net"
        env_vars="${env_vars} NEXT_PUBLIC_ADMIN_URL=https://etelios-hrms-admin.azurewebsites.net"
        env_vars="${env_vars} NEXT_PUBLIC_APP_NAME=Etelios NEXT_PUBLIC_APP_ENV=production"
    fi
    
    # Set API URLs for specific services
    case $service_name in
        crm)
            env_vars="${env_vars} NEXT_PUBLIC_CRM_API_URL=${BACKEND_API_URL}/api/crm"
            ;;
        hrms)
            env_vars="${env_vars} NEXT_PUBLIC_HRMS_API_URL=${BACKEND_API_URL}/api/hrms"
            env_vars="${env_vars} NEXT_PUBLIC_PAYROLL_API_URL=${BACKEND_API_URL}/api/payroll"
            ;;
        inventory)
            env_vars="${env_vars} NEXT_PUBLIC_INVENTORY_API_URL=${BACKEND_API_URL}/api/inventory"
            ;;
        financial)
            env_vars="${env_vars} NEXT_PUBLIC_FINANCIAL_API_URL=${BACKEND_API_URL}/api/financial"
            ;;
        sales)
            env_vars="${env_vars} NEXT_PUBLIC_SALES_API_URL=${BACKEND_API_URL}/api/sales"
            ;;
        admin)
            env_vars="${env_vars} NEXT_PUBLIC_ADMIN_API_URL=${BACKEND_API_URL}/api/admin"
            ;;
    esac
    
    # Apply environment variables
    az webapp config appsettings set \
        --resource-group $RESOURCE_GROUP \
        --name $app_full_name \
        --settings $env_vars \
        --output none
    
    # Enable Always On
    az webapp config set \
        --resource-group $RESOURCE_GROUP \
        --name $app_full_name \
        --always-on true \
        --output none
    
    # Set startup command
    az webapp config set \
        --resource-group $RESOURCE_GROUP \
        --name $app_full_name \
        --startup-file "node server.js" \
        --output none
    
    # Configure container registry (if needed)
    REGISTRY_PASSWORD=$(az acr credential show --name $REGISTRY_NAME --query "passwords[0].value" -o tsv 2>/dev/null || echo "")
    
    if [ -n "$REGISTRY_PASSWORD" ]; then
        az webapp config container set \
            --name $app_full_name \
            --resource-group $RESOURCE_GROUP \
            --docker-custom-image-name "${REGISTRY_NAME}.azurecr.io/etelios-hrms-${service_name}:latest" \
            --docker-registry-server-url "https://${REGISTRY_NAME}.azurecr.io" \
            --docker-registry-server-user $REGISTRY_NAME \
            --docker-registry-server-password $REGISTRY_PASSWORD \
            --output none
    fi
    
    print_success "${app_full_name} configured successfully"
}

# Configure all App Services
echo -e "${BLUE}Starting configuration...${NC}"
echo ""

for service_name in "${!APP_SERVICES[@]}"; do
    port="${APP_SERVICES[$service_name]}"
    configure_app_service $service_name $port
    echo ""
done

echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
print_success "All App Services configured successfully!"
echo ""
echo -e "${BLUE}Next Steps:${NC}"
echo "1. Verify configuration in Azure Portal"
echo "2. Restart all App Services"
echo "3. Check logs for any errors"
echo "4. Test each service URL"
echo ""
echo -e "${BLUE}To restart all services:${NC}"
echo "for service in shell crm hrms inventory financial sales admin; do"
echo "  az webapp restart --name etelios-hrms-\$service --resource-group $RESOURCE_GROUP"
echo "done"
echo ""




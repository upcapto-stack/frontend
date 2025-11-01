#!/bin/bash
# deploy-to-azure.sh - Quick Azure Deployment Script

set -e

echo "🚀 Starting ETELIOS HRMS Azure Deployment..."

# Configuration
RESOURCE_GROUP="etelios-hrms-rg"
REGISTRY_NAME="eteliosregistry"
APP_NAME="etelios-hrms-app"
LOCATION="eastus"
PLAN_NAME="etelios-hrms-plan"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Azure CLI is installed
if ! command -v az &> /dev/null; then
    print_error "Azure CLI is not installed. Please install it first."
    print_status "Visit: https://docs.microsoft.com/en-us/cli/azure/install-azure-cli"
    exit 1
fi

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    print_error "Docker is not installed. Please install it first."
    exit 1
fi

# Login to Azure
print_status "Logging into Azure..."
if ! az account show &> /dev/null; then
    az login
fi

# Get current subscription
SUBSCRIPTION=$(az account show --query id -o tsv)
print_status "Using subscription: $SUBSCRIPTION"

# Create resource group
print_status "Creating resource group: $RESOURCE_GROUP"
if az group show --name $RESOURCE_GROUP &> /dev/null; then
    print_warning "Resource group $RESOURCE_GROUP already exists"
else
    az group create --name $RESOURCE_GROUP --location $LOCATION
    print_success "Resource group created successfully"
fi

# Create container registry
print_status "Creating container registry: $REGISTRY_NAME"
if az acr show --name $REGISTRY_NAME --resource-group $RESOURCE_GROUP &> /dev/null; then
    print_warning "Container registry $REGISTRY_NAME already exists"
else
    az acr create --resource-group $RESOURCE_GROUP --name $REGISTRY_NAME --sku Basic
    print_success "Container registry created successfully"
fi

# Build and push Docker image
print_status "Building Docker image..."
cd packages/shell

# Build the image
docker build -f Dockerfile.prod -t $REGISTRY_NAME.azurecr.io/etelios-hrms-shell:latest .
print_success "Docker image built successfully"

# Login to registry
print_status "Logging into container registry..."
az acr login --name $REGISTRY_NAME

# Push image
print_status "Pushing image to registry..."
docker push $REGISTRY_NAME.azurecr.io/etelios-hrms-shell:latest
print_success "Image pushed successfully"

# Create App Service Plan
print_status "Creating App Service Plan: $PLAN_NAME"
if az appservice plan show --name $PLAN_NAME --resource-group $RESOURCE_GROUP &> /dev/null; then
    print_warning "App Service Plan $PLAN_NAME already exists"
else
    az appservice plan create \
        --name $PLAN_NAME \
        --resource-group $RESOURCE_GROUP \
        --sku B1 \
        --is-linux
    print_success "App Service Plan created successfully"
fi

# Create Web App
print_status "Creating Web App: $APP_NAME"
if az webapp show --name $APP_NAME --resource-group $RESOURCE_GROUP &> /dev/null; then
    print_warning "Web App $APP_NAME already exists"
else
    az webapp create \
        --resource-group $RESOURCE_GROUP \
        --plan $PLAN_NAME \
        --name $APP_NAME \
        --deployment-container-image-name $REGISTRY_NAME.azurecr.io/etelios-hrms-shell:latest
    print_success "Web App created successfully"
fi

# Configure environment variables
print_status "Configuring environment variables..."
az webapp config appsettings set \
    --resource-group $RESOURCE_GROUP \
    --name $APP_NAME \
    --settings \
        NODE_ENV=production \
        NEXT_TELEMETRY_DISABLED=1 \
        WEBSITES_PORT=3000 \
        NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.azurewebsites.net
print_success "Environment variables configured"

# Configure container registry credentials
print_status "Configuring container registry credentials..."
REGISTRY_PASSWORD=$(az acr credential show --name $REGISTRY_NAME --query "passwords[0].value" -o tsv)

az webapp config container set \
    --name $APP_NAME \
    --resource-group $RESOURCE_GROUP \
    --docker-custom-image-name $REGISTRY_NAME.azurecr.io/etelios-hrms-shell:latest \
    --docker-registry-server-url https://$REGISTRY_NAME.azurecr.io \
    --docker-registry-server-user $REGISTRY_NAME \
    --docker-registry-server-password $REGISTRY_PASSWORD
print_success "Container registry configured"

# Get the app URL
APP_URL=$(az webapp show --name $APP_NAME --resource-group $RESOURCE_GROUP --query defaultHostName -o tsv)

print_success "🎉 Deployment completed successfully!"
echo ""
echo "🌐 Your ETELIOS HRMS application is now live at:"
echo "   https://$APP_URL"
echo ""
echo "🧪 Test Credentials:"
echo "   Super Admin: superadmin@etelios.com / super123"
echo "   Company Admin: admin@etelios.com / admin123"
echo "   HR Manager: hr@etelios.com / hr123"
echo "   Store Manager: manager@etelios.com / mgr123"
echo "   Employee: employee@etelios.com / emp123"
echo ""
echo "📊 Next Steps:"
echo "   1. Test the application at the URL above"
echo "   2. Configure your custom domain (optional)"
echo "   3. Set up SSL certificate (optional)"
echo "   4. Configure monitoring and alerts"
echo "   5. Set up CI/CD pipeline"
echo ""
echo "🔧 Useful Commands:"
echo "   View logs: az webapp log tail --name $APP_NAME --resource-group $RESOURCE_GROUP"
echo "   Restart app: az webapp restart --name $APP_NAME --resource-group $RESOURCE_GROUP"
echo "   Update settings: az webapp config appsettings set --name $APP_NAME --resource-group $RESOURCE_GROUP --settings KEY=VALUE"
echo ""
print_success "Deployment script completed! 🚀"

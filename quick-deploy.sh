#!/bin/bash

# Quick Azure Deployment Script
echo "🚀 HRMS Frontend - Azure Deployment"
echo "=================================="

# Check if user is logged into Azure
if ! az account show &> /dev/null; then
    echo "❌ Please login to Azure first:"
    echo "az login"
    exit 1
fi

# Set variables
RESOURCE_GROUP="hrms-frontend-rg"
APP_NAME="hrms-frontend-app"
LOCATION="East US"

echo "📋 Deployment Configuration:"
echo "Resource Group: $RESOURCE_GROUP"
echo "App Name: $APP_NAME"
echo "Location: $LOCATION"
echo ""

# Ask for confirmation
read -p "Do you want to proceed with deployment? (y/n): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "Deployment cancelled."
    exit 1
fi

# Create resource group
echo "📦 Creating resource group..."
az group create --name $RESOURCE_GROUP --location "$LOCATION" --output table

# Create Static Web App
echo "🌐 Creating Azure Static Web App..."
az staticwebapp create \
    --name $APP_NAME \
    --resource-group $RESOURCE_GROUP \
    --location "$LOCATION" \
    --branch main \
    --app-location "/" \
    --output-location "out" \
    --output table

# Get deployment token
echo "🔑 Getting deployment token..."
DEPLOYMENT_TOKEN=$(az staticwebapp secrets list --name $APP_NAME --resource-group $RESOURCE_GROUP --query properties.apiKey -o tsv)

echo ""
echo "✅ Deployment token: $DEPLOYMENT_TOKEN"
echo ""
echo "📝 IMPORTANT: Add this token to your GitHub repository secrets:"
echo "1. Go to your GitHub repository"
echo "2. Navigate to Settings > Secrets and variables > Actions"
echo "3. Add new secret: AZURE_STATIC_WEB_APPS_API_TOKEN"
echo "4. Paste the token above"
echo ""

# Build the application
echo "🔨 Building application..."
if npm run build; then
    echo "✅ Build successful!"
else
    echo "❌ Build failed. Please fix errors and try again."
    exit 1
fi

# Deploy using Azure Static Web Apps CLI
echo "📤 Deploying to Azure..."
if command -v npx &> /dev/null; then
    npx @azure/static-web-apps-cli deploy \
        --deployment-token $DEPLOYMENT_TOKEN \
        --app-location "/" \
        --output-location "out"
else
    echo "❌ npx not found. Please install Node.js and npm."
    exit 1
fi

echo ""
echo "🎉 Deployment completed!"
echo "🌍 Your app will be available at: https://$APP_NAME.azurestaticapps.net"
echo ""
echo "📋 Next steps:"
echo "1. Add the deployment token to GitHub secrets"
echo "2. Push your code to GitHub to trigger automatic deployment"
echo "3. Configure your backend API URLs in Azure Static Web Apps settings"
echo "4. Test your application"

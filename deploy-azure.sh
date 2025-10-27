#!/bin/bash

# Azure Deployment Script for HRMS Frontend
echo "🚀 Starting Azure Deployment for HRMS Frontend..."

# Check if Azure CLI is installed
if ! command -v az &> /dev/null; then
    echo "❌ Azure CLI is not installed. Please install it first:"
    echo "curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash"
    exit 1
fi

# Login to Azure
echo "🔐 Logging into Azure..."
az login

# Set variables
RESOURCE_GROUP="hrms-frontend-rg"
APP_NAME="hrms-frontend-app"
LOCATION="East US"
SUBSCRIPTION_ID=$(az account show --query id -o tsv)

echo "📋 Configuration:"
echo "Resource Group: $RESOURCE_GROUP"
echo "App Name: $APP_NAME"
echo "Location: $LOCATION"
echo "Subscription: $SUBSCRIPTION_ID"

# Create resource group
echo "📦 Creating resource group..."
az group create --name $RESOURCE_GROUP --location "$LOCATION"

# Create Static Web App
echo "🌐 Creating Azure Static Web App..."
az staticwebapp create \
    --name $APP_NAME \
    --resource-group $RESOURCE_GROUP \
    --source https://github.com/yourusername/hrms-frontend \
    --location "$LOCATION" \
    --branch main \
    --app-location "/" \
    --output-location "out"

# Get deployment token
echo "🔑 Getting deployment token..."
DEPLOYMENT_TOKEN=$(az staticwebapp secrets list --name $APP_NAME --resource-group $RESOURCE_GROUP --query properties.apiKey -o tsv)

echo "✅ Deployment token: $DEPLOYMENT_TOKEN"
echo "📝 Add this token to your GitHub repository secrets as 'AZURE_STATIC_WEB_APPS_API_TOKEN'"

# Build and deploy
echo "🔨 Building application..."
npm run build

echo "📤 Deploying to Azure..."
npx @azure/static-web-apps-cli deploy \
    --deployment-token $DEPLOYMENT_TOKEN \
    --app-location "/" \
    --output-location "out"

echo "🎉 Deployment completed!"
echo "🌍 Your app is available at: https://$APP_NAME.azurestaticapps.net"

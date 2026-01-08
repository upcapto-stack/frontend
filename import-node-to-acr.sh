#!/bin/bash
# Import Node.js base image to Azure Container Registry
# This is a ONE-TIME setup to avoid Docker Hub rate limits

set -e

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${BLUE}╔════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║     Import Node Image to Azure Container Registry        ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════╝${NC}"
echo ""

# ACR details
ACR_NAME="eteliosacr"
ACR_FULL_NAME="eteliosacr-hvawabdbgge7e0fu.azurecr.io"
RESOURCE_GROUP="Etelios-rg"

echo -e "${YELLOW}📋 Configuration:${NC}"
echo -e "   ACR Name: ${GREEN}${ACR_NAME}${NC}"
echo -e "   Resource Group: ${GREEN}${RESOURCE_GROUP}${NC}"
echo -e "   Image: ${GREEN}node:18-alpine${NC}"
echo ""

# Check if Azure CLI is installed
if ! command -v az &> /dev/null; then
    echo -e "${YELLOW}⚠️  Azure CLI not found locally.${NC}"
    echo ""
    echo -e "${BLUE}Please run this command in Azure Portal Cloud Shell:${NC}"
    echo ""
    echo -e "${GREEN}az acr import --name ${ACR_NAME} --source docker.io/library/node:18-alpine --image node:18-alpine${NC}"
    echo ""
    echo -e "${BLUE}Steps:${NC}"
    echo -e "  1. Go to: ${GREEN}https://portal.azure.com${NC}"
    echo -e "  2. Click Cloud Shell icon (>_) in top bar"
    echo -e "  3. Select Bash"
    echo -e "  4. Copy-paste the command above"
    echo ""
    exit 0
fi

echo -e "${BLUE}🔐 Checking Azure login status...${NC}"
if ! az account show &> /dev/null; then
    echo -e "${YELLOW}⚠️  Not logged in to Azure.${NC}"
    echo -e "${BLUE}Logging in...${NC}"
    az login
fi

echo -e "${GREEN}✅ Logged in to Azure${NC}"
echo ""

# Get current subscription
SUBSCRIPTION=$(az account show --query name -o tsv)
echo -e "${BLUE}📍 Current subscription: ${GREEN}${SUBSCRIPTION}${NC}"
echo ""

echo -e "${BLUE}🚀 Importing node:18-alpine image to ACR...${NC}"
echo -e "${YELLOW}   This may take 2-3 minutes...${NC}"
echo ""

# Import the image
if az acr import \
    --name "${ACR_NAME}" \
    --source docker.io/library/node:18-alpine \
    --image node:18-alpine \
    --resource-group "${RESOURCE_GROUP}" 2>&1; then
    
    echo ""
    echo -e "${GREEN}✅ Image imported successfully!${NC}"
    echo ""
    
    # Verify the import
    echo -e "${BLUE}🔍 Verifying import...${NC}"
    echo ""
    
    if az acr repository show-tags \
        --name "${ACR_NAME}" \
        --repository node \
        --output table; then
        
        echo ""
        echo -e "${GREEN}✅ Verification successful!${NC}"
        echo ""
        echo -e "${BLUE}╔════════════════════════════════════════════════════════════╗${NC}"
        echo -e "${BLUE}║                    SUCCESS!                                ║${NC}"
        echo -e "${BLUE}╚════════════════════════════════════════════════════════════╝${NC}"
        echo ""
        echo -e "${GREEN}✅ Node image is now available in ACR${NC}"
        echo -e "${GREEN}✅ Pipeline will use: ${ACR_FULL_NAME}/node:18-alpine${NC}"
        echo -e "${GREEN}✅ No more Docker Hub rate limits!${NC}"
        echo ""
        echo -e "${BLUE}Next step:${NC}"
        echo -e "  👉 Go to Azure DevOps and trigger the pipeline"
        echo -e "  👉 Build should now succeed without rate limit errors"
        echo ""
    else
        echo -e "${YELLOW}⚠️  Verification failed, but image may have been imported.${NC}"
        echo -e "${BLUE}Try running the pipeline anyway.${NC}"
    fi
else
    echo ""
    echo -e "${YELLOW}⚠️  Import may have failed.${NC}"
    echo ""
    echo -e "${BLUE}Alternative: Run this command in Azure Portal Cloud Shell:${NC}"
    echo ""
    echo -e "${GREEN}az acr import --name ${ACR_NAME} --source docker.io/library/node:18-alpine --image node:18-alpine${NC}"
    echo ""
    exit 1
fi

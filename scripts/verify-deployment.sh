#!/bin/bash

# Deployment Verification Script
# Checks BUILD_ID, App Service status, and deployment health

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
HRMS_URL="https://etelios-hrms-appservice-b9evgmcugfecqeb.centralindia-01.azurewebsites.net"
APP_SERVICE_NAME="Etelios-HRMS-Appservice"
RESOURCE_GROUP="Etelios-rg"
ACR_NAME="eteliosacr-hvawabdbgge7e0fu"
IMAGE_REPO="etelios-hrms-hrms"

echo "🔍 Deployment Verification Script"
echo "=================================="
echo ""

# Function to check if Azure CLI is installed
check_az_cli() {
    if ! command -v az &> /dev/null; then
        echo -e "${RED}❌ Azure CLI not found. Please install it first.${NC}"
        exit 1
    fi
}

# Function to check if logged in to Azure
check_az_login() {
    if ! az account show &> /dev/null; then
        echo -e "${YELLOW}⚠️  Not logged in to Azure. Please run: az login${NC}"
        return 1
    fi
    return 0
}

# 1. Check Health Endpoint
echo "1️⃣  Checking Health Endpoint..."
echo "   URL: ${HRMS_URL}/api/health"
echo ""

HEALTH_RESPONSE=$(curl -s "${HRMS_URL}/api/health" || echo "ERROR")
if [[ "$HEALTH_RESPONSE" == "ERROR" ]]; then
    echo -e "${RED}❌ Failed to reach health endpoint${NC}"
else
    BUILD_ID=$(echo "$HEALTH_RESPONSE" | grep -o '"buildId":"[^"]*"' | cut -d'"' -f4 || echo "unknown")
    BUILD_NUMBER=$(echo "$HEALTH_RESPONSE" | grep -o '"buildNumber":"[^"]*"' | cut -d'"' -f4 || echo "unknown")
    STATUS=$(echo "$HEALTH_RESPONSE" | grep -o '"status":"[^"]*"' | cut -d'"' -f4 || echo "unknown")
    
    echo "   Status: ${STATUS}"
    echo "   BUILD_ID: ${BUILD_ID}"
    echo "   BUILD_NUMBER: ${BUILD_NUMBER}"
    
    if [[ "$BUILD_ID" == "unknown" ]]; then
        echo -e "${YELLOW}⚠️  BUILD_ID is 'unknown' - may not be injected properly${NC}"
    else
        echo -e "${GREEN}✅ Health endpoint responding${NC}"
    fi
fi
echo ""

# 2. Check App Service Image Tag (requires Azure CLI)
if check_az_cli && check_az_login; then
    echo "2️⃣  Checking App Service Image Tag..."
    IMAGE_CONFIG=$(az webapp config show \
        --name "$APP_SERVICE_NAME" \
        --resource-group "$RESOURCE_GROUP" \
        --query "linuxFxVersion" -o tsv 2>/dev/null || echo "ERROR")
    
    if [[ "$IMAGE_CONFIG" == "ERROR" ]]; then
        echo -e "${RED}❌ Failed to get App Service config${NC}"
    else
        echo "   Image Config: ${IMAGE_CONFIG}"
        
        # Extract tag from config (format: DOCKER|registry/repo:tag)
        TAG=$(echo "$IMAGE_CONFIG" | grep -oE ':[0-9]+|:latest' | cut -d':' -f2 || echo "unknown")
        
        if [[ "$TAG" == "latest" ]]; then
            echo -e "${YELLOW}⚠️  Using 'latest' tag - should use numeric build ID${NC}"
        elif [[ "$TAG" =~ ^[0-9]+$ ]]; then
            echo -e "${GREEN}✅ Using numeric tag: ${TAG}${NC}"
        else
            echo -e "${YELLOW}⚠️  Tag format unexpected: ${TAG}${NC}"
        fi
    fi
    echo ""
    
    # 3. Check ACR Image Tags
    echo "3️⃣  Checking ACR Image Tags..."
    ACR_TAGS=$(az acr repository show-tags \
        --name "$ACR_NAME" \
        --repository "$IMAGE_REPO" \
        --orderby time_desc \
        --output tsv 2>/dev/null | head -5 || echo "ERROR")
    
    if [[ "$ACR_TAGS" == "ERROR" ]]; then
        echo -e "${RED}❌ Failed to get ACR tags${NC}"
    else
        echo "   Latest 5 tags:"
        echo "$ACR_TAGS" | while read tag; do
            echo "     - ${tag}"
        done
        echo -e "${GREEN}✅ ACR tags retrieved${NC}"
    fi
    echo ""
    
    # 4. Check App Service Status
    echo "4️⃣  Checking App Service Status..."
    APP_STATUS=$(az webapp show \
        --name "$APP_SERVICE_NAME" \
        --resource-group "$RESOURCE_GROUP" \
        --query "state" -o tsv 2>/dev/null || echo "ERROR")
    
    if [[ "$APP_STATUS" == "ERROR" ]]; then
        echo -e "${RED}❌ Failed to get App Service status${NC}"
    else
        echo "   State: ${APP_STATUS}"
        if [[ "$APP_STATUS" == "Running" ]]; then
            echo -e "${GREEN}✅ App Service is running${NC}"
        else
            echo -e "${YELLOW}⚠️  App Service state: ${APP_STATUS}${NC}"
        fi
    fi
    echo ""
else
    echo -e "${YELLOW}⚠️  Skipping Azure CLI checks (Azure CLI not available or not logged in)${NC}"
    echo ""
fi

# 5. Check Cache Headers
echo "5️⃣  Checking Cache Headers..."
CACHE_HEADERS=$(curl -s -I "${HRMS_URL}/" | grep -i "cache-control" || echo "NOT_FOUND")
if [[ "$CACHE_HEADERS" == "NOT_FOUND" ]]; then
    echo -e "${YELLOW}⚠️  Cache-Control header not found${NC}"
else
    echo "   Cache-Control: ${CACHE_HEADERS}"
    if echo "$CACHE_HEADERS" | grep -qi "no-cache"; then
        echo -e "${GREEN}✅ HTML cache headers correct (no-cache)${NC}"
    else
        echo -e "${YELLOW}⚠️  HTML may be cacheable${NC}"
    fi
fi
echo ""

# Summary
echo "=================================="
echo "📋 Summary"
echo "=================================="
echo ""
echo "Next Steps:"
echo "1. Compare BUILD_ID from health endpoint with latest Azure Pipeline build number"
echo "2. If BUILD_ID is old, restart App Service:"
echo "   az webapp restart --name \"${APP_SERVICE_NAME}\" --resource-group \"${RESOURCE_GROUP}\""
echo "3. Clear browser cache and Service Worker"
echo "4. Check container logs for BUILD_ID on startup"
echo ""
echo "For detailed instructions, see: DEPLOYMENT_VERIFICATION_GUIDE.md"

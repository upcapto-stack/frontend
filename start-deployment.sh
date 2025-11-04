#!/bin/bash

# ============================================
# ETELIOS HRMS - Deployment Start Script
# ============================================

set -e

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}🚀 ETELIOS HRMS - Deployment Start${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo ""

# Step 1: Check Git Status
echo -e "${BLUE}📋 Step 1: Checking Git Status...${NC}"
if [ -d .git ]; then
    echo -e "${GREEN}✅ Git repository found${NC}"
    
    # Check if there are uncommitted changes
    if ! git diff --quiet || ! git diff --cached --quiet; then
        echo -e "${YELLOW}⚠️  Uncommitted changes detected${NC}"
        read -p "Do you want to commit and push? (y/n): " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            echo -e "${BLUE}Staging files...${NC}"
            git add azure-pipelines.yml deploy-azure-devops.sh AZURE_DEVOPS_SETUP.md QUICK_START_AZURE_DEVOPS.md PUSH_TO_AZURE_DEVOPS.md 2>/dev/null || true
            git commit -m "Add Azure DevOps CI/CD configuration" 2>/dev/null || echo -e "${YELLOW}No new changes to commit${NC}"
        fi
    else
        echo -e "${GREEN}✅ Working directory clean${NC}"
    fi
else
    echo -e "${RED}❌ Not a git repository${NC}"
    exit 1
fi

# Step 2: Check Azure CLI
echo ""
echo -e "${BLUE}📋 Step 2: Checking Azure CLI...${NC}"
if command -v az &> /dev/null; then
    echo -e "${GREEN}✅ Azure CLI installed${NC}"
    
    # Check login status
    if az account show &> /dev/null; then
        SUBSCRIPTION=$(az account show --query name -o tsv)
        echo -e "${GREEN}✅ Logged in to Azure (Subscription: ${SUBSCRIPTION})${NC}"
        AZURE_LOGGED_IN=true
    else
        echo -e "${YELLOW}⚠️  Not logged in to Azure${NC}"
        AZURE_LOGGED_IN=false
    fi
else
    echo -e "${RED}❌ Azure CLI not installed${NC}"
    echo -e "${YELLOW}Install with: brew install azure-cli${NC}"
    AZURE_LOGGED_IN=false
fi

# Step 3: Check Docker
echo ""
echo -e "${BLUE}📋 Step 3: Checking Docker...${NC}"
if command -v docker &> /dev/null; then
    if docker ps &> /dev/null; then
        echo -e "${GREEN}✅ Docker installed and running${NC}"
    else
        echo -e "${YELLOW}⚠️  Docker installed but not running${NC}"
    fi
else
    echo -e "${YELLOW}⚠️  Docker not installed (optional for local testing)${NC}"
fi

# Step 4: Deployment Options
echo ""
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}📋 Deployment Options${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
echo ""
echo -e "Choose deployment approach:"
echo -e "  ${GREEN}1${NC}. Push to Azure DevOps and setup CI/CD pipeline (Recommended)"
echo -e "  ${GREEN}2${NC}. Setup Azure resources first (Resource Group, ACR, App Services)"
echo -e "  ${GREEN}3${NC}. Both - Complete deployment setup"
echo ""
read -p "Enter choice (1-3): " choice

case $choice in
    1)
        echo ""
        echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
        echo -e "${BLUE}📤 Pushing to Azure DevOps${NC}"
        echo -e "${BLUE}════════════════════════════════════════════════════${NC}"
        echo ""
        echo -e "${YELLOW}⚠️  You need a Personal Access Token (PAT) to push${NC}"
        echo ""
        echo -e "Steps to create PAT:"
        echo -e "  1. Go to: https://dev.azure.com/Hindempire-devops1"
        echo -e "  2. User Settings → Personal Access Tokens"
        echo -e "  3. New Token → Select 'Code (Read & Write)'"
        echo -e "  4. Copy the token"
        echo ""
        read -p "Do you have a PAT token ready? (y/n): " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            read -sp "Enter your PAT token: " PAT_TOKEN
            echo ""
            if [ ! -z "$PAT_TOKEN" ]; then
                git remote set-url origin "https://Hindempire-devops1:${PAT_TOKEN}@dev.azure.com/Hindempire-devops1/etelios/_git/etelios-frontend"
                echo -e "${BLUE}Pushing to Azure DevOps...${NC}"
                git push origin main || {
                    echo -e "${RED}❌ Push failed. Please check your PAT token and try again.${NC}"
                    exit 1
                }
                echo -e "${GREEN}✅ Code pushed successfully!${NC}"
                echo ""
                echo -e "${BLUE}Next Steps:${NC}"
                echo -e "  1. Go to Azure DevOps: https://dev.azure.com/Hindempire-devops1/etelios"
                echo -e "  2. Pipelines → New Pipeline"
                echo -e "  3. Select azure-pipelines.yml file"
                echo -e "  4. Follow PUSH_TO_AZURE_DEVOPS.md for Service Connection setup"
            fi
        else
            echo -e "${YELLOW}Please create a PAT token first and run this script again.${NC}"
            echo -e "${BLUE}See PUSH_TO_AZURE_DEVOPS.md for detailed instructions${NC}"
        fi
        ;;
    2)
        if [ "$AZURE_LOGGED_IN" = false ]; then
            echo -e "${YELLOW}Please login to Azure first:${NC}"
            echo -e "  az login --tenant 270719f0-d82f-4895-b290-0a284e533490"
            exit 1
        fi
        echo ""
        echo -e "${BLUE}Running Azure resources setup...${NC}"
        bash deploy-azure-devops.sh
        ;;
    3)
        if [ "$AZURE_LOGGED_IN" = false ]; then
            echo -e "${YELLOW}Please login to Azure first:${NC}"
            echo -e "  az login --tenant 270719f0-d82f-4895-b290-0a284e533490"
            exit 1
        fi
        echo ""
        echo -e "${BLUE}Step 1: Azure Resources Setup...${NC}"
        bash deploy-azure-devops.sh
        echo ""
        echo -e "${BLUE}Step 2: Push to Azure DevOps...${NC}"
        read -sp "Enter your PAT token: " PAT_TOKEN
        echo ""
        if [ ! -z "$PAT_TOKEN" ]; then
            git remote set-url origin "https://Hindempire-devops1:${PAT_TOKEN}@dev.azure.com/Hindempire-devops1/etelios/_git/etelios-frontend"
            git push origin main || echo -e "${YELLOW}Push failed. Please check PAT token.${NC}"
        fi
        ;;
    *)
        echo -e "${RED}Invalid choice${NC}"
        exit 1
        ;;
esac

echo ""
echo -e "${GREEN}✅ Deployment setup started!${NC}"
echo -e "${BLUE}Check the guides for next steps:${NC}"
echo -e "  - QUICK_START_AZURE_DEVOPS.md"
echo -e "  - PUSH_TO_AZURE_DEVOPS.md"








#!/bin/bash
# Fix Docker Hub Rate Limit by using Azure Container Registry base images
# This script updates all Dockerfile.prod files to use ACR instead of Docker Hub

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Azure Container Registry name
ACR_NAME="eteliosacr-hvawabdbgge7e0fu.azurecr.io"

echo -e "${BLUE}╔════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║     Docker Hub Rate Limit Fix - ACR Base Images          ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════╝${NC}"
echo ""

# Function to update a single Dockerfile
update_dockerfile() {
    local file=$1
    local service=$(basename $(dirname "$file"))
    
    echo -e "${YELLOW}📝 Updating $service...${NC}"
    
    # Backup original file
    cp "$file" "$file.bak"
    
    # Replace Docker Hub image with ACR image
    if sed -i '' "s|FROM node:18-alpine|FROM ${ACR_NAME}/node:18-alpine|g" "$file" 2>/dev/null || \
       sed -i "s|FROM node:18-alpine|FROM ${ACR_NAME}/node:18-alpine|g" "$file" 2>/dev/null; then
        echo -e "${GREEN}   ✅ Updated successfully${NC}"
    else
        echo -e "${RED}   ❌ Failed to update${NC}"
        mv "$file.bak" "$file"
        return 1
    fi
    
    # Remove backup if successful
    rm -f "$file.bak"
    return 0
}

# Find and update all Dockerfile.prod files
echo -e "${BLUE}🔍 Finding all Dockerfile.prod files...${NC}"
echo ""

updated_count=0
failed_count=0

# Update Dockerfiles
for file in packages/*/Dockerfile.prod; do
    if [ -f "$file" ]; then
        if update_dockerfile "$file"; then
            ((updated_count++))
        else
            ((failed_count++))
        fi
    fi
done

echo ""
echo -e "${BLUE}╔════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║                    Summary                                 ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════╝${NC}"
echo -e "${GREEN}✅ Updated: $updated_count files${NC}"
if [ $failed_count -gt 0 ]; then
    echo -e "${RED}❌ Failed:  $failed_count files${NC}"
fi
echo ""

# Show what needs to be done next
echo -e "${BLUE}╔════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║                    Next Steps                              ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════╝${NC}"
echo ""
echo -e "${YELLOW}1. Import node:18-alpine image to Azure Container Registry:${NC}"
echo ""
echo -e "   ${GREEN}az acr import \\${NC}"
echo -e "   ${GREEN}  --name eteliosacr \\${NC}"
echo -e "   ${GREEN}  --source docker.io/library/node:18-alpine \\${NC}"
echo -e "   ${GREEN}  --image node:18-alpine${NC}"
echo ""
echo -e "${YELLOW}2. Verify the import:${NC}"
echo ""
echo -e "   ${GREEN}az acr repository show-tags \\${NC}"
echo -e "   ${GREEN}  --name eteliosacr \\${NC}"
echo -e "   ${GREEN}  --repository node \\${NC}"
echo -e "   ${GREEN}  --output table${NC}"
echo ""
echo -e "${YELLOW}3. Review changes:${NC}"
echo ""
echo -e "   ${GREEN}git diff packages/*/Dockerfile.prod${NC}"
echo ""
echo -e "${YELLOW}4. Commit and push:${NC}"
echo ""
echo -e "   ${GREEN}git add packages/*/Dockerfile.prod${NC}"
echo -e "   ${GREEN}git commit -m 'fix: use ACR base images to avoid Docker Hub rate limit'${NC}"
echo -e "   ${GREEN}git push origin main${NC}"
echo ""
echo -e "${BLUE}╔════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║                    DONE!                                   ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════╝${NC}"
echo ""

if [ $failed_count -eq 0 ]; then
    exit 0
else
    exit 1
fi

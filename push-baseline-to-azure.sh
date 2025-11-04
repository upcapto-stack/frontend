#!/bin/bash
# Push Baseline Docker Images to Azure Container Registry

set -e

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

print_header() {
    echo -e "\n${BLUE}════════════════════════════════════════${NC}"
    echo -e "${BLUE}$1${NC}"
    echo -e "${BLUE}════════════════════════════════════════${NC}\n"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

# Configuration - Update these with your Azure details
AZURE_REGISTRY="${AZURE_REGISTRY:-eteliosregistry.azurecr.io}"
BASELINE_TAG="baseline-2025-01-27"

# Check if Azure CLI is installed
if ! command -v az &> /dev/null; then
    print_error "Azure CLI is not installed. Please install it first."
    exit 1
fi

# Check if logged in to Azure
print_header "Azure Authentication Check"
if ! az account show &> /dev/null; then
    print_warning "Not logged in to Azure. Logging in..."
    az login
else
    print_success "Already logged in to Azure"
fi

# Extract registry name
REGISTRY_NAME=$(echo "$AZURE_REGISTRY" | cut -d'.' -f1)

# Login to Azure Container Registry
print_header "Logging into Azure Container Registry"
print_info "Registry: $AZURE_REGISTRY"
az acr login --name "$REGISTRY_NAME"
print_success "Logged into Azure Container Registry"

# Images to push
IMAGES=(
    "etelios-shell-prod:${BASELINE_TAG}"
    "etelios-crm-prod:${BASELINE_TAG}"
    "etelios-hrms-prod:${BASELINE_TAG}"
    "etelios-inventory-prod:${BASELINE_TAG}"
)

# Tag and push images
print_header "Tagging and Pushing Images"

for image in "${IMAGES[@]}"; do
    SERVICE_NAME=$(echo "$image" | sed 's/etelios-\(.*\)-prod:.*/\1/')
    REMOTE_IMAGE="${AZURE_REGISTRY}/etelios-hrms-${SERVICE_NAME}:${BASELINE_TAG}"
    
    print_info "Processing: $image"
    
    # Tag for Azure registry
    docker tag "$image" "$REMOTE_IMAGE"
    print_success "Tagged: $image -> $REMOTE_IMAGE"
    
    # Push to Azure
    print_info "Pushing to Azure..."
    docker push "$REMOTE_IMAGE"
    print_success "Pushed: $REMOTE_IMAGE"
    
    # Also tag and push as latest for easy reference
    LATEST_TAG="${AZURE_REGISTRY}/etelios-hrms-${SERVICE_NAME}:latest"
    docker tag "$image" "$LATEST_TAG"
    docker push "$LATEST_TAG"
    print_success "Also tagged as latest: $LATEST_TAG"
    
    echo ""
done

print_header "Push Summary"
print_success "All baseline images pushed to Azure Container Registry!"
print_info "\nRegistry: $AZURE_REGISTRY"
print_info "Tag: $BASELINE_TAG"
print_info "\nImages available:"
for image in "${IMAGES[@]}"; do
    SERVICE_NAME=$(echo "$image" | sed 's/etelios-\(.*\)-prod:.*/\1/')
    echo "  - ${AZURE_REGISTRY}/etelios-hrms-${SERVICE_NAME}:${BASELINE_TAG}"
done

print_info "\nNext step: Deploy to Azure App Services using these images"


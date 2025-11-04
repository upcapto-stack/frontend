#!/bin/bash
# Use Existing Baseline Docker Images for Deployment
# This script tags and prepares existing working images for Azure deployment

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

# Configuration
BASELINE_TAG="baseline-2025-01-27"
DATE_TAG=$(date +%Y%m%d)

print_header "Using Baseline Docker Images for Deployment"

# Check if baseline images exist
print_info "Checking for existing baseline images..."

IMAGES=(
    "etelios-shell-prod:latest"
    "etelios-crm-prod:latest"
    "etelios-hrms-prod:latest"
    "etelios-inventory-prod:latest"
)

MISSING_IMAGES=()

for image in "${IMAGES[@]}"; do
    if docker image inspect "$image" > /dev/null 2>&1; then
        print_success "Found: $image"
    else
        print_warning "Missing: $image"
        MISSING_IMAGES+=("$image")
    fi
done

if [ ${#MISSING_IMAGES[@]} -gt 0 ]; then
    print_error "Some baseline images are missing!"
    print_info "Please ensure all baseline images are built first"
    exit 1
fi

# Tag images with baseline tag
print_header "Tagging Images for Deployment"

for image in "${IMAGES[@]}"; do
    SERVICE_NAME=$(echo "$image" | sed 's/etelios-\(.*\)-prod:latest/\1/')
    
    # Tag with baseline date
    docker tag "$image" "${image%:latest}:${BASELINE_TAG}"
    print_success "Tagged: $image -> ${image%:latest}:${BASELINE_TAG}"
    
    # Tag with current date
    docker tag "$image" "${image%:latest}:${DATE_TAG}"
    print_success "Tagged: $image -> ${image%:latest}:${DATE_TAG}"
done

# Display tagged images
print_header "Tagged Images Summary"
docker images --format "table {{.Repository}}\t{{.Tag}}\t{{.Size}}\t{{.CreatedAt}}" | grep -E "REPOSITORY|etelios.*prod" | head -20

print_success "\n✅ All baseline images tagged successfully!"
print_info "\nNext steps:"
print_info "1. Login to Azure Container Registry: az acr login --name <registry-name>"
print_info "2. Push images: ./push-baseline-to-azure.sh"
print_info "3. Deploy using baseline images: docker-compose -f docker-compose.baseline.yml up -d"


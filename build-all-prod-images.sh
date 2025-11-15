#!/bin/bash

# Build all production Docker images
set -e

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

print_status() { echo -e "${GREEN}[INFO]${NC} $1"; }
print_error() { echo -e "${RED}[ERROR]${NC} $1"; }
print_header() { echo -e "${BLUE}[HEADER]${NC} $1"; }

# Check Docker
if ! docker info > /dev/null 2>&1; then
    print_error "Docker is not running!"
    exit 1
fi

print_header "Building All Production Docker Images"
echo ""

SERVICES=(
    "shell:3000:packages/shell"
    "crm-mfe:3001:packages/crm-mfe"
    "hrms-mfe:3002:packages/hrms-mfe"
    "inventory-mfe:3003:packages/inventory-mfe"
    "financial-mfe:3004:packages/financial-mfe"
    "sales-mfe:3005:packages/sales-mfe"
    "admin-mfe:3006:packages/admin-mfe"
)

FAILED=()
SUCCESS=()

for service_info in "${SERVICES[@]}"; do
    IFS=':' read -r service port path <<< "$service_info"
    image_name="etelios-${service}:latest"
    
    print_status "Building ${service}..."
    
    if docker build \
        -f "${path}/Dockerfile.prod" \
        -t "$image_name" \
        --build-arg NODE_ENV=production \
        . 2>&1 | tee /tmp/build-${service}.log; then
        print_status "✅ ${service} built successfully"
        SUCCESS+=("$service")
    else
        print_error "❌ ${service} build failed"
        FAILED+=("$service")
    fi
    echo ""
done

echo ""
print_header "Build Summary"
echo "=============="
echo -e "${GREEN}Success: ${#SUCCESS[@]}${NC}"
for s in "${SUCCESS[@]}"; do echo "  ✅ $s"; done
echo ""
if [ ${#FAILED[@]} -gt 0 ]; then
    echo -e "${RED}Failed: ${#FAILED[@]}${NC}"
    for s in "${FAILED[@]}"; do echo "  ❌ $s"; done
    echo ""
    print_error "Some builds failed. Check logs in /tmp/build-*.log"
    exit 1
fi

print_status "All images built successfully!"
echo ""
print_status "Built images:"
docker images | grep "etelios-" | head -10




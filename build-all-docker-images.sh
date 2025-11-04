#!/bin/bash

# Build Docker Images for All Microservices
# This script builds Docker images for all microservices in the monorepo

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_header() {
    echo -e "${BLUE}[HEADER]${NC} $1"
}

print_service() {
    echo -e "${CYAN}[SERVICE]${NC} $1"
}

# Check if Docker is running
check_docker() {
    if ! docker info > /dev/null 2>&1; then
        print_error "Docker daemon is not running!"
        echo "Please start Docker Desktop and try again."
        exit 1
    fi
    print_status "Docker daemon is running ✓"
}

# Check if we're in the right directory
check_directory() {
    if [ ! -f "package.json" ] || [ ! -f "docker-compose.yml" ]; then
        print_error "Please run this script from the project root directory"
        exit 1
    fi
    print_status "Project directory verified ✓"
}

# Build individual Docker image for a service
build_service_image() {
    local service_name=$1
    local service_path=$2
    local port=$3
    
    print_service "Building Docker image for: $service_name"
    
    if [ ! -d "$service_path" ]; then
        print_warning "Service directory $service_path not found, skipping..."
        return 1
    fi
    
    if [ ! -f "$service_path/Dockerfile" ]; then
        print_warning "Dockerfile not found in $service_path, skipping..."
        return 1
    fi
    
    # Build using docker-compose (recommended as it uses the context from docker-compose.yml)
    print_status "Building $service_name image..."
    
    # Use docker-compose build for the specific service
    if docker-compose build "$service_name" 2>&1 | tee /tmp/docker-build-${service_name}.log; then
        print_status "$service_name image built successfully ✓"
        return 0
    else
        print_error "Failed to build $service_name image"
        return 1
    fi
}

# Build all images using docker-compose
build_all_images() {
    print_header "=== Building All Docker Images ==="
    echo ""
    
    print_status "Starting Docker image build process..."
    echo "This may take several minutes..."
    echo ""
    
    # Build all services using docker-compose
    # This will build all services defined in docker-compose.yml
    if docker-compose build --parallel; then
        print_status "All Docker images built successfully! ✓"
        return 0
    else
        print_error "Some Docker images failed to build"
        return 1
    fi
}

# Verify all images are built
verify_images() {
    print_header "=== Verifying Docker Images ==="
    echo ""
    
    local services=("shell" "crm" "hrms" "inventory" "financial" "sales" "admin")
    local all_built=true
    
    for service in "${services[@]}"; do
        local image_name="hrms-frontend-${service}"
        if docker images | grep -q "$image_name\|etelios-${service}"; then
            print_status "$service image exists ✓"
        else
            # Check by container name pattern
            if docker images | grep -q "${service}"; then
                print_status "$service image exists (alternative name) ✓"
            else
                print_warning "$service image not found"
                all_built=false
            fi
        fi
    done
    
    echo ""
    if [ "$all_built" = true ]; then
        print_status "All images verified successfully!"
    else
        print_warning "Some images may be missing. Check the build logs above."
    fi
    
    # List all built images
    echo ""
    print_header "Built Docker Images:"
    docker images | grep -E "(etelios|hrms-frontend|crm-mfe|hrms-mfe|inventory-mfe|financial-mfe|sales-mfe|admin-mfe|shell)" | head -20 || print_warning "No matching images found"
}

# Show usage
show_help() {
    echo "Usage: $0 [OPTION]"
    echo ""
    echo "Options:"
    echo "  -h, --help           Show this help message"
    echo "  -s, --service NAME   Build image for a specific service only"
    echo "  -v, --verify         Verify all images after building"
    echo "  -c, --clean          Clean build (remove cache)"
    echo "  --no-cache           Build without using cache"
    echo ""
    echo "Services:"
    echo "  shell, crm, hrms, inventory, financial, sales, admin"
    echo ""
}

# Main execution
main() {
    local clean_build=false
    local no_cache=false
    local verify=false
    local specific_service=""
    
    # Parse arguments
    while [[ $# -gt 0 ]]; do
        case $1 in
            -h|--help)
                show_help
                exit 0
                ;;
            -s|--service)
                specific_service="$2"
                shift 2
                ;;
            -v|--verify)
                verify=true
                shift
                ;;
            -c|--clean)
                clean_build=true
                shift
                ;;
            --no-cache)
                no_cache=true
                shift
                ;;
            *)
                print_error "Unknown option: $1"
                show_help
                exit 1
                ;;
        esac
    done
    
    # Pre-flight checks
    check_docker
    check_directory
    echo ""
    
    # Build images
    if [ -n "$specific_service" ]; then
        # Build specific service
        case $specific_service in
            shell)
                build_service_image "shell" "packages/shell" "3000"
                ;;
            crm)
                build_service_image "crm" "packages/crm-mfe" "3001"
                ;;
            hrms)
                build_service_image "hrms" "packages/hrms-mfe" "3002"
                ;;
            inventory)
                build_service_image "inventory" "packages/inventory-mfe" "3003"
                ;;
            financial)
                build_service_image "financial" "packages/financial-mfe" "3004"
                ;;
            sales)
                build_service_image "sales" "packages/sales-mfe" "3005"
                ;;
            admin)
                build_service_image "admin" "packages/admin-mfe" "3006"
                ;;
            *)
                print_error "Unknown service: $specific_service"
                echo "Available services: shell, crm, hrms, inventory, financial, sales, admin"
                exit 1
                ;;
        esac
    else
        # Build all services
        local build_cmd="docker-compose build"
        
        if [ "$no_cache" = true ] || [ "$clean_build" = true ]; then
            build_cmd="$build_cmd --no-cache"
            print_status "Building without cache..."
        fi
        
        if [ "$clean_build" = true ]; then
            print_status "Cleaning old images..."
            docker-compose down --rmi local 2>/dev/null || true
        fi
        
        $build_cmd --parallel
    fi
    
    # Verify if requested
    if [ "$verify" = true ] || [ -z "$specific_service" ]; then
        echo ""
        verify_images
    fi
    
    echo ""
    print_header "🎉 Docker Image Build Complete!"
    echo ""
    print_status "Next steps:"
    echo "  • Start all services: docker-compose up -d"
    echo "  • View logs: docker-compose logs -f"
    echo "  • Stop services: docker-compose down"
    echo ""
}

# Run main function
main "$@"



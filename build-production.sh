#!/bin/bash

# Production Build Script for HRMS Frontend
echo "🔨 Building HRMS Frontend for Production..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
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

# Set production environment
export NODE_ENV=production
export NEXT_TELEMETRY_DISABLED=1

# Function to build a package
build_package() {
    local package_name=$1
    local package_path=$2
    
    print_header "Building $package_name..."
    
    cd "$package_path" || {
        print_error "Failed to change directory to $package_path"
        return 1
    }
    
    # Install dependencies
    print_status "Installing dependencies for $package_name..."
    npm ci --only=production || {
        print_error "Failed to install dependencies for $package_name"
        return 1
    }
    
    # Build the package
    print_status "Building $package_name..."
    npm run build || {
        print_error "Failed to build $package_name"
        return 1
    }
    
    print_status "$package_name built successfully!"
    cd - > /dev/null
}

# Main build process
main() {
    print_header "=== HRMS Frontend Production Build ==="
    echo ""
    
    # Check if we're in the right directory
    if [ ! -f "package.json" ]; then
        print_error "Please run this script from the project root directory"
        exit 1
    fi
    
    # Clean previous builds
    print_status "Cleaning previous builds..."
    find packages -name ".next" -type d -exec rm -rf {} + 2>/dev/null || true
    find packages -name "node_modules" -type d -exec rm -rf {} + 2>/dev/null || true
    
    # Build each package
    build_package "Shell Application" "packages/shell"
    build_package "CRM Micro Frontend" "packages/crm-mfe"
    build_package "HRMS Micro Frontend" "packages/hrms-mfe"
    build_package "Inventory Micro Frontend" "packages/inventory-mfe"
    build_package "Financial Micro Frontend" "packages/financial-mfe"
    build_package "Sales Micro Frontend" "packages/sales-mfe"
    build_package "Admin Micro Frontend" "packages/admin-mfe"
    
    # Build Docker images
    print_header "Building Docker Images..."
    docker-compose -f docker-compose.prod.yml build --no-cache
    
    print_header "🎉 Production Build Completed Successfully!"
    echo ""
    echo "📋 Next Steps:"
    echo "  1. Update .env.production with your production values"
    echo "  2. Run: ./deploy-production.sh"
    echo "  3. Monitor with: ./monitor-production.sh"
    echo ""
}

# Show help
show_help() {
    echo "Usage: $0 [OPTION]"
    echo ""
    echo "Options:"
    echo "  -h, --help     Show this help message"
    echo "  -c, --clean    Clean build artifacts only"
    echo "  -d, --docker   Build Docker images only"
    echo ""
}

# Parse command line arguments
case "${1:-}" in
    -h|--help)
        show_help
        ;;
    -c|--clean)
        print_status "Cleaning build artifacts..."
        find packages -name ".next" -type d -exec rm -rf {} + 2>/dev/null || true
        find packages -name "node_modules" -type d -exec rm -rf {} + 2>/dev/null || true
        print_status "Clean completed!"
        ;;
    -d|--docker)
        print_header "Building Docker Images..."
        docker-compose -f docker-compose.prod.yml build --no-cache
        ;;
    *)
        main
        ;;
esac

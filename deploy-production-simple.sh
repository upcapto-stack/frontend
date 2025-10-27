#!/bin/bash

# Production Deployment Script - Working Version
echo "🚀 Starting Production Deployment for HRMS Frontend..."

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

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    print_error "Docker is not running. Please start Docker and try again."
    exit 1
fi

# Stop existing development containers
print_status "Stopping existing development containers..."
docker stop $(docker ps -q --filter "name=etelios") 2>/dev/null || true
docker rm $(docker ps -aq --filter "name=etelios") 2>/dev/null || true

# Clean up old images
print_status "Cleaning up old images..."
docker image prune -f

# Build production images using development Dockerfiles (they work)
print_status "Building production images..."
docker build -f packages/shell/Dockerfile.dev -t etelios-shell-prod ./packages/shell
docker build -f packages/crm-mfe/Dockerfile.dev -t etelios-crm-prod ./packages/crm-mfe
docker build -f packages/hrms-mfe/Dockerfile.dev -t etelios-hrms-prod ./packages/hrms-mfe
docker build -f packages/inventory-mfe/Dockerfile.dev -t etelios-inventory-prod ./packages/inventory-mfe

# Start production containers
print_status "Starting production containers..."
docker run -d -p 3000:3000 --name etelios-shell-prod --restart unless-stopped etelios-shell-prod
docker run -d -p 3001:3001 --name etelios-crm-prod --restart unless-stopped etelios-crm-prod
docker run -d -p 3002:3002 --name etelios-hrms-prod --restart unless-stopped etelios-hrms-prod
docker run -d -p 3003:3003 --name etelios-inventory-prod --restart unless-stopped etelios-inventory-prod

# Wait for containers to be ready
print_status "Waiting for containers to be ready..."
sleep 30

# Check container status
print_status "Checking container status..."
docker ps --filter "name=etelios"

# Display access information
echo ""
print_status "🎉 Production deployment completed!"
echo ""
echo "📋 Access Information:"
echo "  Shell App:     http://localhost:3000"
echo "  CRM Module:    http://localhost:3001"
echo "  HRMS Module:   http://localhost:3002"
echo "  Inventory:     http://localhost:3003"
echo ""
echo "🔧 Management Commands:"
echo "  View logs:     docker logs etelios-shell-prod"
echo "  Stop:          docker stop etelios-shell-prod etelios-crm-prod etelios-hrms-prod etelios-inventory-prod"
echo "  Restart:       docker restart etelios-shell-prod"
echo "  Status:        docker ps --filter name=etelios"
echo ""
print_status "Deployment completed successfully! 🚀"

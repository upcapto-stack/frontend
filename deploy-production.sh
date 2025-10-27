#!/bin/bash

# Production Deployment Script for HRMS Frontend
echo "🚀 Starting Production Deployment for HRMS Frontend..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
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

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    print_error "Docker is not running. Please start Docker and try again."
    exit 1
fi

# Check if docker-compose is available
if ! command -v docker-compose &> /dev/null; then
    print_error "docker-compose is not installed. Please install it and try again."
    exit 1
fi

# Set production environment variables
export NODE_ENV=production
export NEXT_TELEMETRY_DISABLED=1

# Check if environment file exists
if [ ! -f ".env.production" ]; then
    print_warning "Production environment file not found. Creating template..."
    cat > .env.production << EOF
# Production Environment Variables
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1

# API Configuration - UPDATE THESE VALUES
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.azurewebsites.net
NEXT_PUBLIC_HRMS_API_URL=https://your-backend-api.azurewebsites.net/api/hrms
NEXT_PUBLIC_CRM_API_URL=https://your-backend-api.azurewebsites.net/api/crm
NEXT_PUBLIC_INVENTORY_API_URL=https://your-backend-api.azurewebsites.net/api/inventory
NEXT_PUBLIC_FINANCE_API_URL=https://your-backend-api.azurewebsites.net/api/finance

# Authentication - UPDATE THESE VALUES
NEXT_PUBLIC_AUTH_URL=https://your-backend-api.azurewebsites.net/auth
NEXT_PUBLIC_JWT_SECRET=your-production-jwt-secret-key

# Database - UPDATE THESE VALUES
DATABASE_URL=your-production-database-connection-string

# Azure Configuration - UPDATE THESE VALUES
AZURE_CLIENT_ID=your-azure-client-id
AZURE_CLIENT_SECRET=your-azure-client-secret
AZURE_TENANT_ID=your-azure-tenant-id
EOF
    print_warning "Please update .env.production with your actual values before proceeding."
    read -p "Press Enter to continue after updating the environment file..."
fi

# Stop existing containers
print_status "Stopping existing containers..."
docker-compose -f docker-compose.prod.yml down --remove-orphans

# Clean up old images
print_status "Cleaning up old images..."
docker image prune -f

# Build production images
print_status "Building production images..."
docker-compose -f docker-compose.prod.yml build --no-cache

# Start production containers
print_status "Starting production containers..."
docker-compose -f docker-compose.prod.yml up -d

# Wait for containers to be ready
print_status "Waiting for containers to be ready..."
sleep 30

# Check container health
print_status "Checking container health..."
docker-compose -f docker-compose.prod.yml ps

# Show logs
print_status "Showing recent logs..."
docker-compose -f docker-compose.prod.yml logs --tail=20

# Display access information
echo ""
print_status "🎉 Production deployment completed!"
echo ""
echo "📋 Access Information:"
echo "  Shell App:     http://localhost:3000"
echo "  CRM Module:    http://localhost:3001"
echo "  HRMS Module:   http://localhost:3002"
echo "  Inventory:     http://localhost:3003"
echo "  Financial:     http://localhost:3004"
echo "  Sales:         http://localhost:3005"
echo "  Admin:         http://localhost:3006"
echo ""
echo "🔧 Management Commands:"
echo "  View logs:     docker-compose -f docker-compose.prod.yml logs -f"
echo "  Stop:          docker-compose -f docker-compose.prod.yml down"
echo "  Restart:       docker-compose -f docker-compose.prod.yml restart"
echo "  Status:        docker-compose -f docker-compose.prod.yml ps"
echo ""
print_status "Deployment completed successfully! 🚀"

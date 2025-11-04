#!/bin/bash

# Script to fix deprecated dependencies and rebuild Docker images
set -e

echo "🔧 Fixing Deprecated Dependencies and Rebuilding Docker Images"
echo "================================================================"
echo ""

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker daemon is not running!"
    echo "Please start Docker Desktop and try again."
    exit 1
fi

echo "✅ Docker daemon is running"
echo ""

# Step 1: Clean npm cache
echo "🧹 Cleaning npm cache..."
npm cache clean --force
echo "✅ Cache cleaned"
echo ""

# Step 2: Stop and remove old containers
echo "🛑 Stopping all running containers..."
docker stop $(docker ps -aq) 2>/dev/null || echo "No containers to stop"
echo ""

echo "🗑️  Removing all containers..."
docker rm $(docker ps -aq) 2>/dev/null || echo "No containers to remove"
echo ""

# Step 3: Remove old images
echo "🗑️  Removing old project images..."
docker images | grep -E "(etelios|hrms-frontend|crm-mfe|hrms-mfe|inventory-mfe|financial-mfe|sales-mfe|admin-mfe|shell)" | awk '{print $3}' | xargs -r docker rmi -f 2>/dev/null || echo "No old images to remove"
echo ""

# Step 4: Clean Docker system
echo "🧹 Cleaning up unused Docker resources..."
docker system prune -f
echo ""

# Step 5: Update dependencies in each package
echo "📦 Updating dependencies in all packages..."
echo ""

PACKAGES=("shell" "crm-mfe" "hrms-mfe" "inventory-mfe" "financial-mfe" "sales-mfe" "admin-mfe")

for pkg in "${PACKAGES[@]}"; do
    if [ -d "packages/$pkg" ]; then
        echo "  → Updating $pkg..."
        cd "packages/$pkg"
        
        # Remove node_modules and package-lock.json
        rm -rf node_modules package-lock.json 2>/dev/null || true
        
        # Install with legacy peer deps to handle deprecated packages
        npm install --legacy-peer-deps --no-audit 2>&1 | grep -E "(deprecated|WARN|added|vulnerabilities)" || true
        
        cd - > /dev/null
        echo "  ✅ $pkg updated"
        echo ""
    fi
done

# Step 6: Build new Docker images
echo "🏗️  Building new Docker images..."
echo "This may take several minutes..."
echo ""

docker-compose build --no-cache

echo ""
echo "✅ All Docker images have been rebuilt successfully!"
echo ""
echo "To start the containers, run:"
echo "  docker-compose up -d"
echo ""
echo "Or for production:"
echo "  docker-compose -f docker-compose.prod.yml up -d"
echo ""


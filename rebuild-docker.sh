#!/bin/bash

# Script to clean old Docker instances and build new images
# This script will:
# 1. Stop all running containers
# 2. Remove all containers (stopped and running)
# 3. Remove old images
# 4. Build new images using docker-compose

set -e

echo "🐳 Docker Cleanup and Rebuild Script"
echo "======================================"
echo ""

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker daemon is not running!"
    echo "Please start Docker Desktop and try again."
    exit 1
fi

echo "✅ Docker daemon is running"
echo ""

# Step 1: Stop all running containers
echo "🛑 Stopping all running containers..."
docker stop $(docker ps -aq) 2>/dev/null || echo "No containers to stop"

echo ""

# Step 2: Remove all containers
echo "🗑️  Removing all containers..."
docker rm $(docker ps -aq) 2>/dev/null || echo "No containers to remove"

echo ""

# Step 3: Remove old images (related to this project)
echo "🗑️  Removing old project images..."
docker images | grep -E "(etelios|hrms-frontend|crm-mfe|hrms-mfe|inventory-mfe|financial-mfe|sales-mfe|admin-mfe|shell)" | awk '{print $3}' | xargs -r docker rmi -f 2>/dev/null || echo "No old images to remove"

echo ""

# Step 4: Prune system (optional - removes unused images, networks, etc.)
echo "🧹 Cleaning up unused Docker resources..."
docker system prune -f

echo ""

# Step 5: Build new images
echo "🏗️  Building new Docker images..."
echo "This may take several minutes..."

# Build using docker-compose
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


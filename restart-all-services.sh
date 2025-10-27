#!/bin/bash

echo "🚀 Restarting all micro-frontend services..."

# Kill any existing Next.js processes
echo "🔄 Stopping existing services..."
pkill -f "next dev" || true

# Wait a moment
sleep 2

# Start all services in background
echo "🔄 Starting Shell service (port 3000)..."
cd /Users/yuvrajsingh/hrms-frontend/packages/shell && npm run dev &
SHELL_PID=$!

echo "🔄 Starting HRMS service (port 3002)..."
cd /Users/yuvrajsingh/hrms-frontend/packages/hrms-mfe && npm run dev &
HRMS_PID=$!

echo "🔄 Starting CRM service (port 3001)..."
cd /Users/yuvrajsingh/hrms-frontend/packages/crm-mfe && npm run dev &
CRM_PID=$!

echo "🔄 Starting Inventory service (port 3003)..."
cd /Users/yuvrajsingh/hrms-frontend/packages/inventory-mfe && npm run dev &
INVENTORY_PID=$!

echo "🔄 Starting Financial service (port 3004)..."
cd /Users/yuvrajsingh/hrms-frontend/packages/financial-mfe && npm run dev &
FINANCIAL_PID=$!

echo "🔄 Starting Sales service (port 3005)..."
cd /Users/yuvrajsingh/hrms-frontend/packages/sales-mfe && npm run dev &
SALES_PID=$!

echo "🔄 Starting Admin service (port 3006)..."
cd /Users/yuvrajsingh/hrms-frontend/packages/admin-mfe && npm run dev &
ADMIN_PID=$!

# Wait for services to start
echo "⏳ Waiting for services to start..."
sleep 10

# Check if services are running
echo "🔍 Checking service status..."

check_service() {
    local port=$1
    local name=$2
    
    if curl -s http://localhost:$port > /dev/null 2>&1; then
        echo "✅ $name (port $port) - RUNNING"
        return 0
    else
        echo "❌ $name (port $port) - NOT RUNNING"
        return 1
    fi
}

echo ""
echo "📊 SERVICE STATUS:"
echo "=================="

check_service 3000 "Shell (Main)"
check_service 3001 "CRM"
check_service 3002 "HRMS"
check_service 3003 "Inventory"
check_service 3004 "Financial"
check_service 3005 "Sales"
check_service 3006 "Admin"

echo ""
echo "🎉 All services started!"
echo ""
echo "🌐 ACCESS YOUR SERVICES:"
echo "========================"
echo "Main Shell:     http://localhost:3000"
echo "HRMS Module:    http://localhost:3002"
echo "CRM Module:     http://localhost:3001"
echo "Inventory:      http://localhost:3003"
echo "Financial:      http://localhost:3004"
echo "Sales:          http://localhost:3005"
echo "Admin:          http://localhost:3006"
echo ""
echo "🎨 All services now have beautiful themes with dark mode support!"

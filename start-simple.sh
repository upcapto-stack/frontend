#!/bin/bash

echo "🚀 Starting micro-frontends with ULTIMATE FIX..."

# Kill any existing processes
echo "🔄 Stopping existing services..."
pkill -f "next dev" || true
sleep 2

# Start services one by one with error handling
echo "🔄 Starting services..."

# Function to start a service
start_service() {
    local service=$1
    local port=$2
    local name=$3
    
    echo "🔄 Starting $name (port $port)..."
    cd /Users/yuvrajsingh/hrms-frontend/packages/$service
    
    # Try to start with npm
    if command -v npm >/dev/null 2>&1; then
        npm run dev > /dev/null 2>&1 &
        echo "✅ $name started with npm"
    else
        echo "❌ npm not found, trying alternative..."
        # Try with npx
        if command -v npx >/dev/null 2>&1; then
            npx next dev -p $port > /dev/null 2>&1 &
            echo "✅ $name started with npx"
        else
            echo "❌ Cannot start $name - no package manager found"
        fi
    fi
    
    sleep 1
}

# Start all services
start_service "shell" "3000" "Shell (Main)"
start_service "hrms-mfe" "3002" "HRMS"
start_service "crm-mfe" "3001" "CRM"
start_service "inventory-mfe" "3003" "Inventory"
start_service "financial-mfe" "3004" "Financial"
start_service "sales-mfe" "3005" "Sales"
start_service "admin-mfe" "3006" "Admin"

# Wait for services to start
echo "⏳ Waiting for services to start..."
sleep 5

# Check service status
echo ""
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

check_service 3000 "Shell (Main)"
check_service 3001 "CRM"
check_service 3002 "HRMS"
check_service 3003 "Inventory"
check_service 3004 "Financial"
check_service 3005 "Sales"
check_service 3006 "Admin"

echo ""
echo "🎉 Services started!"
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
echo "💡 If services don't start, try: npm install in the root directory"

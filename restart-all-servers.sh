#!/bin/bash

# Restart All Micro-Frontend Servers
echo "🔄 Restarting all micro-frontend servers..."

# Stop all existing servers
echo "⏹️  Stopping all servers..."
pkill -f "next dev" 2>/dev/null || true
sleep 2

# Function to start a server
start_server() {
    local name=$1
    local port=$2
    local dir=$3
    
    echo "🚀 Starting $name on port $port..."
    cd "$dir"
    pnpm dev > "/tmp/${name}-dev.log" 2>&1 &
    local pid=$!
    sleep 2
    
    if ps -p $pid > /dev/null; then
        echo "✅ $name started (PID: $pid, Port: $port)"
    else
        echo "❌ Failed to start $name. Check logs: /tmp/${name}-dev.log"
    fi
    cd - > /dev/null
}

# Get the base directory
BASE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$BASE_DIR"

# Start all servers
start_server "shell" 3000 "packages/shell"
start_server "crm-mfe" 3001 "packages/crm-mfe"
start_server "hrms-mfe" 3002 "packages/hrms-mfe"
start_server "inventory-mfe" 3003 "packages/inventory-mfe"
start_server "financial-mfe" 3004 "packages/financial-mfe"
start_server "sales-mfe" 3005 "packages/sales-mfe"
start_server "admin-mfe" 3006 "packages/admin-mfe"

echo ""
echo "✅ All servers restart initiated!"
echo ""
echo "📋 Server Status:"
echo "  - Shell:        http://localhost:3000"
echo "  - CRM:          http://localhost:3001"
echo "  - HRMS:         http://localhost:3002"
echo "  - Inventory:    http://localhost:3003"
echo "  - Financial:    http://localhost:3004"
echo "  - Sales:        http://localhost:3005"
echo "  - Admin:        http://localhost:3006"
echo ""
echo "📝 Logs are available in /tmp/*-dev.log"
echo ""
echo "To stop all servers, run: pkill -f 'next dev'"


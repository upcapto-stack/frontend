#!/bin/bash
cd /Users/yuvrajsingh/Documents/hrms-frontend

echo "🚀 Starting all microservices..."

# Kill any existing processes
pkill -f "next dev" 2>/dev/null
sleep 2

# Function to start server
start_server() {
    local dir=$1
    local port=$2
    local name=$3
    
    cd "$dir"
    if [ -f node_modules/.bin/next ]; then
        echo "✅ Starting $name on port $port..."
        pnpm dev -p $port > /tmp/${name,,}.log 2>&1 &
    elif command -v npx >/dev/null 2>&1; then
        echo "✅ Starting $name on port $port (using npx)..."
        npx next dev -p $port > /tmp/${name,,}.log 2>&1 &
    else
        echo "❌ $name: Cannot start - Next.js not found"
    fi
    cd - > /dev/null
    sleep 1
}

# Start all servers
start_server "packages/shell" 3000 "Shell"
start_server "packages/crm-mfe" 3001 "CRM"
start_server "packages/hrms-mfe" 3002 "HRMS"
start_server "packages/inventory-mfe" 3003 "Inventory"
start_server "packages/financial-mfe" 3004 "Financial"
start_server "packages/sales-mfe" 3005 "Sales"
start_server "packages/admin-mfe" 3006 "Admin"

sleep 10

echo ""
echo "📊 Server Status:"
for port in 3000 3001 3002 3003 3004 3005 3006; do
    if lsof -ti:$port >/dev/null 2>&1; then
        echo "✅ Port $port - RUNNING"
    else
        echo "⏳ Port $port - Starting..."
    fi
done

echo ""
echo "🌐 Access URLs:"
echo "  Shell: http://localhost:3000"
echo "  CRM: http://localhost:3001"
echo "  HRMS: http://localhost:3002"
echo "  Inventory: http://localhost:3003"
echo "  Financial: http://localhost:3004"
echo "  Sales: http://localhost:3005"
echo "  Admin: http://localhost:3006"

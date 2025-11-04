#!/bin/bash
cd /Users/yuvrajsingh/Documents/hrms-frontend
pkill -f "next dev" 2>/dev/null
sleep 2

echo "🚀 Starting all servers..."

# Start shell
cd /Users/yuvrajsingh/Documents/hrms-frontend/packages/shell
if [ -f node_modules/.bin/next ]; then
    node_modules/.bin/next dev -p 3000 > /tmp/shell.log 2>&1 &
    echo "✅ Shell starting on port 3000"
else
    echo "❌ Shell: Next.js not found"
fi

# Start CRM
cd /Users/yuvrajsingh/Documents/hrms-frontend/packages/crm-mfe
if [ -f node_modules/.bin/next ]; then
    node_modules/.bin/next dev -p 3001 > /tmp/crm.log 2>&1 &
    echo "✅ CRM starting on port 3001"
else
    echo "❌ CRM: Next.js not found"
fi

# Start HRMS
cd /Users/yuvrajsingh/Documents/hrms-frontend/packages/hrms-mfe
if [ -f node_modules/.bin/next ]; then
    node_modules/.bin/next dev -p 3002 > /tmp/hrms.log 2>&1 &
    echo "✅ HRMS starting on port 3002"
else
    echo "❌ HRMS: Next.js not found"
fi

# Start Inventory
cd /Users/yuvrajsingh/Documents/hrms-frontend/packages/inventory-mfe
if [ -f node_modules/.bin/next ]; then
    node_modules/.bin/next dev -p 3003 > /tmp/inventory.log 2>&1 &
    echo "✅ Inventory starting on port 3003"
else
    echo "❌ Inventory: Next.js not found"
fi

# Start Financial
cd /Users/yuvrajsingh/Documents/hrms-frontend/packages/financial-mfe
if [ -f node_modules/.bin/next ]; then
    node_modules/.bin/next dev -p 3004 > /tmp/financial.log 2>&1 &
    echo "✅ Financial starting on port 3004"
else
    echo "❌ Financial: Next.js not found"
fi

# Start Sales
cd /Users/yuvrajsingh/Documents/hrms-frontend/packages/sales-mfe
if [ -f node_modules/.bin/next ]; then
    node_modules/.bin/next dev -p 3005 > /tmp/sales.log 2>&1 &
    echo "✅ Sales starting on port 3005"
else
    echo "❌ Sales: Next.js not found"
fi

# Start Admin
cd /Users/yuvrajsingh/Documents/hrms-frontend/packages/admin-mfe
if [ -f node_modules/.bin/next ]; then
    node_modules/.bin/next dev -p 3006 > /tmp/admin.log 2>&1 &
    echo "✅ Admin starting on port 3006"
else
    echo "❌ Admin: Next.js not found"
fi

sleep 12

echo ""
echo "📊 Server Status:"
for port in 3000 3001 3002 3003 3004 3005 3006; do
    if curl -s http://localhost:$port > /dev/null 2>&1; then
        echo "✅ Port $port - RUNNING"
    else
        echo "❌ Port $port - NOT RUNNING"
    fi
done

echo ""
echo "📋 To check logs: tail -f /tmp/*.log"

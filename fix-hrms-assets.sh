#!/bin/bash

# Fix HRMS Asset Loading Issues
# This script clears the cache and restarts the HRMS dev server

echo "🔧 Fixing HRMS asset loading issues..."

# Stop any running HRMS dev server
echo "⏹️  Stopping HRMS dev server..."
pkill -f "next dev -p 3002" 2>/dev/null || true
sleep 2

# Clear Next.js cache
echo "🧹 Clearing Next.js cache..."
cd packages/hrms-mfe
rm -rf .next
echo "✅ Cache cleared"

# Restart dev server in background
echo "🚀 Starting HRMS dev server..."
cd ../..
cd packages/hrms-mfe
pnpm dev > /tmp/hrms-dev.log 2>&1 &
HRMS_PID=$!

# Wait a bit for server to start
sleep 5

# Check if server started successfully
if ps -p $HRMS_PID > /dev/null; then
    echo "✅ HRMS dev server started (PID: $HRMS_PID)"
    echo "📝 Logs: /tmp/hrms-dev.log"
    echo ""
    echo "🌐 HRMS should now be available at: http://localhost:3002"
    echo ""
    echo "To stop the server, run: kill $HRMS_PID"
else
    echo "❌ Failed to start HRMS dev server. Check logs: /tmp/hrms-dev.log"
    exit 1
fi


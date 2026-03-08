#!/bin/bash

# Quick Cloudflare Tunnels (No Login Required)
# This creates temporary tunnels for each MFE
# Perfect for quick development testing

set -e

echo "🌐 Starting Quick Cloudflare Tunnels (No Login Required)"
echo "========================================================="
echo ""
echo "⚠️  These are TEMPORARY tunnels - URLs change each time"
echo "⚠️  For permanent tunnels, use: pnpm tunnel:setup"
echo ""
echo "📋 Starting tunnels for all MFEs..."
echo ""

# Check if cloudflared is installed
if ! command -v cloudflared &> /dev/null; then
    echo "❌ cloudflared is not installed!"
    echo "   Run: brew install cloudflare/cloudflare/cloudflared"
    exit 1
fi

# Function to start tunnel for a service
start_tunnel() {
    local name=$1
    local port=$2
    
    echo "🚀 Starting tunnel for $name (port $port)..."
    cloudflared tunnel --url http://localhost:$port > /tmp/cloudflared-$name.log 2>&1 &
    local pid=$!
    
    # Wait a bit for tunnel to start
    sleep 3
    
    # Extract URL from log
    local url=$(grep -o 'https://[^ ]*\.trycloudflare\.com' /tmp/cloudflared-$name.log 2>/dev/null | head -1)
    
    if [ -n "$url" ]; then
        echo "   ✅ $name: $url"
        echo "$url" > /tmp/cloudflared-$name-url.txt
    else
        echo "   ⚠️  $name: Starting... (check logs: /tmp/cloudflared-$name.log)"
    fi
    
    echo $pid > /tmp/cloudflared-$name.pid
}

# Check if servers are running
echo "🔍 Checking if dev servers are running..."
PORTS=(3000 3001 3002 3003 3004 3005 3006)
RUNNING=0

for port in "${PORTS[@]}"; do
    if lsof -ti:$port > /dev/null 2>&1; then
        RUNNING=1
        break
    fi
done

if [ $RUNNING -eq 0 ]; then
    echo "⚠️  No dev servers detected on ports 3000-3006"
    echo "   Start dev servers first: pnpm dev"
    echo ""
    read -p "Continue anyway? (y/n) " -n 1 -r
    echo ""
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

echo ""
echo "========================================================="
echo ""

# Start tunnels
start_tunnel "shell" 3000
start_tunnel "crm" 3001
start_tunnel "hrms" 3002
start_tunnel "inventory" 3003
start_tunnel "financial" 3004
start_tunnel "sales" 3005
start_tunnel "admin" 3006

echo ""
echo "========================================================="
echo "✅ All tunnels started!"
echo ""
echo "📋 Access URLs:"
echo ""

# Display URLs
SERVICES=("shell:3000" "crm:3001" "hrms:3002" "inventory:3003" "financial:3004" "sales:3005" "admin:3006")

for service in "${SERVICES[@]}"; do
    name=$(echo $service | cut -d: -f1)
    if [ -f "/tmp/cloudflared-$name-url.txt" ]; then
        url=$(cat /tmp/cloudflared-$name-url.txt)
        echo "   $name: $url"
    else
        echo "   $name: Starting... (check /tmp/cloudflared-$name.log)"
    fi
done

echo ""
echo "🛑 To stop all tunnels:"
echo "   pkill -f 'cloudflared tunnel'"
echo ""
echo "📝 Logs location: /tmp/cloudflared-*.log"
echo ""

# Keep script running
echo "⏳ Tunnels are running... Press Ctrl+C to stop"
echo ""

# Scoped cleanup: kill only our tracked PIDs and remove temp files
cleanup() {
    echo ""
    echo "🛑 Stopping tunnels..."
    for name in shell crm hrms inventory financial sales admin; do
        if [ -f "/tmp/cloudflared-$name.pid" ]; then
            pid=$(cat "/tmp/cloudflared-$name.pid" 2>/dev/null)
            [ -n "$pid" ] && kill "$pid" 2>/dev/null || true
            rm -f "/tmp/cloudflared-$name.pid" "/tmp/cloudflared-$name.log" "/tmp/cloudflared-$name-url.txt"
        fi
    done
    exit 0
}
trap cleanup SIGINT SIGTERM

# Keep running
while true; do
    sleep 1
done

#!/bin/bash

# Start Dev Servers + Cloudflare Tunnel
# This script starts both dev servers and tunnel together

set -e

echo "🚀 Starting Development Environment with Cloudflare Tunnel"
echo "============================================================"
echo ""

# Check if cloudflared is installed
if ! command -v cloudflared &> /dev/null; then
    echo "❌ cloudflared is not installed!"
    echo "   Run: pnpm tunnel:setup"
    exit 1
fi

# Check if tunnel is configured
if [ ! -f ".cloudflared/config.yml" ]; then
    echo "❌ Cloudflare tunnel not configured!"
    echo "   Run: pnpm tunnel:setup"
    exit 1
fi

echo "📋 Starting:"
echo "   1. Dev servers (pnpm dev)"
echo "   2. Cloudflare tunnel (pnpm tunnel)"
echo ""
echo "⚠️  Press Ctrl+C to stop both"
echo ""
echo "============================================================"
echo ""

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Stopping all services..."
    kill 0
    exit 0
}

trap cleanup SIGINT SIGTERM

# Start dev servers in background
echo "🔄 Starting dev servers..."
pnpm dev &
DEV_PID=$!

# Wait a bit for servers to start
sleep 5

# Start tunnel in background
echo "🌐 Starting Cloudflare tunnel..."
bash scripts/start-cloudflare-tunnel.sh &
TUNNEL_PID=$!

# Wait for both processes
wait $DEV_PID $TUNNEL_PID

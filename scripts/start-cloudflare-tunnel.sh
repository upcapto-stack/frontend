#!/bin/bash

# Cloudflare Tunnel Startup Script
# This script starts Cloudflare tunnel for development

set -e

echo "🌐 Starting Cloudflare Tunnel for Development..."
echo "================================================"
echo ""

# Check if cloudflared is installed
if ! command -v cloudflared &> /dev/null; then
    echo "❌ cloudflared is not installed!"
    echo ""
    echo "📥 Install it with:"
    echo "   brew install cloudflare/cloudflare/cloudflared"
    echo "   OR"
    echo "   Download from: https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/install-and-setup/installation/"
    exit 1
fi

# Check if config exists
CONFIG_FILE=".cloudflared/config.yml"
if [ ! -f "$CONFIG_FILE" ]; then
    echo "❌ Cloudflare config not found at: $CONFIG_FILE"
    echo ""
    echo "📝 Please create the config file first"
    exit 1
fi

# Check if credentials exist
CREDENTIALS_FILE="$HOME/.cloudflared/credentials.json"
if [ ! -f "$CREDENTIALS_FILE" ]; then
    echo "⚠️  Cloudflare credentials not found!"
    echo ""
    echo "🔐 To get credentials:"
    echo "   1. Go to: https://one.dash.cloudflare.com/"
    echo "   2. Navigate to: Networks → Tunnels"
    echo "   3. Create a new tunnel or use existing"
    echo "   4. Download credentials.json"
    echo "   5. Save to: $CREDENTIALS_FILE"
    echo ""
    echo "📝 Or run: cloudflared tunnel login"
    exit 1
fi

echo "✅ Cloudflared found: $(cloudflared --version | head -1)"
echo "✅ Config file found"
echo "✅ Credentials file found"
echo ""

# Get tunnel name from config
TUNNEL_NAME=$(grep "^tunnel:" .cloudflared/config.yml | awk '{print $2}')

if [ -z "$TUNNEL_NAME" ]; then
    echo "❌ Could not find tunnel name in config"
    exit 1
fi

echo "🚀 Starting tunnel: $TUNNEL_NAME"
echo ""
echo "📋 Exposed Services:"
echo "   - Shell:        https://shell-dev.etelios.com → localhost:3000"
echo "   - HRMS:         https://hrms-dev.etelios.com → localhost:3002"
echo "   - Admin:        https://admin-dev.etelios.com → localhost:3006"
echo "   - CRM:          https://crm-dev.etelios.com → localhost:3001"
echo "   - Financial:    https://financial-dev.etelios.com → localhost:3004"
echo "   - Sales:        https://sales-dev.etelios.com → localhost:3005"
echo "   - Inventory:    https://inventory-dev.etelios.com → localhost:3003"
echo ""
echo "⚠️  Make sure dev servers are running first!"
echo "   Run: pnpm dev"
echo ""
echo "================================================"
echo ""

# Start tunnel
cloudflared tunnel --config .cloudflared/config.yml run $TUNNEL_NAME

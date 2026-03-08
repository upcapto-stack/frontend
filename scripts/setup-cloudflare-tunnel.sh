#!/bin/bash

# Cloudflare Tunnel Setup Script
# This script helps set up Cloudflare tunnel for the first time

set -e

echo "🔧 Cloudflare Tunnel Setup"
echo "=========================="
echo ""

# Check if cloudflared is installed
if ! command -v cloudflared &> /dev/null; then
    echo "❌ cloudflared is not installed!"
    echo ""
    echo "📥 Installing cloudflared..."
    
    # Check OS
    if [[ "$OSTYPE" == "darwin"* ]]; then
        # macOS
        if command -v brew &> /dev/null; then
            echo "   Using Homebrew..."
            brew install cloudflare/cloudflare/cloudflared
        else
            echo "   Please install Homebrew first, or download from:"
            echo "   https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/install-and-setup/installation/"
            exit 1
        fi
    else
        echo "   Please install cloudflared manually:"
        echo "   https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/install-and-setup/installation/"
        exit 1
    fi
fi

echo "✅ cloudflared installed: $(cloudflared --version | head -1)"
echo ""

# Create .cloudflared directory if it doesn't exist
mkdir -p .cloudflared
mkdir -p ~/.cloudflared

echo "📝 Step 1: Login to Cloudflare"
echo "   This will open a browser window for authentication"
echo ""
read -p "Press Enter to continue with login..."

cloudflared tunnel login

# Verify login succeeded (cert.pem or credentials file)
if [ ! -f "$HOME/.cloudflared/cert.pem" ] && [ ! -f "$HOME/.cloudflared/credentials.json" ]; then
    echo ""
    echo "❌ Login failed or was cancelled. Expected credentials at ~/.cloudflared/cert.pem or credentials.json"
    exit 1
fi

echo ""
echo "✅ Login successful!"
echo ""

# Create tunnel
echo "📝 Step 2: Creating tunnel..."
echo "   Tunnel name: etelios-dev"
echo ""

# Check if tunnel already exists
if cloudflared tunnel list | grep -q "etelios-dev"; then
    echo "⚠️  Tunnel 'etelios-dev' already exists"
    read -p "Do you want to use existing tunnel? (y/n) " -n 1 -r
    echo ""
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "❌ Setup cancelled"
        exit 1
    fi
else
    cloudflared tunnel create etelios-dev
    echo "✅ Tunnel created!"
fi

echo ""
echo "📝 Step 3: Configuring DNS routes..."
echo "   This will create DNS records for all MFEs"
echo ""

# List of hostnames
HOSTNAMES=(
    "shell-dev.etelios.com"
    "hrms-dev.etelios.com"
    "admin-dev.etelios.com"
    "crm-dev.etelios.com"
    "financial-dev.etelios.com"
    "sales-dev.etelios.com"
    "inventory-dev.etelios.com"
)

for hostname in "${HOSTNAMES[@]}"; do
    echo "   Creating route: $hostname"
    if ! cloudflared tunnel route dns etelios-dev "$hostname" 2>&1; then
        echo "   ⚠️  Route creation failed (may already exist or check network/permissions)"
    fi
done

echo ""
echo "✅ DNS routes configured!"
echo ""

echo "📝 Step 4: Verifying configuration..."
echo ""

# Check config file
if [ -f ".cloudflared/config.yml" ]; then
    echo "✅ Config file exists"
else
    echo "⚠️  Config file not found, but it should be created automatically"
fi

# Check credentials
if [ -f "$HOME/.cloudflared/credentials.json" ]; then
    echo "✅ Credentials file exists"
else
    echo "❌ Credentials file not found!"
    echo "   Please run: cloudflared tunnel login"
    exit 1
fi

echo ""
echo "🎉 Setup Complete!"
echo ""
echo "📋 Next Steps:"
echo "   1. Make sure dev servers are running: pnpm dev"
echo "   2. Start tunnel: pnpm tunnel"
echo "   3. Access services via:"
echo "      - https://shell-dev.etelios.com"
echo "      - https://hrms-dev.etelios.com"
echo "      - etc."
echo ""

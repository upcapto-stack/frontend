#!/bin/bash

# Live Backend API Setup Script
# This script creates .env.local files for all packages to connect to live backend

API_URL="https://98.70.245.87/api"

echo "🚀 Setting up Live Backend API Configuration"
echo "Backend URL: $API_URL"
echo ""

PACKAGES=(
  "packages/shell"
  "packages/hrms-mfe"
  "packages/crm-mfe"
  "packages/inventory-mfe"
  "packages/financial-mfe"
  "packages/sales-mfe"
  "packages/admin-mfe"
)

SUCCESS=0
SKIPPED=0

for package in "${PACKAGES[@]}"; do
  if [ -d "$package" ]; then
    env_file="$package/.env.local"
    
    # Check if file already exists
    if [ -f "$env_file" ]; then
      echo "⚠️  $env_file already exists"
      read -p "   Overwrite? (y/n): " -n 1 -r
      echo
      if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "   ⏭️  Skipped"
        ((SKIPPED++))
        continue
      fi
    fi
    
    # Create .env.local file
    echo "NEXT_PUBLIC_API_BASE_URL=$API_URL" > "$env_file"
    echo "✅ Created $env_file"
    ((SUCCESS++))
  else
    echo "❌ Directory not found: $package"
  fi
done

echo ""
echo "=========================================="
echo "✅ Setup Complete!"
echo "   Created: $SUCCESS files"
echo "   Skipped: $SKIPPED files"
echo ""
echo "📝 Next Steps:"
echo "   1. Restart development servers: pnpm dev:all"
echo "   2. Check browser console for API URL"
echo "   3. Test API endpoints"
echo "=========================================="


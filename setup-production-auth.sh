#!/bin/bash

# Production Authentication Setup Script
# This script helps you configure the authentication service for production

echo "🚀 Setting up Production Authentication for Etelios..."

# Check if .env.local exists
if [ ! -f "packages/shell/.env.local" ]; then
    echo "📝 Creating .env.local file..."
    cat > packages/shell/.env.local << EOF
# Production Environment Configuration
# Update these values for your production backend

# Backend API URL - Replace with your actual backend URL
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.com/api

# Application Settings
NEXT_PUBLIC_APP_NAME=Etelios
NEXT_PUBLIC_APP_VERSION=1.0.0
NEXT_PUBLIC_APP_ENV=production
EOF
    echo "✅ Created packages/shell/.env.local"
else
    echo "⚠️  .env.local already exists. Please update it manually."
fi

echo ""
echo "🔧 Next Steps:"
echo "1. Update NEXT_PUBLIC_API_BASE_URL in packages/shell/.env.local"
echo "2. Ensure your backend API is running with the required endpoints"
echo "3. Test the authentication flow"
echo ""
echo "📚 For detailed setup instructions, see: PRODUCTION_AUTHENTICATION_SETUP.md"
echo ""
echo "🎯 Required Backend Endpoints:"
echo "   POST /api/auth/login"
echo "   POST /api/auth/logout"
echo "   POST /api/auth/refresh"
echo "   GET  /api/auth/me"
echo ""
echo "✅ Setup complete!"

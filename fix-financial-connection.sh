#!/bin/bash

# 🔧 FINANCIAL MICROSERVICE CONNECTION FIXER
# This script fixes the connection issues with the financial microservice

echo "🔧 Starting Financial Microservice Connection Fixer..."
echo "=================================================="

# Kill any existing processes on port 3004
echo "🔄 Killing existing processes on port 3004..."
pkill -f "next dev.*3004" 2>/dev/null || true
pkill -f "node.*3004" 2>/dev/null || true
sleep 2

# Check if port is still in use
if lsof -ti:3004 >/dev/null 2>&1; then
    echo "⚠️ Port 3004 is still in use. Trying alternative port 3014..."
    PORT=3014
else
    echo "✅ Port 3004 is available"
    PORT=3004
fi

# Navigate to financial microservice
cd /Users/yuvrajsingh/hrms-frontend/packages/financial-mfe

# Clean and install dependencies
echo "🧹 Cleaning and installing dependencies..."
rm -rf node_modules package-lock.json
npm install

# Build the application
echo "🔨 Building the application..."
npm run build

# Start the development server
echo "🚀 Starting financial microservice on port $PORT..."
npm run dev -- -p $PORT &

# Wait for server to start
echo "⏳ Waiting for server to start..."
sleep 10

# Test the connection
echo "🧪 Testing connection..."
if curl -s http://localhost:$PORT/api/health >/dev/null 2>&1; then
    echo "✅ Financial microservice is running successfully!"
    echo "🌐 Access the application at: http://localhost:$PORT/financial"
    echo "🔍 Health check: http://localhost:$PORT/api/health"
else
    echo "❌ Financial microservice failed to start"
    echo "🔍 Check the logs above for errors"
    echo "🔄 Try running: cd /Users/yuvrajsingh/hrms-frontend/packages/financial-mfe && npm run dev -- -p $PORT"
fi

echo "=================================================="
echo "🎉 Financial Microservice Connection Fix Complete!"
echo "=================================================="

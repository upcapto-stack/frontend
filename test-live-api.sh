#!/bin/bash

# Quick API Test Script for Live Backend
BASE_URL="https://98.70.245.87/api"

echo "🧪 Testing Live Backend API"
echo "Base URL: $BASE_URL"
echo ""

# Test 1: Health Check (if available)
echo "1. Testing /api/health..."
status=$(curl -s -o /dev/null -w "%{http_code}" -k "$BASE_URL/health" 2>/dev/null)
echo "   Status: $status"
[ "$status" != "404" ] && echo "   ✅ Endpoint accessible" || echo "   ⚠️  Endpoint not found (expected)"

# Test 2: Auth Login (POST)
echo ""
echo "2. Testing /api/auth/login (POST)..."
response=$(curl -s -w "\nHTTP_CODE:%{http_code}" -X POST \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}' \
  "$BASE_URL/auth/login" -k 2>/dev/null)

http_code=$(echo "$response" | grep "HTTP_CODE" | cut -d: -f2)
body=$(echo "$response" | sed '/HTTP_CODE/d')

echo "   Status: $http_code"
if [ "$http_code" = "400" ]; then
  echo "   ✅ Endpoint exists (400 = validation error, not 404)"
  echo "   Response: $(echo "$body" | head -c 100)..."
elif [ "$http_code" = "200" ]; then
  echo "   ✅ Success!"
  echo "   Response: $(echo "$body" | head -c 100)..."
else
  echo "   ⚠️  Status: $http_code"
fi

# Test 3: HRMS Stats
echo ""
echo "3. Testing /api/hrms/dashboard/stats..."
status=$(curl -s -o /dev/null -w "%{http_code}" -k "$BASE_URL/hrms/dashboard/stats" 2>/dev/null)
echo "   Status: $status"
[ "$status" != "404" ] && echo "   ✅ Endpoint accessible" || echo "   ⚠️  Endpoint not found"

echo ""
echo "=========================================="
echo "✅ API Test Complete!"
echo ""
echo "📝 Next Steps:"
echo "   1. Restart dev servers: pnpm dev:all"
echo "   2. Open browser and check console"
echo "   3. Test login functionality"
echo "=========================================="


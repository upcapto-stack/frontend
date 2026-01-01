#!/bin/bash

echo "=== Authentication Token Test ==="
echo ""
echo "Step 1: Get token from browser console:"
echo "  Run: localStorage.getItem('access_token')"
echo ""
read -p "Enter your token (or press Enter to skip): " TOKEN

if [ -z "$TOKEN" ]; then
  echo "⚠️  No token provided. Testing without token..."
  TOKEN=""
  AUTH_HEADER=""
else
  AUTH_HEADER="Authorization: Bearer $TOKEN"
  echo "✅ Token provided"
fi

echo ""
echo "Step 2: Testing backend endpoint..."
echo "URL: https://98.70.245.87/api/hr/employees?page=1&limit=5"
echo ""

if [ -z "$TOKEN" ]; then
  curl -k -s -X GET "https://98.70.245.87/api/hr/employees?page=1&limit=5" \
    -H "Content-Type: application/json" \
    -w "\nHTTP Status: %{http_code}\n" | head -30
else
  curl -k -s -X GET "https://98.70.245.87/api/hr/employees?page=1&limit=5" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $TOKEN" \
    -w "\nHTTP Status: %{http_code}\n" | head -30
fi

echo ""
echo "=== Test Complete ==="
echo ""
echo "Status Code Meanings:"
echo "  200 = ✅ Success (Token valid)"
echo "  401 = ❌ Unauthorized (Token invalid/expired)"
echo "  403 = ❌ Forbidden (No permission)"
echo "  404 = ❌ Not Found (Endpoint doesn't exist)"
echo "  503 = ❌ Service Unavailable (Backend down)"

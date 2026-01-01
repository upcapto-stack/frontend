#!/bin/bash

# Script to create admin user with authentication token
# Usage: ./create-admin-with-token.sh <access_token>

BACKEND_URL="https://98.70.245.87/api"
LOCAL_API_URL="http://localhost:3002/api"

# Check if token is provided
if [ -z "$1" ]; then
  echo "❌ Error: Access token required"
  echo ""
  echo "Usage: ./create-admin-with-token.sh <access_token>"
  echo ""
  echo "To get token:"
  echo "1. Open browser console"
  echo "2. Run: localStorage.getItem('access_token')"
  echo "3. Copy the token"
  echo "4. Run: ./create-admin-with-token.sh 'your_token_here'"
  echo ""
  exit 1
fi

TOKEN="$1"

# Admin user data
ADMIN_EMAIL="admin@etelios.com"
ADMIN_FIRST_NAME="Admin"
ADMIN_LAST_NAME="User"
ADMIN_PASSWORD="Admin@123456"
ADMIN_ROLE="admin"
TENANT_ID="default-tenant"

echo "=== Creating Admin User with Token ==="
echo ""
echo "Email: $ADMIN_EMAIL"
echo "Name: $ADMIN_FIRST_NAME $ADMIN_LAST_NAME"
echo "Role: $ADMIN_ROLE"
echo ""

# Method 1: Try Backend API directly
echo "Method 1: POST $BACKEND_URL/admin/users"
RESPONSE1=$(curl -k -s -X POST "$BACKEND_URL/admin/users" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d "{
    \"email\": \"$ADMIN_EMAIL\",
    \"firstName\": \"$ADMIN_FIRST_NAME\",
    \"lastName\": \"$ADMIN_LAST_NAME\",
    \"password\": \"$ADMIN_PASSWORD\",
    \"role\": \"$ADMIN_ROLE\",
    \"tenantId\": \"$TENANT_ID\"
  }" \
  -w "\nHTTP Status: %{http_code}")

echo "$RESPONSE1"
echo ""

# Check if successful
if echo "$RESPONSE1" | grep -q '"success":true'; then
  echo "✅ Admin user created successfully via backend API!"
  exit 0
fi

# Method 2: Try Next.js API route
echo "Method 2: POST $LOCAL_API_URL/admin/users"
RESPONSE2=$(curl -s -X POST "$LOCAL_API_URL/admin/users" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d "{
    \"email\": \"$ADMIN_EMAIL\",
    \"firstName\": \"$ADMIN_FIRST_NAME\",
    \"lastName\": \"$ADMIN_LAST_NAME\",
    \"password\": \"$ADMIN_PASSWORD\",
    \"role\": \"$ADMIN_ROLE\",
    \"tenantId\": \"$TENANT_ID\"
  }" \
  -w "\nHTTP Status: %{http_code}")

echo "$RESPONSE2"
echo ""

# Check if successful
if echo "$RESPONSE2" | grep -q '"success":true'; then
  echo "✅ Admin user created successfully via Next.js API route!"
  exit 0
fi

# Method 3: Try alternative endpoint
echo "Method 3: POST $BACKEND_URL/auth/register"
RESPONSE3=$(curl -k -s -X POST "$BACKEND_URL/auth/register" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d "{
    \"email\": \"$ADMIN_EMAIL\",
    \"name\": \"$ADMIN_FIRST_NAME $ADMIN_LAST_NAME\",
    \"password\": \"$ADMIN_PASSWORD\",
    \"role\": \"$ADMIN_ROLE\"
  }" \
  -w "\nHTTP Status: %{http_code}")

echo "$RESPONSE3"
echo ""

# Final check
if echo "$RESPONSE3" | grep -q '"success":true'; then
  echo "✅ Admin user created successfully via auth/register!"
  exit 0
fi

echo "❌ All methods failed. Please check:"
echo "1. Token is valid and not expired"
echo "2. Backend server is running"
echo "3. User has permission to create admin users"
echo "4. Endpoint paths are correct"
echo ""
echo "Try using the frontend UI instead:"
echo "1. Login with token"
echo "2. Navigate to User Management"
echo "3. Create admin user via UI"


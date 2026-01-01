#!/bin/bash

# Script to create admin user in database
# Uses backend API endpoints

BACKEND_URL="https://98.70.245.87/api"

echo "=== Creating Admin User ==="
echo ""

# Admin user data
ADMIN_EMAIL="admin@etelios.com"
ADMIN_NAME="Admin User"
ADMIN_PASSWORD="Admin@123456"
ADMIN_ROLE="admin"

echo "Attempting to create admin user..."
echo "Email: $ADMIN_EMAIL"
echo "Name: $ADMIN_NAME"
echo "Role: $ADMIN_ROLE"
echo ""

# Try Method 1: Admin Users API
echo "Method 1: POST /api/admin/users"
RESPONSE1=$(curl -k -s -X POST "$BACKEND_URL/admin/users" \
  -H "Content-Type: application/json" \
  -d "{
    \"email\": \"$ADMIN_EMAIL\",
    \"name\": \"$ADMIN_NAME\",
    \"password\": \"$ADMIN_PASSWORD\",
    \"role\": \"$ADMIN_ROLE\",
    \"tenantId\": \"default-tenant\"
  }" \
  -w "\nHTTP Status: %{http_code}")

echo "$RESPONSE1"
echo ""

# Try Method 2: Auth Register API
echo "Method 2: POST /api/auth/register"
RESPONSE2=$(curl -k -s -X POST "$BACKEND_URL/auth/register" \
  -H "Content-Type: application/json" \
  -d "{
    \"email\": \"$ADMIN_EMAIL\",
    \"name\": \"$ADMIN_NAME\",
    \"password\": \"$ADMIN_PASSWORD\",
    \"role\": \"$ADMIN_ROLE\"
  }" \
  -w "\nHTTP Status: %{http_code}")

echo "$RESPONSE2"
echo ""

# Try Method 3: Through Next.js API route
echo "Method 3: POST http://localhost:3002/api/admin/users"
RESPONSE3=$(curl -s -X POST "http://localhost:3002/api/admin/users" \
  -H "Content-Type: application/json" \
  -d "{
    \"email\": \"$ADMIN_EMAIL\",
    \"firstName\": \"Admin\",
    \"lastName\": \"User\",
    \"password\": \"$ADMIN_PASSWORD\",
    \"role\": \"$ADMIN_ROLE\",
    \"tenantId\": \"default-tenant\"
  }" \
  -w "\nHTTP Status: %{http_code}")

echo "$RESPONSE3"
echo ""

echo "=== Summary ==="
echo "If all methods require authentication, you may need to:"
echo "1. Use database migration/seed script"
echo "2. Login as super-admin first"
echo "3. Use backend admin panel"
echo "4. Contact backend team for initial admin setup"


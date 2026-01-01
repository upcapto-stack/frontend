#!/bin/bash

# Test script for onboarding APIs
# Tests all the endpoints that are failing

BASE_URL="http://localhost:3002"
BACKEND_URL="https://98.70.245.87"

echo "=========================================="
echo "Testing Onboarding APIs"
echo "=========================================="
echo ""

# Get auth token from localStorage (you'll need to provide this)
echo "⚠️  Note: You need to provide an auth token from browser localStorage"
echo "   Run this in browser console: localStorage.getItem('access_token')"
echo ""
read -p "Enter auth token (or press Enter to skip auth): " AUTH_TOKEN

AUTH_HEADER=""
if [ ! -z "$AUTH_TOKEN" ]; then
  AUTH_HEADER="-H 'Authorization: Bearer $AUTH_TOKEN'"
fi

echo ""
echo "=========================================="
echo "1. Testing GET /api/hr/employees (List)"
echo "=========================================="
echo "Testing: GET $BASE_URL/api/hr/employees?status=ACTIVE&limit=1000"
echo ""
curl -X GET "$BASE_URL/api/hr/employees?status=ACTIVE&limit=1000" \
  -H "Content-Type: application/json" \
  $AUTH_HEADER \
  -w "\n\nHTTP Status: %{http_code}\n" \
  -s | jq '.' 2>/dev/null || echo "Response (raw):"
echo ""

echo "=========================================="
echo "2. Testing POST /api/hr/employees (Create)"
echo "=========================================="
echo "Testing: POST $BASE_URL/api/hr/employees"
echo ""
TEST_EMPLOYEE='{
  "fullName": "Test Employee",
  "firstName": "Test",
  "lastName": "Employee",
  "email": "test.employee@example.com",
  "phone": "9876543210",
  "jobTitle": "Software Engineer",
  "department": "IT",
  "employeeId": "EMP-TEST-'$(date +%s)'",
  "doj": "2025-01-01",
  "status": "ACTIVE"
}'

curl -X POST "$BASE_URL/api/hr/employees" \
  -H "Content-Type: application/json" \
  $AUTH_HEADER \
  -d "$TEST_EMPLOYEE" \
  -w "\n\nHTTP Status: %{http_code}\n" \
  -s | jq '.' 2>/dev/null || echo "Response (raw):"
echo ""

echo "=========================================="
echo "3. Testing PUT /api/hr/employees/{id} (Update)"
echo "=========================================="
echo "Testing: PUT $BASE_URL/api/hr/employees/EMP-2025-853752"
echo ""
TEST_UPDATE='{
  "uan": "123456789012",
  "esiNo": "1234567890",
  "panNumber": "ABCDE1234F",
  "bankAccount": {
    "account_number": "1234567890",
    "ifsc_code": "BANK0001234",
    "bank_name": "Test Bank",
    "account_type": "Savings"
  }
}'

curl -X PUT "$BASE_URL/api/hr/employees/EMP-2025-853752" \
  -H "Content-Type: application/json" \
  $AUTH_HEADER \
  -d "$TEST_UPDATE" \
  -w "\n\nHTTP Status: %{http_code}\n" \
  -s | jq '.' 2>/dev/null || echo "Response (raw):"
echo ""

echo "=========================================="
echo "4. Testing POST /api/hr/employees/{id}/assign-role"
echo "=========================================="
echo "Testing: POST $BASE_URL/api/hr/employees/EMP-2025-853752/assign-role"
echo ""
TEST_ROLE='{
  "roleName": "employee"
}'

curl -X POST "$BASE_URL/api/hr/employees/EMP-2025-853752/assign-role" \
  -H "Content-Type: application/json" \
  $AUTH_HEADER \
  -d "$TEST_ROLE" \
  -w "\n\nHTTP Status: %{http_code}\n" \
  -s | jq '.' 2>/dev/null || echo "Response (raw):"
echo ""

echo "=========================================="
echo "5. Testing PATCH /api/hr/employees/{id}/status"
echo "=========================================="
echo "Testing: PATCH $BASE_URL/api/hr/employees/EMP-2025-853752/status"
echo ""
TEST_STATUS='{
  "status": "ACTIVE"
}'

curl -X PATCH "$BASE_URL/api/hr/employees/EMP-2025-853752/status" \
  -H "Content-Type: application/json" \
  $AUTH_HEADER \
  -d "$TEST_STATUS" \
  -w "\n\nHTTP Status: %{http_code}\n" \
  -s | jq '.' 2>/dev/null || echo "Response (raw):"
echo ""

echo "=========================================="
echo "6. Testing Direct Backend Calls (for comparison)"
echo "=========================================="
echo "Testing: GET $BACKEND_URL/api/hr/employees?status=ACTIVE&limit=1000"
echo ""
curl -X GET "$BACKEND_URL/api/hr/employees?status=ACTIVE&limit=1000" \
  -H "Content-Type: application/json" \
  $AUTH_HEADER \
  -k \
  -w "\n\nHTTP Status: %{http_code}\n" \
  -s | jq '.' 2>/dev/null || echo "Response (raw):"
echo ""

echo "=========================================="
echo "Testing Complete!"
echo "=========================================="


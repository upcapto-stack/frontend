#!/bin/bash

# Comprehensive API Diagnosis Script
# Tests all failing endpoints and shows detailed responses

BASE_URL="http://localhost:3002"
BACKEND_URL="https://98.70.245.87"

echo "=========================================="
echo "API DIAGNOSIS - Onboarding Endpoints"
echo "=========================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

test_endpoint() {
  local method=$1
  local url=$2
  local data=$3
  local description=$4
  
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  echo "Test: $description"
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  echo "Method: $method"
  echo "URL: $url"
  echo ""
  
  if [ "$method" = "GET" ]; then
    response=$(curl -X GET "$url" \
      -H "Content-Type: application/json" \
      -w "\nHTTP_STATUS:%{http_code}" \
      -s 2>&1)
  else
    response=$(curl -X "$method" "$url" \
      -H "Content-Type: application/json" \
      -d "$data" \
      -w "\nHTTP_STATUS:%{http_code}" \
      -s 2>&1)
  fi
  
  http_status=$(echo "$response" | grep "HTTP_STATUS" | cut -d: -f2)
  body=$(echo "$response" | sed '/HTTP_STATUS/d')
  
  if [ "$http_status" -ge 200 ] && [ "$http_status" -lt 300 ]; then
    echo -e "${GREEN}✅ Status: $http_status${NC}"
  elif [ "$http_status" -ge 400 ] && [ "$http_status" -lt 500 ]; then
    echo -e "${YELLOW}⚠️  Status: $http_status (Client Error)${NC}"
  elif [ "$http_status" -ge 500 ]; then
    echo -e "${RED}❌ Status: $http_status (Server Error)${NC}"
  fi
  
  echo ""
  echo "Response Body:"
  echo "$body" | jq '.' 2>/dev/null || echo "$body"
  echo ""
  echo ""
}

# Test 1: GET employees list (Next.js API route)
test_endpoint "GET" \
  "$BASE_URL/api/hr/employees?status=ACTIVE&limit=1000" \
  "" \
  "1. GET /api/hr/employees (Next.js Proxy)"

# Test 2: GET employees list (Direct Backend)
test_endpoint "GET" \
  "$BACKEND_URL/api/hr/employees?status=ACTIVE&limit=1000" \
  "" \
  "2. GET /api/hr/employees (Direct Backend)"

# Test 3: POST create employee (Next.js API route)
TEST_EMPLOYEE='{
  "fullName": "Test Employee",
  "firstName": "Test",
  "lastName": "Employee",
  "email": "test'$(date +%s)'@example.com",
  "phone": "9876543210",
  "jobTitle": "Software Engineer",
  "department": "IT",
  "employeeId": "EMP-TEST-'$(date +%s)'",
  "doj": "2025-01-01",
  "status": "ACTIVE"
}'

test_endpoint "POST" \
  "$BASE_URL/api/hr/employees" \
  "$TEST_EMPLOYEE" \
  "3. POST /api/hr/employees (Next.js Proxy)"

# Test 4: POST create employee (Direct Backend)
test_endpoint "POST" \
  "$BACKEND_URL/api/hr/employees" \
  "$TEST_EMPLOYEE" \
  "4. POST /api/hr/employees (Direct Backend)"

# Test 5: PUT update employee (Next.js API route)
TEST_UPDATE='{
  "uan": "123456789012",
  "esiNo": "1234567890",
  "panNumber": "ABCDE1234F"
}'

test_endpoint "PUT" \
  "$BASE_URL/api/hr/employees/EMP-2025-853752" \
  "$TEST_UPDATE" \
  "5. PUT /api/hr/employees/{id} (Next.js Proxy)"

# Test 6: POST assign role (Next.js API route)
TEST_ROLE='{"roleName": "employee"}'

test_endpoint "POST" \
  "$BASE_URL/api/hr/employees/EMP-2025-853752/assign-role" \
  "$TEST_ROLE" \
  "6. POST /api/hr/employees/{id}/assign-role (Next.js Proxy)"

# Test 7: PATCH update status (Next.js API route)
TEST_STATUS='{"status": "ACTIVE"}'

test_endpoint "PATCH" \
  "$BASE_URL/api/hr/employees/EMP-2025-853752/status" \
  "$TEST_STATUS" \
  "7. PATCH /api/hr/employees/{id}/status (Next.js Proxy)"

echo "=========================================="
echo "Diagnosis Complete!"
echo "=========================================="
echo ""
echo "Summary:"
echo "- If Next.js proxy returns 500 but backend also returns 500: Backend issue"
echo "- If Next.js proxy returns 500 but backend returns 200: Proxy issue"
echo "- Check server console logs for [API Proxy] messages"
echo ""


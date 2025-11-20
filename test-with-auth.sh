#!/bin/bash

# Test endpoints with authentication token
BACKEND_URL="https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net"
AUTH_SERVICE_URL="https://etelios-auth-service-h8btakd4byhncmgc.centralindia-01.azurewebsites.net"

echo "=========================================="
echo "Testing Endpoints with Authentication"
echo "=========================================="
echo ""

# Step 1: Try to get token from mock login
echo "Step 1: Getting authentication token..."
echo ""

# Try different mock login endpoints
TOKEN=""

# Try mock login endpoint
echo "Trying mock login at: ${AUTH_SERVICE_URL}/api/auth/mock-login"
MOCK_LOGIN_RESPONSE=$(curl -X POST "${AUTH_SERVICE_URL}/api/auth/mock-login" \
  -H "Content-Type: application/json" \
  -d '{"role":"hr"}' \
  --max-time 30 -s -w "\n%{http_code}")

HTTP_CODE=$(echo "$MOCK_LOGIN_RESPONSE" | tail -n1)
BODY=$(echo "$MOCK_LOGIN_RESPONSE" | sed '$d')

echo "Response Code: $HTTP_CODE"
echo "Response Body: $BODY" | head -c 500
echo ""
echo ""

if [ "$HTTP_CODE" -eq 200 ]; then
    TOKEN=$(echo "$BODY" | jq -r '.data.accessToken // .accessToken // .token' 2>/dev/null)
    if [ -n "$TOKEN" ] && [ "$TOKEN" != "null" ]; then
        echo "✅ Token obtained: ${TOKEN:0:50}..."
    else
        echo "❌ Token not found in response"
    fi
else
    echo "❌ Mock login failed with code: $HTTP_CODE"
fi

echo ""
echo "=========================================="
echo ""

# If no token, try regular login
if [ -z "$TOKEN" ] || [ "$TOKEN" == "null" ]; then
    echo "Trying regular login..."
    LOGIN_RESPONSE=$(curl -X POST "${BACKEND_URL}/api/auth/login" \
      -H "Content-Type: application/json" \
      -d '{"email":"hr@example.com","password":"password"}' \
      --max-time 30 -s -w "\n%{http_code}")
    
    HTTP_CODE=$(echo "$LOGIN_RESPONSE" | tail -n1)
    BODY=$(echo "$LOGIN_RESPONSE" | sed '$d')
    
    if [ "$HTTP_CODE" -eq 200 ]; then
        TOKEN=$(echo "$BODY" | jq -r '.data.accessToken // .accessToken // .token' 2>/dev/null)
        if [ -n "$TOKEN" ] && [ "$TOKEN" != "null" ]; then
            echo "✅ Token obtained from regular login: ${TOKEN:0:50}..."
        fi
    fi
fi

echo ""
echo "=========================================="
echo ""

# If still no token, use mock token format
if [ -z "$TOKEN" ] || [ "$TOKEN" == "null" ]; then
    echo "⚠️  No token obtained. Using mock token format for testing..."
    TOKEN="mock_access_token_hr_$(date +%s)"
    echo "Mock Token: $TOKEN"
fi

echo ""
echo "=========================================="
echo "Testing Endpoints with Token"
echo "=========================================="
echo ""

# Function to test endpoint with auth
test_endpoint_with_auth() {
    local endpoint=$1
    local method=${2:-GET}
    local description=${3:-""}
    local full_url="${BACKEND_URL}${endpoint}"
    
    printf "%-60s" "$method $endpoint"
    if [ -n "$description" ]; then
        echo " # $description"
    else
        echo ""
    fi
    
    status_code=$(curl -s -o /tmp/response.json -w "%{http_code}" -X "$method" "$full_url" \
        -H "Content-Type: application/json" \
        -H "Authorization: Bearer $TOKEN" \
        --max-time 10 2>/dev/null)
    
    if [ "$status_code" -eq 200 ] || [ "$status_code" -eq 201 ]; then
        echo "  ✅ Status: $status_code OK"
        response=$(cat /tmp/response.json 2>/dev/null | head -c 200 | tr -d '\n' | sed 's/"/\\"/g')
        echo "  Response: ${response}..."
    elif [ "$status_code" -eq 401 ]; then
        echo "  🔒 Status: $status_code Unauthorized (Auth required but token invalid)"
    elif [ "$status_code" -eq 403 ]; then
        echo "  🚫 Status: $status_code Forbidden (Token valid but no permission)"
    elif [ "$status_code" -eq 404 ]; then
        echo "  ❌ Status: $status_code Not Found"
        response=$(cat /tmp/response.json 2>/dev/null | head -c 150 | tr -d '\n' | sed 's/"/\\"/g')
        if [ -n "$response" ]; then
            echo "  Response: ${response}..."
        fi
    elif [ "$status_code" -eq 503 ]; then
        echo "  ⚠️  Status: $status_code Service Unavailable"
    else
        echo "  ⚠️  Status: $status_code"
        response=$(cat /tmp/response.json 2>/dev/null | head -c 150 | tr -d '\n' | sed 's/"/\\"/g')
        if [ -n "$response" ]; then
            echo "  Response: ${response}..."
        fi
    fi
    echo ""
}

# Test key endpoints with authentication
echo "=== HR EMPLOYEE ENDPOINTS (with Auth) ==="
test_endpoint_with_auth "/api/hr/employees" "GET" "Get all employees"
test_endpoint_with_auth "/api/hr/employees?page=1&limit=10" "GET" "Get employees with pagination"

echo ""
echo "=== HR LEAVE ENDPOINTS (with Auth) ==="
test_endpoint_with_auth "/api/hr/leave/requests" "GET" "Get all leave requests"
test_endpoint_with_auth "/api/hr/leave/balance" "GET" "Get leave balance"

echo ""
echo "=== HR PAYROLL ENDPOINTS (with Auth) ==="
test_endpoint_with_auth "/api/hr/payroll/runs" "GET" "Get all payroll runs"
test_endpoint_with_auth "/api/hr/payroll/payslips" "GET" "Get payslips"

echo ""
echo "=== TRANSFERS ENDPOINTS (with Auth) ==="
test_endpoint_with_auth "/api/transfers" "GET" "Get all transfers"

echo ""
echo "=== HR STORES ENDPOINTS (with Auth) ==="
test_endpoint_with_auth "/api/hr/stores" "GET" "Get all stores"

echo ""
echo "=========================================="
echo "Test Complete!"
echo "=========================================="


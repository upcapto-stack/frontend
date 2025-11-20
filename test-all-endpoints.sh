#!/bin/bash

# Test all frontend endpoints against backend
BACKEND_URL="https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net"

echo "=========================================="
echo "Testing All Frontend Endpoints"
echo "Backend URL: $BACKEND_URL"
echo "=========================================="
echo ""

# Function to test endpoint
test_endpoint() {
    local endpoint=$1
    local method=${2:-GET}
    local full_url="${BACKEND_URL}${endpoint}"
    
    echo "Testing: $method $endpoint"
    status_code=$(curl -s -o /tmp/response.json -w "%{http_code}" -X "$method" "$full_url" -H "Content-Type: application/json" --max-time 10)
    
    if [ "$status_code" -eq 200 ] || [ "$status_code" -eq 201 ]; then
        echo "  ✅ Status: $status_code OK"
        response=$(cat /tmp/response.json | head -c 200)
        echo "  Response: ${response}..."
    elif [ "$status_code" -eq 404 ]; then
        echo "  ❌ Status: $status_code Not Found"
        response=$(cat /tmp/response.json | head -c 200)
        echo "  Response: ${response}..."
    elif [ "$status_code" -eq 503 ]; then
        echo "  ⚠️  Status: $status_code Service Unavailable"
    elif [ "$status_code" -eq 500 ]; then
        echo "  ❌ Status: $status_code Internal Server Error"
        response=$(cat /tmp/response.json | head -c 200)
        echo "  Response: ${response}..."
    else
        echo "  ⚠️  Status: $status_code"
        response=$(cat /tmp/response.json | head -c 200)
        echo "  Response: ${response}..."
    fi
    echo ""
}

echo "=== SHELL DASHBOARD ENDPOINTS ==="
test_endpoint "/api/dashboard/stats"
test_endpoint "/api/dashboard/recent-activities"
test_endpoint "/api/dashboard/top-performers"
test_endpoint "/api/dashboard/top-sales"
test_endpoint "/api/health"

echo ""
echo "=== HRMS DASHBOARD ENDPOINTS ==="
test_endpoint "/api/hrms/dashboard/stats"
test_endpoint "/api/hrms/dashboard/recent-activities"
test_endpoint "/api/hrms/dashboard/departments"

echo ""
echo "=== HRMS EMPLOYEE ENDPOINTS ==="
test_endpoint "/api/hrms/employees"
test_endpoint "/api/hr/employees"
test_endpoint "/api/hrms/employees/1"

echo ""
echo "=== HRMS ATTENDANCE ENDPOINTS ==="
test_endpoint "/api/hrms/attendance"
test_endpoint "/api/hr/attendance"
test_endpoint "/api/hrms/attendance/stats"
test_endpoint "/api/hrms/attendance/reports"

echo ""
echo "=== HRMS PAYROLL ENDPOINTS ==="
test_endpoint "/api/payroll/stats"
test_endpoint "/api/payroll/process"
test_endpoint "/api/payroll/employees"
test_endpoint "/api/payroll/payslips"

echo ""
echo "=== HRMS BENEFITS ENDPOINTS ==="
test_endpoint "/api/hrms/benefits"
test_endpoint "/api/hrms/benefits/stats"
test_endpoint "/api/hrms/benefits/enrollment"

echo ""
echo "=== HRMS TRAINING ENDPOINTS ==="
test_endpoint "/api/hrms/training/programs"
test_endpoint "/api/hrms/training/stats"
test_endpoint "/api/hrms/training/reports"

echo ""
echo "=== HRMS TIME TRACKING ENDPOINTS ==="
test_endpoint "/api/hrms/time-tracking"
test_endpoint "/api/hrms/time-tracking/stats"
test_endpoint "/api/hrms/time-tracking/reports"

echo ""
echo "=== HRMS ROSTER ENDPOINTS ==="
test_endpoint "/api/hrms/roster"
test_endpoint "/api/hr/roster"

echo ""
echo "=== HRMS TRANSFERS ENDPOINTS ==="
test_endpoint "/api/hrms/transfers"
test_endpoint "/api/hr/transfers"

echo ""
echo "=== HRMS ONBOARDING ENDPOINTS ==="
test_endpoint "/api/hr/onboarding/draft"
test_endpoint "/api/hr/employees" "POST"

echo ""
echo "=== AUTHENTICATION ENDPOINTS ==="
test_endpoint "/api/auth/login" "POST"
test_endpoint "/api/auth/register" "POST"
test_endpoint "/api/health"

echo ""
echo "=========================================="
echo "Testing Complete!"
echo "=========================================="


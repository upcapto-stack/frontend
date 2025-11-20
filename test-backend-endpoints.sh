#!/bin/bash

# Comprehensive test of all frontend endpoints against actual backend API
BACKEND_URL="https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net"

echo "=========================================="
echo "Testing All Frontend Endpoints vs Backend"
echo "Backend URL: $BACKEND_URL"
echo "=========================================="
echo ""

# Function to test endpoint
test_endpoint() {
    local endpoint=$1
    local method=${2:-GET}
    local description=${3:-""}
    local full_url="${BACKEND_URL}${endpoint}"
    
    printf "%-50s" "$method $endpoint"
    if [ -n "$description" ]; then
        echo " # $description"
    else
        echo ""
    fi
    
    status_code=$(curl -s -o /tmp/response.json -w "%{http_code}" -X "$method" "$full_url" \
        -H "Content-Type: application/json" \
        --max-time 10 2>/dev/null)
    
    if [ "$status_code" -eq 200 ] || [ "$status_code" -eq 201 ]; then
        echo "  ✅ Status: $status_code OK"
        response=$(cat /tmp/response.json 2>/dev/null | head -c 150 | tr -d '\n')
        echo "  Response: ${response}..."
    elif [ "$status_code" -eq 404 ]; then
        echo "  ❌ Status: $status_code Not Found"
        response=$(cat /tmp/response.json 2>/dev/null | head -c 150 | tr -d '\n')
        echo "  Response: ${response}..."
    elif [ "$status_code" -eq 503 ]; then
        echo "  ⚠️  Status: $status_code Service Unavailable"
    elif [ "$status_code" -eq 500 ]; then
        echo "  ❌ Status: $status_code Internal Server Error"
        response=$(cat /tmp/response.json 2>/dev/null | head -c 150 | tr -d '\n')
        echo "  Response: ${response}..."
    elif [ "$status_code" -eq 401 ]; then
        echo "  🔒 Status: $status_code Unauthorized (Auth required)"
    elif [ "$status_code" -eq 403 ]; then
        echo "  🚫 Status: $status_code Forbidden"
    else
        echo "  ⚠️  Status: $status_code"
        response=$(cat /tmp/response.json 2>/dev/null | head -c 150 | tr -d '\n')
        if [ -n "$response" ]; then
            echo "  Response: ${response}..."
        fi
    fi
    echo ""
}

echo "=== AUTHENTICATION ENDPOINTS ==="
test_endpoint "/api/auth/login" "POST" "User login"
test_endpoint "/api/auth/register" "POST" "Register new user"
test_endpoint "/api/auth/refresh" "POST" "Refresh token"
test_endpoint "/api/auth/health" "GET" "Auth service health"
test_endpoint "/health" "GET" "Main health check"

echo ""
echo "=== HR EMPLOYEE ENDPOINTS ==="
test_endpoint "/api/hr/employees" "GET" "Get all employees"
test_endpoint "/api/hr/employees/1" "GET" "Get employee by ID"
test_endpoint "/api/hr/employees" "POST" "Create employee"

echo ""
echo "=== HR STORES ENDPOINTS ==="
test_endpoint "/api/hr/stores" "GET" "Get all stores"
test_endpoint "/api/hr/stores/1" "GET" "Get store by ID"

echo ""
echo "=== HR ONBOARDING ENDPOINTS ==="
test_endpoint "/api/hr/onboarding/draft/1" "GET" "Get onboarding draft"
test_endpoint "/api/hr/onboarding/personal-details" "POST" "Step 1: Personal details"
test_endpoint "/api/hr/onboarding/work-details" "POST" "Step 2: Work details"
test_endpoint "/api/hr/onboarding/statutory-info" "POST" "Step 3: Statutory info"
test_endpoint "/api/hr/onboarding/documents" "POST" "Step 4: Upload documents"

echo ""
echo "=== HR LEAVE ENDPOINTS ==="
test_endpoint "/api/hr/leave/requests" "GET" "Get all leave requests"
test_endpoint "/api/hr/leave/requests" "POST" "Create leave request"
test_endpoint "/api/hr/leave/balance" "GET" "Get leave balance"
test_endpoint "/api/hr/leave/policies" "GET" "Get leave policies"
test_endpoint "/api/hr/leave/requests/1/approve" "POST" "Approve leave"
test_endpoint "/api/hr/leave/requests/1/reject" "POST" "Reject leave"

echo ""
echo "=== HR PAYROLL ENDPOINTS ==="
test_endpoint "/api/hr/payroll/runs" "GET" "Get all payroll runs"
test_endpoint "/api/hr/payroll/runs" "POST" "Create payroll run"
test_endpoint "/api/hr/payroll/runs/1" "GET" "Get payroll run by ID"
test_endpoint "/api/hr/payroll/runs/1/process" "POST" "Process payroll run"
test_endpoint "/api/hr/payroll/payslips" "GET" "Get payslips"
test_endpoint "/api/hr/payroll/payslips/1" "GET" "Get payslip by ID"

echo ""
echo "=== TRANSFERS ENDPOINTS ==="
test_endpoint "/api/transfers" "GET" "Get all transfers"
test_endpoint "/api/transfers" "POST" "Create transfer"
test_endpoint "/api/transfers/1" "GET" "Get transfer by ID"
test_endpoint "/api/transfers/1/approve" "POST" "Approve transfer"
test_endpoint "/api/transfers/1/reject" "POST" "Reject transfer"
test_endpoint "/api/transfers/1/cancel" "POST" "Cancel transfer"

echo ""
echo "=== ATTENDANCE ENDPOINTS (Attendance Service) ==="
test_endpoint "/api/attendance" "GET" "Get attendance records"
test_endpoint "/api/attendance/stats" "GET" "Get attendance stats"
test_endpoint "/api/attendance/reports" "GET" "Get attendance reports"

echo ""
echo "=== HR REPORTS ENDPOINTS ==="
test_endpoint "/api/hr/reports/employee" "GET" "Employee report"
test_endpoint "/api/hr/reports/attendance" "GET" "Attendance report"
test_endpoint "/api/hr/reports/leave" "GET" "Leave report"
test_endpoint "/api/hr/reports/payroll" "GET" "Payroll report"

echo ""
echo "=== HR HEALTH ENDPOINTS ==="
test_endpoint "/api/hr/health" "GET" "HR service health"
test_endpoint "/api/hr/status" "GET" "HR service status"
test_endpoint "/api/hr" "GET" "HR service info"

echo ""
echo "=== ENDPOINTS NOT IN BACKEND (Will use mock data) ==="
echo "These endpoints don't exist in backend, so frontend will use mock data:"
echo "  - /api/hrms/dashboard/stats"
echo "  - /api/hrms/dashboard/recent-activities"
echo "  - /api/hrms/dashboard/departments"
echo "  - /api/hrms/benefits"
echo "  - /api/hrms/training"
echo "  - /api/hrms/time-tracking"
echo "  - /api/hrms/roster"
echo "  - /api/dashboard/stats (shell)"
echo ""

echo "=========================================="
echo "Testing Complete!"
echo "=========================================="


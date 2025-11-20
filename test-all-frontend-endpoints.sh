#!/bin/bash

# Comprehensive test of all frontend endpoints against backend
BACKEND_URL="https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net"
SHELL_URL="https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net"

echo "=========================================="
echo "Comprehensive Frontend Endpoints Test"
echo "Backend URL: $BACKEND_URL"
echo "Shell URL: $SHELL_URL"
echo "=========================================="
echo ""

# Counters
TOTAL=0
SUCCESS=0
FAILED=0
NOT_FOUND=0
SERVICE_UNAVAILABLE=0
AUTH_REQUIRED=0
RATE_LIMITED=0

# Function to test endpoint
test_endpoint() {
    local endpoint=$1
    local method=${2:-GET}
    local description=${3:-""}
    local full_url="${BACKEND_URL}${endpoint}"
    
    TOTAL=$((TOTAL + 1))
    
    printf "%-70s" "$method $endpoint"
    if [ -n "$description" ]; then
        echo " # $description"
    else
        echo ""
    fi
    
    status_code=$(curl -s -o /tmp/response.json -w "%{http_code}" -X "$method" "$full_url" \
        -H "Content-Type: application/json" \
        --max-time 10 2>/dev/null)
    
    if [ "$status_code" -eq 200 ] || [ "$status_code" -eq 201 ]; then
        SUCCESS=$((SUCCESS + 1))
        echo "  ✅ Status: $status_code OK"
        response=$(cat /tmp/response.json 2>/dev/null | head -c 200 | tr -d '\n' | sed 's/"/\\"/g')
        echo "  Response: ${response}..."
    elif [ "$status_code" -eq 404 ]; then
        NOT_FOUND=$((NOT_FOUND + 1))
        echo "  ❌ Status: $status_code Not Found"
        response=$(cat /tmp/response.json 2>/dev/null | head -c 150 | tr -d '\n' | sed 's/"/\\"/g')
        if [ -n "$response" ]; then
            echo "  Response: ${response}..."
        fi
    elif [ "$status_code" -eq 401 ]; then
        AUTH_REQUIRED=$((AUTH_REQUIRED + 1))
        echo "  🔒 Status: $status_code Unauthorized (Auth required - Expected)"
    elif [ "$status_code" -eq 403 ]; then
        echo "  🚫 Status: $status_code Forbidden"
    elif [ "$status_code" -eq 503 ]; then
        SERVICE_UNAVAILABLE=$((SERVICE_UNAVAILABLE + 1))
        echo "  ⚠️  Status: $status_code Service Unavailable"
    elif [ "$status_code" -eq 429 ]; then
        RATE_LIMITED=$((RATE_LIMITED + 1))
        echo "  ⚠️  Status: $status_code Rate Limited"
    elif [ "$status_code" -eq 500 ]; then
        FAILED=$((FAILED + 1))
        echo "  ❌ Status: $status_code Internal Server Error"
    elif [ "$status_code" -eq 000 ]; then
        FAILED=$((FAILED + 1))
        echo "  ❌ Status: Connection Failed"
    else
        FAILED=$((FAILED + 1))
        echo "  ⚠️  Status: $status_code"
        response=$(cat /tmp/response.json 2>/dev/null | head -c 150 | tr -d '\n' | sed 's/"/\\"/g')
        if [ -n "$response" ]; then
            echo "  Response: ${response}..."
        fi
    fi
    echo ""
    
    # Small delay to avoid rate limiting
    sleep 0.5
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
test_endpoint "/api/hr/employees?page=1&limit=10" "GET" "Get employees with pagination"
test_endpoint "/api/hr/employees/1" "GET" "Get employee by ID"
test_endpoint "/api/hr/employees" "POST" "Create employee"
test_endpoint "/api/hr/employees/1/assign-role" "POST" "Assign role to employee"
test_endpoint "/api/hr/employees/1/status" "PATCH" "Update employee status"

echo ""
echo "=== HR STORES ENDPOINTS ==="
test_endpoint "/api/hr/stores" "GET" "Get all stores"
test_endpoint "/api/hr/stores/1" "GET" "Get store by ID"
test_endpoint "/api/hr/stores" "POST" "Create store"

echo ""
echo "=== HR ONBOARDING ENDPOINTS ==="
test_endpoint "/api/hr/onboarding/draft/1" "GET" "Get onboarding draft"
test_endpoint "/api/hr/onboarding/personal-details" "POST" "Step 1: Personal details"
test_endpoint "/api/hr/onboarding/work-details" "POST" "Step 2: Work details"
test_endpoint "/api/hr/onboarding/statutory-info" "POST" "Step 3: Statutory info"
test_endpoint "/api/hr/onboarding/documents" "POST" "Step 4: Upload documents"
test_endpoint "/api/hr/onboarding/complete/1" "POST" "Complete onboarding"

echo ""
echo "=== HR LEAVE ENDPOINTS ==="
test_endpoint "/api/hr/leave/requests" "GET" "Get all leave requests"
test_endpoint "/api/hr/leave/requests" "POST" "Create leave request"
test_endpoint "/api/hr/leave/balance" "GET" "Get leave balance"
test_endpoint "/api/hr/leave/balance/1" "GET" "Get leave balance for employee"
test_endpoint "/api/hr/leave/policies" "GET" "Get leave policies"
test_endpoint "/api/hr/leave/requests/1/approve" "POST" "Approve leave"
test_endpoint "/api/hr/leave/requests/1/reject" "POST" "Reject leave"

echo ""
echo "=== HR PAYROLL ENDPOINTS ==="
test_endpoint "/api/hr/payroll/runs" "GET" "Get all payroll runs"
test_endpoint "/api/hr/payroll/runs" "POST" "Create payroll run"
test_endpoint "/api/hr/payroll/runs/1" "GET" "Get payroll run by ID"
test_endpoint "/api/hr/payroll/runs/1/process" "POST" "Process payroll run"
test_endpoint "/api/hr/payroll/runs/1/lock" "POST" "Lock payroll run"
test_endpoint "/api/hr/payroll/runs/1/post" "POST" "Post payroll run"
test_endpoint "/api/hr/payroll/payslips" "GET" "Get payslips"
test_endpoint "/api/hr/payroll/payslips/1" "GET" "Get payslip by ID"
test_endpoint "/api/hr/payroll/override" "POST" "Create payroll override"

echo ""
echo "=== TRANSFERS ENDPOINTS ==="
test_endpoint "/api/transfers" "GET" "Get all transfers"
test_endpoint "/api/transfers" "POST" "Create transfer"
test_endpoint "/api/transfers/1" "GET" "Get transfer by ID"
test_endpoint "/api/transfers/1/approve" "POST" "Approve transfer"
test_endpoint "/api/transfers/1/reject" "POST" "Reject transfer"
test_endpoint "/api/transfers/1/cancel" "POST" "Cancel transfer"

echo ""
echo "=== ATTENDANCE ENDPOINTS ==="
test_endpoint "/api/attendance" "GET" "Get attendance records"
test_endpoint "/api/attendance/stats" "GET" "Get attendance stats"
test_endpoint "/api/attendance/reports" "GET" "Get attendance reports"

echo ""
echo "=== HR REPORTS ENDPOINTS ==="
test_endpoint "/api/hr/reports/employee" "GET" "Employee report"
test_endpoint "/api/hr/reports/attendance" "GET" "Attendance report"
test_endpoint "/api/hr/reports/leave" "GET" "Leave report"
test_endpoint "/api/hr/reports/payroll" "GET" "Payroll report"
test_endpoint "/api/hr/reports/statutory" "GET" "Statutory report"
test_endpoint "/api/hr/reports/transfer" "GET" "Transfer report"
test_endpoint "/api/hr/reports/incentive" "GET" "Incentive report"
test_endpoint "/api/hr/reports/fnf" "GET" "F&F report"

echo ""
echo "=== HR INCENTIVE ENDPOINTS ==="
test_endpoint "/api/hr/incentive/claims" "GET" "Get incentive claims"
test_endpoint "/api/hr/incentive/claims" "POST" "Create incentive claim"
test_endpoint "/api/hr/incentive/claims/1" "GET" "Get incentive claim by ID"
test_endpoint "/api/hr/incentive/claims/1/approve" "POST" "Approve incentive claim"
test_endpoint "/api/hr/incentive/claims/1/reject" "POST" "Reject incentive claim"

echo ""
echo "=== HR F&F ENDPOINTS ==="
test_endpoint "/api/hr/fnf/cases" "GET" "Get all F&F cases"
test_endpoint "/api/hr/fnf/cases" "POST" "Initiate F&F case"
test_endpoint "/api/hr/fnf/cases/1" "GET" "Get F&F case by ID"
test_endpoint "/api/hr/fnf/cases/1/approve" "POST" "Approve F&F case"
test_endpoint "/api/hr/fnf/cases/1/payout" "POST" "Process F&F payout"

echo ""
echo "=== HR STATUTORY ENDPOINTS ==="
test_endpoint "/api/hr/statutory/exports" "GET" "Get all statutory exports"
test_endpoint "/api/hr/statutory/pf" "POST" "Export PF data"
test_endpoint "/api/hr/statutory/esi" "POST" "Export ESI data"
test_endpoint "/api/hr/statutory/tds" "POST" "Export TDS data"
test_endpoint "/api/hr/statutory/lwf" "POST" "Export LWF data"
test_endpoint "/api/hr/statutory/validate" "POST" "Validate statutory data"

echo ""
echo "=== HR AUDIT ENDPOINTS ==="
test_endpoint "/api/hr/audit/logs" "GET" "Get audit logs"
test_endpoint "/api/hr/audit/verify" "GET" "Verify audit logs"

echo ""
echo "=== HR HEALTH ENDPOINTS ==="
test_endpoint "/api/hr/health" "GET" "HR service health"
test_endpoint "/api/hr/status" "GET" "HR service status"
test_endpoint "/api/hr" "GET" "HR service info"

echo ""
echo "=== SHELL DASHBOARD ENDPOINTS ==="
test_endpoint "/api/dashboard/stats" "GET" "Shell dashboard stats"
test_endpoint "/api/dashboard/recent-activities" "GET" "Shell recent activities"
test_endpoint "/api/dashboard/top-performers" "GET" "Shell top performers"
test_endpoint "/api/dashboard/top-sales" "GET" "Shell top sales"

echo ""
echo "=== HRMS DASHBOARD ENDPOINTS ==="
test_endpoint "/api/hr/dashboard/stats" "GET" "HRMS dashboard stats"
test_endpoint "/api/hr/dashboard/recent-activities" "GET" "HRMS recent activities"
test_endpoint "/api/hr/dashboard/departments" "GET" "HRMS departments"

echo ""
echo "=========================================="
echo "TEST SUMMARY"
echo "=========================================="
echo "Total Endpoints Tested: $TOTAL"
echo "✅ Success (200/201): $SUCCESS"
echo "🔒 Auth Required (401): $AUTH_REQUIRED"
echo "❌ Not Found (404): $NOT_FOUND"
echo "⚠️  Service Unavailable (503): $SERVICE_UNAVAILABLE"
echo "⚠️  Rate Limited (429): $RATE_LIMITED"
echo "❌ Failed/Error: $FAILED"
echo "=========================================="
echo ""
echo "📊 Success Rate: $(( SUCCESS * 100 / TOTAL ))%"
echo "📊 Backend Implementation Rate: $(( (SUCCESS + AUTH_REQUIRED) * 100 / TOTAL ))%"
echo "=========================================="


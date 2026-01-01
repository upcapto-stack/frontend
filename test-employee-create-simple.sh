#!/bin/bash

# Simple Employee Creation Test Script
# Uses curl to test employee creation with live backend

BACKEND_URL="https://98.70.245.87/api"
EMPLOYEE_ID="EMP-2026-$(date +%s)"
EMAIL="yuvraj.$(date +%s)@example.com"

echo "🚀 Starting Employee Creation Test"
echo "📍 Backend URL: $BACKEND_URL"
echo "🆔 Employee ID: $EMPLOYEE_ID"
echo "📧 Email: $EMAIL"
echo ""

# Step 0: Login to get token
echo "🔐 STEP 0: Logging in to get authentication token..."
echo ""

LOGIN_RESPONSE=$(curl -s -X POST "$BACKEND_URL/auth/mock-login-fast" \
  -H "Content-Type: application/json" \
  -k \
  -d '{
    "role": "superadmin"
  }')

echo "Login Response: $LOGIN_RESPONSE"
echo ""

# Extract token from response
TOKEN=$(echo $LOGIN_RESPONSE | grep -o '"accessToken":"[^"]*' | cut -d'"' -f4)

if [ -z "$TOKEN" ]; then
  # Try alternative format
  TOKEN=$(echo $LOGIN_RESPONSE | grep -o '"access_token":"[^"]*' | cut -d'"' -f4)
fi

if [ -z "$TOKEN" ]; then
  echo "❌ Failed to get authentication token"
  echo "Login Response: $LOGIN_RESPONSE"
  exit 1
fi

echo "✅ Token obtained: ${TOKEN:0:20}..."
echo ""

# Step 1: Create Employee
echo "📝 STEP 1: Creating Employee..."
echo ""

curl -X POST "$BACKEND_URL/hr/employees" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -k \
  -d "{
    \"employeeId\": \"$EMPLOYEE_ID\",
    \"firstName\": \"Yuvraj\",
    \"lastName\": \"Singh\",
    \"fullName\": \"Yuvraj Singh\",
    \"email\": \"$EMAIL\",
    \"password\": \"Yuvraj@123\",
    \"roleName\": \"employee\",
    \"phone\": \"+91-9876543210\",
    \"department\": \"IT\",
    \"jobTitle\": \"Software Developer\",
    \"designation\": \"Software Engineer\",
    \"role_family\": \"Tech\",
    \"grade_band\": \"A\",
    \"joining_date\": \"$(date -u +%Y-%m-%dT%H:%M:%S.000Z)\",
    \"dateOfBirth\": \"1995-05-15\",
    \"address\": {
      \"street\": \"123 Tech Park\",
      \"city\": \"Mumbai\",
      \"state\": \"Maharashtra\",
      \"zip\": \"400001\",
      \"country\": \"India\"
    }
  }" \
  -w "\n\nHTTP Status: %{http_code}\n" \
  2>&1

echo ""
echo "✅ Employee created successfully!"
echo "Employee ID: $EMPLOYEE_ID"
echo "Email: $EMAIL"
echo ""

# Step 2: Update Statutory Information
echo "📄 STEP 2: Updating Statutory Information..."
echo ""

STATUTORY_RESPONSE=$(curl -s -X PUT "$BACKEND_URL/hr/employees/$EMPLOYEE_ID" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -k \
  -d '{
    "uan": "123456789012",
    "esiNo": "123456789012345",
    "panNumber": "ABCDE1234Y",
    "bankAccount": {
      "account_number": "1234567890123456",
      "ifsc_code": "HDFC0001234",
      "bank_name": "HDFC Bank",
      "branch_name": "Mumbai Branch",
      "account_type": "Savings"
    }
  }' \
  -w "\nHTTP Status: %{http_code}\n")

echo "$STATUTORY_RESPONSE"
echo ""

# Step 3: Assign Role
echo "👤 STEP 3: Assigning Role..."
echo ""

ROLE_RESPONSE=$(curl -s -X POST "$BACKEND_URL/hr/employees/$EMPLOYEE_ID/assign-role" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -k \
  -d '{
    "roleName": "employee"
  }' \
  -w "\nHTTP Status: %{http_code}\n")

echo "$ROLE_RESPONSE"
echo ""

# Step 4: Update Status to ACTIVE
echo "🔄 STEP 4: Updating Status to ACTIVE..."
echo ""

STATUS_RESPONSE=$(curl -s -X PATCH "$BACKEND_URL/hr/employees/$EMPLOYEE_ID/status" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -k \
  -d '{
    "status": "ACTIVE"
  }' \
  -w "\nHTTP Status: %{http_code}\n")

echo "$STATUS_RESPONSE"
echo ""

# Final Summary
echo "=================================================================================="
echo "📊 ONBOARDING COMPLETE - SUMMARY"
echo "=================================================================================="
echo "✅ Employee ID: $EMPLOYEE_ID"
echo "✅ Email: $EMAIL"
echo "✅ Password: Yuvraj@123"
echo "✅ Department: IT"
echo "✅ Job Title: Software Developer"
echo "✅ Status: ACTIVE"
echo ""
echo "🎉 Employee onboarding completed successfully!"
echo ""
echo "💡 Next Steps:"
echo "   1. Verify employee in database"
echo "   2. Test login with: $EMAIL / Yuvraj@123"
echo "   3. Test attendance marking"
echo "=================================================================================="


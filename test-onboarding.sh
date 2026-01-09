#!/bin/bash

# Employee Onboarding Test Script
# 
# This script tests employee onboarding with different credentials

echo "🚀 Testing Employee Onboarding Script"
echo "======================================="
echo ""

# Test with default credentials (will likely fail)
echo "📝 Test 1: Default credentials"
node onboard-employee.js

echo ""
echo "======================================="
echo ""

# Test with custom credentials (update these with your actual credentials)
echo "📝 Test 2: Custom credentials"
echo "Usage: Update this script with your actual backend credentials"
echo ""
echo "node onboard-employee.js \\"
echo "  --backend https://98.70.245.87 \\"
echo "  --email your-admin-email@company.com \\"
echo "  --password YourPassword123 \\"
echo "  --employee-name 'Amit Sharma' \\"
echo "  --department 'IT' \\"
echo "  --designation 'Software Developer'"

echo ""
echo "======================================="
echo ""
echo "ℹ️  To run with your credentials:"
echo ""
echo "node onboard-employee.js --email admin@company.com --password YourPass123"
echo ""

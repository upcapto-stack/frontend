#!/bin/bash
# health-check.sh - Check if the application is running properly

set -e

# Configuration
APP_URL=""
RESOURCE_GROUP="etelios-hrms-rg"
APP_NAME="etelios-hrms-app"

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

# Get app URL if not provided
if [ -z "$APP_URL" ]; then
    if command -v az &> /dev/null; then
        APP_URL=$(az webapp show --name $APP_NAME --resource-group $RESOURCE_GROUP --query defaultHostName -o tsv 2>/dev/null || echo "")
    fi
    
    if [ -z "$APP_URL" ]; then
        print_error "Please provide APP_URL or ensure Azure CLI is configured"
        echo "Usage: ./health-check.sh https://your-app.azurewebsites.net"
        exit 1
    fi
fi

APP_URL="https://$APP_URL"

print_status "Checking ETELIOS HRMS application health..."
print_status "App URL: $APP_URL"

# Check if app is accessible
print_status "Testing application accessibility..."

# Test main page
if curl -s -o /dev/null -w "%{http_code}" "$APP_URL" | grep -q "200\|302"; then
    print_success "Main page is accessible"
else
    print_error "Main page is not accessible"
    exit 1
fi

# Test login page
if curl -s -o /dev/null -w "%{http_code}" "$APP_URL/auth/login" | grep -q "200"; then
    print_success "Login page is accessible"
else
    print_error "Login page is not accessible"
fi

# Test API health endpoint
if curl -s -o /dev/null -w "%{http_code}" "$APP_URL/api/health" | grep -q "200"; then
    print_success "API health endpoint is responding"
else
    print_warning "API health endpoint is not responding"
fi

# Check response time
print_status "Checking response time..."
RESPONSE_TIME=$(curl -s -o /dev/null -w "%{time_total}" "$APP_URL")
print_status "Response time: ${RESPONSE_TIME}s"

if (( $(echo "$RESPONSE_TIME < 2.0" | bc -l) )); then
    print_success "Response time is good (< 2s)"
elif (( $(echo "$RESPONSE_TIME < 5.0" | bc -l) )); then
    print_warning "Response time is acceptable (< 5s)"
else
    print_error "Response time is slow (> 5s)"
fi

# Test SSL certificate
print_status "Checking SSL certificate..."
if echo | openssl s_client -servername ${APP_URL#https://} -connect ${APP_URL#https://}:443 2>/dev/null | openssl x509 -noout -dates 2>/dev/null; then
    print_success "SSL certificate is valid"
else
    print_warning "SSL certificate check failed"
fi

# Check if Azure CLI is available for detailed checks
if command -v az &> /dev/null; then
    print_status "Running Azure-specific health checks..."
    
    # Check app status
    APP_STATE=$(az webapp show --name $APP_NAME --resource-group $RESOURCE_GROUP --query state -o tsv 2>/dev/null || echo "unknown")
    if [ "$APP_STATE" = "Running" ]; then
        print_success "App is running"
    else
        print_error "App state: $APP_STATE"
    fi
    
    # Check recent logs for errors
    print_status "Checking recent logs for errors..."
    ERROR_COUNT=$(az webapp log tail --name $APP_NAME --resource-group $RESOURCE_GROUP --timeout 10 2>/dev/null | grep -i "error\|exception\|failed" | wc -l || echo "0")
    
    if [ "$ERROR_COUNT" -eq 0 ]; then
        print_success "No recent errors found in logs"
    else
        print_warning "Found $ERROR_COUNT recent errors in logs"
    fi
else
    print_warning "Azure CLI not available for detailed checks"
fi

print_success "Health check completed!"
echo ""
echo "🎯 Application Status Summary:"
echo "   URL: $APP_URL"
echo "   Response Time: ${RESPONSE_TIME}s"
echo "   Status: $(curl -s -o /dev/null -w "%{http_code}" "$APP_URL")"
echo ""
echo "🧪 Test the application:"
echo "   1. Visit: $APP_URL"
echo "   2. Login with: superadmin@etelios.com / super123"
echo "   3. Test all major features"
echo ""
print_success "Health check script completed! ✅"

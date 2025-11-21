#!/bin/bash

HRMS_BASE="https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net"
SHELL_BASE="https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net"

echo "=== COMPREHENSIVE ENDPOINT TESTING ==="
echo ""
echo "📋 HRMS MFE Endpoints:"
echo ""

# HRMS Endpoints
endpoints=(
  "/api/employees?limit=5"
  "/api/hr/departments"
  "/api/attendance?limit=5"
  "/api/time-tracking?limit=5"
  "/api/time-tracking/stats"
  "/api/letters"
  "/api/benefits"
  "/api/payroll/stats"
  "/api/training/programs"
  "/api/compliance/policies"
  "/api/roster?limit=5"
  "/api/transfers"
  "/api/health"
  "/api/hrms/dashboard/stats"
  "/api/attendance/stats"
  "/api/attendance/leave"
  "/api/hr/incentive/claims"
  "/api/stores"
)

working=0
failed=0

for endpoint in "${endpoints[@]}"; do
  status=$(curl -s -o /tmp/response.json -w "%{http_code}" --max-time 10 "$HRMS_BASE$endpoint" 2>/dev/null)
  if [ "$status" -ge 200 ] && [ "$status" -lt 300 ]; then
    echo "✅ $endpoint - Status: $status"
    working=$((working + 1))
  elif [ "$status" -eq 503 ]; then
    echo "⚠️  $endpoint - Status: $status (Backend unavailable)"
    failed=$((failed + 1))
  else
    echo "❌ $endpoint - Status: $status"
    failed=$((failed + 1))
  fi
  sleep 0.5
done

echo ""
echo "📋 Shell MFE Endpoints:"
echo ""

# Shell Endpoints
shell_endpoints=(
  "/api/dashboard/stats"
  "/api/dashboard/recent-activities"
  "/api/dashboard/top-performers"
  "/api/dashboard/top-sales"
  "/api/dashboard/admin"
  "/api/dashboard/employee"
  "/api/dashboard/manager"
  "/api/dashboard/hr"
  "/api/dashboard/hr-head"
  "/api/dashboard/hr-manager"
  "/api/dashboard/hr-staff"
  "/api/dashboard/finance"
  "/api/dashboard/finance-head"
  "/api/dashboard/finance-manager"
  "/api/dashboard/finance-staff"
  "/api/dashboard/sales-manager"
  "/api/dashboard/sales-staff"
  "/api/dashboard/store-manager"
  "/api/dashboard/store-staff"
  "/api/dashboard/inventory-head"
  "/api/dashboard/superadmin"
  "/api/dashboard/executive"
  "/api/health"
  "/api/analytics"
  "/api/audit"
  "/api/reports"
  "/api/admin/users"
  "/api/admin/companies"
  "/api/admin/permissions"
  "/api/admin/activities"
  "/api/admin/analytics"
  "/api/admin/audit"
  "/api/admin/backup"
  "/api/admin/modules"
  "/api/admin/settings"
  "/api/auth/activity"
  "/api/auth/roles"
  "/api/auth/users"
  "/api/auth/security"
  "/api/user/permissions"
  "/api/attendance"
)

shell_working=0
shell_failed=0

for endpoint in "${shell_endpoints[@]}"; do
  status=$(curl -s -o /tmp/response.json -w "%{http_code}" --max-time 10 "$SHELL_BASE$endpoint" 2>/dev/null)
  if [ "$status" -ge 200 ] && [ "$status" -lt 300 ]; then
    echo "✅ $endpoint - Status: $status"
    shell_working=$((shell_working + 1))
  elif [ "$status" -eq 503 ]; then
    echo "⚠️  $endpoint - Status: $status (Backend unavailable)"
    shell_failed=$((shell_failed + 1))
  else
    echo "❌ $endpoint - Status: $status"
    shell_failed=$((shell_failed + 1))
  fi
  sleep 0.5
done

echo ""
echo "=== SUMMARY ==="
echo "HRMS MFE: ✅ $working working, ❌ $failed failed/503"
echo "Shell MFE: ✅ $shell_working working, ❌ $shell_failed failed/503"
echo "Total: ✅ $((working + shell_working)) working, ❌ $((failed + shell_failed)) failed/503"


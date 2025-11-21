#!/bin/bash

HRMS_BASE="https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net"
SHELL_BASE="https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net"

echo "=== CHECKING ACTUAL RESPONSES ==="
echo ""

echo "1. HRMS - /api/employees (limit=2):"
curl -s "$HRMS_BASE/api/employees?limit=2" | jq '.' 2>/dev/null | head -30 || curl -s "$HRMS_BASE/api/employees?limit=2" | head -50
echo ""
echo "---"
echo ""

echo "2. HRMS - /api/hr/departments:"
curl -s "$HRMS_BASE/api/hr/departments" | jq '.' 2>/dev/null | head -30 || curl -s "$HRMS_BASE/api/hr/departments" | head -50
echo ""
echo "---"
echo ""

echo "3. HRMS - /api/attendance/stats:"
curl -s "$HRMS_BASE/api/attendance/stats" | jq '.' 2>/dev/null | head -30 || curl -s "$HRMS_BASE/api/attendance/stats" | head -50
echo ""
echo "---"
echo ""

echo "4. Shell - /api/dashboard/stats:"
curl -s "$SHELL_BASE/api/dashboard/stats" | jq '.' 2>/dev/null | head -30 || curl -s "$SHELL_BASE/api/dashboard/stats" | head -50
echo ""
echo "---"
echo ""

echo "5. Shell - /api/dashboard/recent-activities:"
curl -s "$SHELL_BASE/api/dashboard/recent-activities" | jq '.' 2>/dev/null | head -30 || curl -s "$SHELL_BASE/api/dashboard/recent-activities" | head -50
echo ""
echo "---"
echo ""

echo "6. HRMS - /api/letters (503 check):"
curl -s "$HRMS_BASE/api/letters" | jq '.' 2>/dev/null | head -20 || curl -s "$HRMS_BASE/api/letters" | head -30
echo ""


#!/bin/bash
cd /Users/yuvrajsingh/Documents/hrms-frontend

# Kill existing
pkill -9 -f "next dev" 2>/dev/null
pkill -9 -f "turbo" 2>/dev/null
sleep 2

# Start each MFE
(cd packages/shell && npx next dev -p 3000) &
(cd packages/crm-mfe && npx next dev -p 3001) &
(cd packages/hrms-mfe && npx next dev -p 3002) &
(cd packages/inventory-mfe && npx next dev -p 3003) &
(cd packages/financial-mfe && npx next dev -p 3004) &
(cd packages/sales-mfe && npx next dev -p 3005) &
(cd packages/admin-mfe && npx next dev -p 3006) &

echo "All 7 servers starting... (Shell: 3000, CRM: 3001, HRMS: 3002, Inventory: 3003, Financial: 3004, Sales: 3005, Admin: 3006)"
echo "Press Ctrl+C to stop all"
wait

#!/bin/bash
# Batch fix remaining files

files=(
  "packages/hrms-mfe/app/api/attendance/bulk/route.ts"
  "packages/hrms-mfe/app/api/attendance/check-out/route.ts"
  "packages/hrms-mfe/app/api/attendance/leave/approve/route.ts"
  "packages/hrms-mfe/app/api/attendance/leave/route.ts"
  "packages/hrms-mfe/app/api/attendance/reports/route.ts"
  "packages/hrms-mfe/app/api/training/progress/route.ts"
  "packages/hrms-mfe/app/api/stores/route.ts"
  "packages/hrms-mfe/app/api/hr/stores/route.ts"
  "packages/hrms-mfe/app/api/hr/recruitment/jobs/route.ts"
  "packages/hrms-mfe/app/api/hr/workforce/route.ts"
)

echo "Will fix ${#files[@]} files..."

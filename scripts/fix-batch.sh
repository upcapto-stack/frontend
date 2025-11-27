#!/bin/bash
# Batch fix script - will fix files one by one

files=(
  "packages/hrms-mfe/app/api/attendance/leave/approve/route.ts"
  "packages/hrms-mfe/app/api/attendance/leave/route.ts"
  "packages/hrms-mfe/app/api/attendance/reports/route.ts"
  "packages/hrms-mfe/app/api/training/progress/route.ts"
  "packages/hrms-mfe/app/api/stores/route.ts"
  "packages/hrms-mfe/app/api/transfers/route.ts"
  "packages/hrms-mfe/app/api/compliance/assignments/route.ts"
  "packages/hrms-mfe/app/api/compliance/policies/route.ts"
  "packages/hrms-mfe/app/api/hr/recruitment/jobs/route.ts"
  "packages/hrms-mfe/app/api/hr/workforce/route.ts"
)

echo "Will process ${#files[@]} files..."

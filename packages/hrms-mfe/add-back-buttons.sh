#!/bin/bash

# Script to add back buttons to HRMS pages
# This will update all page.tsx files that don't have back buttons

FILES=(
  "app/hr/benefits/page.tsx"
  "app/hr/training/page.tsx"
  "app/hr/performance/page.tsx"
  "app/hr/recruitment/page.tsx"
  "app/hr/stores/page.tsx"
  "app/hr/transfers/page.tsx"
  "app/hr/compliance/page.tsx"
  "app/hr/documents/page.tsx"
  "app/hr/assets/page.tsx"
  "app/hr/onboarding/page.tsx"
  "app/hr/reports/page.tsx"
)

echo "Adding back buttons to HRMS pages..."

for file in "${FILES[@]}"; do
  if [ -f "$file" ]; then
    echo "Processing: $file"
  fi
done







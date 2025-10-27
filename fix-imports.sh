#!/bin/bash

# Find all files with uppercase component imports and fix them
find src -name "*.tsx" -o -name "*.ts" | while read file; do
  # Fix Card imports
  sed -i '' 's|@/components/ui/Card|@/components/ui/card|g' "$file"
  # Fix Input imports
  sed -i '' 's|@/components/ui/Input|@/components/ui/input|g' "$file"
  # Fix Button imports
  sed -i '' 's|@/components/ui/Button|@/components/ui/button|g' "$file"
  # Fix Select imports
  sed -i '' 's|@/components/ui/Select|@/components/ui/select|g' "$file"
  # Fix Label imports
  sed -i '' 's|@/components/ui/Label|@/components/ui/label|g' "$file"
  # Fix Checkbox imports
  sed -i '' 's|@/components/ui/Checkbox|@/components/ui/checkbox|g' "$file"
  # Fix Badge imports
  sed -i '' 's|@/components/ui/Badge|@/components/ui/badge|g' "$file"
  # Fix Dialog imports
  sed -i '' 's|@/components/ui/Dialog|@/components/ui/dialog|g' "$file"
  # Fix Textarea imports
  sed -i '' 's|@/components/ui/Textarea|@/components/ui/textarea|g' "$file"
  # Fix Switch imports
  sed -i '' 's|@/components/ui/Switch|@/components/ui/switch|g' "$file"
  # Fix Tabs imports
  sed -i '' 's|@/components/ui/Tabs|@/components/ui/tabs|g' "$file"
  # Fix Table imports
  sed -i '' 's|@/components/ui/Table|@/components/ui/table|g' "$file"
  # Fix DataTable imports
  sed -i '' 's|@/components/ui/DataTable|@/components/ui/data-table|g' "$file"
done

echo "Fixed all uppercase component imports"


#!/bin/bash
# Script to fix 404/503 error handling in all API route files

echo "🔧 Fixing API error handling in all route files..."

# Find all route.ts files that need fixing
find packages -name "route.ts" -path "*/api/*" -type f | while read file; do
  # Skip if already has proper 404 handling
  if grep -q "if (response.status === 404)" "$file"; then
    continue
  fi
  
  # Check if file has response.ok pattern
  if grep -q "if (response.ok)" "$file"; then
    echo "📝 Processing: $file"
    
    # This will be handled by Node.js script for better pattern matching
  fi
done

echo "✅ Done checking files"


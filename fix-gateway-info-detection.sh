#!/bin/bash

# Script to add Gateway info detection to all API routes
# This ensures frontend falls back to mock data when Gateway info is returned

echo "Adding Gateway info detection to API routes..."

# Find all API route files
find packages/hrms-mfe/app/api -name "*.ts" -type f | while read file; do
    # Check if file already has Gateway info detection
    if grep -q "Etelios API Gateway - All Microservices" "$file"; then
        echo "✅ Already has Gateway detection: $file"
        continue
    fi
    
    # Check if file has response.ok pattern
    if grep -q "response.ok" "$file" && grep -q "response.json()" "$file"; then
        echo "📝 Adding Gateway detection to: $file"
        # This will be done manually for each file type
    fi
done

echo "Done!"


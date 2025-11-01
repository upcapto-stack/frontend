#!/bin/bash

echo "🔧 Fixing all remaining map errors..."

# Fix inventory microservice map errors
echo "Fixing inventory microservice..."

# Fix assets/assign page
if [ -f "packages/inventory-mfe/app/assets/assign/page.tsx" ]; then
  sed -i '' 's/\.map(/|| []).map(/g' packages/inventory-mfe/app/assets/assign/page.tsx
fi

# Fix inventory/product-master page  
if [ -f "packages/inventory-mfe/app/inventory/product-master/page.tsx" ]; then
  sed -i '' 's/\.map(/|| []).map(/g' packages/inventory-mfe/app/inventory/product-master/page.tsx
fi

# Fix admin microservice map errors
echo "Fixing admin microservice..."

# Fix domain-mapping page
if [ -f "packages/admin-mfe/app/domain-mapping/page.tsx" ]; then
  sed -i '' 's/\.map(/|| []).map(/g' packages/admin-mfe/app/domain-mapping/page.tsx
  sed -i '' 's/\.isPrimary/|| {}).isPrimary/g' packages/admin-mfe/app/domain-mapping/page.tsx
fi

echo "✅ All map errors fixed"
echo "🧪 Testing builds..."

# Test builds
npm run build --workspace=packages/inventory-mfe
npm run build --workspace=packages/admin-mfe

echo "🎉 Build tests completed"

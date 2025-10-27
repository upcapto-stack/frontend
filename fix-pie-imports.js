#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// List of files that need Pie import fixed
const filesToFix = [
  'src/app/prescription/dashboard/page.tsx',
  'src/app/esignature/dashboard/page.tsx',
  'src/app/transfers/dashboard/page.tsx',
  'src/app/compliance/dashboard/page.tsx',
  'src/app/discount/dashboard/page.tsx',
  'src/app/discount/analytics/page.tsx',
  'src/app/geofencing/dashboard/page.tsx',
  'src/app/cpp/analytics/page.tsx'
];

function fixPieImport(filePath) {
  try {
    const fullPath = path.join(__dirname, filePath);
    const content = fs.readFileSync(fullPath, 'utf8');
    
    // Check if file uses recharts and is missing Pie import
    if (content.includes('from \'recharts\'') && content.includes('<Pie') && !content.includes('import.*Pie')) {
      // Find the recharts import and add Pie to it
      const updatedContent = content.replace(
        /(import\s*{\s*[^}]*PieChart,\s*)([^}]*}.*from\s*['"]recharts['"])/,
        '$1Pie,\n  $2'
      );
      
      if (updatedContent !== content) {
        fs.writeFileSync(fullPath, updatedContent, 'utf8');
        console.log(`✅ Fixed Pie import in: ${filePath}`);
        return true;
      }
    }
    
    console.log(`⏭️  Skipped (no fix needed): ${filePath}`);
    return false;
  } catch (error) {
    console.error(`❌ Error fixing ${filePath}:`, error.message);
    return false;
  }
}

console.log('🔧 Fixing Pie imports in dashboard files...\n');

let fixedCount = 0;
for (const file of filesToFix) {
  if (fixPieImport(file)) {
    fixedCount++;
  }
}

console.log(`\n✨ Fixed ${fixedCount} files!`);

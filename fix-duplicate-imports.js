const fs = require('fs');
const path = require('path');

// Function to find and fix duplicate imports in a file
function fixDuplicateImports(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let hasChanges = false;
    
    // Find all import statements from lucide-react
    const importRegex = /import\s*{\s*([^}]+)\s*}\s*from\s*['"]lucide-react['"]/g;
    let match;
    
    while ((match = importRegex.exec(content)) !== null) {
      const importStatement = match[0];
      const imports = match[1];
      
      // Split imports and clean them
      const importList = imports.split(',').map(imp => imp.trim());
      
      // Remove duplicates while preserving order
      const uniqueImports = [...new Set(importList)];
      
      // If there were duplicates, replace the import
      if (uniqueImports.length !== importList.length) {
        const newImportStatement = `import { ${uniqueImports.join(', ')} } from 'lucide-react'`;
        content = content.replace(importStatement, newImportStatement);
        hasChanges = true;
        console.log(`✅ Fixed duplicates in ${filePath}`);
        console.log(`   Before: ${importStatement}`);
        console.log(`   After:  ${newImportStatement}`);
      }
    }
    
    // Write back if changes were made
    if (hasChanges) {
      fs.writeFileSync(filePath, content);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error(`❌ Error processing ${filePath}:`, error.message);
    return false;
  }
}

// Function to recursively find all .tsx files
function findTsxFiles(dir) {
  const files = [];
  
  function traverse(currentDir) {
    const items = fs.readdirSync(currentDir);
    
    for (const item of items) {
      const fullPath = path.join(currentDir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        traverse(fullPath);
      } else if (item.endsWith('.tsx') && !item.includes('.backup')) {
        files.push(fullPath);
      }
    }
  }
  
  traverse(dir);
  return files;
}

// Main execution
console.log('🔍 Searching for duplicate imports...\n');

const srcDir = 'src/app';
const tsxFiles = findTsxFiles(srcDir);

console.log(`📁 Found ${tsxFiles.length} .tsx files to check\n`);

let fixedCount = 0;
let errorCount = 0;

for (const file of tsxFiles) {
  try {
    if (fixDuplicateImports(file)) {
      fixedCount++;
    }
  } catch (error) {
    console.error(`❌ Error processing ${file}:`, error.message);
    errorCount++;
  }
}

console.log(`\n🎉 Duplicate import fix completed!`);
console.log(`✅ Files fixed: ${fixedCount}`);
console.log(`❌ Errors: ${errorCount}`);
console.log(`📊 Total files processed: ${tsxFiles.length}`);

if (fixedCount > 0) {
  console.log(`\n🚀 All duplicate imports have been fixed!`);
  console.log(`💡 You can now run 'npm run dev' to start the application.`);
}











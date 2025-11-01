const fs = require('fs');
const path = require('path');

// Function to fix missing Plus imports in a file
function fixPlusImports(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let hasChanges = false;
    
    // Check if file uses Plus icon but doesn't import it
    if (content.includes('<Plus') && !content.includes('Plus')) {
      // Find the lucide-react import line
      const importRegex = /import\s*{\s*([^}]+)\s*}\s*from\s*['"]lucide-react['"]/;
      const match = content.match(importRegex);
      
      if (match) {
        const existingImports = match[1].split(',').map(imp => imp.trim());
        if (!existingImports.includes('Plus')) {
          existingImports.push('Plus');
          const newImport = `import { ${existingImports.join(', ')} } from 'lucide-react'`;
          content = content.replace(importRegex, newImport);
          hasChanges = true;
          console.log(`✅ Added Plus import to ${filePath}`);
        }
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
console.log('🔍 Fixing missing Plus imports...\n');

const srcDir = 'src/app';
const tsxFiles = findTsxFiles(srcDir);

console.log(`📁 Found ${tsxFiles.length} .tsx files to check\n`);

let fixedCount = 0;
let errorCount = 0;

for (const file of tsxFiles) {
  try {
    if (fixPlusImports(file)) {
      fixedCount++;
    }
  } catch (error) {
    console.error(`❌ Error processing ${file}:`, error.message);
    errorCount++;
  }
}

console.log(`\n🎉 Plus import fix completed!`);
console.log(`✅ Files fixed: ${fixedCount}`);
console.log(`❌ Errors: ${errorCount}`);
console.log(`📊 Total files processed: ${tsxFiles.length}`);

if (fixedCount > 0) {
  console.log(`\n🚀 All missing Plus imports have been fixed!`);
  console.log(`💡 You can now run 'npm run dev' to start the application.`);
}











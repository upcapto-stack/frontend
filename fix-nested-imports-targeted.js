const fs = require('fs');
const path = require('path');

// Function to fix nested import statements
function fixNestedImports(content) {
  // Fix patterns like:
  // import {
  // import {
  //   Icon1, Icon2, Icon3
  // } from 'lucide-react'
  
  // This regex finds lines that start with "import {" and are followed by another "import {"
  const nestedImportPattern = /^(\s*)import\s*\{\s*\n(\s*)import\s*\{/gm;
  
  let fixed = content.replace(nestedImportPattern, (match, indent1, indent2) => {
    return `${indent1}import {`;
  });
  
  // Fix patterns where we have multiple consecutive import statements that should be merged
  // Look for patterns like:
  // import {
  //   Icon1, Icon2
  // } from 'lucide-react'
  // import {
  //   Icon3, Icon4
  // } from 'lucide-react'
  
  const consecutiveImportPattern = /(\s*import\s*\{[^}]*\}\s*from\s*['"][^'"]*['"];?\s*\n)(\s*import\s*\{[^}]*\}\s*from\s*['"][^'"]*['"];?)/g;
  
  fixed = fixed.replace(consecutiveImportPattern, (match, firstImport, secondImport) => {
    // Extract the source from both imports
    const firstSource = firstImport.match(/from\s*['"]([^'"]*)['"]/);
    const secondSource = secondImport.match(/from\s*['"]([^'"]*)['"]/);
    
    if (firstSource && secondSource && firstSource[1] === secondSource[1]) {
      // Extract icons from both imports
      const firstIcons = firstImport.match(/\{([^}]*)\}/);
      const secondIcons = secondImport.match(/\{([^}]*)\}/);
      
      if (firstIcons && secondIcons) {
        const allIcons = `${firstIcons[1]}, ${secondIcons[1]}`;
        return `${firstImport.replace(/\{[^}]*\}/, `{${allIcons}}`)}`;
      }
    }
    
    return match;
  });
  
  return fixed;
}

// Function to process a single file
function processFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const fixed = fixNestedImports(content);
    
    if (content !== fixed) {
      fs.writeFileSync(filePath, fixed);
      console.log(`Fixed nested imports in: ${filePath}`);
      return true;
    }
    return false;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    return false;
  }
}

// Function to find all TypeScript/JavaScript files
function findFiles(dir) {
  const files = [];
  const items = fs.readdirSync(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules') {
      files.push(...findFiles(fullPath));
    } else if (item.endsWith('.ts') || item.endsWith('.tsx') || item.endsWith('.js') || item.endsWith('.jsx')) {
      files.push(fullPath);
    }
  }
  
  return files;
}

// Main execution
const srcDir = path.join(__dirname, 'src');
const files = findFiles(srcDir);

console.log(`Found ${files.length} files to process...`);

let fixedCount = 0;
for (const file of files) {
  if (processFile(file)) {
    fixedCount++;
  }
}

console.log(`\nFixed nested imports in ${fixedCount} files.`);
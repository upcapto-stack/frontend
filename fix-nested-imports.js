const fs = require('fs');
const path = require('path');

// Function to fix nested import statements
function fixNestedImports(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    let newContent = content;
    
    // Fix nested import statements
    // Pattern: import {\n    import {\n      Icon1,\n      Icon2\n    } from 'source'
    const nestedImportPattern = /import\s*\{\s*\n\s*import\s*\{\s*\n\s*([^}]+)\s*\n\s*\}\s*from\s*['"]([^'"]+)['"]/g;
    
    newContent = newContent.replace(nestedImportPattern, (match, imports, source) => {
      const cleanImports = imports.split(',').map(imp => imp.trim()).join(', ');
      return `import {\n  ${cleanImports}\n} from '${source}'`;
    });
    
    // Fix triple nested imports
    const tripleNestedPattern = /import\s*\{\s*\n\s*import\s*\{\s*\n\s*import\s*\{\s*\n\s*([^}]+)\s*\n\s*\}\s*from\s*['"]([^'"]+)['"]/g;
    
    newContent = newContent.replace(tripleNestedPattern, (match, imports, source) => {
      const cleanImports = imports.split(',').map(imp => imp.trim()).join(', ');
      return `import {\n  ${cleanImports}\n} from '${source}'`;
    });
    
    // Fix imports that have import keyword in the middle
    const middleImportPattern = /import\s*\{\s*\n\s*([^}]*?)\s*\n\s*import\s*\{\s*\n\s*([^}]+)\s*\n\s*\}\s*from\s*['"]([^'"]+)['"]/g;
    
    newContent = newContent.replace(middleImportPattern, (match, beforeImports, afterImports, source) => {
      const beforeList = beforeImports.trim() ? beforeImports.split(',').map(imp => imp.trim()).join(', ') : '';
      const afterList = afterImports.split(',').map(imp => imp.trim()).join(', ');
      const allImports = beforeList ? `${beforeList}, ${afterList}` : afterList;
      return `import {\n  ${allImports}\n} from '${source}'`;
    });
    
    if (newContent !== content) {
      fs.writeFileSync(filePath, newContent, 'utf8');
      console.log(`Fixed nested imports in: ${filePath}`);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    return false;
  }
}

// Function to recursively find all TypeScript/JavaScript files
function findTsFiles(dir) {
  const files = [];
  
  function traverse(currentDir) {
    const items = fs.readdirSync(currentDir);
    
    for (const item of items) {
      const fullPath = path.join(currentDir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules') {
        traverse(fullPath);
      } else if (stat.isFile() && (item.endsWith('.tsx') || item.endsWith('.ts'))) {
        files.push(fullPath);
      }
    }
  }
  
  traverse(dir);
  return files;
}

// Main execution
const srcDir = path.join(__dirname, 'src');
const files = findTsFiles(srcDir);

console.log(`Found ${files.length} TypeScript files to process...`);

let fixedCount = 0;
for (const file of files) {
  if (fixNestedImports(file)) {
    fixedCount++;
  }
}

console.log(`\nFixed nested imports in ${fixedCount} files.`);
console.log('Nested import fixing completed!');



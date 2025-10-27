const fs = require('fs');
const path = require('path');

// Function to fix broken import statements
function fixBrokenImports(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    let newContent = content;
    
    // Fix broken import statements where the opening brace is missing
    // Pattern: import\n  Icon1,\n  Icon2\n} from 'lucide-react'
    const brokenImportPattern = /import\s*\n\s*([A-Za-z][A-Za-z0-9]*\s*(?:,\s*[A-Za-z][A-Za-z0-9]*)*)\s*\n\s*\}\s*from\s*['"]([^'"]+)['"]/g;
    
    newContent = newContent.replace(brokenImportPattern, (match, imports, source) => {
      const importList = imports.split(',').map(imp => imp.trim()).join(', ');
      return `import {\n  ${importList}\n} from '${source}'`;
    });
    
    // Fix imports that are missing the opening brace
    // Pattern: import\n  Icon1,\n  Icon2\n} from 'source'
    const missingBracePattern = /import\s*\n\s*([A-Za-z][A-Za-z0-9]*\s*(?:,\s*[A-Za-z][A-Za-z0-9]*)*)\s*\n\s*\}\s*from\s*['"]([^'"]+)['"]/g;
    
    newContent = newContent.replace(missingBracePattern, (match, imports, source) => {
      const importList = imports.split(',').map(imp => imp.trim()).join(', ');
      return `import {\n  ${importList}\n} from '${source}'`;
    });
    
    // Fix imports that have missing opening brace but proper closing
    const lines = newContent.split('\n');
    const fixedLines = [];
    let i = 0;
    
    while (i < lines.length) {
      const line = lines[i];
      
      // Check if this line starts an import but is missing opening brace
      if (line.trim().startsWith('import') && !line.includes('{') && !line.includes('from')) {
        // Look for the closing brace and 'from' statement
        let importLines = [line];
        let j = i + 1;
        let foundClosing = false;
        
        while (j < lines.length && !foundClosing) {
          const nextLine = lines[j];
          if (nextLine.includes('} from')) {
            foundClosing = true;
            importLines.push(nextLine);
          } else if (nextLine.trim() && !nextLine.includes('}')) {
            importLines.push(nextLine);
          } else {
            break;
          }
          j++;
        }
        
        if (foundClosing) {
          // Reconstruct the import statement
          const importContent = importLines.join('\n');
          const fromMatch = importContent.match(/} from ['"]([^'"]+)['"]/);
          if (fromMatch) {
            const source = fromMatch[1];
            const imports = importContent.replace(/import\s*/, '').replace(/\s*} from ['"][^'"]+['"]/, '').trim();
            const importList = imports.split(',').map(imp => imp.trim()).join(', ');
            fixedLines.push(`import {\n  ${importList}\n} from '${source}'`);
            i = j;
            continue;
          }
        }
      }
      
      fixedLines.push(line);
      i++;
    }
    
    newContent = fixedLines.join('\n');
    
    if (newContent !== content) {
      fs.writeFileSync(filePath, newContent, 'utf8');
      console.log(`Fixed broken imports in: ${filePath}`);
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
  if (fixBrokenImports(file)) {
    fixedCount++;
  }
}

console.log(`\nFixed broken imports in ${fixedCount} files.`);
console.log('Import fixing completed!');



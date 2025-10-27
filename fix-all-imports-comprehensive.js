const fs = require('fs');
const path = require('path');

// Function to fix all import issues
function fixAllImports(content) {
  let fixed = content;
  
  // Fix broken import statements that are missing the opening brace
  // Pattern: import { Icon1, Icon2, import { Icon3 } from 'source'
  fixed = fixed.replace(/import\s*\{([^}]*),\s*import\s*\{([^}]*)\}\s*from\s*['"]([^'"]*)['"]/g, 
    (match, icons1, icons2, source) => {
      const allIcons = `${icons1}, ${icons2}`.replace(/,\s*,/g, ',').replace(/,\s*$/, '');
      return `import { ${allIcons} } from '${source}'`;
    }
  );
  
  // Fix nested import statements
  // Pattern: import { import { Icon } from 'source'
  fixed = fixed.replace(/import\s*\{\s*import\s*\{([^}]*)\}\s*from\s*['"]([^'"]*)['"]/g, 
    (match, icons, source) => {
      return `import { ${icons} } from '${source}'`;
    }
  );
  
  // Fix broken import statements that are missing the opening brace
  // Pattern: Icon1, Icon2, import { Icon3 } from 'source'
  fixed = fixed.replace(/([^,\n]+),\s*import\s*\{([^}]*)\}\s*from\s*['"]([^'"]*)['"]/g, 
    (match, icons1, icons2, source) => {
      const allIcons = `${icons1}, ${icons2}`.replace(/,\s*,/g, ',').replace(/,\s*$/, '');
      return `import { ${allIcons} } from '${source}'`;
    }
  );
  
  // Fix CSS import issues in layout.tsx
  fixed = fixed.replace(/import\s*\{\s*['"]([^'"]*\.css)['"]\s*\}/g, "import '$1'");
  
  // Fix any remaining nested import patterns
  fixed = fixed.replace(/import\s*\{\s*import\s*\{([^}]*)\}\s*from\s*['"]([^'"]*)['"]/g, 
    (match, icons, source) => {
      return `import { ${icons} } from '${source}'`;
    }
  );
  
  // Fix any remaining broken import patterns
  fixed = fixed.replace(/import\s*\{([^}]*),\s*import\s*\{([^}]*)\}\s*from\s*['"]([^'"]*)['"]/g, 
    (match, icons1, icons2, source) => {
      const allIcons = `${icons1}, ${icons2}`.replace(/,\s*,/g, ',').replace(/,\s*$/, '');
      return `import { ${allIcons} } from '${source}'`;
    }
  );
  
  return fixed;
}

// Function to process a single file
function processFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const fixed = fixAllImports(content);
    
    if (content !== fixed) {
      fs.writeFileSync(filePath, fixed);
      console.log(`Fixed imports in: ${filePath}`);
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

console.log(`\nFixed imports in ${fixedCount} files.`);
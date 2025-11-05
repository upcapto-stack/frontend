const fs = require('fs');
const path = require('path');

const findFiles = (dir, fileList = []) => {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      findFiles(filePath, fileList);
    } else if (file.endsWith('.tsx')) {
      fileList.push(filePath);
    }
  });
  return fileList;
};

const crmDir = path.join(__dirname, 'packages/crm-mfe/app');
const files = findFiles(crmDir);

let fixedCount = 0;

files.forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');
  const originalContent = content;
  let modified = false;

  // Extract all icon imports from lucide-react
  const importMatch = content.match(/import\s*{([^}]+)}\s*from\s*['"]lucide-react['"]/);
  if (!importMatch) return;

  const imports = importMatch[1]
    .split(',')
    .map(i => i.trim())
    .filter(i => i && !i.includes('as')); // Skip aliases for now

  // Check which imports are actually used
  const usedImports = imports.filter(imp => {
    const iconName = imp.trim();
    if (!iconName) return false;
    
    // Check if used in JSX (as component)
    const componentPattern = new RegExp(`<${iconName}[^a-zA-Z]|${iconName}\\s*\\[|${iconName}\\s*\\)|${iconName}\\s*;`, 'g');
    if (componentPattern.test(content)) return true;
    
    // Check if used in variable assignment
    const varPattern = new RegExp(`const\\s+\\w+\\s*=\\s*${iconName}|let\\s+\\w+\\s*=\\s*${iconName}|var\\s+\\w+\\s*=\\s*${iconName}`, 'g');
    if (varPattern.test(content)) return true;
    
    return false;
  });

  const unusedImports = imports.filter(imp => {
    const iconName = imp.trim();
    return iconName && !usedImports.includes(iconName);
  });

  // Remove unused imports
  if (unusedImports.length > 0) {
    unusedImports.forEach(icon => {
      const iconName = icon.trim();
      // Remove from import statement
      content = content.replace(new RegExp(`\\s*,\\s*${iconName}\\s*`, 'g'), '');
      content = content.replace(new RegExp(`${iconName}\\s*,\\s*`, 'g'), '');
      content = content.replace(new RegExp(`\\{\\s*${iconName}\\s*\\}`, 'g'), '{}');
    });
    
    // Clean up empty imports or multiple commas
    content = content.replace(/,\s*,/g, ',');
    content = content.replace(/{\s*,/g, '{');
    content = content.replace(/,\s*}/g, '}');
    content = content.replace(/{\s*}/g, '');
    
    modified = true;
  }

  // Also remove CardDescription if not used
  if (content.includes('CardDescription') && !content.match(/<CardDescription|CardDescription\s*>/)) {
    content = content.replace(/,\s*CardDescription/g, '');
    content = content.replace(/CardDescription\s*,/g, '');
    content = content.replace(/\{\s*CardDescription\s*\}/g, '{}');
    modified = true;
  }

  // Remove Badge if not used
  if (content.includes("from '@/components/ui/badge'") && !content.match(/<Badge|Badge\s*[<{]/)) {
    content = content.replace(/import\s*{\s*Badge\s*}\s*from\s*['"]@\/components\/ui\/badge['"];?\s*\n/g, '');
    const badgeImportMatch = content.match(/import\s*{([^}]*Badge[^}]*)}\s*from/);
    if (badgeImportMatch) {
      let badgeImport = badgeImportMatch[1];
      badgeImport = badgeImport.replace(/,\s*Badge\s*/g, ' ');
      badgeImport = badgeImport.replace(/Badge\s*,/g, '');
      badgeImport = badgeImport.replace(/Badge\s*/g, '');
      content = content.replace(/import\s*{([^}]*Badge[^}]*)}\s*from/, `import {${badgeImport}} from`);
    }
    modified = true;
  }

  if (modified && content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    fixedCount++;
    console.log(`Fixed: ${path.relative(__dirname, filePath)}`);
  }
});

console.log(`\n✅ Fixed ${fixedCount} files`);


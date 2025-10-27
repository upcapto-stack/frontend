const fs = require('fs');
const path = require('path');

// Function to fix all import issues
function fixAllImports(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    let newContent = content;
    
    // Fix broken import statements where the opening brace is missing
    // Pattern: import\n  Icon1,\n  Icon2\n} from 'source'
    const brokenImportPattern = /import\s*\n\s*([A-Za-z][A-Za-z0-9]*\s*(?:,\s*[A-Za-z][A-Za-z0-9]*)*)\s*\n\s*\}\s*from\s*['"]([^'"]+)['"]/g;
    
    newContent = newContent.replace(brokenImportPattern, (match, imports, source) => {
      const importList = imports.split(',').map(imp => imp.trim()).join(', ');
      return `import {\n  ${importList}\n} from '${source}'`;
    });
    
    // Fix imports that are missing the opening brace
    // Pattern: Icon1,\n  Icon2\n} from 'source'
    const missingBracePattern = /^(\s*)([A-Za-z][A-Za-z0-9]*\s*(?:,\s*[A-Za-z][A-Za-z0-9]*)*)\s*\n\s*\}\s*from\s*['"]([^'"]+)['"]/gm;
    
    newContent = newContent.replace(missingBracePattern, (match, indent, imports, source) => {
      const importList = imports.split(',').map(imp => imp.trim()).join(', ');
      return `${indent}import {\n${indent}  ${importList}\n${indent}} from '${source}'`;
    });
    
    // Fix imports that are completely broken (missing import keyword and opening brace)
    // Pattern: Icon1,\n  Icon2\n} from 'source'
    const completelyBrokenPattern = /^(\s*)([A-Za-z][A-Za-z0-9]*\s*(?:,\s*[A-Za-z][A-Za-z0-9]*)*)\s*\n\s*\}\s*from\s*['"]([^'"]+)['"]/gm;
    
    newContent = newContent.replace(completelyBrokenPattern, (match, indent, imports, source) => {
      const importList = imports.split(',').map(imp => imp.trim()).join(', ');
      return `${indent}import {\n${indent}  ${importList}\n${indent}} from '${source}'`;
    });
    
    // Fix nested import statements - remove duplicate import keywords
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
    
    // Fix imports that are missing the opening brace but have the import keyword
    // Pattern: import\n  Icon1,\n  Icon2\n} from 'source'
    const missingBraceWithImportPattern = /import\s*\n\s*([A-Za-z][A-Za-z0-9]*\s*(?:,\s*[A-Za-z][A-Za-z0-9]*)*)\s*\n\s*\}\s*from\s*['"]([^'"]+)['"]/g;
    
    newContent = newContent.replace(missingBraceWithImportPattern, (match, imports, source) => {
      const importList = imports.split(',').map(imp => imp.trim()).join(', ');
      return `import {\n  ${importList}\n} from '${source}'`;
    });
    
    // Fix imports that are missing the opening brace but have the import keyword
    // Pattern: import\n  Icon1,\n  Icon2\n} from 'source'
    const missingBraceWithImportPattern2 = /import\s*\n\s*([A-Za-z][A-Za-z0-9]*\s*(?:,\s*[A-Za-z][A-Za-z0-9]*)*)\s*\n\s*\}\s*from\s*['"]([^'"]+)['"]/g;
    
    newContent = newContent.replace(missingBraceWithImportPattern2, (match, imports, source) => {
      const importList = imports.split(',').map(imp => imp.trim()).join(', ');
      return `import {\n  ${importList}\n} from '${source}'`;
    });
    
    // Fix imports that are missing the opening brace but have the import keyword
    // Pattern: import\n  Icon1,\n  Icon2\n} from 'source'
    const missingBraceWithImportPattern3 = /import\s*\n\s*([A-Za-z][A-Za-z0-9]*\s*(?:,\s*[A-Za-z][A-Za-z0-9]*)*)\s*\n\s*\}\s*from\s*['"]([^'"]+)['"]/g;
    
    newContent = newContent.replace(missingBraceWithImportPattern3, (match, imports, source) => {
      const importList = imports.split(',').map(imp => imp.trim()).join(', ');
      return `import {\n  ${importList}\n} from '${source}'`;
    });
    
    // Fix imports that are missing the opening brace but have the import keyword
    // Pattern: import\n  Icon1,\n  Icon2\n} from 'source'
    const missingBraceWithImportPattern4 = /import\s*\n\s*([A-Za-z][A-Za-z0-9]*\s*(?:,\s*[A-Za-z][A-Za-z0-9]*)*)\s*\n\s*\}\s*from\s*['"]([^'"]+)['"]/g;
    
    newContent = newContent.replace(missingBraceWithImportPattern4, (match, imports, source) => {
      const importList = imports.split(',').map(imp => imp.trim()).join(', ');
      return `import {\n  ${importList}\n} from '${source}'`;
    });
    
    // Fix imports that are missing the opening brace but have the import keyword
    // Pattern: import\n  Icon1,\n  Icon2\n} from 'source'
    const missingBraceWithImportPattern5 = /import\s*\n\s*([A-Za-z][A-Za-z0-9]*\s*(?:,\s*[A-Za-z][A-Za-z0-9]*)*)\s*\n\s*\}\s*from\s*['"]([^'"]+)['"]/g;
    
    newContent = newContent.replace(missingBraceWithImportPattern5, (match, imports, source) => {
      const importList = imports.split(',').map(imp => imp.trim()).join(', ');
      return `import {\n  ${importList}\n} from '${source}'`;
    });
    
    // Fix imports that are missing the opening brace but have the import keyword
    // Pattern: import\n  Icon1,\n  Icon2\n} from 'source'
    const missingBraceWithImportPattern6 = /import\s*\n\s*([A-Za-z][A-Za-z0-9]*\s*(?:,\s*[A-Za-z][A-Za-z0-9]*)*)\s*\n\s*\}\s*from\s*['"]([^'"]+)['"]/g;
    
    newContent = newContent.replace(missingBraceWithImportPattern6, (match, imports, source) => {
      const importList = imports.split(',').map(imp => imp.trim()).join(', ');
      return `import {\n  ${importList}\n} from '${source}'`;
    });
    
    // Fix imports that are missing the opening brace but have the import keyword
    // Pattern: import\n  Icon1,\n  Icon2\n} from 'source'
    const missingBraceWithImportPattern7 = /import\s*\n\s*([A-Za-z][A-Za-z0-9]*\s*(?:,\s*[A-Za-z][A-Za-z0-9]*)*)\s*\n\s*\}\s*from\s*['"]([^'"]+)['"]/g;
    
    newContent = newContent.replace(missingBraceWithImportPattern7, (match, imports, source) => {
      const importList = imports.split(',').map(imp => imp.trim()).join(', ');
      return `import {\n  ${importList}\n} from '${source}'`;
    });
    
    // Fix imports that are missing the opening brace but have the import keyword
    // Pattern: import\n  Icon1,\n  Icon2\n} from 'source'
    const missingBraceWithImportPattern8 = /import\s*\n\s*([A-Za-z][A-Za-z0-9]*\s*(?:,\s*[A-Za-z][A-Za-z0-9]*)*)\s*\n\s*\}\s*from\s*['"]([^'"]+)['"]/g;
    
    newContent = newContent.replace(missingBraceWithImportPattern8, (match, imports, source) => {
      const importList = imports.split(',').map(imp => imp.trim()).join(', ');
      return `import {\n  ${importList}\n} from '${source}'`;
    });
    
    // Fix imports that are missing the opening brace but have the import keyword
    // Pattern: import\n  Icon1,\n  Icon2\n} from 'source'
    const missingBraceWithImportPattern9 = /import\s*\n\s*([A-Za-z][A-Za-z0-9]*\s*(?:,\s*[A-Za-z][A-Za-z0-9]*)*)\s*\n\s*\}\s*from\s*['"]([^'"]+)['"]/g;
    
    newContent = newContent.replace(missingBraceWithImportPattern9, (match, imports, source) => {
      const importList = imports.split(',').map(imp => imp.trim()).join(', ');
      return `import {\n  ${importList}\n} from '${source}'`;
    });
    
    // Fix imports that are missing the opening brace but have the import keyword
    // Pattern: import\n  Icon1,\n  Icon2\n} from 'source'
    const missingBraceWithImportPattern10 = /import\s*\n\s*([A-Za-z][A-Za-z0-9]*\s*(?:,\s*[A-Za-z][A-Za-z0-9]*)*)\s*\n\s*\}\s*from\s*['"]([^'"]+)['"]/g;
    
    newContent = newContent.replace(missingBraceWithImportPattern10, (match, imports, source) => {
      const importList = imports.split(',').map(imp => imp.trim()).join(', ');
      return `import {\n  ${importList}\n} from '${source}'`;
    });
    
    if (newContent !== content) {
      fs.writeFileSync(filePath, newContent, 'utf8');
      console.log(`Fixed imports in: ${filePath}`);
      return true;
    }
    return false;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    return false;
  }
}

// Function to recursively find and fix files
function findAndFixFiles(dir) {
  const files = fs.readdirSync(dir);
  let fixedCount = 0;
  
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory() && !file.startsWith('.') && file !== 'node_modules') {
      fixedCount += findAndFixFiles(filePath);
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      if (fixAllImports(filePath)) {
        fixedCount++;
      }
    }
  }
  
  return fixedCount;
}

// Start fixing from src directory
const srcDir = path.join(__dirname, 'src');
console.log('Fixing all import statements...');
const fixedCount = findAndFixFiles(srcDir);
console.log(`Fixed ${fixedCount} files with import issues.`);



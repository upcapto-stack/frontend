const fs = require('fs');
const path = require('path');

// Specific missing imports we need to fix
const missingImports = {
  '/Users/yuvrajsingh/hrms-frontend/packages/shell/app/notifications/templates/page.tsx': ['variable'],
  '/Users/yuvrajsingh/hrms-frontend/packages/shell/app/monitoring/alerts/page.tsx': ['Cpu']
};

function fixSpecificImports(filePath, imports) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Find the lucide-react import line
    const importMatch = content.match(/(import\s*{\s*)([^}]+)(\s*}\s*from\s*['"]lucide-react['"])/);
    if (importMatch) {
      const existingImports = importMatch[2].trim();
      const newImports = [...new Set([...existingImports.split(',').map(i => i.trim()), ...imports])]
        .filter(icon => icon.length > 0 && icon !== 'Link') // Exclude Link to avoid conflicts
        .join(',\n  ');
      
      const newImportLine = `${importMatch[1]}${newImports}${importMatch[3]}`;
      content = content.replace(importMatch[0], newImportLine);
      
      fs.writeFileSync(filePath, content);
      console.log(`Fixed imports in ${filePath}: ${imports.join(', ')}`);
    }
  } catch (error) {
    console.error(`Error fixing ${filePath}:`, error.message);
  }
}

// Fix specific files
for (const [filePath, imports] of Object.entries(missingImports)) {
  if (fs.existsSync(filePath)) {
    fixSpecificImports(filePath, imports);
  } else {
    console.log(`File not found: ${filePath}`);
  }
}

console.log('Specific import fixes completed!');

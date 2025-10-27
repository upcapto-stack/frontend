const fs = require('fs');
const path = require('path');

function removeLinkFromLucideImports(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    
    // Check if file has both Next.js Link and lucide-react imports
    if (content.includes("import Link from 'next/link'") && content.includes('lucide-react')) {
      // Remove Link from lucide-react imports using regex
      const lucideImportRegex = /import\s*{\s*([^}]+)\s*}\s*from\s*['"]lucide-react['"]/g;
      
      content = content.replace(lucideImportRegex, (match, imports) => {
        // Split imports, remove Link, and rejoin
        const importList = imports.split(',').map(imp => imp.trim());
        const filteredImports = importList.filter(imp => imp !== 'Link' && imp !== 'Link as LinkIcon');
        
        if (filteredImports.length !== importList.length) {
          modified = true;
        }
        
        return `import { ${filteredImports.join(', ')} } from 'lucide-react'`;
      });
      
      if (modified) {
        fs.writeFileSync(filePath, content);
        console.log(`Removed Link from lucide-react imports in ${filePath}`);
      }
    }
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
  }
}

function processDirectory(dirPath) {
  const files = fs.readdirSync(dirPath);
  
  for (const file of files) {
    const filePath = path.join(dirPath, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      processDirectory(filePath);
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      removeLinkFromLucideImports(filePath);
    }
  }
}

// Process the shell package
const shellPath = path.join(__dirname, 'packages', 'shell', 'app');
console.log('Removing all Link imports from lucide-react...');
processDirectory(shellPath);
console.log('Link removal completed!');

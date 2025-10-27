const fs = require('fs');
const path = require('path');

function fixLinkConflicts(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Check if file imports both Next.js Link and lucide-react Link
    const hasNextLink = content.includes("import Link from 'next/link'");
    const hasLucideLink = content.includes('Link } from "lucide-react"') || content.includes('Link } from \'lucide-react\'');
    
    if (hasNextLink && hasLucideLink) {
      // Remove Link from lucide-react imports
      content = content.replace(/,\s*Link\s*/g, '');
      content = content.replace(/Link\s*,/g, '');
      content = content.replace(/Link\s*}/g, '}');
      
      // Clean up any double commas or trailing commas
      content = content.replace(/,\s*,/g, ',');
      content = content.replace(/,\s*}/g, '}');
      
      fs.writeFileSync(filePath, content);
      console.log(`Fixed Link conflicts in ${filePath}`);
    }
  } catch (error) {
    console.error(`Error fixing ${filePath}:`, error.message);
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
      fixLinkConflicts(filePath);
    }
  }
}

// Process the shell package
const shellPath = path.join(__dirname, 'packages', 'shell', 'app');
console.log('Fixing all Link conflicts in shell package...');
processDirectory(shellPath);
console.log('All Link conflicts fixed!');

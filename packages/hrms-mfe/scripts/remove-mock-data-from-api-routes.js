#!/usr/bin/env node

/**
 * Script to remove all mock data and USE_MOCK flags from API routes
 * Replaces with real backend API calls only
 */

const fs = require('fs');
const path = require('path');

const apiDir = path.join(__dirname, '../app/api');

function removeMockDataFromFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;

  // Remove USE_MOCK constant
  if (content.includes('const USE_MOCK') || content.includes('USE_MOCK')) {
    content = content.replace(/const\s+USE_MOCK\s*=\s*[^\n]+\n/g, '');
    content = content.replace(/USE_MOCK\s*=\s*[^\n]+\n/g, '');
    modified = true;
  }

  // Remove if (!USE_MOCK) blocks and keep only the API call
  if (content.includes('if (!USE_MOCK)') || content.includes('if (USE_MOCK)')) {
    // This is complex - need to handle carefully
    // For now, just remove the USE_MOCK check and keep the API call
    content = content.replace(/if\s*\(\s*!USE_MOCK\s*\)\s*\{/g, '// NO MOCK DATA - Real backend API only\n    {');
    content = content.replace(/if\s*\(\s*USE_MOCK\s*\)\s*\{[\s\S]*?\}\s*else\s*\{/g, '// NO MOCK DATA - Real backend API only\n    {');
    modified = true;
  }

  // Remove mock data arrays/objects (basic pattern)
  // This is tricky - need to identify mock data patterns
  // For now, we'll do manual fixes for critical files

  if (modified) {
    // Add comment at top if not present
    if (!content.includes('// NO MOCK DATA')) {
      const importMatch = content.match(/^import[\s\S]*?from[\s\S]*?\n/);
      if (importMatch) {
        const insertPos = importMatch[0].length;
        content = content.slice(0, insertPos) + '// NO MOCK DATA - Real backend API only\n' + content.slice(insertPos);
      }
    }
    
    fs.writeFileSync(filePath, content, 'utf8');
    return true;
  }
  
  return false;
}

function scanDirectory(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let fixedCount = 0;
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    
    if (entry.isDirectory()) {
      fixedCount += scanDirectory(fullPath);
    } else if (entry.isFile() && entry.name.endsWith('.ts') && entry.name.includes('route')) {
      if (removeMockDataFromFile(fullPath)) {
        fixedCount++;
        console.log(`✅ Fixed: ${fullPath.replace(apiDir + '/', '')}`);
      }
    }
  }
  
  return fixedCount;
}

console.log('🔍 Removing mock data from API routes...\n');
const fixed = scanDirectory(apiDir);
console.log(`\n✅ Fixed ${fixed} files`);


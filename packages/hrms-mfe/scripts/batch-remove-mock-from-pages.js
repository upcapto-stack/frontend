#!/usr/bin/env node

/**
 * Script to remove mock data from page components
 * Removes hardcoded arrays, mock data fallbacks, etc.
 */

const fs = require('fs');
const path = require('path');

const appDir = path.join(__dirname, '../app');

function processPageFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  const originalContent = content;
  let modified = false;

  // 1. Remove hardcoded filter arrays (common pattern)
  // const categories = ['All', 'Item1', 'Item2']
  content = content.replace(/const\s+(\w+)\s*=\s*\[['"]All['"][\s\S]*?\]\s*\n/g, (match, varName) => {
    // Check if it's a status enum (keep those) or should be fetched
    if (match.includes('ACTIVE') || match.includes('status') || match.includes('Status')) {
      return match; // Keep status enums
    }
    modified = true;
    return `// NO MOCK DATA - ${varName} will be fetched from API\n  const [${varName}, set${varName.charAt(0).toUpperCase() + varName.slice(1)}] = useState<string[]>(['All'])\n`;
  });

  // 2. Remove mock data fallbacks in catch blocks
  content = content.replace(/catch\s*\([^)]*\)\s*\{[\s\S]*?\/\/\s*Use\s+mock\s+data[\s\S]*?\n\s*set\w+\(\[[\s\S]*?\]\)[\s\S]*?\}/gi, (match) => {
    modified = true;
    return match.replace(/\/\/\s*Use\s+mock\s+data[\s\S]*?set\w+\(\[[\s\S]*?\]\)/gi, '// NO MOCK DATA - show empty state\n            setRecentActivity([])');
  });

  // 3. Remove "fallback to mock" comments
  content = content.replace(/\/\/\s*Fallback\s+to\s+mock[\s\S]*?\n/gi, '// NO MOCK DATA\n');
  content = content.replace(/\/\/\s*Use\s+mock\s+data[\s\S]*?\n/gi, '// NO MOCK DATA\n');

  // 4. Replace hardcoded useState initial values with 0 or []
  content = content.replace(/useState\(\{\s*total:\s*\d+[\s\S]*?\}\)/g, (match) => {
    modified = true;
    return match.replace(/\d+/g, '0');
  });

  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
    return true;
  }
  
  return false;
}

function scanDirectory(dir, relativePath = '') {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results = { fixed: [], skipped: [] };
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    const relPath = path.join(relativePath, entry.name);
    
    if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'api' && entry.name !== 'node_modules') {
      const subResults = scanDirectory(fullPath, relPath);
      results.fixed.push(...subResults.fixed);
      results.skipped.push(...subResults.skipped);
    } else if (entry.isFile() && entry.name.endsWith('.tsx') && entry.name === 'page.tsx') {
      if (processPageFile(fullPath)) {
        results.fixed.push(relPath);
      } else {
        results.skipped.push(relPath);
      }
    }
  }
  
  return results;
}

console.log('🔍 Batch removing mock data from pages...\n');
const results = scanDirectory(appDir);

console.log(`✅ Fixed ${results.fixed.length} page files`);
results.fixed.slice(0, 30).forEach(file => console.log(`   - ${file}`));
if (results.fixed.length > 30) {
  console.log(`   ... and ${results.fixed.length - 30} more`);
}

console.log(`\n⏭️  Skipped ${results.skipped.length} files`);
console.log(`\n✅ Total: ${results.fixed.length} page files processed`);


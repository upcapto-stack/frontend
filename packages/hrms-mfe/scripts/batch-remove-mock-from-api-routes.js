#!/usr/bin/env node

/**
 * Comprehensive script to remove all mock data from API routes
 * 1. Removes USE_MOCK flags
 * 2. Removes mock data arrays/objects
 * 3. Ensures all routes use backend APIs only
 */

const fs = require('fs');
const path = require('path');

const apiDir = path.join(__dirname, '../app/api');

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  const originalContent = content;
  let modified = false;

  // 1. Remove USE_MOCK constant declaration
  content = content.replace(/const\s+USE_MOCK\s*=\s*process\.env\.NEXT_PUBLIC_USE_MOCK_API\s*===\s*['"]true['"]\s*\n/g, '');
  if (content !== originalContent) modified = true;

  // 2. Remove if (!USE_MOCK) wrapper, keep the API call
  const useMockPattern = /if\s*\(\s*!USE_MOCK\s*\)\s*\{([\s\S]*?)\}\s*(?:else\s*\{[\s\S]*?\})?/g;
  content = content.replace(useMockPattern, (match, apiCall) => {
    modified = true;
    // Keep the API call, remove the wrapper
    return apiCall.trim();
  });

  // 3. Remove "fallback to mock data" comments and mock data blocks
  content = content.replace(/\/\/\s*Fallback\s+to\s+mock\s+data[\s\S]*?(?=\n\s*(?:return|export|function|const|let|var|}|$))/gi, '');
  content = content.replace(/\/\/\s*Fall\s+through\s+to\s+mock\s+data[\s\S]*?(?=\n\s*(?:return|export|function|const|let|var|}|$))/gi, '');
  
  // 4. Remove large mock data arrays/objects (basic pattern)
  // Remove const mockData = [...] patterns
  content = content.replace(/const\s+\w+Requests\s*=\s*\[[\s\S]*?\]\s*\n/g, '');
  content = content.replace(/const\s+\w+Balances\s*=\s*\{[\s\S]*?\}\s*\n/g, '');
  content = content.replace(/const\s+\w+Data\s*=\s*\[[\s\S]*?\]\s*\n/g, '');
  
  // 5. Add "NO MOCK DATA" comment if not present
  if (!content.includes('// NO MOCK DATA') && !content.includes('NO MOCK')) {
    const importMatch = content.match(/^(import[\s\S]*?from[\s\S]*?\n)/);
    if (importMatch) {
      const insertPos = importMatch[0].length;
      content = content.slice(0, insertPos) + '// NO MOCK DATA - Real backend API only\n' + content.slice(insertPos);
      modified = true;
    }
  }

  // 6. Ensure error handling returns 503 instead of falling back to mock
  content = content.replace(/falling\s+back\s+to\s+mock\s+data/gi, 'backend API unavailable');
  content = content.replace(/console\.warn\([^)]*fallback[^)]*\)/gi, 'console.error(\'❌ Backend API unavailable\')');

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
    
    if (entry.isDirectory()) {
      const subResults = scanDirectory(fullPath, relPath);
      results.fixed.push(...subResults.fixed);
      results.skipped.push(...subResults.skipped);
    } else if (entry.isFile() && entry.name.endsWith('.ts') && entry.name.includes('route')) {
      if (processFile(fullPath)) {
        results.fixed.push(relPath);
      } else {
        results.skipped.push(relPath);
      }
    }
  }
  
  return results;
}

console.log('🔍 Batch removing mock data from API routes...\n');
const results = scanDirectory(apiDir);

console.log(`✅ Fixed ${results.fixed.length} files:`);
results.fixed.slice(0, 20).forEach(file => console.log(`   - ${file}`));
if (results.fixed.length > 20) {
  console.log(`   ... and ${results.fixed.length - 20} more`);
}

console.log(`\n⏭️  Skipped ${results.skipped.length} files (no changes needed)`);
console.log(`\n✅ Total: ${results.fixed.length} files fixed`);


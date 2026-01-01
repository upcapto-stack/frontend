#!/usr/bin/env node

/**
 * Script to audit HRMS microservice for:
 * 1. Mock/hardcoded data
 * 2. Hardcoded URLs
 * 3. limit=1000 calls that need pagination
 */

const fs = require('fs');
const path = require('path');

const appDir = path.join(__dirname, '../app');
const issues = {
  mockData: [],
  hardcodedUrls: [],
  largeLimits: [],
  missingEnv: []
};

function scanFile(filePath, relativePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  
  // Check for mock data patterns
  const mockPatterns = [
    /useState.*\[.*\{/s,
    /const.*=.*\[.*\{/s,
    /mock|Mock|MOCK|sample|Sample|dummy|Dummy|hardcoded|Hardcoded/i
  ];
  
  // Check for hardcoded URLs
  const urlPatterns = [
    /https?:\/\/[^\s'"]+/g,
    /localhost:\d+/g,
    /98\.70\.245\.87/g,
    /etelios.*azurewebsites/g
  ];
  
  // Check for large limits
  const limitPattern = /limit=1000|limit=500/g;
  
  // Check for direct env access without helper
  const envPattern = /process\.env\.(NEXT_PUBLIC_)?API_BASE_URL[^)]/g;
  
  lines.forEach((line, index) => {
    // Check mock data
    if (mockPatterns.some(pattern => pattern.test(line)) && 
        !line.includes('// Will be updated from API') &&
        !line.includes('// NO MOCK DATA')) {
      issues.mockData.push({
        file: relativePath,
        line: index + 1,
        content: line.trim().substring(0, 100)
      });
    }
    
    // Check hardcoded URLs
    if (urlPatterns.some(pattern => pattern.test(line)) &&
        !line.includes('// Example') &&
        !line.includes('// Comment') &&
        !line.includes('console.log')) {
      issues.hardcodedUrls.push({
        file: relativePath,
        line: index + 1,
        content: line.trim().substring(0, 100)
      });
    }
    
    // Check large limits
    if (limitPattern.test(line)) {
      issues.largeLimits.push({
        file: relativePath,
        line: index + 1,
        content: line.trim().substring(0, 100)
      });
    }
  });
}

function scanDirectory(dir, relativeDir = '') {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    const relativePath = path.join(relativeDir, entry.name);
    
    if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') {
      scanDirectory(fullPath, relativePath);
    } else if (entry.isFile() && (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts'))) {
      scanFile(fullPath, relativePath);
    }
  }
}

console.log('🔍 Scanning HRMS microservice for issues...\n');
scanDirectory(appDir);

// Print results
console.log('📊 AUDIT RESULTS:\n');
console.log(`1. Mock Data Issues: ${issues.mockData.length}`);
if (issues.mockData.length > 0) {
  console.log('   Top 10:');
  issues.mockData.slice(0, 10).forEach(issue => {
    console.log(`   - ${issue.file}:${issue.line}`);
  });
}

console.log(`\n2. Hardcoded URLs: ${issues.hardcodedUrls.length}`);
if (issues.hardcodedUrls.length > 0) {
  console.log('   Top 10:');
  issues.hardcodedUrls.slice(0, 10).forEach(issue => {
    console.log(`   - ${issue.file}:${issue.line}`);
  });
}

console.log(`\n3. Large Limit Calls (limit=1000/500): ${issues.largeLimits.length}`);
if (issues.largeLimits.length > 0) {
  console.log('   All:');
  issues.largeLimits.forEach(issue => {
    console.log(`   - ${issue.file}:${issue.line}`);
  });
}

console.log('\n✅ Audit complete!');
console.log(`\nTotal issues found: ${issues.mockData.length + issues.hardcodedUrls.length + issues.largeLimits.length}`);


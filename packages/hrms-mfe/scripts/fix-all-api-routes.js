#!/usr/bin/env node

/**
 * Script to remove ALL hardcoded URLs from API route files
 * Replaces with helper functions from api-config-helper
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const API_ROUTES_DIR = path.join(__dirname, '../app/api');

// Find all route.ts files
function findRouteFiles() {
  try {
    const result = execSync(`find "${API_ROUTES_DIR}" -name "route.ts" -type f`, { encoding: 'utf8' });
    return result.trim().split('\n').filter(Boolean);
  } catch (error) {
    console.error('Error finding files:', error.message);
    return [];
  }
}

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;
  const originalContent = content;

  // Skip if already using helper functions
  if (content.includes('getHrApiUrl') || content.includes('getBackendApiUrl') || content.includes('getApiBaseUrl')) {
    return false;
  }

  // Check if file has hardcoded URL
  const hasHardcodedUrl = content.includes('98.70.245.87') || 
                          content.includes('etelios-app-service') ||
                          content.match(/process\.env\.NEXT_PUBLIC_API_BASE_URL\s*\|\|\s*['"](?:https?:\/\/)?[^'"]+['"]/);

  if (!hasHardcodedUrl) {
    return false;
  }

  // Determine which helper functions are needed
  const needsHrApi = content.includes('/hr') || content.includes('HR_API_URL') || content.includes('HRMS_API_URL');
  const needsBackendApi = content.includes('BACKEND_API_URL');
  const needsBaseApi = content.includes('API_BASE_URL') && !content.includes('getApiBaseUrl');
  const needsAttendanceApi = content.includes('/attendance') || content.includes('ATTENDANCE_API_URL');
  const needsAuthApi = content.includes('/auth') || content.includes('AUTH_API_URL');

  // Build import statement
  const imports = [];
  if (needsBaseApi) imports.push('getApiBaseUrl');
  if (needsBackendApi) imports.push('getBackendApiUrl');
  if (needsHrApi) imports.push('getHrApiUrl');
  if (needsAttendanceApi) imports.push('getAttendanceApiUrl');
  if (needsAuthApi) imports.push('getAuthApiUrl');

  // Add import if needed
  if (imports.length > 0 && !content.includes("from '@/lib/api-config-helper'")) {
    // Find first import line
    const importMatch = content.match(/^import .+ from ['"].+['"];?\s*\n/m);
    if (importMatch) {
      const insertPos = importMatch.index + importMatch[0].length;
      const importStatement = `import { ${imports.join(', ')} } from '@/lib/api-config-helper'\n`;
      content = content.slice(0, insertPos) + importStatement + content.slice(insertPos);
      modified = true;
    } else {
      // If no imports, add at the top
      content = `import { ${imports.join(', ')} } from '@/lib/api-config-helper'\n` + content;
      modified = true;
    }
  }

  // Replace hardcoded URL patterns
  const replacements = [
    // Pattern 1: const API_BASE_URL = process.env... || 'hardcoded'
    {
      pattern: /const\s+API_BASE_URL\s*=\s*process\.env\.NEXT_PUBLIC_API_BASE_URL\s*\|\|\s*process\.env\.API_BASE_URL\s*\|\|\s*['"](?:https?:\/\/)?[^'"]+['"]/g,
      replacement: 'const API_BASE_URL = getApiBaseUrl()'
    },
    // Pattern 2: const API_BASE_URL = process.env... || 'hardcoded' (single env var)
    {
      pattern: /const\s+API_BASE_URL\s*=\s*process\.env\.NEXT_PUBLIC_API_BASE_URL\s*\|\|\s*['"](?:https?:\/\/)?[^'"]+['"]/g,
      replacement: 'const API_BASE_URL = getApiBaseUrl()'
    },
    // Pattern 3: const BACKEND_API_URL = API_BASE_URL.endsWith...
    {
      pattern: /const\s+BACKEND_API_URL\s*=\s*API_BASE_URL\.endsWith\(['"]\/api['"]\)\s*\?\s*API_BASE_URL\s*:\s*`\$\{API_BASE_URL\}\/api`/g,
      replacement: 'const BACKEND_API_URL = getBackendApiUrl()'
    },
    // Pattern 4: const HR_API_URL = ${BACKEND_API_URL}/hr
    {
      pattern: /const\s+(?:HR_API_URL|HRMS_API_URL)\s*=\s*`\$\{BACKEND_API_URL\}\/hr`/g,
      replacement: 'const HRMS_API_URL = getHrApiUrl()'
    },
    // Pattern 5: const ATTENDANCE_API_URL = ${BACKEND_API_URL}/attendance
    {
      pattern: /const\s+ATTENDANCE_API_URL\s*=\s*`\$\{BACKEND_API_URL\}\/attendance`/g,
      replacement: 'const ATTENDANCE_API_URL = getAttendanceApiUrl()'
    },
    // Pattern 6: const AUTH_API_URL = ${BACKEND_API_URL}/auth
    {
      pattern: /const\s+AUTH_API_URL\s*=\s*`\$\{BACKEND_API_URL\}\/auth`/g,
      replacement: 'const AUTH_API_URL = getAuthApiUrl()'
    }
  ];

  for (const { pattern, replacement } of replacements) {
    if (pattern.test(content)) {
      content = content.replace(pattern, replacement);
      modified = true;
    }
  }

  // Also handle cases where BACKEND_API_URL is used but not defined
  if (content.includes('BACKEND_API_URL') && !content.includes('const BACKEND_API_URL') && !content.includes('getBackendApiUrl()')) {
    // Add it if not already added
    if (!content.includes('const BACKEND_API_URL = getBackendApiUrl()')) {
      // Find where to insert (after imports, before first usage)
      const firstUsage = content.indexOf('BACKEND_API_URL');
      if (firstUsage > 0) {
        const beforeUsage = content.lastIndexOf('\n', firstUsage);
        content = content.slice(0, beforeUsage + 1) + 
                 'const BACKEND_API_URL = getBackendApiUrl()\n' +
                 content.slice(beforeUsage + 1);
        modified = true;
      }
    }
  }

  if (modified && content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    return true;
  }

  return false;
}

// Main execution
const routeFiles = findRouteFiles();
console.log(`Found ${routeFiles.length} route files\n`);

let fixedCount = 0;
for (const filePath of routeFiles) {
  try {
    if (fixFile(filePath)) {
      const relativePath = path.relative(API_ROUTES_DIR, filePath);
      console.log(`✅ Fixed: ${relativePath}`);
      fixedCount++;
    }
  } catch (error) {
    console.error(`❌ Error fixing ${filePath}:`, error.message);
  }
}

console.log(`\n✅ Fixed ${fixedCount} out of ${routeFiles.length} files`);


#!/usr/bin/env node

/**
 * Script to move API URL helper function calls from module level to inside route handlers
 * This ensures environment variables are available at runtime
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
  const originalContent = content;

  // Check if file has module-level API URL definitions
  const moduleLevelPattern = /^const\s+(?:API_BASE_URL|BACKEND_API_URL|HR_API_URL|HRMS_API_URL|ATTENDANCE_API_URL|AUTH_API_URL|JTS_API_URL|PAYROLL_API_URL|DOCUMENTS_API_URL)\s*=\s*(?:getApiBaseUrl|getBackendApiUrl|getHrApiUrl|getAttendanceApiUrl|getAuthApiUrl)\(\)/m;
  
  if (!moduleLevelPattern.test(content)) {
    return false; // No module-level definitions found
  }

  // Extract all module-level API URL definitions
  const apiUrlDefinitions = [];
  const lines = content.split('\n');
  let importLineIndex = -1;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Find import line
    if (line.includes("from '@/lib/api-config-helper'") || line.includes('from "@/lib/api-config-helper"')) {
      importLineIndex = i;
    }
    
    // Find module-level API URL definitions
    const match = line.match(/^const\s+((?:API_BASE_URL|BACKEND_API_URL|HR_API_URL|HRMS_API_URL|ATTENDANCE_API_URL|AUTH_API_URL|JTS_API_URL|PAYROLL_API_URL|DOCUMENTS_API_URL))\s*=\s*(getApiBaseUrl|getBackendApiUrl|getHrApiUrl|getAttendanceApiUrl|getAuthApiUrl)\(\)/);
    if (match) {
      apiUrlDefinitions.push({
        varName: match[1],
        funcName: match[2],
        lineIndex: i,
        line: line.trim()
      });
    }
  }

  if (apiUrlDefinitions.length === 0) {
    return false;
  }

  // Remove module-level definitions
  for (const def of apiUrlDefinitions.reverse()) {
    lines.splice(def.lineIndex, 1);
  }

  // Find all route handlers (GET, POST, PUT, PATCH, DELETE)
  const routeHandlers = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.match(/^export\s+async\s+function\s+(GET|POST|PUT|PATCH|DELETE)/)) {
      routeHandlers.push({
        name: line.match(/(GET|POST|PUT|PATCH|DELETE)/)[1],
        startIndex: i
      });
    }
  }

  // Add API URL definitions inside each route handler
  for (const handler of routeHandlers.reverse()) {
    const handlerStart = handler.startIndex;
    let insertIndex = handlerStart + 1;
    
    // Find the opening brace and first line of handler body
    for (let i = handlerStart; i < lines.length; i++) {
      if (lines[i].includes('{')) {
        insertIndex = i + 1;
        break;
      }
    }
    
    // Find where to insert (after try block or first line)
    let foundTry = false;
    for (let i = insertIndex; i < Math.min(insertIndex + 5, lines.length); i++) {
      if (lines[i].trim().startsWith('try')) {
        foundTry = true;
        // Find the opening brace of try
        for (let j = i; j < Math.min(i + 3, lines.length); j++) {
          if (lines[j].includes('{')) {
            insertIndex = j + 1;
            break;
          }
        }
        break;
      }
    }
    
    // Build the definitions to insert
    const definitionsToInsert = [];
    for (const def of apiUrlDefinitions) {
      // Check if this variable is used in the handler
      const handlerEnd = handler.startIndex + 200; // Approximate end
      let isUsed = false;
      for (let i = handlerStart; i < Math.min(handlerEnd, lines.length); i++) {
        if (lines[i].includes(def.varName)) {
          isUsed = true;
          break;
        }
      }
      
      if (isUsed) {
        // Add comment if first definition
        if (definitionsToInsert.length === 0) {
          definitionsToInsert.push('    // Get API URL at runtime (environment variables available at runtime)');
        }
        definitionsToInsert.push(`    const ${def.varName} = ${def.funcName}()`);
      }
    }
    
    if (definitionsToInsert.length > 0) {
      // Insert definitions
      lines.splice(insertIndex, 0, ...definitionsToInsert);
    }
  }

  content = lines.join('\n');

  if (content !== originalContent) {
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


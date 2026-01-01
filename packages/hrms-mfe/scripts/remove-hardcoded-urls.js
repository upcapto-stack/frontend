#!/usr/bin/env node

/**
 * Script to remove hardcoded URLs from API route files
 * Replaces hardcoded fallback URLs with helper functions
 */

const fs = require('fs');
const path = require('path');
const { glob } = require('glob');

const API_ROUTES_DIR = path.join(__dirname, '../app/api');

async function fixApiRoutes() {
  // Find all route.ts files
  const routeFiles = await glob('**/route.ts', {
    cwd: API_ROUTES_DIR,
    absolute: true
  });

  let fixedCount = 0;

  for (const filePath of routeFiles) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Skip if already using helper functions
    if (content.includes('getHrApiUrl') || content.includes('getBackendApiUrl') || content.includes('getApiBaseUrl')) {
      continue;
    }

    // Check if file has hardcoded URL
    if (content.includes('98.70.245.87') || content.includes('etelios-app-service')) {
      // Add import if not present
      if (!content.includes("from '@/lib/api-config-helper'")) {
        // Find first import line
        const importMatch = content.match(/^import .+ from ['"].+['"];?\s*\n/m);
        if (importMatch) {
          const insertPos = importMatch.index + importMatch[0].length;
          content = content.slice(0, insertPos) + 
                   "import { getHrApiUrl, getBackendApiUrl, getApiBaseUrl } from '@/lib/api-config-helper'\n" +
                   content.slice(insertPos);
          modified = true;
        }
      }

      // Replace hardcoded URL patterns
      const patterns = [
        // Pattern 1: const API_BASE_URL = process.env... || 'hardcoded'
        {
          regex: /const API_BASE_URL\s*=\s*process\.env\.NEXT_PUBLIC_API_BASE_URL\s*\|\|\s*process\.env\.API_BASE_URL\s*\|\|\s*['"](?:https?:\/\/)?[^'"]+['"]/g,
          replacement: 'const API_BASE_URL = getApiBaseUrl()'
        },
        // Pattern 2: const BACKEND_API_URL = API_BASE_URL.endsWith...
        {
          regex: /const BACKEND_API_URL\s*=\s*API_BASE_URL\.endsWith\(['"]\/api['"]\)\s*\?\s*API_BASE_URL\s*:\s*`\$\{API_BASE_URL\}\/api`/g,
          replacement: 'const BACKEND_API_URL = getBackendApiUrl()'
        },
        // Pattern 3: const HR_API_URL = ${BACKEND_API_URL}/hr
        {
          regex: /const (?:HR_API_URL|HRMS_API_URL)\s*=\s*`\$\{BACKEND_API_URL\}\/hr`/g,
          replacement: 'const HRMS_API_URL = getHrApiUrl()'
        }
      ];

      for (const pattern of patterns) {
        if (pattern.regex.test(content)) {
          content = content.replace(pattern.regex, pattern.replacement);
          modified = true;
        }
      }

      if (modified) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`✅ Fixed: ${path.relative(API_ROUTES_DIR, filePath)}`);
        fixedCount++;
      }
    }
  }

  console.log(`\n✅ Fixed ${fixedCount} files`);
}

fixApiRoutes().catch(console.error);


#!/usr/bin/env node
/**
 * Script to fix 404/503 error handling in all API route files
 * Ensures proper status codes: 404 for not found, 503 for service unavailable
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Find all route.ts files
const routeFiles = execSync('find packages -name "route.ts" -path "*/api/*" -type f', { encoding: 'utf-8' })
  .trim()
  .split('\n')
  .filter(f => f && fs.existsSync(f));

console.log(`Found ${routeFiles.length} route files to check\n`);

let fixedCount = 0;
let skippedCount = 0;

routeFiles.forEach(file => {
  try {
    let content = fs.readFileSync(file, 'utf-8');
    let modified = false;
    const originalContent = content;

    // Skip if already has proper 404 handling
    if (content.includes('if (response.status === 404)')) {
      skippedCount++;
      return;
    }

    // Pattern 1: Fix GET endpoints with response.ok check
    // Replace: if (response.ok) { ... } with proper error handling
    if (content.includes('if (response.ok)') && content.includes('for (const')) {
      // This is a loop with multiple endpoints
      // We need to add error handling after response.ok check
      
      // Check if it's a list endpoint (returns array) or single item endpoint
      const isListEndpoint = file.includes('/route.ts') && !file.includes('/[id]') && !file.includes('/[');
      const isStatsEndpoint = file.includes('stats') || file.includes('Stats');
      
      // Find the pattern and add error handling
      const responseOkPattern = /if\s*\(\s*response\.ok\s*\)\s*\{[\s\S]*?\}\s*(?=catch|continue|})/g;
      
      if (responseOkPattern.test(content)) {
        // Determine empty data structure
        let emptyData = '[]';
        let emptyMessage = 'No data found';
        
        if (isStatsEndpoint) {
          emptyData = '{\n                total: 0,\n                active: 0,\n                inactive: 0\n              }';
          emptyMessage = 'No statistics available';
        } else if (isListEndpoint) {
          emptyData = '[]';
          emptyMessage = 'No data found';
        }

        // Add error handling after response.ok block
        const afterOkPattern = /(\s+if\s*\(\s*response\.ok\s*\)\s*\{[\s\S]*?return\s+NextResponse\.json\([^}]+\)\s*;\s*\})/;
        
        if (afterOkPattern.test(content)) {
          const replacement = `$1

          // Handle 404 - return empty data for list/stats endpoints
          if (response.status === 404) {
            return NextResponse.json({
              success: true,
              data: ${emptyData},
              message: '${emptyMessage}'
            })
          }

          // Handle 429 - rate limit
          if (response.status === 429) {
            return NextResponse.json(
              {
                success: false,
                error: 'Rate limit exceeded',
                message: 'Too many requests. Please try again later.'
              },
              { status: 429 }
            )
          }

          // Handle 500 - server error
          if (response.status === 500) {
            console.error('Backend returned 500 error')
            continue // Try next endpoint
          }

          // Handle 502/503/504 - service unavailable
          if ([502, 503, 504].includes(response.status)) {
            console.warn(\`Backend returned \${response.status}, trying next endpoint\`)
            continue // Try next endpoint
          }

          // Other errors - log and continue
          console.warn(\`Backend returned \${response.status}\`)
          continue`;

          content = content.replace(afterOkPattern, replacement);
          modified = true;
        }
      }
    }

    // Pattern 2: Fix final error return - check response status before returning 503
    const finalErrorPattern = /\/\/\s*All\s+backend\s+endpoints\s+failed[\s\S]*?return\s+NextResponse\.json\([\s\S]*?status:\s*503\s*\)/;
    
    if (finalErrorPattern.test(content) && !content.includes('if (response?.status === 404)')) {
      const replacement = `// All backend endpoints failed - determine error type
      if (response?.status === 404) {
        return NextResponse.json({
          success: true,
          data: ${isStatsEndpoint ? '{\n            total: 0,\n            active: 0,\n            inactive: 0\n          }' : '[]'},
          message: '${isStatsEndpoint ? 'No statistics available' : 'No data found'}'
        })
      }

      if (response?.status === 429) {
        return NextResponse.json(
          {
            success: false,
            error: 'Rate limit exceeded',
            message: 'Too many requests. Please try again later.'
          },
          { status: 429 }
        )
      }

      if (response?.status === 500) {
        return NextResponse.json(
          {
            success: false,
            error: 'Internal server error',
            message: 'Backend server error. Please try again later.'
          },
          { status: 500 }
        )
      }

      // Network error or service unavailable
      return NextResponse.json(`;

      content = content.replace(finalErrorPattern, replacement);
      modified = true;
    }

    if (modified) {
      fs.writeFileSync(file, content, 'utf-8');
      fixedCount++;
      console.log(`✅ Fixed: ${file}`);
    }
  } catch (error) {
    console.error(`❌ Error processing ${file}:`, error.message);
  }
});

console.log(`\n✅ Fixed ${fixedCount} files`);
console.log(`⏭️  Skipped ${skippedCount} files (already have proper handling)`);
console.log(`📊 Total: ${routeFiles.length} files`);


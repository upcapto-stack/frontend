#!/usr/bin/env node
/**
 * Comprehensive script to fix 404/503 error handling in ALL API route files
 * Ensures proper status codes: 404 for not found, 429 for rate limit, 500 for server error, 503 for service unavailable
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🔧 Starting comprehensive API error handling fix...\n');

// Find all route.ts files
const allRouteFiles = execSync('find packages -name "route.ts" -path "*/api/*" -type f | grep -v node_modules', { encoding: 'utf-8' })
  .trim()
  .split('\n')
  .filter(f => f && fs.existsSync(f));

console.log(`Found ${allRouteFiles.length} total route files\n`);

// Find files that need fixing (have response.ok but don't have proper 404 handling)
const filesToFix = allRouteFiles.filter(file => {
  try {
    const content = fs.readFileSync(file, 'utf-8');
    return content.includes('if (response.ok)') && 
           !content.includes('if (response.status === 404)') &&
           !content.includes('response.status === 404');
  } catch {
    return false;
  }
});

console.log(`Files that need fixing: ${filesToFix.length}\n`);

let fixedCount = 0;
let skippedCount = 0;
const errors = [];

filesToFix.forEach((file, index) => {
  try {
    let content = fs.readFileSync(file, 'utf-8');
    const originalContent = content;
    
    // Determine endpoint type
    const isListEndpoint = !file.includes('/[id]') && 
                          !file.includes('/[') && 
                          !file.includes('/[employeeId]') && 
                          !file.includes('/[month]') &&
                          !file.includes('/[year]') &&
                          !file.includes('/[taskId]') &&
                          !file.includes('/[storeId]');
    
    const isStatsEndpoint = file.includes('stats') || 
                           file.includes('Stats') || 
                           file.includes('dashboard') ||
                           file.includes('analytics') ||
                           file.includes('metrics');
    
    const isSingleItem = file.includes('/[id]') || 
                        file.includes('/[') ||
                        file.includes('/[employeeId]') ||
                        file.includes('/[taskId]') ||
                        file.includes('/[storeId]');

    // Pattern 1: Fix response.ok block in loop - add error handling after success
    // Match: if (response.ok) { ... return ... } followed by catch/continue/}
    const okPattern = /(\s+if\s*\(\s*response\.ok\s*\)\s*\{[\s\S]*?return\s+NextResponse\.json\([^}]+\)\s*;\s*\})(\s*)(catch|continue|})/g;
    
    if (okPattern.test(content)) {
      let emptyData = '[]';
      let emptyMsg = 'No data found';
      
      if (isStatsEndpoint) {
        emptyData = `{
              total: 0,
              active: 0,
              inactive: 0
            }`;
        emptyMsg = 'No statistics available';
      } else if (isListEndpoint) {
        emptyData = '[]';
        emptyMsg = 'No data found';
      }
      
      const errorHandling = `

          // Handle 404 - return appropriate response
          if (response.status === 404) {
            ${isSingleItem ? `return NextResponse.json(
              {
                success: false,
                error: 'Resource not found',
                message: 'Resource not found'
              },
              { status: 404 }
            )` : `return NextResponse.json({
              success: true,
              data: ${emptyData},
              message: '${emptyMsg}'
            })`}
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
            continue
          }

          // Handle 502/503/504 - service unavailable
          if ([502, 503, 504].includes(response.status)) {
            console.warn(\`Backend returned \${response.status}, trying next endpoint\`)
            continue
          }

          // Other errors - log and continue
          console.warn(\`Backend returned \${response.status}\`)
          continue`;

      content = content.replace(okPattern, `$1${errorHandling}$2$3`);
    }

    // Pattern 2: Fix else block after response.ok
    // Match: if (response.ok) { ... } else { ... }
    const elsePattern = /(\s+if\s*\(\s*response\.ok\s*\)\s*\{[\s\S]*?return\s+NextResponse\.json\([^}]+\)\s*;\s*\}\s*)\s*else\s*\{[\s\S]*?console\.warn\([^}]+\)[\s\S]*?\}/g;
    
    if (elsePattern.test(content) && !content.includes('if (response.status === 404)')) {
      let emptyData = '[]';
      let emptyMsg = 'No data found';
      
      if (isStatsEndpoint) {
        emptyData = `{
              total: 0,
              active: 0,
              inactive: 0
            }`;
        emptyMsg = 'No statistics available';
      } else if (isListEndpoint) {
        emptyData = '[]';
        emptyMsg = 'No data found';
      }
      
      const errorHandling = `

          // Handle 404 - return appropriate response
          if (response.status === 404) {
            ${isSingleItem ? `return NextResponse.json(
              {
                success: false,
                error: 'Resource not found',
                message: 'Resource not found'
              },
              { status: 404 }
            )` : `return NextResponse.json({
              success: true,
              data: ${emptyData},
              message: '${emptyMsg}'
            })`}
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
            continue
          }

          // Handle 502/503/504 - service unavailable
          if ([502, 503, 504].includes(response.status)) {
            console.warn(\`Backend returned \${response.status}, trying next endpoint\`)
            continue
          }

          // Other errors - log and continue
          console.warn(\`Backend returned \${response.status}\`)
          continue`;

      content = content.replace(elsePattern, `$1${errorHandling}`);
    }

    // Pattern 3: Fix final error return - check response status before returning 503
    const finalPatterns = [
      /(\/\/\s*All\s+backend\s+endpoints\s+failed[^\n]*\n[^\n]*\n[^\n]*return\s+NextResponse\.json\([\s\S]*?status:\s*503\s*\))/,
      /(\/\/\s*All\s+endpoints\s+failed[^\n]*\n[^\n]*\n[^\n]*return\s+NextResponse\.json\([\s\S]*?status:\s*503\s*\))/,
      /(console\.error\([^)]+\)\s*return\s+NextResponse\.json\([\s\S]*?status:\s*503\s*\))/,
    ];
    
    for (const finalPattern of finalPatterns) {
      if (finalPattern.test(content) && !content.includes('if (response?.status === 404)')) {
        let emptyData = '[]';
        let emptyMsg = 'No data found';
        
        if (isStatsEndpoint) {
          emptyData = `{
            total: 0,
            active: 0,
            inactive: 0
          }`;
          emptyMsg = 'No statistics available';
        } else if (isListEndpoint) {
          emptyData = '[]';
          emptyMsg = 'No data found';
        }
        
        const finalReplacement = `// All backend endpoints failed - determine error type
      if (response?.status === 404) {
        ${isSingleItem ? `return NextResponse.json(
          {
            success: false,
            error: 'Resource not found',
            message: 'Resource not found'
          },
          { status: 404 }
        )` : `return NextResponse.json({
          success: true,
          data: ${emptyData},
          message: '${emptyMsg}'
        })`}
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

        content = content.replace(finalPattern, finalReplacement);
        break;
      }
    }

    // Pattern 4: Fix simple if (!response || !response.ok) pattern
    const simplePattern = /(if\s*\(\s*!response\s*\|\|\s*!response\.ok\s*\)\s*\{[\s\S]*?return\s+NextResponse\.json\([\s\S]*?status:\s*503\s*\)\s*\})/;
    
    if (simplePattern.test(content) && !content.includes('if (response?.status === 404)')) {
      let emptyData = '[]';
      let emptyMsg = 'No data found';
      
      if (isStatsEndpoint) {
        emptyData = `{
            total: 0,
            active: 0,
            inactive: 0
          }`;
        emptyMsg = 'No statistics available';
      } else if (isListEndpoint) {
        emptyData = '[]';
        emptyMsg = 'No data found';
      }
      
      const simpleReplacement = `// All backend endpoints failed - determine error type
      if (response?.status === 404) {
        ${isSingleItem ? `return NextResponse.json(
          {
            success: false,
            error: 'Resource not found',
            message: 'Resource not found'
          },
          { status: 404 }
        )` : `return NextResponse.json({
          success: true,
          data: ${emptyData},
          message: '${emptyMsg}'
        })`}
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

      if (!response || !response.ok) {
        return NextResponse.json(`;

      content = content.replace(simplePattern, simpleReplacement);
    }
    
    if (content !== originalContent) {
      fs.writeFileSync(file, content, 'utf-8');
      fixedCount++;
      if (fixedCount % 10 === 0) {
        console.log(`✅ Fixed ${fixedCount} files...`);
      }
    } else {
      skippedCount++;
    }
  } catch (error) {
    errors.push({ file, error: error.message });
    console.error(`❌ Error processing ${file}:`, error.message);
  }
});

console.log(`\n✅ Fixed ${fixedCount} files`);
console.log(`⏭️  Skipped ${skippedCount} files (may already be fixed or have different pattern)`);
if (errors.length > 0) {
  console.log(`❌ Errors in ${errors.length} files:`);
  errors.slice(0, 10).forEach(e => console.log(`  - ${e.file}: ${e.error}`));
}


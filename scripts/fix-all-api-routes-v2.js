#!/usr/bin/env node
/**
 * Comprehensive script to fix 404/503 error handling in ALL API route files
 */

const fs = require('fs');
const { execSync } = require('child_process');

console.log('🔧 Starting comprehensive API error handling fix...\n');

// Find files that need fixing
const filesToFix = execSync('find packages -name "route.ts" -path "*/api/*" -type f | grep -v node_modules | xargs grep -l "if (response.ok)" | xargs grep -L "if (response.status === 404)"', { encoding: 'utf-8' })
  .trim()
  .split('\n')
  .filter(f => f && fs.existsSync(f));

console.log(`Found ${filesToFix.length} files to fix\n`);

let fixedCount = 0;
const errors = [];

filesToFix.forEach((file, index) => {
  try {
    let content = fs.readFileSync(file, 'utf-8');
    const originalContent = content;
    
    // Skip if already fixed
    if (content.includes('if (response.status === 404)') && content.includes('if (response.status === 429)')) {
      return;
    }
    
    // Determine endpoint type
    const isListEndpoint = !file.includes('/[id]') && 
                          !file.includes('/[') && 
                          !file.includes('/[employeeId]') && 
                          !file.includes('/[month]') &&
                          !file.includes('/[year]') &&
                          !file.includes('/[taskId]') &&
                          !file.includes('/[storeId]') &&
                          !file.includes('/[claimId]');
    
    const isStatsEndpoint = file.includes('stats') || 
                           file.includes('Stats') || 
                           file.includes('dashboard') ||
                           file.includes('analytics') ||
                           file.includes('metrics');
    
    const isSingleItem = file.includes('/[id]') || 
                        file.includes('/[') ||
                        file.includes('/[employeeId]') ||
                        file.includes('/[taskId]') ||
                        file.includes('/[storeId]') ||
                        file.includes('/[claimId]');

    // Pattern 1: Fix response.ok block followed by catch/continue
    // Match: if (response.ok) { ... return ... } followed by } catch or } continue
    const pattern1 = /(\s+if\s*\(\s*response\.ok\s*\)\s*\{[\s\S]*?return\s+NextResponse\.json\([^}]+\)\s*;\s*\})(\s*)(catch|continue|})/;
    
    if (pattern1.test(content)) {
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

      content = content.replace(pattern1, `$1${errorHandling}$2$3`);
    }

    // Pattern 2: Fix else block after response.ok
    const pattern2 = /(\s+if\s*\(\s*response\.ok\s*\)\s*\{[\s\S]*?return\s+NextResponse\.json\([^}]+\)\s*;\s*\}\s*)else\s*\{[\s\S]*?\}/;
    
    if (pattern2.test(content) && !content.includes('if (response.status === 404)')) {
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

      content = content.replace(pattern2, `$1${errorHandling}`);
    }

    // Pattern 3: Fix final error return
    const finalPatterns = [
      /(\/\/\s*All\s+backend\s+endpoints\s+failed[^\n]*\n[^\n]*\n[^\n]*return\s+NextResponse\.json\([\s\S]*?status:\s*503\s*\))/,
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
    
    if (content !== originalContent) {
      fs.writeFileSync(file, content, 'utf-8');
      fixedCount++;
      if (fixedCount % 20 === 0) {
        console.log(`✅ Fixed ${fixedCount} files...`);
      }
    }
  } catch (error) {
    errors.push({ file, error: error.message });
  }
});

console.log(`\n✅ Fixed ${fixedCount} files`);
if (errors.length > 0) {
  console.log(`❌ Errors in ${errors.length} files`);
  errors.slice(0, 5).forEach(e => console.log(`  - ${e.file}: ${e.error}`));
}


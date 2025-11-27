#!/usr/bin/env node
/**
 * Comprehensive script to fix ALL remaining API route files
 * Handles various code patterns and structures
 */

const fs = require('fs');
const { execSync } = require('child_process');

console.log('🔧 Fixing ALL remaining API route files...\n');

// Find all files that need fixing
const files = execSync('find packages -name "route.ts" -path "*/api/*" -type f | grep -v node_modules | xargs grep -l "if (response.ok)" | xargs grep -L "if (response.status === 404)"', { encoding: 'utf-8' })
  .trim()
  .split('\n')
  .filter(f => f && fs.existsSync(f));

console.log(`Found ${files.length} files to fix\n`);

let fixedCount = 0;
const errors = [];

files.forEach((file, index) => {
  try {
    let content = fs.readFileSync(file, 'utf-8');
    const originalContent = content;
    
    // Skip if already fixed
    if (content.includes('if (response.status === 404)') && content.includes('if (response.status === 429)')) {
      return;
    }
    
    // Determine endpoint type
    const isListEndpoint = !file.match(/\/\[[^\]]+\]/);
    const isStatsEndpoint = /stats|Stats|dashboard|analytics|metrics/.test(file);
    const isSingleItem = /\/\[[^\]]+\]/.test(file);
    
    // Determine empty data structure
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
    
    // Pattern 1: Fix response.ok block followed by catch/continue/}
    // Match: if (response.ok) { ... return ... } followed by whitespace and catch/continue/}
    const pattern1 = /(\s+if\s*\(\s*response\.ok\s*\)\s*\{[\s\S]*?return\s+NextResponse\.json\([^}]+\)\s*;\s*\})(\s+)(catch|continue|\})/g;
    
    let match1 = pattern1.exec(content);
    if (match1) {
      const errorHandling = isSingleItem ? `

          // Handle 404 - resource not found
          if (response.status === 404) {
            return NextResponse.json(
              {
                success: false,
                error: 'Resource not found',
                message: 'Resource not found'
              },
              { status: 404 }
            )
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
          continue` : `

          // Handle 404 - return appropriate response
          if (response.status === 404) {
            return NextResponse.json({
              success: true,
              data: ${emptyData},
              message: '${emptyMsg}'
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
    const pattern2 = /(\s+if\s*\(\s*response\.ok\s*\)\s*\{[\s\S]*?return\s+NextResponse\.json\([^}]+\)\s*;\s*\}\s*)else\s*\{[\s\S]*?\}/g;
    
    if (pattern2.test(content) && !content.includes('if (response.status === 404)')) {
      const errorHandling = isSingleItem ? `

          // Handle 404 - resource not found
          if (response.status === 404) {
            return NextResponse.json(
              {
                success: false,
                error: 'Resource not found',
                message: 'Resource not found'
              },
              { status: 404 }
            )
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
          continue` : `

          // Handle 404 - return appropriate response
          if (response.status === 404) {
            return NextResponse.json({
              success: true,
              data: ${emptyData},
              message: '${emptyMsg}'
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

    // Pattern 3: Fix final error return - multiple patterns
    const finalPatterns = [
      /(\/\/\s*All\s+backend\s+endpoints\s+failed[^\n]*\n[^\n]*\n[^\n]*return\s+NextResponse\.json\([\s\S]*?status:\s*503\s*\))/,
      /(\/\/\s*All\s+endpoints\s+failed[^\n]*\n[^\n]*\n[^\n]*return\s+NextResponse\.json\([\s\S]*?status:\s*503\s*\))/,
      /(console\.error\([^)]+\)\s*return\s+NextResponse\.json\([\s\S]*?status:\s*503\s*\))/,
      /(\/\/\s*If\s+all\s+endpoints\s+failed[^\n]*\n[^\n]*\n[^\n]*return\s+NextResponse\.json\([\s\S]*?status:\s*503\s*\))/,
    ];
    
    for (const finalPattern of finalPatterns) {
      if (finalPattern.test(content) && !content.includes('if (response?.status === 404)')) {
        const finalReplacement = isSingleItem ? `// All backend endpoints failed - determine error type
      if (response?.status === 404) {
        return NextResponse.json(
          {
            success: false,
            error: 'Resource not found',
            message: 'Resource not found'
          },
          { status: 404 }
        )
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
      return NextResponse.json(` : `// All backend endpoints failed - determine error type
      if (response?.status === 404) {
        return NextResponse.json({
          success: true,
          data: ${emptyData},
          message: '${emptyMsg}'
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
        
        content = content.replace(finalPattern, finalReplacement);
        break;
      }
    }
    
    if (content !== originalContent) {
      fs.writeFileSync(file, content, 'utf-8');
      fixedCount++;
      if (fixedCount % 10 === 0) {
        console.log(`✅ Fixed ${fixedCount} files...`);
      }
    }
  } catch (error) {
    errors.push({ file, error: error.message });
    console.error(`❌ Error processing ${file}:`, error.message);
  }
});

console.log(`\n✅ Fixed ${fixedCount} files`);
console.log(`⏭️  Skipped ${files.length - fixedCount} files (may already be fixed)`);
if (errors.length > 0) {
  console.log(`❌ Errors in ${errors.length} files:`);
  errors.slice(0, 10).forEach(e => console.log(`  - ${e.file}: ${e.error}`));
}


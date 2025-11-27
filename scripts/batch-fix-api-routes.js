const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Find files that need fixing
const files = execSync('grep -rl "if (response.ok)" packages --include="route.ts" | grep -v "if (response.status === 404)"', { encoding: 'utf-8' })
  .trim()
  .split('\n')
  .filter(f => f && fs.existsSync(f));

console.log(`Found ${files.length} files to fix\n`);

let fixed = 0;

files.slice(0, 50).forEach(file => { // Process first 50 files
  try {
    let content = fs.readFileSync(file, 'utf-8');
    const original = content;
    
    // Determine endpoint type
    const isListEndpoint = !file.includes('/[id]') && !file.includes('/[');
    const isStatsEndpoint = file.includes('stats') || file.includes('Stats');
    const isSingleItem = file.includes('/[id]') || file.includes('/[');
    
    // Pattern: if (response.ok) { ... } without proper error handling
    const pattern = /(\s+if\s*\(\s*response\.ok\s*\)\s*\{[\s\S]*?return\s+NextResponse\.json\([^}]+\)\s*;\s*\})/g;
    
    if (pattern.test(content)) {
      // Determine empty data
      let emptyData = '[]';
      let emptyMsg = 'No data found';
      
      if (isStatsEndpoint) {
        emptyData = '{\n              total: 0,\n              active: 0,\n              inactive: 0\n            }';
        emptyMsg = 'No statistics available';
      } else if (isListEndpoint) {
        emptyData = '[]';
        emptyMsg = 'No data found';
      }
      
      // Add error handling after response.ok
      const replacement = `$1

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

      content = content.replace(pattern, replacement);
      
      // Fix final error return
      const finalPattern = /(\/\/\s*All\s+backend\s+endpoints\s+failed[^\n]*\n[^\n]*\n[^\n]*return\s+NextResponse\.json\([\s\S]*?status:\s*503\s*\))/;
      
      if (finalPattern.test(content) && !content.includes('if (response?.status === 404)')) {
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
      }
      
      if (content !== original) {
        fs.writeFileSync(file, content, 'utf-8');
        fixed++;
        console.log(`✅ Fixed: ${file}`);
      }
    }
  } catch (error) {
    console.error(`❌ Error: ${file} - ${error.message}`);
  }
});

console.log(`\n✅ Fixed ${fixed} files`);

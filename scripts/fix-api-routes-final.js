const fs = require('fs');
const { execSync } = require('child_process');

const files = execSync('find packages -name "route.ts" -path "*/api/*" -type f | grep -v node_modules | xargs grep -l "if (response.ok)" | xargs grep -L "if (response.status === 404)"', { encoding: 'utf-8' })
  .trim()
  .split('\n')
  .filter(f => f && fs.existsSync(f));

console.log(`Processing ${files.length} files...\n`);

let fixed = 0;

files.forEach(file => {
  try {
    let content = fs.readFileSync(file, 'utf-8');
    const orig = content;
    
    if (content.includes('if (response.status === 404)')) return;
    
    const isList = !file.includes('/[id]') && !file.includes('/[');
    const isStats = file.includes('stats') || file.includes('Stats') || file.includes('dashboard');
    const isSingle = file.includes('/[id]') || file.includes('/[');
    
    // Fix pattern: if (response.ok) { ... } followed by catch/continue
    const p1 = /(\s+if\s*\(\s*response\.ok\s*\)\s*\{[\s\S]*?return\s+NextResponse\.json\([^}]+\)\s*;\s*\})(\s+)(catch|continue|})/;
    if (p1.test(content)) {
      const empty = isStats ? '{ total: 0, active: 0, inactive: 0 }' : '[]';
      const msg = isStats ? 'No statistics available' : (isSingle ? 'Resource not found' : 'No data found');
      const handler = `

          if (response.status === 404) {
            ${isSingle ? `return NextResponse.json({ success: false, error: 'Resource not found', message: 'Resource not found' }, { status: 404 })` : `return NextResponse.json({ success: true, data: ${empty}, message: '${msg}' })`}
          }
          if (response.status === 429) {
            return NextResponse.json({ success: false, error: 'Rate limit exceeded', message: 'Too many requests. Please try again later.' }, { status: 429 })
          }
          if (response.status === 500) {
            console.error('Backend returned 500 error')
            continue
          }
          if ([502, 503, 504].includes(response.status)) {
            console.warn(\`Backend returned \${response.status}, trying next endpoint\`)
            continue
          }
          console.warn(\`Backend returned \${response.status}\`)
          continue`;
      content = content.replace(p1, `$1${handler}$2$3`);
    }
    
    // Fix final error return
    const p2 = /(\/\/\s*All\s+backend\s+endpoints\s+failed[^\n]*\n[^\n]*\n[^\n]*return\s+NextResponse\.json\([\s\S]*?status:\s*503\s*\))/;
    if (p2.test(content)) {
      const empty = isStats ? '{ total: 0, active: 0, inactive: 0 }' : '[]';
      const msg = isStats ? 'No statistics available' : (isSingle ? 'Resource not found' : 'No data found');
      const final = `// All backend endpoints failed - determine error type
      if (response?.status === 404) {
        ${isSingle ? `return NextResponse.json({ success: false, error: 'Resource not found', message: 'Resource not found' }, { status: 404 })` : `return NextResponse.json({ success: true, data: ${empty}, message: '${msg}' })`}
      }
      if (response?.status === 429) {
        return NextResponse.json({ success: false, error: 'Rate limit exceeded', message: 'Too many requests. Please try again later.' }, { status: 429 })
      }
      if (response?.status === 500) {
        return NextResponse.json({ success: false, error: 'Internal server error', message: 'Backend server error. Please try again later.' }, { status: 500 })
      }
      return NextResponse.json(`;
      content = content.replace(p2, final);
    }
    
    if (content !== orig) {
      fs.writeFileSync(file, content, 'utf-8');
      fixed++;
      if (fixed % 10 === 0) console.log(`Fixed ${fixed}...`);
    }
  } catch (e) {
    console.error(`Error: ${file} - ${e.message}`);
  }
});

console.log(`\n✅ Fixed ${fixed} files`);

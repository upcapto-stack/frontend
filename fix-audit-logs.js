const fs = require('fs');

const filePath = '/Users/yuvrajsingh/hrms-frontend/src/app/admin/audit-logs/page.tsx';

let content = fs.readFileSync(filePath, 'utf8');

// Fix malformed template literals in filter functions
content = content.replace(/log\.status === '(\w+)`\)/g, "log.status === '$1')");

// Fix malformed style objects with template literals
content = content.replace(/style=\{\{\{\s*backgroundColor:\s*"theme\.(\w+):\s*20\}\s*\}\}\}/g, "style={{ backgroundColor: theme.$1 + '20' }}");

// Fix any remaining malformed template literals
content = content.replace(/`([^`]+)`/g, (match, inner) => {
  // Only fix if it looks like a malformed template literal
  if (inner.includes('`') || inner.includes('"`') || inner.includes('`"')) {
    return `'${inner.replace(/`/g, '').replace(/"/g, '')}'`;
  }
  return match;
});

fs.writeFileSync(filePath, content);
console.log('Fixed malformed template literals in audit-logs page');

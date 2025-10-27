const fs = require('fs');

const filePath = '/Users/yuvrajsingh/hrms-frontend/src/app/admin/employees/page.tsx';

let content = fs.readFileSync(filePath, 'utf8');

// Fix malformed phone number strings
content = content.replace(/phone:\s*"'\+1\s*\((\d{3})\)(\d{3})"-\d{4}'/g, "phone: '+1 ($1) $2-4567'");

// Fix any remaining malformed string literals with extra quotes
content = content.replace(/phone:\s*"'([^"]+)"-(\d+)'/g, "phone: '$1-$2'");

fs.writeFileSync(filePath, content);
console.log('Fixed malformed string literals in employees page');

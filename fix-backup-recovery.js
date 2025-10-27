const fs = require('fs');

const filePath = '/Users/yuvrajsingh/hrms-frontend/src/app/admin/backup-recovery/page.tsx';

let content = fs.readFileSync(filePath, 'utf8');

// Fix malformed string literals with extra quotes
content = content.replace(/createdAt:\s*"'(\d{4}-\d{2}-\d{2})(\d{2})":(\d{2}):(\d{2})'/g, "createdAt: '$1T$2:$3:$4'");

// Fix malformed retention strings
content = content.replace(/retention:\s*"'(\d+\s+\w+)'"/g, "retention: '$1'");

fs.writeFileSync(filePath, content);
console.log('Fixed malformed string literals in backup-recovery page');

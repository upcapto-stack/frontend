/**
 * Script to batch update remaining fetch() calls to use safeFetch()
 * Run: node packages/hrms-mfe/scripts/batch-update-fetch-calls.js
 */

const fs = require('fs');
const path = require('path');

const filesToUpdate = [
  'app/payroll/salaries/preview/edit/page.tsx',
  'app/payroll/salaries/preview/deductions/page.tsx',
  'app/payroll/salaries/preview/deductions/add/page.tsx',
  'app/payroll/salaries/preview/adjustments/page.tsx',
  'app/payroll/reports/page.tsx',
  'app/payroll/process/preview/page.tsx',
  'app/payroll/locked/page.tsx',
  'app/payroll/approvals/page.tsx',
  'app/payroll/performance/preview/page.tsx',
  'app/roster/page.tsx',
  'app/roster/unified/page.tsx',
  'app/leaves/page.tsx',
  'app/leaves/apply/page.tsx',
  'app/hr/transfers/page.tsx',
  'app/hr/time-tracking/page.tsx',
  'app/hr/stores/page.tsx',
  'app/hr/recruitment/page.tsx',
  'app/hr/documents/page.tsx',
  'app/hr/attendance/page.tsx',
  'app/hr/assets/page.tsx',
  'app/employees/onboarding/bulk/page.tsx',
  'app/attendance/list/page.tsx',
  'app/compliance/settings/page.tsx',
];

const hrmsMfePath = path.join(__dirname, '..');

function updateFile(filePath) {
  const fullPath = path.join(hrmsMfePath, filePath);
  
  if (!fs.existsSync(fullPath)) {
    console.log(`⚠️  File not found: ${filePath}`);
    return false;
  }

  let content = fs.readFileSync(fullPath, 'utf8');
  let originalContent = content;
  let changes = 0;

  // Pattern 1: Simple GET fetch
  content = content.replace(
    /const response = await fetch\((['"`]\/api\/[^'"`]+['"`])\)\s*const data = await response\.json\(\)/g,
    (match, url) => {
      changes++;
      return `const { safeFetch } = await import('@/lib/api-utils')\n      const result = await safeFetch(${url})\n      const data = result`;
    }
  );

  // Pattern 2: GET fetch with options
  content = content.replace(
    /const response = await fetch\((['"`]\/api\/[^'"`]+['"`])([^}]+?)\)\s*const data = await response\.json\(\)/g,
    (match, url, options) => {
      if (!options.includes('method')) {
        changes++;
        return `const { safeFetch } = await import('@/lib/api-utils')\n      const result = await safeFetch(${url}${options})\n      const data = result`;
      }
      return match;
    }
  );

  // Pattern 3: POST/PUT/PATCH/DELETE fetch
  content = content.replace(
    /const response = await fetch\((['"`]\/api\/[^'"`]+['"`]),\s*\{[\s\S]*?method:\s*['"](POST|PUT|PATCH|DELETE)['"][\s\S]*?\}\s*\)\s*const data = await response\.json\(\)/g,
    (match) => {
      changes++;
      // Extract method and body
      const methodMatch = match.match(/method:\s*['"](POST|PUT|PATCH|DELETE)['"]/);
      const bodyMatch = match.match(/body:\s*(JSON\.stringify\([^}]+\)|[^,}]+)/);
      const method = methodMatch ? methodMatch[1] : 'POST';
      const body = bodyMatch ? bodyMatch[1] : '';
      
      // Extract URL
      const urlMatch = match.match(/fetch\((['"`]\/api\/[^'"`]+['"`])/);
      const url = urlMatch ? urlMatch[1] : '';
      
      return `const { safeFetch } = await import('@/lib/api-utils')\n      const result = await safeFetch(${url}, {\n        method: '${method}',\n        body: ${body}\n      })\n      const data = result`;
    }
  );

  // Pattern 4: Fix /api/employees to /api/hr/employees
  content = content.replace(/\/api\/employees/g, '/api/hr/employees');
  if (content !== originalContent && content.includes('/api/hr/employees')) {
    changes++;
  }

  // Pattern 5: Fix /api/stores to /api/hr/stores (if not already /api/hr/stores)
  content = content.replace(/\/api\/stores(?!\/hr)/g, '/api/hr/stores');
  if (content !== originalContent && content.includes('/api/hr/stores')) {
    changes++;
  }

  // Pattern 6: Update data.success checks to result.success
  content = content.replace(/if\s*\(\s*data\.success\s*\)/g, 'if (result.success)');
  content = content.replace(/if\s*\(\s*data\.success\s*&&\s*data\.data\s*\)/g, 'if (result.success && result.data)');
  content = content.replace(/data\.data/g, 'result.data');
  content = content.replace(/data\.error/g, 'result.error');
  content = content.replace(/data\.message/g, 'result.message');

  if (content !== originalContent) {
    fs.writeFileSync(fullPath, content, 'utf8');
    console.log(`✅ Updated ${filePath} (${changes} changes)`);
    return true;
  }

  return false;
}

console.log('🔄 Starting batch update of fetch() calls...\n');

let updated = 0;
let skipped = 0;

filesToUpdate.forEach(file => {
  if (updateFile(file)) {
    updated++;
  } else {
    skipped++;
  }
});

console.log(`\n✅ Complete! Updated: ${updated}, Skipped: ${skipped}`);
console.log('\n⚠️  Note: Please review the changes and test the updated files.');


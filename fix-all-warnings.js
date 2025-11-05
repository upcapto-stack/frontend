const fs = require('fs');
const path = require('path');

// Find all CRM files
const findFiles = (dir, fileList = []) => {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      findFiles(filePath, fileList);
    } else if (file.endsWith('.tsx')) {
      fileList.push(filePath);
    }
  });
  return fileList;
};

const crmDir = path.join(__dirname, 'packages/crm-mfe/app');
const files = findFiles(crmDir);

let fixedCount = 0;

files.forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');
  const originalContent = content;
  let modified = false;

  // Remove CardDescription if not used in JSX
  if (content.includes('CardDescription')) {
    const hasCardDescriptionInJSX = /<CardDescription|CardDescription\s*>/.test(content);
    if (!hasCardDescriptionInJSX) {
      content = content.replace(/,\s*CardDescription/g, '');
      content = content.replace(/CardDescription\s*,/g, '');
      content = content.replace(/\{\s*CardDescription\s*,/g, '{');
      content = content.replace(/CardDescription\s*\}/g, '}');
      modified = true;
    }
  }

  // Remove Badge if not used in JSX
  if (content.includes('Badge') && content.includes("from '@/components/ui/badge'")) {
    const hasBadgeInJSX = /<Badge|Badge\s*[<{]/g.test(content);
    if (!hasBadgeInJSX) {
      // Remove Badge import
      content = content.replace(/import\s*{\s*Badge\s*}\s*from\s*['"]@\/components\/ui\/badge['"];?\s*\n/g, '');
      content = content.replace(/,\s*Badge\s*/g, ' ');
      content = content.replace(/Badge\s*,/g, '');
      modified = true;
    }
  }

  // Remove unused icon imports (common patterns)
  const unusedIconPatterns = [
    { pattern: /\s*,\s*TrendingUp(?![,}])/g, check: /TrendingUp[^a-zA-Z]/ },
    { pattern: /\s*,\s*DollarSign(?![,}])/g, check: /DollarSign[^a-zA-Z]/ },
    { pattern: /\s*,\s*Calendar(?![,}])/g, check: /Calendar[^a-zA-Z]/ },
    { pattern: /\s*,\s*DollarIcon(?![,}])/g, check: /DollarIcon/ },
    { pattern: /\s*,\s*CalendarIcon(?![,}])/g, check: /CalendarIcon/ },
  ];

  unusedIconPatterns.forEach(({ pattern, check }) => {
    if (pattern.test(content) && !check.test(content)) {
      content = content.replace(pattern, '');
      modified = true;
    }
  });

  if (modified && content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    fixedCount++;
    console.log(`Fixed: ${path.relative(__dirname, filePath)}`);
  }
});

console.log(`\n✅ Fixed ${fixedCount} files`);


const fs = require('fs');
const path = require('path');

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
const adminDir = path.join(__dirname, 'packages/admin-mfe/app');
const files = [...findFiles(crmDir), ...findFiles(adminDir)];

let fixedCount = 0;

files.forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');
  const originalContent = content;
  let modified = false;

  // Remove unused variables (const declarations that are never used)
  const unusedVars = [
    'communicationTrends',
    'channelPerformance',
    'topPerformers',
    'customerSatisfaction',
    'peakHours',
    'templates',
    'handleTemplateSelect',
    'eventsetEventFilter',
  ];

  unusedVars.forEach(varName => {
    // Match const declarations for this variable
    const varPattern = new RegExp(`const\\s+${varName}\\s*=[^;]+;`, 'g');
    const matches = content.match(varPattern);
    
    if (matches) {
      // Check if variable is used elsewhere
      const usagePattern = new RegExp(`\\b${varName}\\b`, 'g');
      const allMatches = content.match(usagePattern);
      
      // If only appears in declaration, remove it
      if (allMatches && allMatches.length <= matches.length) {
        matches.forEach(match => {
          // Remove the entire const declaration
          content = content.replace(match, '');
          modified = true;
        });
      }
    }
  });

  // Remove unused mounted state
  if (content.includes("const [mounted, setMounted]") && !content.match(/mounted[^a-zA-Z]/g)) {
    content = content.replace(/const\s+\[mounted,\s*setMounted\]\s*=\s*useState\(false\)\s*;?\s*\n/g, '');
    content = content.replace(/useEffect\(\(\)\s*=>\s*{\s*setMounted\(true\)\s*},\s*\[\]\)\s*;?\s*\n/g, '');
    content = content.replace(/if\s*\(!mounted\)\s*return\s*null\s*;?\s*\n/g, '');
    modified = true;
  }

  // Remove unused Trash2 imports if not used
  if (content.includes('Trash2') && !content.match(/Trash2[^a-zA-Z]/g)) {
    content = content.replace(/,\s*Trash2\s*/g, ' ');
    content = content.replace(/Trash2\s*,/g, '');
    content = content.replace(/\{\s*Trash2\s*\}/g, '{}');
    modified = true;
  }

  // Remove unused Tabs components if not used
  if (content.includes('Tabs') && !content.match(/<Tabs|Tabs\s*[<{]/g)) {
    content = content.replace(/,\s*Tabs\s*/g, ' ');
    content = content.replace(/Tabs\s*,/g, '');
    content = content.replace(/,\s*TabsContent\s*/g, ' ');
    content = content.replace(/TabsContent\s*,/g, '');
    content = content.replace(/,\s*TabsList\s*/g, ' ');
    content = content.replace(/TabsList\s*,/g, '');
    content = content.replace(/,\s*TabsTrigger\s*/g, ' ');
    content = content.replace(/TabsTrigger\s*,/g, '');
    modified = true;
  }

  // Remove unused Button, Input if not used
  if (content.includes("from '@/components/ui/button'") && !content.match(/<Button|Button\s*[<{]/g)) {
    content = content.replace(/import\s*{\s*Button\s*}\s*from\s*['"]@\/components\/ui\/button['"];?\s*\n/g, '');
    modified = true;
  }

  if (content.includes("from '@/components/ui/input'") && !content.match(/<Input|Input\s*[<{]/g)) {
    content = content.replace(/import\s*{\s*Input\s*}\s*from\s*['"]@\/components\/ui\/input['"];?\s*\n/g, '');
    modified = true;
  }

  // Clean up empty imports
  content = content.replace(/,\s*,/g, ',');
  content = content.replace(/{\s*,/g, '{');
  content = content.replace(/,\s*}/g, '}');
  content = content.replace(/{\s*}/g, '');

  if (modified && content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    fixedCount++;
    console.log(`Fixed: ${path.relative(__dirname, filePath)}`);
  }
});

console.log(`\n✅ Fixed ${fixedCount} files`);


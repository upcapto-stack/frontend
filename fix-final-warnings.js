const fs = require('fs');
const path = require('path');

const filesToFix = [
  'packages/crm-mfe/app/customers/settings/page.tsx',
  'packages/crm-mfe/app/customers/vip/page.tsx',
  'packages/crm-mfe/app/customers/add/page.tsx',
  'packages/crm-mfe/app/customers/active/page.tsx',
  'packages/crm-mfe/app/customers/[id]/page.tsx',
  'packages/crm-mfe/app/customers/segments/page.tsx',
  'packages/crm-mfe/app/pipeline/page.tsx',
  'packages/crm-mfe/app/communication/compose/page.tsx',
  'packages/admin-mfe/app/roles/page.tsx',
];

filesToFix.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (!fs.existsSync(filePath)) return;

  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;

  // Remove Trash2 if not used
  if (content.includes('Trash2') && !content.match(/<Trash2|Trash2\s*[<{]/g)) {
    content = content.replace(/,\s*Trash2\s*/g, ' ');
    content = content.replace(/Trash2\s*,/g, '');
    content = content.replace(/\{\s*Trash2\s*\}/g, '{}');
    modified = true;
  }

  // Remove Calendar3 if not used
  if (content.includes('Calendar3') && !content.match(/Calendar3[^a-zA-Z]/g)) {
    content = content.replace(/,\s*Calendar3\s*/g, ' ');
    content = content.replace(/Calendar3\s*,/g, '');
    modified = true;
  }

  // Remove Tabs components if not used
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

  // Remove Button/Input if not used
  if (content.includes("from '@/components/ui/button'") && !content.match(/<Button|Button\s*[<{]/g)) {
    content = content.replace(/import\s*{\s*Button\s*}\s*from\s*['"]@\/components\/ui\/button['"];?\s*\n/g, '');
    modified = true;
  }

  if (content.includes("from '@/components/ui/input'") && !content.match(/<Input|Input\s*[<{]/g)) {
    content = content.replace(/import\s*{\s*Input\s*}\s*from\s*['"]@\/components\/ui\/input['"];?\s*\n/g, '');
    modified = true;
  }

  // Clean up
  content = content.replace(/,\s*,/g, ',');
  content = content.replace(/{\s*,/g, '{');
  content = content.replace(/,\s*}/g, '}');

  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Fixed: ${file}`);
  }
});

console.log('Done!');


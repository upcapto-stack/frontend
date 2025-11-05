const fs = require('fs');
const path = require('path');

// Find all CRM files with CardDescription or Badge imports
const crmFiles = [
  'packages/crm-mfe/app/analytics/page.tsx',
  'packages/crm-mfe/app/appointments/page.tsx',
  'packages/crm-mfe/app/appointments/today/page.tsx',
  'packages/crm-mfe/app/activities/page.tsx',
  'packages/crm-mfe/app/automation/page.tsx',
  'packages/crm-mfe/app/calendar/page.tsx',
  'packages/crm-mfe/app/campaigns/all/page.tsx',
  'packages/crm-mfe/app/campaigns/analytics/page.tsx',
  'packages/crm-mfe/app/campaigns/email/page.tsx',
  'packages/crm-mfe/app/campaigns/page.tsx',
  'packages/crm-mfe/app/campaigns/sms/page.tsx',
  'packages/crm-mfe/app/campaigns/social/page.tsx',
  'packages/crm-mfe/app/communication/analytics/page.tsx',
  'packages/crm-mfe/app/communication/compose/page.tsx',
  'packages/crm-mfe/app/communication/page.tsx',
  'packages/crm-mfe/app/communications/page.tsx',
  'packages/crm-mfe/app/contacts/page.tsx',
  'packages/crm-mfe/app/conversion/page.tsx',
  'packages/crm-mfe/app/customers/[id]/page.tsx',
  'packages/crm-mfe/app/customers/active/page.tsx',
  'packages/crm-mfe/app/customers/add/page.tsx',
  'packages/crm-mfe/app/customers/all/page.tsx',
  'packages/crm-mfe/app/customers/analytics/page.tsx',
  'packages/crm-mfe/app/customers/new/page.tsx',
  'packages/crm-mfe/app/customers/page.tsx',
  'packages/crm-mfe/app/customers/segments/page.tsx',
  'packages/crm-mfe/app/customers/settings/page.tsx',
  'packages/crm-mfe/app/customers/vip/page.tsx',
  'packages/crm-mfe/app/dashboard/page.tsx',
];

crmFiles.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (!fs.existsSync(filePath)) return;

  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;

  // Remove CardDescription if not used
  if (content.includes('CardDescription') && !content.match(/CardDescription[^a-zA-Z]/g)) {
    content = content.replace(/,\s*CardDescription/g, '');
    content = content.replace(/CardDescription\s*,/g, '');
    content = content.replace(/CardDescription\s*}/g, '}');
    modified = true;
  }

  // Remove Badge if not used (simple check)
  if (content.includes('import.*Badge') && !content.match(/<Badge|Badge\s*[<{]/g)) {
    content = content.replace(/,\s*Badge/g, '');
    content = content.replace(/Badge\s*,/g, '');
    content = content.replace(/Badge\s*}/g, '}');
    modified = true;
  }

  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Fixed: ${file}`);
  }
});

console.log('Done!');


const fs = require('fs');
const path = require('path');

// Files to fix
const filesToFix = [
  'packages/admin-mfe/app/tenant/analytics/page.tsx',
  'packages/admin-mfe/app/tenant/backup/page.tsx',
  'packages/admin-mfe/app/tenant/billing/page.tsx',
  'packages/admin-mfe/app/tenant/branding/page.tsx',
  'packages/admin-mfe/app/tenant/compliance/page.tsx',
  'packages/admin-mfe/app/tenant/dashboard/page.tsx',
  'packages/admin-mfe/app/tenant/isolation/page.tsx',
  'packages/admin-mfe/app/tenant/limits/page.tsx',
  'packages/admin-mfe/app/tenant/migration/page.tsx',
  'packages/admin-mfe/app/tenant/onboarding/page.tsx',
  'packages/admin-mfe/app/tenant/restore/page.tsx',
  'packages/admin-mfe/app/tenant/scaling/page.tsx',
  'packages/admin-mfe/app/tenant/security/page.tsx',
  'packages/admin-mfe/app/tenant/settings/page.tsx',
  'packages/admin-mfe/app/integration/analytics/page.tsx',
  'packages/admin-mfe/app/integration/apis/page.tsx',
  'packages/admin-mfe/app/integration/custom/page.tsx',
  'packages/admin-mfe/app/integration/deployment/page.tsx',
  'packages/admin-mfe/app/integration/docs/page.tsx',
  'packages/admin-mfe/app/integration/errors/page.tsx',
  'packages/admin-mfe/app/integration/monitoring/page.tsx',
  'packages/admin-mfe/app/integration/performance/page.tsx',
  'packages/admin-mfe/app/integration/security/page.tsx',
  'packages/admin-mfe/app/integration/sync/page.tsx',
  'packages/admin-mfe/app/integration/third-party/page.tsx',
  'packages/admin-mfe/app/integration/troubleshooting/page.tsx',
  'packages/admin-mfe/app/integration/versions/page.tsx',
  'packages/admin-mfe/app/integration/webhooks/page.tsx',
  'packages/admin-mfe/app/security/access/page.tsx',
  'packages/admin-mfe/app/security/audit/page.tsx',
  'packages/admin-mfe/app/security/compliance/page.tsx',
  'packages/admin-mfe/app/security/dashboard/page.tsx',
  'packages/admin-mfe/app/security/data-protection/page.tsx',
  'packages/admin-mfe/app/security/encryption/page.tsx',
  'packages/admin-mfe/app/security/incidents/page.tsx',
  'packages/admin-mfe/app/security/monitoring/page.tsx',
  'packages/admin-mfe/app/security/penetration/page.tsx',
  'packages/admin-mfe/app/security/policies/page.tsx',
  'packages/admin-mfe/app/security/reporting/page.tsx',
  'packages/admin-mfe/app/security/risk/page.tsx',
  'packages/admin-mfe/app/security/threats/page.tsx',
  'packages/admin-mfe/app/security/training/page.tsx',
  'packages/admin-mfe/app/security/vulnerabilities/page.tsx',
  'packages/admin-mfe/app/system/audit/page.tsx',
  'packages/admin-mfe/app/system/backup-schedule/page.tsx',
  'packages/admin-mfe/app/system/health-check/page.tsx',
  'packages/admin-mfe/app/system/licensing/page.tsx',
  'packages/admin-mfe/app/system/patches/page.tsx',
  'packages/admin-mfe/app/system/performance/page.tsx',
  'packages/admin-mfe/app/system/restore-points/page.tsx',
  'packages/admin-mfe/app/system/updates/page.tsx',
  'packages/admin-mfe/app/theme-manager/page.tsx',
];

filesToFix.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (!fs.existsSync(filePath)) {
    console.log(`Skipping ${file} - not found`);
    return;
  }

  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;

  // Remove unused icon aliases
  const patterns = [
    /\s*,\s*Eye as EyeIcon/g,
    /\s*,\s*Edit as EditIcon/g,
    /\s*,\s*Trash2 as TrashIcon/g,
    /\s*,\s*Plus as PlusIcon/g,
    /\s*,\s*Monitor as MonitorIcon/g,
    /\s*,\s*Settings as SettingsIcon/g,
    /\s*,\s*Search as SearchIcon/g,
    /\s*,\s*Filter as FilterIcon/g,
    /\s*,\s*User as UserIcon/g,
    /\s*,\s*Users as UsersIcon/g,
    /\s*,\s*Building2 as BuildingIcon/g,
    /\s*,\s*DollarSign as DollarIcon/g,
    /\s*,\s*BarChart3 as BarChartIcon/g,
    /\s*,\s*Activity as ActivityIcon/g,
    /\s*,\s*Clock as ClockIcon/g,
    /\s*,\s*Shield as ShieldIcon/g,
    /\s*,\s*Star as StarIcon/g,
    /\s*,\s*Globe as GlobeIcon/g,
    /\s*,\s*AlertCircle as AlertCircleIcon/g,
    /\s*,\s*Check as CheckIcon/g,
    /\s*,\s*X as XIcon/g,
    /\s*,\s*Lock as LockIcon/g,
    /\s*,\s*Info as InfoIcon/g,
  ];

  patterns.forEach(pattern => {
    if (pattern.test(content)) {
      content = content.replace(pattern, '');
      modified = true;
    }
  });

  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Fixed: ${file}`);
  }
});

console.log('Done!');


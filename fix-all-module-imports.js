#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Common Lucide React icons that are frequently used but often missing
const COMMON_ICONS = [
  'CheckCircle',
  'AlertTriangle', 
  'TrendingUp',
  'TrendingDown',
  'ArrowUpRight',
  'ArrowDownRight',
  'ArrowLeft',
  'ArrowRight',
  'Plus',
  'Minus',
  'Edit',
  'Trash2',
  'Eye',
  'EyeOff',
  'Search',
  'Filter',
  'Download',
  'Upload',
  'Settings',
  'User',
  'Users',
  'Building2',
  'Package',
  'ShoppingCart',
  'DollarSign',
  'BarChart3',
  'PieChart',
  'LineChart',
  'Activity',
  'Clock',
  'Calendar',
  'Bell',
  'Mail',
  'Phone',
  'MapPin',
  'Shield',
  'Lock',
  'Unlock',
  'Key',
  'Database',
  'Server',
  'HardDrive',
  'Wifi',
  'Monitor',
  'Smartphone',
  'Tablet',
  'Crown',
  'Target',
  'Zap',
  'Star',
  'Award',
  'Heart',
  'Globe',
  'FileText',
  'Receipt',
  'Wallet',
  'CreditCard',
  'Banknote',
  'Calculator',
  'RefreshCw',
  'ChevronRight',
  'ChevronDown',
  'ChevronUp',
  'ChevronLeft',
  'MoreHorizontal',
  'X',
  'Menu',
  'Home',
  'LayoutDashboard',
  'MessageSquare',
  'HelpCircle',
  'Info',
  'AlertCircle',
  'XCircle',
  'Check',
  'X as XIcon',
  'Menu as MenuIcon',
  'Settings as SettingsIcon',
  'Eye as EyeIcon',
  'Edit as EditIcon',
  'Trash2 as TrashIcon',
  'Plus as PlusIcon',
  'Minus as MinusIcon',
  'Search as SearchIcon',
  'Filter as FilterIcon',
  'Download as DownloadIcon',
  'Upload as UploadIcon',
  'User as UserIcon',
  'Users as UsersIcon',
  'Building2 as BuildingIcon',
  'Package as PackageIcon',
  'ShoppingCart as ShoppingCartIcon',
  'DollarSign as DollarIcon',
  'BarChart3 as BarChartIcon',
  'PieChart as PieChartIcon',
  'LineChart as LineChartIcon',
  'Activity as ActivityIcon',
  'Clock as ClockIcon',
  'Calendar as CalendarIcon',
  'Bell as BellIcon',
  'Mail as MailIcon',
  'Phone as PhoneIcon',
  'MapPin as MapPinIcon',
  'Shield as ShieldIcon',
  'Lock as LockIcon',
  'Unlock as UnlockIcon',
  'Key as KeyIcon',
  'Database as DatabaseIcon',
  'Server as ServerIcon',
  'HardDrive as HardDriveIcon',
  'Wifi as WifiIcon',
  'Monitor as MonitorIcon',
  'Smartphone as SmartphoneIcon',
  'Tablet as TabletIcon',
  'Crown as CrownIcon',
  'Target as TargetIcon',
  'Zap as ZapIcon',
  'Star as StarIcon',
  'Award as AwardIcon',
  'Heart as HeartIcon',
  'Globe as GlobeIcon',
  'FileText as FileTextIcon',
  'Receipt as ReceiptIcon',
  'Wallet as WalletIcon',
  'CreditCard as CreditCardIcon',
  'Banknote as BanknoteIcon',
  'Calculator as CalculatorIcon',
  'RefreshCw as RefreshIcon',
  'ChevronRight as ChevronRightIcon',
  'ChevronDown as ChevronDownIcon',
  'ChevronUp as ChevronUpIcon',
  'ChevronLeft as ChevronLeftIcon',
  'MoreHorizontal as MoreHorizontalIcon',
  'Home as HomeIcon',
  'LayoutDashboard as LayoutDashboardIcon',
  'MessageSquare as MessageSquareIcon',
  'HelpCircle as HelpCircleIcon',
  'Info as InfoIcon',
  'AlertCircle as AlertCircleIcon',
  'XCircle as XCircleIcon',
  'Check as CheckIcon'
];

function findTsxFiles(dir) {
  const files = [];
  const items = fs.readdirSync(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules') {
      files.push(...findTsxFiles(fullPath));
    } else if (item.endsWith('.tsx') || item.endsWith('.ts')) {
      files.push(fullPath);
    }
  }
  
  return files;
}

function fixImports(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    
    // Check if file uses any of the common icons
    const usedIcons = [];
    for (const icon of COMMON_ICONS) {
      const cleanIcon = icon.replace(/\s+as\s+\w+$/, ''); // Remove 'as Alias' part
      if (content.includes(cleanIcon) && !content.includes(`import { ${cleanIcon}`)) {
        usedIcons.push(icon);
      }
    }
    
    if (usedIcons.length === 0) {
      return false; // No missing imports
    }
    
    // Find existing lucide-react import
    const lucideImportRegex = /import\s*{\s*([^}]+)\s*}\s*from\s*['"]lucide-react['"]/;
    const match = content.match(lucideImportRegex);
    
    if (match) {
      // Add missing icons to existing import
      const existingImports = match[1].split(',').map(imp => imp.trim());
      const newImports = [...new Set([...existingImports, ...usedIcons])];
      const newImportStatement = `import { ${newImports.join(', ')} } from 'lucide-react'`;
      content = content.replace(lucideImportRegex, newImportStatement);
      modified = true;
    } else {
      // Add new lucide-react import
      const newImportStatement = `import { ${usedIcons.join(', ')} } from 'lucide-react'\n`;
      
      // Find the best place to insert the import
      const lines = content.split('\n');
      let insertIndex = 0;
      
      // Look for existing imports
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].startsWith('import ') || lines[i].startsWith("import ")) {
          insertIndex = i + 1;
        }
      }
      
      lines.splice(insertIndex, 0, newImportStatement);
      content = lines.join('\n');
      modified = true;
    }
    
    if (modified) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`✅ Fixed imports in: ${filePath}`);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error(`❌ Error processing ${filePath}:`, error.message);
    return false;
  }
}

function processDirectory(dir) {
  console.log(`🔍 Processing directory: ${dir}`);
  
  const files = findTsxFiles(dir);
  let fixedCount = 0;
  
  for (const file of files) {
    if (fixImports(file)) {
      fixedCount++;
    }
  }
  
  console.log(`✅ Fixed ${fixedCount} files in ${dir}`);
  return fixedCount;
}

function main() {
  console.log('🚀 Starting comprehensive import fix for all modules...\n');
  
  const rootDir = process.cwd();
  const packagesDir = path.join(rootDir, 'packages');
  
  if (!fs.existsSync(packagesDir)) {
    console.error('❌ Packages directory not found!');
    process.exit(1);
  }
  
  let totalFixed = 0;
  
  // Process each package
  const packages = fs.readdirSync(packagesDir);
  
  for (const packageName of packages) {
    const packagePath = path.join(packagesDir, packageName);
    const stat = fs.statSync(packagePath);
    
    if (stat.isDirectory() && !packageName.startsWith('.')) {
      console.log(`\n📦 Processing package: ${packageName}`);
      const fixed = processDirectory(packagePath);
      totalFixed += fixed;
    }
  }
  
  console.log(`\n🎉 Import fix complete!`);
  console.log(`📊 Total files fixed: ${totalFixed}`);
  console.log(`\n✨ All modules should now have proper Lucide React icon imports!`);
}

if (require.main === module) {
  main();
}

module.exports = { fixImports, processDirectory };

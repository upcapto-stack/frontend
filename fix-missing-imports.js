const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Common Lucide React icons that might be missing
const commonIcons = [
  'Mail', 'MessageSquare', 'Bell', 'Phone', 'Calendar', 'Clock', 'User', 'Users',
  'Settings', 'Search', 'Filter', 'Plus', 'Minus', 'Edit', 'Trash2', 'Eye',
  'Save', 'X', 'Check', 'AlertCircle', 'CheckCircle', 'TrendingUp', 'BarChart3',
  'PieChart', 'Activity', 'Zap', 'Crown', 'Shield', 'Home', 'Workflow',
  'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'ExternalLink', 'Copy',
  'Share', 'Download', 'RefreshCw', 'Database', 'FileText', 'Code', 'Link',
  'VolumeX', 'Volume1', 'Play', 'Pause', 'Stop', 'SkipBack', 'SkipForward',
  'Repeat', 'Shuffle', 'Megaphone', 'Target', 'Building', 'MapPin', 'DollarSign'
];

function findMissingImports(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const missingImports = [];
    
    // Find all lucide-react imports
    const importMatch = content.match(/import\s*{\s*([^}]+)\s*}\s*from\s*['"]lucide-react['"]/);
    if (!importMatch) return [];
    
    const importedIcons = importMatch[1]
      .split(',')
      .map(icon => icon.trim().replace(/\s+as\s+\w+/, ''))
      .filter(icon => icon.length > 0);
    
    // Find all icon usage in the file
    for (const icon of commonIcons) {
      if (content.includes(icon) && !importedIcons.includes(icon)) {
        missingImports.push(icon);
      }
    }
    
    return missingImports;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    return [];
  }
}

function fixMissingImports(filePath, missingImports) {
  if (missingImports.length === 0) return;
  
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Find the lucide-react import line
    const importMatch = content.match(/(import\s*{\s*)([^}]+)(\s*}\s*from\s*['"]lucide-react['"])/);
    if (importMatch) {
      const existingImports = importMatch[2].trim();
      const newImports = [...new Set([...existingImports.split(',').map(i => i.trim()), ...missingImports])]
        .filter(icon => icon.length > 0)
        .join(',\n  ');
      
      const newImportLine = `${importMatch[1]}${newImports}${importMatch[3]}`;
      content = content.replace(importMatch[0], newImportLine);
      
      fs.writeFileSync(filePath, content);
      console.log(`Fixed imports in ${filePath}: ${missingImports.join(', ')}`);
    }
  } catch (error) {
    console.error(`Error fixing imports in ${filePath}:`, error.message);
  }
}

function processDirectory(dirPath) {
  const files = fs.readdirSync(dirPath);
  
  for (const file of files) {
    const filePath = path.join(dirPath, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      processDirectory(filePath);
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      const missingImports = findMissingImports(filePath);
      if (missingImports.length > 0) {
        fixMissingImports(filePath, missingImports);
      }
    }
  }
}

// Process the shell package
const shellPath = path.join(__dirname, 'packages', 'shell', 'app');
console.log('Fixing missing imports in shell package...');
processDirectory(shellPath);
console.log('Import fixing completed!');
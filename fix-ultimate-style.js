const fs = require('fs');
const path = require('path');

function fixSyntaxErrors(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Fix malformed style objects where style attribute is missing opening {
    const stylePatterns = [
      // Pattern: className="..." \n                  borderColor: safeTheme.border, -> className="..." \n                  style={{ borderColor: safeTheme.border,
      { 
        regex: /className="[^"]*"\s*\n\s*borderColor:\s*([^,]+),/g, 
        replacement: 'className="$1"\n                  style={{ borderColor: $1,' 
      },
      // Pattern: className="..." \n                  color: safeTheme.textPrimary -> className="..." \n                  style={{ color: safeTheme.textPrimary
      { 
        regex: /className="[^"]*"\s*\n\s*color:\s*([^}]+)/g, 
        replacement: 'className="$1"\n                  style={{ color: $1' 
      },
      // Pattern: className="..." \n                  backgroundColor: theme.backgroundSecondary -> className="..." \n                  style={{ backgroundColor: theme.backgroundSecondary
      { 
        regex: /className="[^"]*"\s*\n\s*backgroundColor:\s*([^}]+)/g, 
        replacement: 'className="$1"\n                  style={{ backgroundColor: $1' 
      },
      // Pattern: className="..." \n                  color: theme.textSecondary -> className="..." \n                  style={{ color: theme.textSecondary
      { 
        regex: /className="[^"]*"\s*\n\s*color:\s*([^}]+)/g, 
        replacement: 'className="$1"\n                  style={{ color: $1' 
      },
    ];

    stylePatterns.forEach(pattern => {
      const newContent = content.replace(pattern.regex, pattern.replacement);
      if (newContent !== content) {
        content = newContent;
        modified = true;
      }
    });

    // Fix malformed className attributes with missing quotes
    const classNamePatterns = [
      // Pattern: className= text-xs font-medium" -> className="text-xs font-medium"
      { regex: /className=\s+([a-zA-Z0-9\s\-_]+)"/g, replacement: 'className="$1"' },
      // Pattern: className= h-6 w-6 text-white" -> className="h-6 w-6 text-white"
      { regex: /className=\s+([a-zA-Z0-9\s\-_]+)"/g, replacement: 'className="$1"' },
      // Pattern: className= p-6 rounded-lg border" -> className="p-6 rounded-lg border"
      { regex: /className=\s+([a-zA-Z0-9\s\-_]+)"/g, replacement: 'className="$1"' },
      // Pattern: className= flex-1" -> className="flex-1"
      { regex: /className=\s+([a-zA-Z0-9\s\-_]+)"/g, replacement: 'className="$1"' },
      // Pattern: className= h-4 w-4" -> className="h-4 w-4"
      { regex: /className=\s+([a-zA-Z0-9\s\-_]+)"/g, replacement: 'className="$1"' },
      // Pattern: className= h-5 w-5" -> className="h-5 w-5"
      { regex: /className=\s+([a-zA-Z0-9\s\-_]+)"/g, replacement: 'className="$1"' },
      // Pattern: className= grid grid-cols-2 gap-2 text-xs" -> className="grid grid-cols-2 gap-2 text-xs"
      { regex: /className=\s+([a-zA-Z0-9\s\-_]+)"/g, replacement: 'className="$1"' },
      // Pattern: className= flex items-center justify-between" -> className="flex items-center justify-between"
      { regex: /className=\s+([a-zA-Z0-9\s\-_]+)"/g, replacement: 'className="$1"' },
      // Pattern: className= p-2 rounded-lg ${viewMode === 'list' ? 'glass-button' : ''}`" -> className={`p-2 rounded-lg ${viewMode === 'list' ? 'glass-button' : ''}`}
      { regex: /className=\s+([a-zA-Z0-9\s\-_]+)`/g, replacement: 'className={`$1`}' },
    ];

    classNamePatterns.forEach(pattern => {
      const newContent = content.replace(pattern.regex, pattern.replacement);
      if (newContent !== content) {
        content = newContent;
        modified = true;
      }
    });

    // Fix broken style objects
    const styleObjectPatterns = [
      // Pattern: style={{ "backgroundColor": value ? theme.primary : theme.surface -> style={{ backgroundColor: value ? theme.primary : theme.surface }}
      { regex: /style=\{\{\s*"backgroundColor":\s*([^}]+)\s*\}\}/g, replacement: 'style={{ backgroundColor: $1 }}' },
      // Pattern: style={{ "color": theme.textSecondary }} -> style={{ color: theme.textSecondary }}
      { regex: /style=\{\{\s*"color":\s*([^}]+)\s*\}\}/g, replacement: 'style={{ color: $1 }}' },
      // Pattern: style={{ "borderColor": safeTheme.border -> style={{ borderColor: safeTheme.border }}
      { regex: /style=\{\{\s*"borderColor":\s*([^}]+)\s*\}\}/g, replacement: 'style={{ borderColor: $1 }}' },
      // Pattern: style={{ "backgroundColor": theme.backgroundSecondary }} -> style={{ backgroundColor: theme.backgroundSecondary }}
      { regex: /style=\{\{\s*"backgroundColor":\s*([^}]+)\s*\}\}/g, replacement: 'style={{ backgroundColor: $1 }}' },
      // Pattern: style={{ "color": theme.textPrimary }} -> style={{ color: theme.textPrimary }}
      { regex: /style=\{\{\s*"color":\s*([^}]+)\s*\}\}/g, replacement: 'style={{ color: $1 }}' },
    ];

    styleObjectPatterns.forEach(pattern => {
      const newContent = content.replace(pattern.regex, pattern.replacement);
      if (newContent !== content) {
        content = newContent;
        modified = true;
      }
    });

    // Fix broken JSX syntax
    const jsxPatterns = [
      // Pattern: <span className= text-xs font-medium" style={{ "color": theme.textSecondary  }}> -> <span className="text-xs font-medium" style={{ color: theme.textSecondary }}>
      { regex: /<span\s+className=\s+([a-zA-Z0-9\s\-_]+)"\s+style=\{\{\s*"color":\s*([^}]+)\s*\}\}>/g, replacement: '<span className="$1" style={{ color: $2 }}>' },
      // Pattern: <div className= flex-1"> -> <div className="flex-1">
      { regex: /<div\s+className=\s+([a-zA-Z0-9\s\-_]+)">/g, replacement: '<div className="$1">' },
      // Pattern: <Icon className= h-5 w-5" /> -> <Icon className="h-5 w-5" />
      { regex: /<Icon\s+className=\s+([a-zA-Z0-9\s\-_]+)"\s*\/>/g, replacement: '<Icon className="$1" />' },
      // Pattern: <Grid className= h-4 w-4" /> -> <Grid className="h-4 w-4" />
      { regex: /<Grid\s+className=\s+([a-zA-Z0-9\s\-_]+)"\s*\/>/g, replacement: '<Grid className="$1" />' },
      // Pattern: <Trash2 className= h-4 w-4" /> -> <Trash2 className="h-4 w-4" />
      { regex: /<Trash2\s+className=\s+([a-zA-Z0-9\s\-_]+)"\s*\/>/g, replacement: '<Trash2 className="$1" />' },
    ];

    jsxPatterns.forEach(pattern => {
      const newContent = content.replace(pattern.regex, pattern.replacement);
      if (newContent !== content) {
        content = newContent;
        modified = true;
      }
    });

    // Fix unterminated strings and broken template literals
    const stringPatterns = [
      // Pattern: className=" text-xs font-medium" -> className="text-xs font-medium"
      { regex: /className="\s+([a-zA-Z0-9\s\-_]+)"/g, replacement: 'className="$1"' },
      // Pattern: className=" h-6 w-6 text-white" -> className="h-6 w-6 text-white"
      { regex: /className="\s+([a-zA-Z0-9\s\-_]+)"/g, replacement: 'className="$1"' },
      // Pattern: className=" p-6 rounded-lg border" -> className="p-6 rounded-lg border"
      { regex: /className="\s+([a-zA-Z0-9\s\-_]+)"/g, replacement: 'className="$1"' },
      // Pattern: className=" flex-1" -> className="flex-1"
      { regex: /className="\s+([a-zA-Z0-9\s\-_]+)"/g, replacement: 'className="$1"' },
      // Pattern: className=" h-4 w-4" -> className="h-4 w-4"
      { regex: /className="\s+([a-zA-Z0-9\s\-_]+)"/g, replacement: 'className="$1"' },
      // Pattern: className=" h-5 w-5" -> className="h-5 w-5"
      { regex: /className="\s+([a-zA-Z0-9\s\-_]+)"/g, replacement: 'className="$1"' },
      // Pattern: className=" grid grid-cols-2 gap-2 text-xs" -> className="grid grid-cols-2 gap-2 text-xs"
      { regex: /className="\s+([a-zA-Z0-9\s\-_]+)"/g, replacement: 'className="$1"' },
      // Pattern: className=" flex items-center justify-between" -> className="flex items-center justify-between"
      { regex: /className="\s+([a-zA-Z0-9\s\-_]+)"/g, replacement: 'className="$1"' },
    ];

    stringPatterns.forEach(pattern => {
      const newContent = content.replace(pattern.regex, pattern.replacement);
      if (newContent !== content) {
        content = newContent;
        modified = true;
      }
    });

    if (modified) {
      fs.writeFileSync(filePath, content, 'utf8');
      return true;
    }
    return false;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    return false;
  }
}

function processDirectory(dirPath) {
  let processedCount = 0;
  
  function traverse(currentPath) {
    const items = fs.readdirSync(currentPath);
    
    for (const item of items) {
      const fullPath = path.join(currentPath, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        // Skip node_modules and other directories we don't want to process
        if (item !== 'node_modules' && item !== '.git' && item !== '.next') {
          traverse(fullPath);
        }
      } else if (item.endsWith('.tsx') || item.endsWith('.jsx')) {
        if (fixSyntaxErrors(fullPath)) {
          processedCount++;
          console.log(`Fixed: ${fullPath}`);
        }
      }
    }
  }
  
  traverse(dirPath);
  return processedCount;
}

// Process the src directory
const srcPath = path.join(__dirname, 'src');
console.log('Starting ultimate style object fixes...');
const processedCount = processDirectory(srcPath);
console.log(`Processed ${processedCount} files with syntax fixes.`);













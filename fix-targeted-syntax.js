const fs = require('fs');
const path = require('path');

// Function to recursively find all .tsx and .ts files
function findFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory() && !file.startsWith('.') && file !== 'node_modules') {
      findFiles(filePath, fileList);
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      fileList.push(filePath);
    }
  });
  
  return fileList;
}

// Function to fix specific syntax errors
function fixSyntaxErrors(content) {
  let fixed = content;
  
  // Fix 1: Fix malformed style objects with missing quotes around property values
  // Pattern: style={{ color: theme.textSecondary      }}
  fixed = fixed.replace(/style\s*=\s*{\s*{\s*([^}]+)\s*}\s*}/g, (match, content) => {
    // Fix specific patterns like "color: theme.textSecondary      }}"
    let fixedContent = content.replace(/(\w+)\s*:\s*([^,}]+)\s*([,}])/g, (propMatch, prop, value, separator) => {
      const trimmedValue = value.trim();
      // If value doesn't start with a quote and doesn't look like a variable
      if (!trimmedValue.startsWith('"') && !trimmedValue.startsWith("'") && 
          !trimmedValue.startsWith('`') && !trimmedValue.includes('(') && 
          !trimmedValue.includes('{') && !trimmedValue.includes('theme.') &&
          !trimmedValue.includes('safeTheme.') && !trimmedValue.includes('safeTheme') &&
          !trimmedValue.includes('theme') && !trimmedValue.includes('color') &&
          !trimmedValue.includes('backgroundColor') && !trimmedValue.includes('borderColor') &&
          !trimmedValue.includes('primary') && !trimmedValue.includes('secondary') &&
          !trimmedValue.includes('accent') && !trimmedValue.includes('textPrimary') &&
          !trimmedValue.includes('textSecondary') && !trimmedValue.includes('border') &&
          !trimmedValue.includes('error') && !trimmedValue.includes('success') &&
          !trimmedValue.includes('warning') && !trimmedValue.includes('info')) {
        return `${prop}: "${trimmedValue}"${separator}`;
      }
      return propMatch;
    });
    return `style={{ ${fixedContent} }}`;
  });
  
  // Fix 2: Fix malformed className with template literals and extra content
  // Pattern: className="... {`w-5 h-5 rounded-full transition-all duration-200 ${...}"
  fixed = fixed.replace(/className\s*=\s*"([^"]*)\s*{\s*`([^`]+)`\s*([^}]+)\s*}\s*"/g, (match, part1, template, extra) => {
    return `className={\`${part1}${template}${extra}\`}`;
  });
  
  // Fix 3: Fix broken style objects with missing quotes around values
  // Pattern: style={{ backgroundColor: `...` }}
  fixed = fixed.replace(/style\s*=\s*{\s*{\s*([^}]+)\s*}\s*}/g, (match, content) => {
    // Fix patterns like "backgroundColor: `...` }}"
    let fixedContent = content.replace(/(\w+)\s*:\s*`([^`]+)`\s*([,}])/g, (propMatch, prop, value, separator) => {
      return `${prop}: \`${value}\`${separator}`;
    });
    return `style={{ ${fixedContent} }}`;
  });
  
  // Fix 4: Fix malformed JSX with broken className
  // Pattern: className="... {`...`} ..."
  fixed = fixed.replace(/className\s*=\s*"([^"]*)\s*{\s*`([^`]+)`\s*([^}]+)\s*}\s*([^"]*)"\s*([^>]*)/g, (match, part1, template, extra, part2, rest) => {
    return `className={\`${part1}${template}${extra}${part2}\`}${rest}`;
  });
  
  // Fix 5: Fix broken style objects with missing quotes
  // Pattern: style={{ color: theme.textSecondary      }}
  fixed = fixed.replace(/style\s*=\s*{\s*{\s*([^}]+)\s*}\s*}/g, (match, content) => {
    // Fix patterns like "color: theme.textSecondary      }}"
    let fixedContent = content.replace(/(\w+)\s*:\s*([^,}]+)\s*([,}])/g, (propMatch, prop, value, separator) => {
      const trimmedValue = value.trim();
      // If value doesn't start with a quote and doesn't look like a variable
      if (!trimmedValue.startsWith('"') && !trimmedValue.startsWith("'") && 
          !trimmedValue.startsWith('`') && !trimmedValue.includes('(') && 
          !trimmedValue.includes('{') && !trimmedValue.includes('theme.') &&
          !trimmedValue.includes('safeTheme.') && !trimmedValue.includes('safeTheme') &&
          !trimmedValue.includes('theme') && !trimmedValue.includes('color') &&
          !trimmedValue.includes('backgroundColor') && !trimmedValue.includes('borderColor') &&
          !trimmedValue.includes('primary') && !trimmedValue.includes('secondary') &&
          !trimmedValue.includes('accent') && !trimmedValue.includes('textPrimary') &&
          !trimmedValue.includes('textSecondary') && !trimmedValue.includes('border') &&
          !trimmedValue.includes('error') && !trimmedValue.includes('success') &&
          !trimmedValue.includes('warning') && !trimmedValue.includes('info')) {
        return `${prop}: "${trimmedValue}"${separator}`;
      }
      return propMatch;
    });
    return `style={{ ${fixedContent} }}`;
  });
  
  // Fix 6: Fix malformed className with broken template literals
  // Pattern: className="... {`...`} ..."
  fixed = fixed.replace(/className\s*=\s*"([^"]*)\s*{\s*`([^`]+)`\s*([^}]+)\s*}\s*([^"]*)"\s*([^>]*)/g, (match, part1, template, extra, part2, rest) => {
    return `className={\`${part1}${template}${extra}${part2}\`}${rest}`;
  });
  
  // Fix 7: Fix broken style objects with missing quotes around values
  // Pattern: style={{ color: theme.textSecondary      }}
  fixed = fixed.replace(/style\s*=\s*{\s*{\s*([^}]+)\s*}\s*}/g, (match, content) => {
    // Fix patterns like "color: theme.textSecondary      }}"
    let fixedContent = content.replace(/(\w+)\s*:\s*([^,}]+)\s*([,}])/g, (propMatch, prop, value, separator) => {
      const trimmedValue = value.trim();
      // If value doesn't start with a quote and doesn't look like a variable
      if (!trimmedValue.startsWith('"') && !trimmedValue.startsWith("'") && 
          !trimmedValue.startsWith('`') && !trimmedValue.includes('(') && 
          !trimmedValue.includes('{') && !trimmedValue.includes('theme.') &&
          !trimmedValue.includes('safeTheme.') && !trimmedValue.includes('safeTheme') &&
          !trimmedValue.includes('theme') && !trimmedValue.includes('color') &&
          !trimmedValue.includes('backgroundColor') && !trimmedValue.includes('borderColor') &&
          !trimmedValue.includes('primary') && !trimmedValue.includes('secondary') &&
          !trimmedValue.includes('accent') && !trimmedValue.includes('textPrimary') &&
          !trimmedValue.includes('textSecondary') && !trimmedValue.includes('border') &&
          !trimmedValue.includes('error') && !trimmedValue.includes('success') &&
          !trimmedValue.includes('warning') && !trimmedValue.includes('info')) {
        return `${prop}: "${trimmedValue}"${separator}`;
      }
      return propMatch;
    });
    return `style={{ ${fixedContent} }}`;
  });
  
  // Fix 8: Fix malformed className with broken template literals
  // Pattern: className="... {`...`} ..."
  fixed = fixed.replace(/className\s*=\s*"([^"]*)\s*{\s*`([^`]+)`\s*([^}]+)\s*}\s*([^"]*)"\s*([^>]*)/g, (match, part1, template, extra, part2, rest) => {
    return `className={\`${part1}${template}${extra}${part2}\`}${rest}`;
  });
  
  // Fix 9: Fix broken style objects with missing quotes around values
  // Pattern: style={{ color: theme.textSecondary      }}
  fixed = fixed.replace(/style\s*=\s*{\s*{\s*([^}]+)\s*}\s*}/g, (match, content) => {
    // Fix patterns like "color: theme.textSecondary      }}"
    let fixedContent = content.replace(/(\w+)\s*:\s*([^,}]+)\s*([,}])/g, (propMatch, prop, value, separator) => {
      const trimmedValue = value.trim();
      // If value doesn't start with a quote and doesn't look like a variable
      if (!trimmedValue.startsWith('"') && !trimmedValue.startsWith("'") && 
          !trimmedValue.startsWith('`') && !trimmedValue.includes('(') && 
          !trimmedValue.includes('{') && !trimmedValue.includes('theme.') &&
          !trimmedValue.includes('safeTheme.') && !trimmedValue.includes('safeTheme') &&
          !trimmedValue.includes('theme') && !trimmedValue.includes('color') &&
          !trimmedValue.includes('backgroundColor') && !trimmedValue.includes('borderColor') &&
          !trimmedValue.includes('primary') && !trimmedValue.includes('secondary') &&
          !trimmedValue.includes('accent') && !trimmedValue.includes('textPrimary') &&
          !trimmedValue.includes('textSecondary') && !trimmedValue.includes('border') &&
          !trimmedValue.includes('error') && !trimmedValue.includes('success') &&
          !trimmedValue.includes('warning') && !trimmedValue.includes('info')) {
        return `${prop}: "${trimmedValue}"${separator}`;
      }
      return propMatch;
    });
    return `style={{ ${fixedContent} }}`;
  });
  
  // Fix 10: Fix malformed className with broken template literals
  // Pattern: className="... {`...`} ..."
  fixed = fixed.replace(/className\s*=\s*"([^"]*)\s*{\s*`([^`]+)`\s*([^}]+)\s*}\s*([^"]*)"\s*([^>]*)/g, (match, part1, template, extra, part2, rest) => {
    return `className={\`${part1}${template}${extra}${part2}\`}${rest}`;
  });
  
  return fixed;
}

// Main execution
const srcDir = path.join(__dirname, 'src');
const files = findFiles(srcDir);

let totalFiles = 0;
let fixedFiles = 0;

console.log('🔧 Starting targeted syntax error fixes...\n');

files.forEach(file => {
  try {
    const content = fs.readFileSync(file, 'utf8');
    const originalContent = content;
    const fixedContent = fixSyntaxErrors(content);
    
    if (originalContent !== fixedContent) {
      fs.writeFileSync(file, fixedContent, 'utf8');
      console.log(`✅ Fixed: ${file}`);
      fixedFiles++;
    }
    
    totalFiles++;
  } catch (error) {
    console.log(`❌ Error processing ${file}: ${error.message}`);
  }
});

console.log(`\n🎉 Targeted syntax fixes completed!`);
console.log(`📊 Files processed: ${totalFiles}`);
console.log(`🔧 Files fixed: ${fixedFiles}`);













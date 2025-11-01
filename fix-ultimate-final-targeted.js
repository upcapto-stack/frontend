const fs = require('fs');
const path = require('path');

// Function to recursively find all .tsx and .ts files
function findFiles(dir, extensions = ['.tsx', '.ts']) {
  let results = [];
  const list = fs.readdirSync(dir);
  
  list.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat && stat.isDirectory()) {
      // Skip node_modules and other common directories
      if (!['node_modules', '.git', '.next', 'dist', 'build'].includes(file)) {
        results = results.concat(findFiles(filePath, extensions));
      }
    } else {
      const ext = path.extname(file);
      if (extensions.includes(ext)) {
        results.push(filePath);
      }
    }
  });
  
  return results;
}

// Function to fix syntax errors
function fixSyntaxErrors(content) {
  let fixes = 0;
  
  // Fix 1: Fix malformed className with missing quotes and broken template literals
  const classNamePattern1 = /className\s*=\s*["`](\s*["`])\s*([^"`\n]+?)\s*["`]/g;
  content = content.replace(classNamePattern1, (match, quote, className) => {
    fixes++;
    return `className="${className.trim()}"`;
  });
  
  // Fix 2: Fix broken template literals in className
  const classNamePattern2 = /className\s*=\s*["`](\s*["`])\s*([^"`\n]+?)\s*["`]/g;
  content = content.replace(classNamePattern2, (match, quote, className) => {
    fixes++;
    return `className="${className.trim()}"`;
  });
  
  // Fix 3: Fix malformed style objects with missing quotes
  const stylePattern1 = /style\s*=\s*\{\{\s*([^}]+?)\s*\}\}/g;
  content = content.replace(stylePattern1, (match, styleContent) => {
    // Fix missing quotes around property values
    let fixedStyle = styleContent.replace(/(\w+)\s*:\s*([^,}]+)/g, (propMatch, prop, value) => {
      const trimmedValue = value.trim();
      // If value doesn't start with quote and doesn't look like a variable/function call
      if (!trimmedValue.startsWith('"') && !trimmedValue.startsWith("'") && 
          !trimmedValue.startsWith('`') && !trimmedValue.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*(\.[a-zA-Z_$][a-zA-Z0-9_$]*)*$/)) {
        return `${prop}: "${trimmedValue}"`;
      }
      return propMatch;
    });
    fixes++;
    return `style={{ ${fixedStyle} }}`;
  });
  
  // Fix 4: Fix unterminated string constants
  const unterminatedStringPattern = /(["'`])([^"'`\n]*?)(\s*[^"'`\s\n][^"'`\n]*?)(["'`])/g;
  content = content.replace(unterminatedStringPattern, (match, startQuote, content1, content2, endQuote) => {
    if (startQuote === endQuote) {
      fixes++;
      return `${startQuote}${content1}${content2}${endQuote}`;
    }
    return match;
  });
  
  // Fix 5: Fix broken JSX syntax with malformed attributes
  const jsxPattern = /(\w+)\s*=\s*\{([^}]+?)\}/g;
  content = content.replace(jsxPattern, (match, attr, value) => {
    const trimmedValue = value.trim();
    // If it's a simple string or number, wrap in quotes
    if (trimmedValue.match(/^["'`].*["'`]$/)) {
      return match;
    }
    if (trimmedValue.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*(\.[a-zA-Z_$][a-zA-Z0-9_$]*)*$/)) {
      return match;
    }
    if (trimmedValue.match(/^\d+$/)) {
      return match;
    }
    if (trimmedValue.includes('?')) {
      return match;
    }
    // If it looks like a string literal, wrap in quotes
    if (!trimmedValue.startsWith('{') && !trimmedValue.startsWith('[') && !trimmedValue.startsWith('(')) {
      fixes++;
      return `${attr}="${trimmedValue}"`;
    }
    return match;
  });
  
  // Fix 6: Fix broken template literals in JSX
  const templateLiteralPattern = /className\s*=\s*\{`([^`]+)`\}/g;
  content = content.replace(templateLiteralPattern, (match, templateContent) => {
    fixes++;
    return `className={\`${templateContent}\`}`;
  });
  
  // Fix 7: Fix malformed style objects with broken quotes
  const brokenStylePattern = /style\s*=\s*\{\{\s*([^}]+?)\s*\}\}/g;
  content = content.replace(brokenStylePattern, (match, styleContent) => {
    // Fix broken quotes in style properties
    let fixedStyle = styleContent.replace(/(\w+)\s*:\s*([^,}]+)/g, (propMatch, prop, value) => {
      const trimmedValue = value.trim();
      // If value has broken quotes or missing quotes
      if (trimmedValue.includes('"') && !trimmedValue.startsWith('"')) {
        const cleanValue = trimmedValue.replace(/"/g, '').trim();
        return `${prop}: "${cleanValue}"`;
      }
      if (!trimmedValue.startsWith('"') && !trimmedValue.startsWith("'") && 
          !trimmedValue.startsWith('`') && !trimmedValue.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*(\.[a-zA-Z_$][a-zA-Z0-9_$]*)*$/)) {
        return `${prop}: "${trimmedValue}"`;
      }
      return propMatch;
    });
    fixes++;
    return `style={{ ${fixedStyle} }}`;
  });
  
  // Fix 8: Fix broken className with template literals
  const brokenClassNamePattern = /className\s*=\s*\{`([^`]+)`\}/g;
  content = content.replace(brokenClassNamePattern, (match, templateContent) => {
    fixes++;
    return `className={\`${templateContent}\`}`;
  });
  
  // Fix 9: Fix malformed JSX attributes with broken quotes
  const brokenAttributePattern = /(\w+)\s*=\s*\{([^}]+?)\}/g;
  content = content.replace(brokenAttributePattern, (match, attr, value) => {
    const trimmedValue = value.trim();
    // If it's a broken template literal or string
    if (trimmedValue.includes('`') && !trimmedValue.startsWith('`')) {
      const cleanValue = trimmedValue.replace(/`/g, '').trim();
      fixes++;
      return `${attr}="${cleanValue}"`;
    }
    return match;
  });
  
  // Fix 10: Fix broken string concatenation in JSX
  const stringConcatPattern = /className\s*=\s*\{([^}]+?)\}/g;
  content = content.replace(stringConcatPattern, (match, value) => {
    const trimmedValue = value.trim();
    // If it's a simple string concatenation that should be a template literal
    if (trimmedValue.includes('+') && trimmedValue.includes('"')) {
      fixes++;
      return `className={\`${trimmedValue.replace(/"/g, '').replace(/\+/g, ' ')}\`}`;
    }
    return match;
  });
  
  // Fix 11: Fix broken iconMap assignments
  const iconMapPattern = /const\s+iconMap\s*=\s*["`]([^"`]+)["`]/g;
  content = content.replace(iconMapPattern, (match, content) => {
    fixes++;
    return `const iconMap = {\n  ${content.replace(/:/g, ': ').replace(/,/g, ',\n  ')}\n}`;
  });
  
  // Fix 12: Fix broken case statements
  const casePattern = /case\s+["`]([^"`]+)["`]:/g;
  content = content.replace(casePattern, (match, value) => {
    fixes++;
    return `case '${value}':`;
  });
  
  // Fix 13: Fix broken style objects with template literals
  const styleTemplatePattern = /style\s*=\s*\{\{\s*([^}]+?)\s*\}\}/g;
  content = content.replace(styleTemplatePattern, (match, styleContent) => {
    // Fix broken template literals in style
    let fixedStyle = styleContent.replace(/(\w+)\s*:\s*([^,}]+)/g, (propMatch, prop, value) => {
      const trimmedValue = value.trim();
      // If value has broken template literal syntax
      if (trimmedValue.includes('${') && !trimmedValue.startsWith('`')) {
        return `${prop}: \`${trimmedValue}\``;
      }
      return propMatch;
    });
    fixes++;
    return `style={{ ${fixedStyle} }}`;
  });
  
  // Fix 14: Fix broken className with cn function
  const cnPattern = /className\s*=\s*["`](\s*["`])\s*\{cn\(([^}]+?)\)\}/g;
  content = content.replace(cnPattern, (match, quote, cnContent) => {
    fixes++;
    return `className={cn(\`${cnContent}\`)}`;
  });
  
  // Fix 15: Fix broken displayName assignments
  const displayNamePattern = /\.displayName\s*=\s*["`]([^"`]+)["`]/g;
  content = content.replace(displayNamePattern, (match, value) => {
    fixes++;
    return `.displayName = "${value}"`;
  });
  
  return { content, fixes };
}

// Main execution
const srcDir = path.join(__dirname, 'src');
const files = findFiles(srcDir);

console.log(`Found ${files.length} files to process`);

let totalFixes = 0;
let filesFixed = 0;

files.forEach(file => {
  try {
    const content = fs.readFileSync(file, 'utf8');
    const { content: fixedContent, fixes } = fixSyntaxErrors(content);
    
    if (fixes > 0) {
      fs.writeFileSync(file, fixedContent, 'utf8');
      console.log(`Fixed ${fixes} issues in ${file}`);
      totalFixes += fixes;
      filesFixed++;
    }
  } catch (error) {
    console.error(`Error processing ${file}:`, error.message);
  }
});

console.log(`\nFixed ${totalFixes} issues in ${filesFixed} files`);













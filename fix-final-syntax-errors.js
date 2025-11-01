const fs = require('fs');
const path = require('path');

function fixFinalSyntaxErrors() {
  const srcDir = path.join(__dirname, 'src');
  let totalFiles = 0;
  let fixedFiles = 0;
  let totalIssues = 0;

  function processFile(filePath) {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      let newContent = content;
      let issues = 0;

      // Fix unterminated string constants
      newContent = newContent.replace(
        /(\w+)\s*=\s*"([^"]*)$/gm,
        (match, key, value) => {
          issues++;
          return `${key} = "${value}"`;
        }
      );

      // Fix malformed type annotations
      newContent = newContent.replace(
        /(\w+)\s*:\s*"([^"]*)$/gm,
        (match, key, value) => {
          issues++;
          return `${key}: "${value}"`;
        }
      );

      // Fix broken object literals with unterminated strings
      newContent = newContent.replace(
        /(\w+)\s*:\s*"([^"]*)\s*$/gm,
        (match, key, value) => {
          issues++;
          return `${key}: "${value}"`;
        }
      );

      // Fix malformed JSX attributes with unterminated strings
      newContent = newContent.replace(
        /(\w+)\s*=\s*"([^"]*)\s*$/gm,
        (match, key, value) => {
          issues++;
          return `${key}="${value}"`;
        }
      );

      // Fix broken template literals in JSX
      newContent = newContent.replace(
        /className\s*=\s*\{\`([^`]*)\`\}/g,
        (match, content) => {
          issues++;
          return `className={\`${content}\`}`;
        }
      );

      // Fix malformed cn() function calls
      newContent = newContent.replace(
        /cn\(([^)]*)\)/g,
        (match, args) => {
          issues++;
          // Clean up the arguments
          const cleanedArgs = args
            .replace(/(\w+)\s*:\s*'([^']+)'/g, '$1: "$2"')
            .replace(/(\w+)\s*:\s*"([^"]+)"/g, '$1: "$2"')
            .replace(/(\w+)\s*:\s*([^,}]+)/g, (match, key, value) => {
              const trimmedValue = value.trim();
              if (trimmedValue.startsWith('"') && trimmedValue.endsWith('"')) {
                return `${key}: ${trimmedValue}`;
              } else if (trimmedValue.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*$/)) {
                return `${key}: ${trimmedValue}`;
              } else {
                return `${key}: "${trimmedValue}"`;
              }
            });
          
          return `cn(${cleanedArgs})`;
        }
      );

      // Fix broken JSX closing tags
      newContent = newContent.replace(
        /<(\w+)\s+([^>]*)\s*\/\s*>/g,
        (match, tag, attrs) => {
          issues++;
          return `<${tag} ${attrs} />`;
        }
      );

      // Fix malformed displayName assignments
      newContent = newContent.replace(
        /(\w+)\.displayName\s*=\s*(\w+)"$/gm,
        (match, component, name) => {
          issues++;
          return `${component}.displayName = "${name}"`;
        }
      );

      // Fix broken object literals with missing quotes
      newContent = newContent.replace(
        /(\w+)\s*:\s*([^,}]+)\s+(\d+)/g,
        (match, key, value, num) => {
          issues++;
          return `${key}: "${value}${num}"`;
        }
      );

      // Fix malformed style objects
      newContent = newContent.replace(
        /style\s*=\s*\{\{\s*`\{([^`]+)\`\s*\}\}/g,
        (match, styleContent) => {
          issues++;
          const fixedStyle = styleContent
            .replace(/(\w+):\s*([^,}]+)/g, (match, key, value) => {
              const trimmedValue = value.trim();
              if (trimmedValue.startsWith('"') && trimmedValue.endsWith('"')) {
                return `${key}: ${trimmedValue}`;
              } else if (trimmedValue.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*$/)) {
                return `${key}: ${trimmedValue}`;
              } else {
                return `${key}: "${trimmedValue}"`;
              }
            });
          
          return `style={{ ${fixedStyle} }}`;
        }
      );

      // Fix broken JSX attributes with malformed quotes
      newContent = newContent.replace(
        /(\w+)\s*=\s*"([^"]*)\s*$/gm,
        (match, key, value) => {
          issues++;
          return `${key}="${value}"`;
        }
      );

      // Fix malformed template literals
      newContent = newContent.replace(
        /(\w+)\s*=\s*`([^`]*)\`/g,
        (match, key, value) => {
          issues++;
          return `${key}=\`${value}\``;
        }
      );

      // Fix broken JSX with malformed attributes
      newContent = newContent.replace(
        /<(\w+)\s+([^>]*)\s*$/gm,
        (match, tag, attrs) => {
          issues++;
          return `<${tag} ${attrs}>`;
        }
      );

      // Fix unterminated string constants in object literals
      newContent = newContent.replace(
        /(\w+)\s*:\s*"([^"]*)\s*$/gm,
        (match, key, value) => {
          issues++;
          return `${key}: "${value}"`;
        }
      );

      // Fix broken JSX with malformed className
      newContent = newContent.replace(
        /className\s*=\s*"([^"]*)\s*$/gm,
        (match, value) => {
          issues++;
          return `className="${value}"`;
        }
      );

      // Fix malformed JSX attributes with broken quotes
      newContent = newContent.replace(
        /(\w+)\s*=\s*"([^"]*)\s*$/gm,
        (match, key, value) => {
          issues++;
          return `${key}="${value}"`;
        }
      );

      // Fix broken object literals with missing quotes
      newContent = newContent.replace(
        /(\w+)\s*:\s*([^,}]+)\s*$/gm,
        (match, key, value) => {
          issues++;
          const trimmedValue = value.trim();
          if (trimmedValue.startsWith('"') && trimmedValue.endsWith('"')) {
            return `${key}: ${trimmedValue}`;
          } else if (trimmedValue.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*$/)) {
            return `${key}: ${trimmedValue}`;
          } else {
            return `${key}: "${trimmedValue}"`;
          }
        }
      );

      if (newContent !== content) {
        fs.writeFileSync(filePath, newContent, 'utf8');
        fixedFiles++;
        totalIssues += issues;
        console.log(`Fixed ${issues} issues in ${filePath}`);
      }

    } catch (error) {
      console.error(`Error processing ${filePath}:`, error.message);
    }
  }

  function walkDir(dir) {
    const files = fs.readdirSync(dir);
    
    for (const file of files) {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      
      if (stat.isDirectory()) {
        walkDir(filePath);
      } else if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.jsx') || file.endsWith('.js')) {
        totalFiles++;
        processFile(filePath);
      }
    }
  }

  console.log('Starting final syntax error fixes...');
  walkDir(srcDir);
  
  console.log(`\nCompleted! Processed ${totalFiles} files, fixed ${fixedFiles} files, fixed ${totalIssues} issues.`);
}

fixFinalSyntaxErrors();













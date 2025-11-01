const fs = require('fs');
const path = require('path');

function fixSyntaxErrors() {
  const srcDir = path.join(__dirname, 'src');
  let totalFiles = 0;
  let fixedFiles = 0;
  let totalIssues = 0;

  function processFile(filePath) {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      let newContent = content;
      let issues = 0;

      // Fix malformed style objects with template literals
      newContent = newContent.replace(
        /style=\{\{\`\{([^`]+)\`\}\}\}/g,
        (match, styleContent) => {
          issues++;
          // Extract the style properties and fix them
          const fixedStyle = styleContent
            .replace(/(\w+):\s*`([^`]+)`/g, '$1: "$2"')
            .replace(/(\w+):\s*([^,}]+)/g, '$1: $2')
            .replace(/(\w+)\s+(\d+)/g, '$1: "$2"')
            .replace(/(\w+):\s*([^,}]+)(?=\s*[,}])/g, (match, key, value) => {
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

      // Fix malformed style objects with missing quotes
      newContent = newContent.replace(
        /style=\{\{\`\{([^`]+)\`\}/g,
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

      // Fix broken className attributes with extremely long strings
      newContent = newContent.replace(
        /className="[^"]{200,}"/g,
        (match) => {
          issues++;
          // Extract the actual classes and clean them up
          const classes = match
            .replace(/className="/, '')
            .replace(/"$/, '')
            .split(' ')
            .filter(cls => cls.length > 0 && cls.length < 50)
            .join(' ');
          
          return `className="${classes}"`;
        }
      );

      // Fix malformed className with template literals
      newContent = newContent.replace(
        /className=\{\`([^`]+)\`\}/g,
        (match, content) => {
          issues++;
          return `className={\`${content}\`}`;
        }
      );

      // Fix broken cn() function calls
      newContent = newContent.replace(
        /cn\(([^)]+)\)/g,
        (match, args) => {
          issues++;
          // Fix malformed cn() calls
          const fixedArgs = args
            .replace(/(\w+)\s*:\s*'([^']+)'/g, '$1: "$2"')
            .replace(/(\w+)\s*:\s*"([^"]+)"/g, '$1: "$2"')
            .replace(/(\w+)\s*:\s*([^,}]+)/g, (match, key, value) => {
              const trimmedValue = value.trim();
              if (trimmedValue.startsWith('"') && trimmedValue.endsWith('"')) {
                return `${key}: ${trimmedValue}`;
              } else {
                return `${key}: "${trimmedValue}"`;
              }
            });
          
          return `cn(${fixedArgs})`;
        }
      );

      // Fix unterminated string constants
      newContent = newContent.replace(
        /(\w+)\s*=\s*"([^"]*)$/gm,
        (match, key, value) => {
          issues++;
          return `${key} = "${value}"`;
        }
      );

      // Fix malformed JSX attributes
      newContent = newContent.replace(
        /(\w+)=\{\`([^`]+)\`\}/g,
        (match, attr, content) => {
          issues++;
          return `${attr}={\`${content}\`}`;
        }
      );

      // Fix broken object literals in JSX
      newContent = newContent.replace(
        /(\w+):\s*([^,}]+)\s+(\d+)/g,
        (match, key, value, num) => {
          issues++;
          return `${key}: "${value}${num}"`;
        }
      );

      // Fix malformed template literals in JSX
      newContent = newContent.replace(
        /className=\{\`\$\{cn\(([^)]+)\)\}/g,
        (match, args) => {
          issues++;
          return `className={\`\${cn(${args})}\``;
        }
      );

      // Fix broken style object syntax
      newContent = newContent.replace(
        /style=\{\{\s*`\{([^`]+)\`\s*\}\}/g,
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

      // Fix malformed displayName assignments
      newContent = newContent.replace(
        /(\w+)\.displayName\s*=\s*(\w+)"$/gm,
        (match, component, name) => {
          issues++;
          return `${component}.displayName = "${name}"`;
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

  console.log('Starting comprehensive syntax error fixes...');
  walkDir(srcDir);
  
  console.log(`\nCompleted! Processed ${totalFiles} files, fixed ${fixedFiles} files, fixed ${totalIssues} issues.`);
}

fixSyntaxErrors();













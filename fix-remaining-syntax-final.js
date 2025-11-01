const fs = require('fs');
const path = require('path');

function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = fs.readdirSync(dirPath);
  
  files.forEach(file => {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (!file.startsWith('.') && file !== 'node_modules') {
        getAllFiles(fullPath, arrayOfFiles);
      }
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      arrayOfFiles.push(fullPath);
    }
  });
  
  return arrayOfFiles;
}

function fixSyntaxErrors(content) {
  let fixed = content;
  let changes = 0;

  // Fix malformed className with missing quotes and broken cn() calls
  const classNamePattern = /className\s*=\s*["']\s*{\s*cn\(\s*["']([^"']+)["']\s*,\s*([^}]+)\s*\)\s*}/g;
  fixed = fixed.replace(classNamePattern, (match, baseClasses, additionalClasses) => {
    changes++;
    return `className={\`${baseClasses} \${${additionalClasses}}\`}`;
  });

  // Fix broken cn() calls with missing quotes
  const cnPattern = /cn\(\s*["']([^"']+)["']\s*,\s*([^}]+)\s*\)/g;
  fixed = fixed.replace(cnPattern, (match, baseClasses, additionalClasses) => {
    changes++;
    return `cn(\`${baseClasses} \${${additionalClasses}}\`)`;
  });

  // Fix malformed style objects with missing quotes
  const stylePattern = /style\s*=\s*{\s*([^}]+)\s*}/g;
  fixed = fixed.replace(stylePattern, (match, styleContent) => {
    if (styleContent.includes('backgroundColor:') && !styleContent.includes('`')) {
      changes++;
      return `style={{\`${styleContent}\`}}`;
    }
    return match;
  });

  // Fix unterminated string constants
  const unterminatedStringPattern = /case\s+['"]([^'"]*)\s*:\s*$/gm;
  fixed = fixed.replace(unterminatedStringPattern, (match, value) => {
    changes++;
    return `case '${value.trim()}':`;
  });

  // Fix broken template literals in style objects
  const templateLiteralPattern = /style\s*=\s*{\s*`([^`]+)`\s*}/g;
  fixed = fixed.replace(templateLiteralPattern, (match, content) => {
    if (content.includes('${')) {
      changes++;
      return `style={{\`${content}\`}}`;
    }
    return match;
  });

  // Fix malformed JSX attributes
  const jsxAttributePattern = /(\w+)\s*=\s*{\s*([^}]+)\s*}/g;
  fixed = fixed.replace(jsxAttributePattern, (match, attr, value) => {
    if (value.includes('cn(') && !value.includes('`')) {
      changes++;
      return `${attr}={\`${value}\`}`;
    }
    return match;
  });

  return { fixed, changes };
}

function processFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const { fixed, changes } = fixSyntaxErrors(content);
    
    if (changes > 0) {
      fs.writeFileSync(filePath, fixed, 'utf8');
      console.log(`Fixed ${changes} issues in ${filePath}`);
      return changes;
    }
    
    return 0;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    return 0;
  }
}

function main() {
  const srcDir = path.join(__dirname, 'src');
  const files = getAllFiles(srcDir);
  
  console.log(`Processing ${files.length} files...`);
  
  let totalChanges = 0;
  let filesChanged = 0;
  
  files.forEach(file => {
    const changes = processFile(file);
    if (changes > 0) {
      totalChanges += changes;
      filesChanged++;
    }
  });
  
  console.log(`\nSummary:`);
  console.log(`Files processed: ${files.length}`);
  console.log(`Files changed: ${filesChanged}`);
  console.log(`Total issues fixed: ${totalChanges}`);
}

main();













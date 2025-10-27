const fs = require('fs');
const path = require('path');

const fixFile = (filePath) => {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    let changes = 0;

    // Fix: (password: ""string) => {" to (password: string) => {
    content = content.replace(/\(([^)]+):\s*""string\)\s*=>\s*\{"/g, (match, param) => {
      changes++;
      return `(${param}: string) => {`;
    });

    // Fix: (password: "string) => {" to (password: string) => {
    content = content.replace(/\(([^)]+):\s*"string\)\s*=>\s*\{"/g, (match, param) => {
      changes++;
      return `(${param}: string) => {`;
    });

    // Fix: >= 8") strength++ to >= 8) strength++
    content = content.replace(/>=(\s*\d+)"\)\s+([a-zA-Z_][a-zA-Z0-9_]*\+\+)/g, (match, num, stmt) => {
      changes++;
      return `>=${num}) ${stmt}`;
    });

    // Fix: .test(password)) strength++ to .test(password)) strength++
    content = content.replace(/\.test\(([^)]+)\)\)\s+([a-zA-Z_][a-zA-Z0-9_]*\+\+)/g, (match, param, stmt) => {
      changes++;
      return `.test(${param})) ${stmt}`;
    });

    // Fix: standalone " at end of lines
    content = content.replace(/^\s*"\s*$/gm, () => {
      changes++;
      return '';
    });

    // Fix: // Comment" to // Comment
    content = content.replace(/\/\/\s*([^"\n]*)\s*"/g, (match, comment) => {
      changes++;
      return `// ${comment}`;
    });

    if (changes > 0 && content !== original) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Fixed ${filePath}: ${changes} changes`);
      return changes;
    }
  } catch (err) {
    console.error(`Error processing ${filePath}:`, err.message);
  }
  return 0;
};

const processDirectory = (dir) => {
  let totalChanges = 0;
  let filesFixed = 0;
  
  const files = fs.readdirSync(dir, { withFileTypes: true, recursive: false });
  
  for (const file of files) {
    const fullPath = path.join(dir, file.name);
    
    if (file.isDirectory() && file.name !== 'node_modules' && !file.name.startsWith('.')) {
      const result = processDirectory(fullPath);
      totalChanges += result.changes;
      filesFixed += result.fixed;
    } else if (file.isFile() && (file.name.endsWith('.tsx') || file.name.endsWith('.ts') || file.name.endsWith('.jsx') || file.name.endsWith('.js'))) {
      const changes = fixFile(fullPath);
      if (changes > 0) {
        filesFixed++;
        totalChanges += changes;
      }
    }
  }
  
  return { changes: totalChanges, fixed: filesFixed };
};

console.log('Starting final syntax fix...');
const srcDir = path.join(__dirname, 'src');
const result = processDirectory(srcDir);
console.log(`\nCompleted! Fixed ${result.fixed} files with ${result.changes} total changes.`);

const fs = require('fs');
const path = require('path');

const fixFile = (filePath) => {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    let changes = 0;

    // Fix: value: "string) => {" to value: string) => {
    content = content.replace(/:\s*"string\)\s*=>\s*\{"/g, () => {
      changes++;
      return ': string) => {';
    });
    content = content.replace(/:\s*""string\)\s*=>\s*\{"/g, () => {
      changes++;
      return ': string) => {';
    });

    // Fix: setIsLoading(true)" to setIsLoading(true)
    content = content.replace(/\(([^)]+)\)"/g, (match, content) => {
      if (content.match(/^[a-zA-Z0-9_]+$/)) {
        changes++;
        return `(${content})`;
      }
      return match;
    });

    // Fix: try {" to try {
    content = content.replace(/try\s*\{\s*"/g, () => {
      changes++;
      return 'try {';
    });

    // Fix: if (condition") { to if (condition) {
    content = content.replace(/if\s*\(([^)]+)"\)\s*\{/g, (match, condition) => {
      changes++;
      return `if (${condition}) {`;
    });

    // Fix: >= 3") { to >= 3) {
    content = content.replace(/>=\s*(\d+)"\)\s*\{/g, (match, num) => {
      changes++;
      return `>= ${num}) {`;
    });

    // Fix: standalone " at the beginning of a line before keywords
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

console.log('Starting syntax fix pass 3...');
const srcDir = path.join(__dirname, 'src');
const result = processDirectory(srcDir);
console.log(`\nCompleted! Fixed ${result.fixed} files with ${result.changes} total changes.`);

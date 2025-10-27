const fs = require('fs');
const path = require('path');

const fixFile = (filePath) => {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    let changes = 0;

    // Fix: leftIcon="<Component ..." to leftIcon={<Component ... />}
    content = content.replace(/leftIcon="<(\w+)\s+className="([^"]+)"\s*\/?>"/g, (match, comp, cls) => {
      changes++;
      return `leftIcon={<${comp} className="${cls}" />}`;
    });

    // Fix: unterminated strings like: _id: "string
    content = content.replace(/:\s*"string([^"]*)([\n\r])/g, (match, rest, nl) => {
      if (!rest.includes('"')) {
        changes++;
        return `: string${nl}`;
      }
      return match;
    });

    // Fix: unterminated strings in const declarations
    content = content.replace(/const\s+(\w+)\s*=\s*"([^"]*)([\n\r])/g, (match, name, val, nl) => {
      if (!val.endsWith('"')) {
        changes++;
        return `const ${name} = {${nl}`;
      }
      return match;
    });

    // Fix: className with unterminated string at end
    content = content.replace(/className="([^"]*):[\s"]*"([^"=<>]+)-/g, (match, before, after) => {
      changes++;
      return `className="${before} ${after}-`;
    });

    // Fix: NextRequest) { should be NextRequest) {
    content = content.replace(/"NextRequest\)\s+\{"/g, () => {
      changes++;
      return 'NextRequest) {';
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

console.log('Starting syntax fix...');
const srcDir = path.join(__dirname, 'src');
const result = processDirectory(srcDir);
console.log(`\nCompleted! Fixed ${result.fixed} files with ${result.changes} total changes.`);

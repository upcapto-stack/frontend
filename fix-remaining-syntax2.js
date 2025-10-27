const fs = require('fs');
const path = require('path');

const fixFile = (filePath) => {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    let changes = 0;

    // Fix: (e: "React.ChangeEvent<...>) => {" to (e: React.ChangeEvent<...>) => {
    content = content.replace(/\(([^)]+):\s*"React\./g, (match, param) => {
      changes++;
      return `(${param}: React.`;
    });
    content = content.replace(/\(([^)]+):\s*""React\./g, (match, param) => {
      changes++;
      return `(${param}: React.`;
    });

    // Fix: ...>) => {" to ...>) => {
    content = content.replace(/([^"]*>\s*)\)\s*=>\s*\{\s*"/g, (match, before) => {
      changes++;
      return `${before}) => {`;
    });

    // Fix: property: value," to property: value,
    content = content.replace(/:\s*(\d+|'[^']*'|"[^"]*"|true|false|null)\s*,\s*"/g, (match, val) => {
      changes++;
      return `: ${val},`;
    });

    // Fix: emergency_contact: "{ to emergency_contact: {
    content = content.replace(/:\s*"\{/g, () => {
      changes++;
      return ': {';
    });

    // Fix: pincode: string" to pincode: string
    content = content.replace(/:\s*string\s*"/g, () => {
      changes++;
      return ': string';
    });

    // Fix: timestamp: "'2024-01-1510": to timestamp: '2024-01-15 10:
    content = content.replace(/timestamp:\s*"'(\d{4}-\d{2}-\d{2})(\d{2})"/g, (match, date, hour) => {
      changes++;
      return `timestamp: '${date} ${hour}`;
    });

    // Fix: name: "'Daily Backup -2024"-01-15', to name: 'Daily Backup - 2024-01-15',
    content = content.replace(/name:\s*"'([^"]*)"(-\d{2}-\d{2})'[^,]*/g, (match, name, datepart) => {
      changes++;
      return `name: '${name}${datepart}'`;
    });

    // Fix: const x = { property: value," to const x = { property: value,
    content = content.replace(/=\s*\{\s*([^:]+):\s*([^,]+),\s*"/g, (match, prop, val) => {
      changes++;
      return `= { ${prop}: ${val},`;
    });

    // Fix: let strength = 0"" to let strength = 0
    content = content.replace(/=\s*(\d+)\s*""/g, (match, num) => {
      changes++;
      return `= ${num}`;
    });

    // Fix: if (condition) statement" to if (condition) statement
    content = content.replace(/\)\s+([a-zA-Z_][a-zA-Z0-9_]*\+\+)"/g, (match, stmt) => {
      changes++;
      return `) ${stmt}`;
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

console.log('Starting syntax fix pass 2...');
const srcDir = path.join(__dirname, 'src');
const result = processDirectory(srcDir);
console.log(`\nCompleted! Fixed ${result.fixed} files with ${result.changes} total changes.`);

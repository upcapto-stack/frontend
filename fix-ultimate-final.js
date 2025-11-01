const fs = require('fs');
const path = require('path');

const fixFile = (filePath) => {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    let changes = 0;

    // Fix: (param: "string) => {" to (param: string) => {
    content = content.replace(/\(([^)]+):\s*"string\)\s*=>\s*\{"/g, (match, param) => {
      changes++;
      return `(${param}: string) => {`;
    });

    // Fix: (param: ""string) => {" to (param: string) => {
    content = content.replace(/\(([^)]+):\s*""string\)\s*=>\s*\{"/g, (match, param) => {
      changes++;
      return `(${param}: string) => {`;
    });

    // Fix: (param: "React.ChangeEvent<...>) => {" to (param: React.ChangeEvent<...>) => {
    content = content.replace(/\(([^)]+):\s*"React\./g, (match, param) => {
      changes++;
      return `(${param}: React.`;
    });

    // Fix: (param: ""React.ChangeEvent<...>) => {" to (param: React.ChangeEvent<...>) => {
    content = content.replace(/\(([^)]+):\s*""React\./g, (match, param) => {
      changes++;
      return `(${param}: React.`;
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

    // Fix: if (condition") { to if (condition) {
    content = content.replace(/if\s*\(([^)]+)"\)\s*\{/g, (match, condition) => {
      changes++;
      return `if (${condition}) {`;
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

    // Fix: catch {" to catch {
    content = content.replace(/catch\s*\{\s*"/g, () => {
      changes++;
      return 'catch {';
    });

    // Fix: finally {" to finally {
    content = content.replace(/finally\s*\{\s*"/g, () => {
      changes++;
      return 'finally {';
    });

    // Fix: standalone " at the beginning of lines
    content = content.replace(/^\s*"\s*$/gm, () => {
      changes++;
      return '';
    });

    // Fix: // Comment" to // Comment
    content = content.replace(/\/\/\s*([^"\n]*)\s*"/g, (match, comment) => {
      changes++;
      return `// ${comment}`;
    });

    // Fix: /* Comment" to /* Comment */
    content = content.replace(/\/\*\s*([^*]*)\s*"/g, (match, comment) => {
      changes++;
      return `/* ${comment} */`;
    });

    // Fix: property: value," to property: value,
    content = content.replace(/:\s*(\d+|'[^']*'|"[^"]*"|true|false|null)\s*,\s*"/g, (match, val) => {
      changes++;
      return `: ${val},`;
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

    // Fix: let strength = 0" to let strength = 0
    content = content.replace(/=\s*(\d+)\s*"/g, (match, num) => {
      changes++;
      return `= ${num}`;
    });

    // Fix: return { ...prev, [name]: value }" to return { ...prev, [name]: value }
    content = content.replace(/return\s*\{([^}]+)\}\s*"/g, (match, content) => {
      changes++;
      return `return {${content}}`;
    });

    // Fix: setFormData(prev => ({ ...prev, [name]: value }))" to setFormData(prev => ({ ...prev, [name]: value }))
    content = content.replace(/setFormData\(([^)]+)\)\s*"/g, (match, content) => {
      changes++;
      return `setFormData(${content})`;
    });

    // Fix: className="..." to className="..."
    content = content.replace(/className="([^"]*)"\s*"/g, (match, cls) => {
      changes++;
      return `className="${cls}"`;
    });

    // Fix: style={{ ... }}" to style={{ ... }}
    content = content.replace(/style=\{\{([^}]+)\}\}\s*"/g, (match, content) => {
      changes++;
      return `style={{${content}}}`;
    });

    // Fix: leftIcon="<Component ..." to leftIcon={<Component ... />}
    content = content.replace(/leftIcon="<(\w+)\s+className="([^"]+)"\s*\/?>"/g, (match, comp, cls) => {
      changes++;
      return `leftIcon={<${comp} className="${cls}" />}`;
    });

    // Fix: rightIcon="<Component ..." to rightIcon={<Component ... />}
    content = content.replace(/rightIcon="<(\w+)\s+className="([^"]+)"\s*\/?>"/g, (match, comp, cls) => {
      changes++;
      return `rightIcon={<${comp} className="${cls}" />}`;
    });

    // Fix: _id: "string to _id: string
    content = content.replace(/:\s*"string([^"]*)([\n\r])/g, (match, rest, nl) => {
      if (!rest.includes('"')) {
        changes++;
        return `: string${nl}`;
      }
      return match;
    });

    // Fix: const x = "value to const x = {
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

console.log('Starting ultimate final syntax fix...');
const srcDir = path.join(__dirname, 'src');
const result = processDirectory(srcDir);
console.log(`\nCompleted! Fixed ${result.fixed} files with ${result.changes} total changes.`);













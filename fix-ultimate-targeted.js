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
  let fixed = content;
  let changes = 0;

  // Fix unterminated string constants with backticks
  const unterminatedStringRegex = /`([^`]*?)(?=\s*[,\}\]\)])/g;
  const unterminatedMatches = fixed.match(unterminatedStringRegex);
  if (unterminatedMatches) {
    unterminatedMatches.forEach(match => {
      const fixedMatch = match.replace(/`$/, '`');
      fixed = fixed.replace(match, fixedMatch);
      changes++;
    });
  }

  // Fix malformed style objects with missing quotes
  const styleObjectRegex = /style\s*=\s*\{\{\s*([^}]+?)\s*\}\}/g;
  fixed = fixed.replace(styleObjectRegex, (match, content) => {
    // Fix missing quotes around property values
    let fixedContent = content.replace(/(\w+)\s*:\s*([^,}]+)/g, (propMatch, prop, value) => {
      const trimmedValue = value.trim();
      // If value doesn't start with quote and doesn't look like a variable/function call
      if (!trimmedValue.startsWith('"') && !trimmedValue.startsWith("'") && 
          !trimmedValue.startsWith('`') && !trimmedValue.includes('(') && 
          !trimmedValue.includes('theme.') && !trimmedValue.includes('getStateColor') &&
          !trimmedValue.includes('getStatusColor') && !trimmedValue.includes('getStateColor')) {
        return `${prop}: "${trimmedValue}"`;
      }
      return propMatch;
    });
    
    if (fixedContent !== content) {
      changes++;
      return `style={{ ${fixedContent} }}`;
    }
    return match;
  });

  // Fix specific patterns like 'medium` to 'medium'
  fixed = fixed.replace(/fontSize\s*:\s*'medium`/g, "fontSize: 'medium'");
  if (fixed !== content) changes++;

  // Fix malformed className attributes
  const classNameRegex = /className\s*=\s*"([^"]*?)(?=\s*[,\}\]\)])/g;
  fixed = fixed.replace(classNameRegex, (match, content) => {
    if (content.includes('`') && !content.endsWith('"')) {
      const fixedContent = content.replace(/`/g, '"');
      changes++;
      return `className="${fixedContent}"`;
    }
    return match;
  });

  // Fix specific unterminated string patterns
  fixed = fixed.replace(/getStateColor\(connectionState\)\s+20`/g, 'getStateColor(connectionState) + "20"');
  if (fixed !== content) changes++;

  fixed = fixed.replace(/getStatusColor\(status\)\s+20`/g, 'getStatusColor(status) + "20"');
  if (fixed !== content) changes++;

  fixed = fixed.replace(/theme\.primary\s+20`/g, 'theme.primary + "20"');
  if (fixed !== content) changes++;

  // Fix malformed event listeners
  fixed = fixed.replace(/removeEventListener\(\s*'mousedown`,\s*handleClickOutside\)/g, "removeEventListener('mousedown', handleClickOutside)");
  if (fixed !== content) changes++;

  // Fix malformed JSX attributes
  fixed = fixed.replace(/className\s*=\s*"([^"]*?)(?=\s*[,\}\]\)])/g, (match, content) => {
    if (content.includes('`') && !content.endsWith('"')) {
      const fixedContent = content.replace(/`/g, '"');
      changes++;
      return `className="${fixedContent}"`;
    }
    return match;
  });

  // Fix specific patterns in style objects
  fixed = fixed.replace(/backgroundColor\s*:\s*`([^`]+)`/g, 'backgroundColor: "$1"');
  if (fixed !== content) changes++;

  fixed = fixed.replace(/backdropFilter\s*:\s*'blur\(10px\)`/g, 'backdropFilter: "blur(10px)"');
  if (fixed !== content) changes++;

  // Fix malformed template literals in style objects
  fixed = fixed.replace(/style\s*=\s*\{\{\s*([^}]*?)\s*\}\}/g, (match, content) => {
    let fixedContent = content;
    
    // Fix template literals that should be string concatenation
    fixedContent = fixedContent.replace(/(\w+)\s*:\s*`([^`]+)`/g, '$1: "$2"');
    
    // Fix malformed property values
    fixedContent = fixedContent.replace(/(\w+)\s*:\s*([^,}]+)/g, (propMatch, prop, value) => {
      const trimmedValue = value.trim();
      if (trimmedValue.includes('`') && !trimmedValue.startsWith('"') && !trimmedValue.startsWith("'")) {
        return `${prop}: "${trimmedValue.replace(/`/g, '')}"`;
      }
      return propMatch;
    });
    
    if (fixedContent !== content) {
      changes++;
      return `style={{ ${fixedContent} }}`;
    }
    return match;
  });

  return { content: fixed, changes };
}

// Main execution
const srcDir = path.join(__dirname, 'src');
const files = findFiles(srcDir);

console.log(`Found ${files.length} files to process`);

let totalFiles = 0;
let totalChanges = 0;

files.forEach(file => {
  try {
    const content = fs.readFileSync(file, 'utf8');
    const result = fixSyntaxErrors(content);
    
    if (result.changes > 0) {
      fs.writeFileSync(file, result.content, 'utf8');
      totalFiles++;
      totalChanges += result.changes;
      console.log(`Fixed ${result.changes} issues in ${file}`);
    }
  } catch (error) {
    console.error(`Error processing ${file}:`, error.message);
  }
});

console.log(`\nFixed ${totalChanges} issues in ${totalFiles} files`);
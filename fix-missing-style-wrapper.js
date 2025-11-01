#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Function to fix missing style wrapper
function fixMissingStyleWrapper(content) {
  let modified = false;
  
  // Pattern 1: className="..." followed by style properties without style wrapper
  const pattern1 = /className="[^"]*"\s*\n\s*color:\s*safeTheme\.\w+/g;
  const replacement1 = (match) => {
    const lines = match.split('\n');
    const classNameLine = lines[0];
    const styleLine = lines[1];
    return classNameLine + '\n                  style={{\n' + styleLine.trim() + '\n                  }}';
  };
  
  const newContent1 = content.replace(pattern1, replacement1);
  if (newContent1 !== content) {
    content = newContent1;
    modified = true;
  }
  
  // Pattern 2: More specific pattern for button elements
  const pattern2 = /className="glass-button[^"]*"\s*\n\s*color:\s*safeTheme\.\w+\s*\n\s*\}\}/g;
  const replacement2 = (match) => {
    const lines = match.split('\n');
    const classNameLine = lines[0];
    const colorLine = lines[1];
    return classNameLine + '\n                  style={{\n' + colorLine.trim() + '\n                  }}';
  };
  
  const newContent2 = content.replace(pattern2, replacement2);
  if (newContent2 !== content) {
    content = newContent2;
    modified = true;
  }
  
  // Pattern 3: Fix standalone color properties
  const pattern3 = /(\s+)(color:\s*safeTheme\.\w+)\s*\n\s*\}\}/g;
  const replacement3 = '$1style={{\n$1$2\n$1}}';
  
  const newContent3 = content.replace(pattern3, replacement3);
  if (newContent3 !== content) {
    content = newContent3;
    modified = true;
  }
  
  return { content, modified };
}

// Function to process a file
function processFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    const { content: newContent, modified } = fixMissingStyleWrapper(content);
    
    if (modified) {
      fs.writeFileSync(filePath, newContent);
      console.log(`✅ Fixed missing style wrapper in: ${filePath}`);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error(`❌ Error processing ${filePath}:`, error.message);
    return false;
  }
}

// Main execution
function main() {
  console.log('🔧 Fixing missing style wrappers...\n');

  const filePath = path.join(process.cwd(), 'src/app/engage/dashboard/page.tsx');
  
  if (!fs.existsSync(filePath)) {
    console.error('❌ File not found:', filePath);
    process.exit(1);
  }

  const processed = processFile(filePath);
  
  if (processed) {
    console.log(`\n✅ Style wrapper fix completed!`);
    console.log('🎨 Fixed patterns:');
    console.log('   • Added missing style={{}} wrappers');
    console.log('   • Fixed color property syntax');
    console.log('   • Restored proper JSX structure');
  } else {
    console.log('ℹ️  No style wrapper issues found');
  }
}

// Run the script
if (require.main === module) {
  main();
}

module.exports = { processFile, fixMissingStyleWrapper };














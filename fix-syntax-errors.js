#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Function to fix common syntax errors in JSX files
function fixSyntaxErrors(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Fix 1: Malformed className with missing quotes
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix1 = /className=\s*hover:([^"]*)"([^"]*")/g;
    if (classNameFix1.test(content)) {
      content = content.replace(classNameFix1, 'className="hover:$1 $2');
      modified = true;
    }

    // Fix 2: Broken className with missing opening quote
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix2 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix2.test(content)) {
      content = content.replace(classNameFix2, 'className="$1 $2');
      modified = true;
    }

    // Fix 3: Fix style objects with missing quotes
    // Pattern: style={{ borderColor: safeTheme.border }}
    const styleFix1 = /style=\{\{\s*([^}]*)\s*\}\}/g;
    content = content.replace(styleFix1, (match, styleContent) => {
      // Check if it's a proper object or needs fixing
      if (styleContent.includes(':') && !styleContent.includes('"') && !styleContent.includes("'")) {
        // This looks like it might need fixing, but let's be careful
        return match;
      }
      return match;
    });

    // Fix 4: Fix div elements with invalid props
    // Pattern: <div className="glass-card w-80" variant="secondary", borderColor: safeTheme.border }}>
    const divFix = /<div\s+className="([^"]*)"\s+([^>]*),\s*([^>]*)\s*>/g;
    content = content.replace(divFix, (match, className, props1, props2) => {
      // Extract the style object from the broken syntax
      const styleMatch = props2.match(/borderColor:\s*([^}]+)/);
      if (styleMatch) {
        const borderColor = styleMatch[1].trim();
        return `<div className="${className}" style={{ borderColor: ${borderColor} }}>`;
      }
      return match;
    });

    // Fix 5: Fix button elements with broken className
    // Pattern: <button className= hover:scale-105 transition-all duration-200"glass-button"
    const buttonFix = /<button\s+className=\s*([^"]*)"([^"]*")/g;
    content = content.replace(buttonFix, (match, before, after) => {
      return `<button className="${before} ${after}`;
    });

    // Fix 6: Fix style objects with trailing commas
    // Pattern: borderColor: safeTheme.border,
    const trailingCommaFix = /(\w+):\s*([^,}]+),(\s*})/g;
    content = content.replace(trailingCommaFix, '$1: $2$3');

    if (modified) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Fixed syntax errors in: ${filePath}`);
      return true;
    }
    return false;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    return false;
  }
}

// Function to recursively find and fix all JSX/TSX files
function fixAllFiles(dir) {
  const files = fs.readdirSync(dir);
  let fixedCount = 0;

  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory() && !file.startsWith('.') && file !== 'node_modules') {
      fixedCount += fixAllFiles(filePath);
    } else if (file.endsWith('.tsx') || file.endsWith('.jsx')) {
      if (fixSyntaxErrors(filePath)) {
        fixedCount++;
      }
    }
  }

  return fixedCount;
}

// Main execution
const srcDir = path.join(__dirname, 'src');
console.log('Starting syntax error fixes...');
const fixedCount = fixAllFiles(srcDir);
console.log(`Fixed syntax errors in ${fixedCount} files.`);


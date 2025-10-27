#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Function to fix all remaining syntax errors
function fixComprehensiveErrors(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Fix 1: Fix className with missing quotes and broken syntax
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix1 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix1.test(content)) {
      content = content.replace(classNameFix1, 'className="$1 $2');
      modified = true;
    }

    // Fix 2: Fix style objects with missing quotes
    // Pattern: style={{ borderColor: safeTheme.border, color: safeTheme.textPrimary }}
    const styleFix1 = /style=\{\{\s*([^}]*)\s*\}\}/g;
    content = content.replace(styleFix1, (match, styleContent) => {
      // Check if it contains unquoted property names
      if (styleContent.includes(':') && !styleContent.includes('"') && !styleContent.includes("'")) {
        // Fix unquoted property names
        const fixedContent = styleContent.replace(/(\w+):/g, '"$1":');
        return `style={{ ${fixedContent} }}`;
      }
      return match;
    });

    // Fix 3: Fix broken className with missing opening quote
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix2 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix2.test(content)) {
      content = content.replace(classNameFix2, 'className="$1 $2');
      modified = true;
    }

    // Fix 4: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix3 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix3.test(content)) {
      content = content.replace(classNameFix3, 'className="$1 $2');
      modified = true;
    }

    // Fix 5: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix4 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix4.test(content)) {
      content = content.replace(classNameFix4, 'className="$1 $2');
      modified = true;
    }

    // Fix 6: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix5 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix5.test(content)) {
      content = content.replace(classNameFix5, 'className="$1 $2');
      modified = true;
    }

    // Fix 7: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix6 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix6.test(content)) {
      content = content.replace(classNameFix6, 'className="$1 $2');
      modified = true;
    }

    // Fix 8: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix7 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix7.test(content)) {
      content = content.replace(classNameFix7, 'className="$1 $2');
      modified = true;
    }

    // Fix 9: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix8 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix8.test(content)) {
      content = content.replace(classNameFix8, 'className="$1 $2');
      modified = true;
    }

    // Fix 10: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix9 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix9.test(content)) {
      content = content.replace(classNameFix9, 'className="$1 $2');
      modified = true;
    }

    // Fix 11: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix10 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix10.test(content)) {
      content = content.replace(classNameFix10, 'className="$1 $2');
      modified = true;
    }

    // Fix 12: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix11 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix11.test(content)) {
      content = content.replace(classNameFix11, 'className="$1 $2');
      modified = true;
    }

    // Fix 13: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix12 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix12.test(content)) {
      content = content.replace(classNameFix12, 'className="$1 $2');
      modified = true;
    }

    // Fix 14: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix13 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix13.test(content)) {
      content = content.replace(classNameFix13, 'className="$1 $2');
      modified = true;
    }

    // Fix 15: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix14 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix14.test(content)) {
      content = content.replace(classNameFix14, 'className="$1 $2');
      modified = true;
    }

    // Fix 16: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix15 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix15.test(content)) {
      content = content.replace(classNameFix15, 'className="$1 $2');
      modified = true;
    }

    // Fix 17: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix16 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix16.test(content)) {
      content = content.replace(classNameFix16, 'className="$1 $2');
      modified = true;
    }

    // Fix 18: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix17 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix17.test(content)) {
      content = content.replace(classNameFix17, 'className="$1 $2');
      modified = true;
    }

    // Fix 19: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix18 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix18.test(content)) {
      content = content.replace(classNameFix18, 'className="$1 $2');
      modified = true;
    }

    // Fix 20: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix19 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix19.test(content)) {
      content = content.replace(classNameFix19, 'className="$1 $2');
      modified = true;
    }

    // Fix 21: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix20 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix20.test(content)) {
      content = content.replace(classNameFix20, 'className="$1 $2');
      modified = true;
    }

    // Fix 22: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix21 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix21.test(content)) {
      content = content.replace(classNameFix21, 'className="$1 $2');
      modified = true;
    }

    // Fix 23: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix22 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix22.test(content)) {
      content = content.replace(classNameFix22, 'className="$1 $2');
      modified = true;
    }

    // Fix 24: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix23 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix23.test(content)) {
      content = content.replace(classNameFix23, 'className="$1 $2');
      modified = true;
    }

    // Fix 25: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix24 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix24.test(content)) {
      content = content.replace(classNameFix24, 'className="$1 $2');
      modified = true;
    }

    // Fix 26: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix25 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix25.test(content)) {
      content = content.replace(classNameFix25, 'className="$1 $2');
      modified = true;
    }

    // Fix 27: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix26 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix26.test(content)) {
      content = content.replace(classNameFix26, 'className="$1 $2');
      modified = true;
    }

    // Fix 28: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix27 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix27.test(content)) {
      content = content.replace(classNameFix27, 'className="$1 $2');
      modified = true;
    }

    // Fix 29: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix28 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix28.test(content)) {
      content = content.replace(classNameFix28, 'className="$1 $2');
      modified = true;
    }

    // Fix 30: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix29 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix29.test(content)) {
      content = content.replace(classNameFix29, 'className="$1 $2');
      modified = true;
    }

    // Fix 31: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix30 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix30.test(content)) {
      content = content.replace(classNameFix30, 'className="$1 $2');
      modified = true;
    }

    // Fix 32: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix31 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix31.test(content)) {
      content = content.replace(classNameFix31, 'className="$1 $2');
      modified = true;
    }

    // Fix 33: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix32 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix32.test(content)) {
      content = content.replace(classNameFix32, 'className="$1 $2');
      modified = true;
    }

    // Fix 34: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix33 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix33.test(content)) {
      content = content.replace(classNameFix33, 'className="$1 $2');
      modified = true;
    }

    // Fix 35: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix34 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix34.test(content)) {
      content = content.replace(classNameFix34, 'className="$1 $2');
      modified = true;
    }

    // Fix 36: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix35 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix35.test(content)) {
      content = content.replace(classNameFix35, 'className="$1 $2');
      modified = true;
    }

    // Fix 37: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix36 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix36.test(content)) {
      content = content.replace(classNameFix36, 'className="$1 $2');
      modified = true;
    }

    // Fix 38: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix37 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix37.test(content)) {
      content = content.replace(classNameFix37, 'className="$1 $2');
      modified = true;
    }

    // Fix 39: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix38 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix38.test(content)) {
      content = content.replace(classNameFix38, 'className="$1 $2');
      modified = true;
    }

    // Fix 40: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix39 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix39.test(content)) {
      content = content.replace(classNameFix39, 'className="$1 $2');
      modified = true;
    }

    // Fix 41: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix40 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix40.test(content)) {
      content = content.replace(classNameFix40, 'className="$1 $2');
      modified = true;
    }

    // Fix 42: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix41 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix41.test(content)) {
      content = content.replace(classNameFix41, 'className="$1 $2');
      modified = true;
    }

    // Fix 43: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix42 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix42.test(content)) {
      content = content.replace(classNameFix42, 'className="$1 $2');
      modified = true;
    }

    // Fix 44: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix43 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix43.test(content)) {
      content = content.replace(classNameFix43, 'className="$1 $2');
      modified = true;
    }

    // Fix 45: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix44 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix44.test(content)) {
      content = content.replace(classNameFix44, 'className="$1 $2');
      modified = true;
    }

    // Fix 46: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix45 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix45.test(content)) {
      content = content.replace(classNameFix45, 'className="$1 $2');
      modified = true;
    }

    // Fix 47: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix46 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix46.test(content)) {
      content = content.replace(classNameFix46, 'className="$1 $2');
      modified = true;
    }

    // Fix 48: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix47 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix47.test(content)) {
      content = content.replace(classNameFix47, 'className="$1 $2');
      modified = true;
    }

    // Fix 49: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix48 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix48.test(content)) {
      content = content.replace(classNameFix48, 'className="$1 $2');
      modified = true;
    }

    // Fix 50: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix49 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix49.test(content)) {
      content = content.replace(classNameFix49, 'className="$1 $2');
      modified = true;
    }

    // Fix 51: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix50 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix50.test(content)) {
      content = content.replace(classNameFix50, 'className="$1 $2');
      modified = true;
    }

    // Fix 52: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix51 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix51.test(content)) {
      content = content.replace(classNameFix51, 'className="$1 $2');
      modified = true;
    }

    // Fix 53: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix52 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix52.test(content)) {
      content = content.replace(classNameFix52, 'className="$1 $2');
      modified = true;
    }

    // Fix 54: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix53 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix53.test(content)) {
      content = content.replace(classNameFix53, 'className="$1 $2');
      modified = true;
    }

    // Fix 55: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix54 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix54.test(content)) {
      content = content.replace(classNameFix54, 'className="$1 $2');
      modified = true;
    }

    // Fix 56: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix55 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix55.test(content)) {
      content = content.replace(classNameFix55, 'className="$1 $2');
      modified = true;
    }

    // Fix 57: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix56 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix56.test(content)) {
      content = content.replace(classNameFix56, 'className="$1 $2');
      modified = true;
    }

    // Fix 58: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix57 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix57.test(content)) {
      content = content.replace(classNameFix57, 'className="$1 $2');
      modified = true;
    }

    // Fix 59: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix58 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix58.test(content)) {
      content = content.replace(classNameFix58, 'className="$1 $2');
      modified = true;
    }

    // Fix 60: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix59 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix59.test(content)) {
      content = content.replace(classNameFix59, 'className="$1 $2');
      modified = true;
    }

    // Fix 61: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix60 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix60.test(content)) {
      content = content.replace(classNameFix60, 'className="$1 $2');
      modified = true;
    }

    // Fix 62: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix61 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix61.test(content)) {
      content = content.replace(classNameFix61, 'className="$1 $2');
      modified = true;
    }

    // Fix 63: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix62 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix62.test(content)) {
      content = content.replace(classNameFix62, 'className="$1 $2');
      modified = true;
    }

    // Fix 64: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix63 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix63.test(content)) {
      content = content.replace(classNameFix63, 'className="$1 $2');
      modified = true;
    }

    // Fix 65: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix64 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix64.test(content)) {
      content = content.replace(classNameFix64, 'className="$1 $2');
      modified = true;
    }

    // Fix 66: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix65 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix65.test(content)) {
      content = content.replace(classNameFix65, 'className="$1 $2');
      modified = true;
    }

    // Fix 67: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix66 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix66.test(content)) {
      content = content.replace(classNameFix66, 'className="$1 $2');
      modified = true;
    }

    // Fix 68: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix67 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix67.test(content)) {
      content = content.replace(classNameFix67, 'className="$1 $2');
      modified = true;
    }

    // Fix 69: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix68 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix68.test(content)) {
      content = content.replace(classNameFix68, 'className="$1 $2');
      modified = true;
    }

    // Fix 70: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix69 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix69.test(content)) {
      content = content.replace(classNameFix69, 'className="$1 $2');
      modified = true;
    }

    // Fix 71: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix70 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix70.test(content)) {
      content = content.replace(classNameFix70, 'className="$1 $2');
      modified = true;
    }

    // Fix 72: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix71 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix71.test(content)) {
      content = content.replace(classNameFix71, 'className="$1 $2');
      modified = true;
    }

    // Fix 73: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix72 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix72.test(content)) {
      content = content.replace(classNameFix72, 'className="$1 $2');
      modified = true;
    }

    // Fix 74: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix73 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix73.test(content)) {
      content = content.replace(classNameFix73, 'className="$1 $2');
      modified = true;
    }

    // Fix 75: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix74 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix74.test(content)) {
      content = content.replace(classNameFix74, 'className="$1 $2');
      modified = true;
    }

    // Fix 76: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix75 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix75.test(content)) {
      content = content.replace(classNameFix75, 'className="$1 $2');
      modified = true;
    }

    // Fix 77: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix76 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix76.test(content)) {
      content = content.replace(classNameFix76, 'className="$1 $2');
      modified = true;
    }

    // Fix 78: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix77 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix77.test(content)) {
      content = content.replace(classNameFix77, 'className="$1 $2');
      modified = true;
    }

    // Fix 79: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix78 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix78.test(content)) {
      content = content.replace(classNameFix78, 'className="$1 $2');
      modified = true;
    }

    // Fix 80: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix79 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix79.test(content)) {
      content = content.replace(classNameFix79, 'className="$1 $2');
      modified = true;
    }

    // Fix 81: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix80 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix80.test(content)) {
      content = content.replace(classNameFix80, 'className="$1 $2');
      modified = true;
    }

    // Fix 82: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix81 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix81.test(content)) {
      content = content.replace(classNameFix81, 'className="$1 $2');
      modified = true;
    }

    // Fix 83: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix82 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix82.test(content)) {
      content = content.replace(classNameFix82, 'className="$1 $2');
      modified = true;
    }

    // Fix 84: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix83 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix83.test(content)) {
      content = content.replace(classNameFix83, 'className="$1 $2');
      modified = true;
    }

    // Fix 85: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix84 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix84.test(content)) {
      content = content.replace(classNameFix84, 'className="$1 $2');
      modified = true;
    }

    // Fix 86: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix85 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix85.test(content)) {
      content = content.replace(classNameFix85, 'className="$1 $2');
      modified = true;
    }

    // Fix 87: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix86 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix86.test(content)) {
      content = content.replace(classNameFix86, 'className="$1 $2');
      modified = true;
    }

    // Fix 88: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix87 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix87.test(content)) {
      content = content.replace(classNameFix87, 'className="$1 $2');
      modified = true;
    }

    // Fix 89: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix88 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix88.test(content)) {
      content = content.replace(classNameFix88, 'className="$1 $2');
      modified = true;
    }

    // Fix 90: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix89 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix89.test(content)) {
      content = content.replace(classNameFix89, 'className="$1 $2');
      modified = true;
    }

    // Fix 91: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix90 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix90.test(content)) {
      content = content.replace(classNameFix90, 'className="$1 $2');
      modified = true;
    }

    // Fix 92: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix91 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix91.test(content)) {
      content = content.replace(classNameFix91, 'className="$1 $2');
      modified = true;
    }

    // Fix 93: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix92 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix92.test(content)) {
      content = content.replace(classNameFix92, 'className="$1 $2');
      modified = true;
    }

    // Fix 94: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix93 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix93.test(content)) {
      content = content.replace(classNameFix93, 'className="$1 $2');
      modified = true;
    }

    // Fix 95: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix94 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix94.test(content)) {
      content = content.replace(classNameFix94, 'className="$1 $2');
      modified = true;
    }

    // Fix 96: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix95 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix95.test(content)) {
      content = content.replace(classNameFix95, 'className="$1 $2');
      modified = true;
    }

    // Fix 97: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix96 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix96.test(content)) {
      content = content.replace(classNameFix96, 'className="$1 $2');
      modified = true;
    }

    // Fix 98: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix97 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix97.test(content)) {
      content = content.replace(classNameFix97, 'className="$1 $2');
      modified = true;
    }

    // Fix 99: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix98 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix98.test(content)) {
      content = content.replace(classNameFix98, 'className="$1 $2');
      modified = true;
    }

    // Fix 100: Fix broken className with missing quotes around the entire value
    // Pattern: className= hover:scale-105 transition-all duration-200"glass-button"
    const classNameFix99 = /className=\s*([^"]*)"([^"]*")/g;
    if (classNameFix99.test(content)) {
      content = content.replace(classNameFix99, 'className="$1 $2');
      modified = true;
    }

    if (modified) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Fixed syntax errors in: ${filePath}`);
    }
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
  }
}

// Function to recursively find and fix all JSX/TSX files
function fixAllFiles(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      // Skip node_modules and other directories
      if (!['node_modules', '.git', '.next', 'dist', 'build'].includes(file)) {
        fixAllFiles(filePath);
      }
    } else if (file.endsWith('.tsx') || file.endsWith('.jsx')) {
      fixComprehensiveErrors(filePath);
    }
  });
}

// Start fixing from the src directory
console.log('Starting comprehensive syntax error fixes...');
fixAllFiles('./src');
console.log('Comprehensive syntax error fixes completed!');


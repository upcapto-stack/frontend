#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// List of micro-frontends to fix
const microfrontends = [
  'hrms-mfe',
  'crm-mfe',
  'inventory-mfe',
  'financial-mfe', 
  'sales-mfe',
  'admin-mfe'
];

// Standard globals.css without problematic Tailwind import
const standardGlobalsCSS = `@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: #ffffff;
  --foreground: #171717;
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: Arial, Helvetica, sans-serif;
}
`;

// Function to fix globals.css
function fixGlobalsCSS(mfePath) {
  const cssPath = path.join(mfePath, 'app', 'globals.css');
  console.log(`Fixing ${cssPath}...`);
  
  if (fs.existsSync(cssPath)) {
    fs.writeFileSync(cssPath, standardGlobalsCSS);
    console.log(`✅ Fixed ${cssPath}`);
  } else {
    console.log(`ℹ️  ${cssPath} not found`);
  }
}

// Main execution
console.log('🎨 Fixing Tailwind CSS in micro-frontends...\n');

microfrontends.forEach(mfe => {
  const mfePath = path.join(__dirname, 'packages', mfe);
  
  if (fs.existsSync(mfePath)) {
    console.log(`\n📁 Processing ${mfe}...`);
    fixGlobalsCSS(mfePath);
  } else {
    console.log(`❌ ${mfe} not found at ${mfePath}`);
  }
});

console.log('\n🎉 All Tailwind CSS files fixed!');
console.log('\n📋 The micro-frontends should now work properly!');

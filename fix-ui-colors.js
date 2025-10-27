#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Color mapping for better visibility
const colorMappings = [
  // Text colors
  { from: 'text-gray-900 dark:text-white', to: 'text-white' },
  { from: 'text-gray-800 dark:text-white', to: 'text-white' },
  { from: 'text-gray-700 dark:text-gray-300', to: 'text-gray-200' },
  { from: 'text-gray-600 dark:text-gray-400', to: 'text-gray-300' },
  { from: 'text-gray-500 dark:text-gray-400', to: 'text-gray-300' },
  { from: 'text-gray-400', to: 'text-gray-300' },
  { from: 'text-gray-300', to: 'text-gray-200' },
  
  // Background colors for better contrast
  { from: 'bg-white dark:bg-gray-800', to: 'bg-white/10 backdrop-blur-sm' },
  { from: 'bg-gray-50 dark:bg-gray-700', to: 'bg-white/5' },
  { from: 'bg-gray-100 dark:bg-gray-700', to: 'bg-white/10' },
  
  // Border colors
  { from: 'border-gray-200 dark:border-gray-700', to: 'border-white/20' },
  { from: 'border-gray-300 dark:border-gray-600', to: 'border-white/30' },
  
  // Icon colors
  { from: 'text-gray-400', to: 'text-gray-300' },
  { from: 'text-gray-500', to: 'text-gray-300' },
  { from: 'text-gray-600', to: 'text-gray-200' },
  
  // Button colors
  { from: 'text-gray-700 dark:text-gray-300', to: 'text-white' },
  { from: 'hover:bg-gray-200 dark:hover:bg-gray-600', to: 'hover:bg-white/20' },
  { from: 'hover:bg-gray-50 dark:hover:bg-gray-700', to: 'hover:bg-white/10' },
  
  // Card colors
  { from: 'bg-white dark:bg-gray-800', to: 'bg-white/10 backdrop-blur-sm' },
  { from: 'shadow-lg', to: 'shadow-lg' },
  
  // Input colors
  { from: 'bg-white dark:bg-gray-700', to: 'bg-white/20' },
  { from: 'border-gray-300 dark:border-gray-600', to: 'border-white/30' },
  { from: 'text-gray-900 dark:text-white', to: 'text-white' },
  { from: 'placeholder-gray-500', to: 'placeholder-gray-300' },
  
  // Status colors - keep them visible but adjust for dark backgrounds
  { from: 'text-green-600', to: 'text-green-400' },
  { from: 'text-red-600', to: 'text-red-400' },
  { from: 'text-blue-600', to: 'text-blue-400' },
  { from: 'text-purple-600', to: 'text-purple-400' },
  { from: 'text-orange-600', to: 'text-orange-400' },
  { from: 'text-emerald-600', to: 'text-emerald-400' },
  
  // Badge colors
  { from: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300', to: 'bg-green-400/20 text-green-300 border-green-400/30' },
  { from: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300', to: 'bg-red-400/20 text-red-300 border-red-400/30' },
  { from: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300', to: 'bg-blue-400/20 text-blue-300 border-blue-400/30' },
  { from: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300', to: 'bg-purple-400/20 text-purple-300 border-purple-400/30' },
  { from: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300', to: 'bg-yellow-400/20 text-yellow-300 border-yellow-400/30' },
  
  // Progress bar colors
  { from: 'bg-gray-200 dark:bg-gray-700', to: 'bg-gray-600' },
  { from: 'bg-green-500', to: 'bg-green-400' },
  { from: 'bg-blue-500', to: 'bg-blue-400' },
  { from: 'bg-orange-500', to: 'bg-orange-400' },
  { from: 'bg-red-500', to: 'bg-red-400' },
  
  // Link colors
  { from: 'text-blue-600 hover:text-blue-700', to: 'text-blue-400 hover:text-blue-300' },
  { from: 'text-blue-600 dark:text-blue-400', to: 'text-blue-400' },
  
  // Form colors
  { from: 'text-gray-700 dark:text-gray-300', to: 'text-white' },
  { from: 'text-gray-600 dark:text-gray-400', to: 'text-gray-300' },
  { from: 'text-gray-500 dark:text-gray-400', to: 'text-gray-300' },
  
  // Alert colors
  { from: 'text-red-500', to: 'text-red-400' },
  { from: 'text-green-500', to: 'text-green-400' },
  { from: 'text-yellow-500', to: 'text-yellow-400' },
  { from: 'text-blue-500', to: 'text-blue-400' },
];

function findTsxFiles(dir) {
  const files = [];
  const items = fs.readdirSync(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules') {
      files.push(...findTsxFiles(fullPath));
    } else if (item.endsWith('.tsx') || item.endsWith('.ts')) {
      files.push(fullPath);
    }
  }
  
  return files;
}

function updateFileColors(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    
    // Apply all color mappings
    for (const mapping of colorMappings) {
      const regex = new RegExp(mapping.from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
      if (content.includes(mapping.from)) {
        content = content.replace(regex, mapping.to);
        modified = true;
      }
    }
    
    if (modified) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`✅ Updated colors in: ${filePath}`);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error(`❌ Error processing ${filePath}:`, error.message);
    return false;
  }
}

function processDirectory(dir) {
  console.log(`🔍 Processing directory: ${dir}`);
  
  const files = findTsxFiles(dir);
  let updatedCount = 0;
  
  for (const file of files) {
    if (updateFileColors(file)) {
      updatedCount++;
    }
  }
  
  console.log(`✅ Updated ${updatedCount} files in ${dir}`);
  return updatedCount;
}

function main() {
  console.log('🎨 Starting UI color fix for better visibility...\n');
  
  const rootDir = process.cwd();
  const packagesDir = path.join(rootDir, 'packages');
  
  if (!fs.existsSync(packagesDir)) {
    console.error('❌ Packages directory not found!');
    process.exit(1);
  }
  
  let totalUpdated = 0;
  
  // Process shell package first (most important)
  const shellPath = path.join(packagesDir, 'shell');
  if (fs.existsSync(shellPath)) {
    console.log(`\n📦 Processing shell package...`);
    const updated = processDirectory(shellPath);
    totalUpdated += updated;
  }
  
  // Process other packages
  const packages = fs.readdirSync(packagesDir);
  
  for (const packageName of packages) {
    const packagePath = path.join(packagesDir, packageName);
    const stat = fs.statSync(packagePath);
    
    if (stat.isDirectory() && !packageName.startsWith('.') && packageName !== 'shell') {
      console.log(`\n📦 Processing package: ${packageName}`);
      const updated = processDirectory(packagePath);
      totalUpdated += updated;
    }
  }
  
  console.log(`\n🎉 UI color fix complete!`);
  console.log(`📊 Total files updated: ${totalUpdated}`);
  console.log(`\n✨ All text and icons should now be more visible with white colors!`);
}

if (require.main === module) {
  main();
}

module.exports = { updateFileColors, processDirectory };

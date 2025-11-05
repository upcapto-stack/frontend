const fs = require('fs');
const path = require('path');

const findFiles = (dir, fileList = []) => {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      findFiles(filePath, fileList);
    } else if (file.endsWith('.tsx')) {
      fileList.push(filePath);
    }
  });
  return fileList;
};

const crmDir = path.join(__dirname, 'packages/crm-mfe/app');
const files = findFiles(crmDir);

let fixedCount = 0;

files.forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');
  const originalContent = content;
  let modified = false;

  // Remove Trash2 if not used
  if (content.includes('Trash2') && !content.match(/<Trash2|Trash2\s*[<{]/g)) {
    content = content.replace(/,\s*Trash2\s*/g, ' ');
    content = content.replace(/Trash2\s*,/g, '');
    content = content.replace(/\{\s*Trash2\s*\}/g, '{}');
    modified = true;
  }

  // Remove unused icon aliases
  const iconAliases = ['EyeIcon', 'EditIcon', 'TrashIcon', 'PlusIcon', 'CalendarIcon', 'DollarIcon'];
  iconAliases.forEach(alias => {
    if (content.includes(alias) && !content.match(new RegExp(`<${alias}|${alias}\\s*[<{]`, 'g'))) {
      content = content.replace(new RegExp(`,\\s*${alias}\\s*`, 'g'), ' ');
      content = content.replace(new RegExp(`${alias}\\s*,`, 'g'), '');
      content = content.replace(new RegExp(`\\{\\s*${alias}\\s*\\}`, 'g'), '{}');
      modified = true;
    }
  });

  // Remove unused icon imports
  const unusedIcons = ['Calendar', 'DollarSign', 'TrendingUp', 'Settings', 'Monitor', 'Building2', 'X'];
  unusedIcons.forEach(icon => {
    if (content.includes(icon) && !content.match(new RegExp(`<${icon}|${icon}\\s*[<{]`, 'g'))) {
      content = content.replace(new RegExp(`,\\s*${icon}\\s*`, 'g'), ' ');
      content = content.replace(new RegExp(`${icon}\\s*,`, 'g'), '');
      content = content.replace(new RegExp(`\\{\\s*${icon}\\s*\\}`, 'g'), '{}');
      modified = true;
    }
  });

  // Remove Badge if not used
  if (content.includes("from '@/components/ui/badge'") && !content.match(/<Badge|Badge\s*[<{]/g)) {
    content = content.replace(/import\s*{\s*Badge\s*}\s*from\s*['"]@\/components\/ui\/badge['"];?\s*\n/g, '');
    const badgeImportMatch = content.match(/import\s*{([^}]*Badge[^}]*)}\s*from/);
    if (badgeImportMatch) {
      let badgeImport = badgeImportMatch[1];
      badgeImport = badgeImport.replace(/,\s*Badge\s*/g, ' ');
      badgeImport = badgeImport.replace(/Badge\s*,/g, '');
      badgeImport = badgeImport.replace(/Badge\s*/g, '');
      content = content.replace(/import\s*{([^}]*Badge[^}]*)}\s*from/, `import {${badgeImport}} from`);
    }
    modified = true;
  }

  // Remove CardDescription if not used
  if (content.includes('CardDescription') && !content.match(/<CardDescription|CardDescription\s*>/g)) {
    content = content.replace(/,\s*CardDescription/g, '');
    content = content.replace(/CardDescription\s*,/g, '');
    content = content.replace(/\{\s*CardDescription\s*\}/g, '{}');
    modified = true;
  }

  // Remove unused mounted state
  if (content.includes("const [mounted, setMounted]") && !content.match(/mounted[^a-zA-Z]/g)) {
    content = content.replace(/const\s+\[mounted,\s*setMounted\]\s*=\s*useState\(false\)\s*;?\s*\n/g, '');
    content = content.replace(/useEffect\(\(\)\s*=>\s*{\s*setMounted\(true\)\s*},\s*\[\]\)\s*;?\s*\n/g, '');
    content = content.replace(/if\s*\(!mounted\)\s*return\s*null\s*;?\s*\n/g, '');
    modified = true;
  }

  // Fix typo variables
  content = content.replace(/timesetTimeFilter/g, 'timeFilter');
  content = content.replace(/statussetStatusFilter/g, 'statusFilter');
  content = content.replace(/segmentsetSegmentFilter/g, 'segmentFilter');
  if (content !== originalContent) modified = true;

  // Remove unused variables
  const unusedVars = [
    /const\s+\[searchTerm,\s*setSearchTerm\]\s*=\s*useState\(''\)\s*;?\s*\n/g,
    /const\s+\[selectedCampaign,\s*setSelectedCampaign\]\s*=\s*useState\(null\)\s*;?\s*\n/g,
    /const\s+\[selectedCustomer,\s*setSelectedCustomer\]\s*=\s*useState\(null\)\s*;?\s*\n/g,
    /const\s+\[isLoading,\s*setIsLoading\]\s*=\s*useState\(true\)\s*;?\s*\n/g,
    /const\s+\[stats,\s*setStats\]\s*=\s*useState/g,
  ];

  unusedVars.forEach(pattern => {
    if (pattern.test(content)) {
      // Check if variables are actually used
      const matches = content.match(pattern);
      if (matches) {
        matches.forEach(match => {
          const varName = match.match(/\[(\w+),/)?.[1];
          if (varName && !content.match(new RegExp(`\\b${varName}\\b`, 'g'))) {
            content = content.replace(pattern, '');
            modified = true;
          }
        });
      }
    }
  });

  // Remove unused useEffect import
  if (content.includes("import { useState, useEffect }") && !content.match(/\buseEffect\s*\(/g)) {
    content = content.replace(/import\s*{\s*useState,\s*useEffect\s*}\s*from\s*['"]react['"]/g, "import { useState } from 'react'");
    modified = true;
  }

  // Remove unused Checkbox, Label if not used
  if (content.includes("from '@/components/ui/checkbox'") && !content.match(/<Checkbox|Checkbox\s*[<{]/g)) {
    content = content.replace(/import\s*{\s*Checkbox\s*}\s*from\s*['"]@\/components\/ui\/checkbox['"];?\s*\n/g, '');
    modified = true;
  }

  if (content.includes("from '@/components/ui/label'") && !content.match(/<Label|Label\s*[<{]/g)) {
    content = content.replace(/import\s*{\s*Label\s*}\s*from\s*['"]@\/components\/ui\/label['"];?\s*\n/g, '');
    modified = true;
  }

  // Clean up
  content = content.replace(/,\s*,/g, ',');
  content = content.replace(/{\s*,/g, '{');
  content = content.replace(/,\s*}/g, '}');
  content = content.replace(/{\s*}/g, '');

  if (modified && content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    fixedCount++;
    console.log(`Fixed: ${path.relative(__dirname, filePath)}`);
  }
});

console.log(`\n✅ Fixed ${fixedCount} files`);


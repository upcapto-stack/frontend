const fs = require('fs');
const path = require('path');

// Function to recursively find all .tsx and .ts files
function findFiles(dir, extensions = ['.tsx', '.ts']) {
  let results = [];
  const list = fs.readdirSync(dir);
  
  list.forEach(file => {📊 Core Accounting

    Chart of Accounts
    
    General Ledger
    
    Journal Entries
    
    Trial Balance
    📈 Financial Reports
    
    Profit & Loss
    
    Balance Sheet
    
    Cash Flow Statement
    
    Aged Receivables
    
    Aged Payables
    💰 Account Management
    
    Accounts Receivable
    
    Accounts Payable
    
    Bank Accounts
    
    Petty Cash
    🏛️ Tax & Compliance
    
    GST Returns
    
    TDS Returns
    
    Income Tax
    📊 Planning & Analysis
    
    Budget Planning
    
    Financial Forecasting
    
    Cost Center
    🏢 Business Operations
    
    Invoicing
    
    Expense Management
    
    Payroll
    
    Asset Management
    📋 Advanced Features
    
    Multi-Currency
    
    Consolidation
    
    Audit Trail
    
    Approval Workflow
    💰 Budget & Planning
    
    Budget vs Actual
    
    Variance Analysis
    
    Capital Budgeting
    📊 Additional Reports
    
    Management Reports
    
    Custom Reports
    
    Financial Dashboard
    🏛️ Tax Management
    
    Tax Calculations
    
    Compliance Tracking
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

  // Fix malformed className attributes with template literals
  const classNameTemplateRegex = /className\s*=\s*"([^"]*?)\$\{([^}]+)\}([^"]*?)"/g;
  fixed = fixed.replace(classNameTemplateRegex, (match, prefix, expression, suffix) => {
    changes++;
    return `className={\`${prefix}\${${expression}}${suffix}\`}`;
  });

  // Fix malformed className attributes with broken template literals
  const brokenClassNameRegex = /className\s*=\s*"([^"]*?)\$\{([^}]+)\}([^"]*?)"/g;
  fixed = fixed.replace(brokenClassNameRegex, (match, prefix, expression, suffix) => {
    changes++;
    return `className={\`${prefix}\${${expression}}${suffix}\`}`;
  });

  // Fix specific patterns like 'No`' to 'No'
  fixed = fixed.replace(/'No`/g, "'No'");
  if (fixed !== content) changes++;

  // Fix specific patterns like 'unknown`' to 'unknown'
  fixed = fixed.replace(/'unknown`/g, "'unknown'");
  if (fixed !== content) changes++;

  // Fix malformed style objects with template literals
  const styleTemplateRegex = /style\s*=\s*\{\{\s*([^}]*?)\$\{([^}]+)\}([^}]*?)\s*\}\}/g;
  fixed = fixed.replace(styleTemplateRegex, (match, prefix, expression, suffix) => {
    changes++;
    return `style={{\`${prefix}\${${expression}}${suffix}\`}}`;
  });

  // Fix specific patterns in style objects
  fixed = fixed.replace(/backgroundColor\s*:\s*"getStateColor\(connectionState\) \+ "20"',/g, 'backgroundColor: getStateColor(connectionState) + "20",');
  if (fixed !== content) changes++;

  fixed = fixed.replace(/backgroundColor\s*:\s*"getStatusColor\(status\) \+ "20"',/g, 'backgroundColor: getStatusColor(status) + "20",');
  if (fixed !== content) changes++;

  // Fix malformed template literals in className
  const classNameBrokenRegex = /className\s*=\s*"([^"]*?)\$\{([^}]+)\}([^"]*?)"/g;
  fixed = fixed.replace(classNameBrokenRegex, (match, prefix, expression, suffix) => {
    changes++;
    return `className={\`${prefix}\${${expression}}${suffix}\`}`;
  });

  // Fix specific patterns like 'safeTheme.textPrimary' to safeTheme.textPrimary
  fixed = fixed.replace(/color\s*:\s*"safeTheme\.textPrimary"/g, 'color: safeTheme.textPrimary');
  if (fixed !== content) changes++;

  // Fix malformed template literals in style objects
  const styleBrokenRegex = /style\s*=\s*\{\{\s*([^}]*?)\$\{([^}]+)\}([^}]*?)\s*\}\}/g;
  fixed = fixed.replace(styleBrokenRegex, (match, prefix, expression, suffix) => {
    changes++;
    return `style={{\`${prefix}\${${expression}}${suffix}\`}}`;
  });

  // Fix specific patterns like '1px solid ${theme.glassBorder}' to `1px solid ${theme.glassBorder}`
  fixed = fixed.replace(/border\s*:\s*`1px solid \$\{theme\.glassBorder\}/g, 'border: `1px solid ${theme.glassBorder}`');
  if (fixed !== content) changes++;

  // Fix malformed template literals in className with complex expressions
  const complexClassNameRegex = /className\s*=\s*"([^"]*?)\$\{([^}]+)\}([^"]*?)"/g;
  fixed = fixed.replace(complexClassNameRegex, (match, prefix, expression, suffix) => {
    changes++;
    return `className={\`${prefix}\${${expression}}${suffix}\`}`;
  });

  // Fix specific patterns like 'Yes' : 'No`' to 'Yes' : 'No'
  fixed = fixed.replace(/'Yes'\s*:\s*'No`/g, "'Yes' : 'No'");
  if (fixed !== content) changes++;

  // Fix malformed template literals in className with conditional expressions
  const conditionalClassNameRegex = /className\s*=\s*"([^"]*?)\$\{([^}]+)\}([^"]*?)"/g;
  fixed = fixed.replace(conditionalClassNameRegex, (match, prefix, expression, suffix) => {
    changes++;
    return `className={\`${prefix}\${${expression}}${suffix}\`}`;
  });

  // Fix specific patterns like 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'` to proper template literal
  const conditionalPattern = /className\s*=\s*"([^"]*?)\$\{([^}]+)\}([^"]*?)"/g;
  fixed = fixed.replace(conditionalPattern, (match, prefix, expression, suffix) => {
    changes++;
    return `className={\`${prefix}\${${expression}}${suffix}\`}`;
  });

  // Fix malformed template literals in className with role-based expressions
  const roleClassNameRegex = /className\s*=\s*"([^"]*?)\$\{([^}]+)\}([^"]*?)"/g;
  fixed = fixed.replace(roleClassNameRegex, (match, prefix, expression, suffix) => {
    changes++;
    return `className={\`${prefix}\${${expression}}${suffix}\`}`;
  });

  // Fix specific patterns like 'glass-button' : ''` to proper template literal
  const glassButtonPattern = /className\s*=\s*"([^"]*?)\$\{([^}]+)\}([^"]*?)"/g;
  fixed = fixed.replace(glassButtonPattern, (match, prefix, expression, suffix) => {
    changes++;
    return `className={\`${prefix}\${${expression}}${suffix}\`}`;
  });

  // Fix malformed template literals in className with view mode expressions
  const viewModeClassNameRegex = /className\s*=\s*"([^"]*?)\$\{([^}]+)\}([^"]*?)"/g;
  fixed = fixed.replace(viewModeClassNameRegex, (match, prefix, expression, suffix) => {
    changes++;
    return `className={\`${prefix}\${${expression}}${suffix}\`}`;
  });

  // Fix specific patterns like 'glass-button' : ''` to proper template literal
  const viewModePattern = /className\s*=\s*"([^"]*?)\$\{([^}]+)\}([^"]*?)"/g;
  fixed = fixed.replace(viewModePattern, (match, prefix, expression, suffix) => {
    changes++;
    return `className={\`${prefix}\${${expression}}${suffix}\`}`;
  });

  // Fix malformed template literals in className with active tab expressions
  const activeTabClassNameRegex = /className\s*=\s*"([^"]*?)\$\{([^}]+)\}([^"]*?)"/g;
  fixed = fixed.replace(activeTabClassNameRegex, (match, prefix, expression, suffix) => {
    changes++;
    return `className={\`${prefix}\${${expression}}${suffix}\`}`;
  });

  // Fix specific patterns like 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'` to proper template literal
  const activeTabPattern = /className\s*=\s*"([^"]*?)\$\{([^}]+)\}([^"]*?)"/g;
  fixed = fixed.replace(activeTabPattern, (match, prefix, expression, suffix) => {
    changes++;
    return `className={\`${prefix}\${${expression}}${suffix}\`}`;
  });

  // Fix malformed template literals in className with isActive expressions
  const isActiveClassNameRegex = /className\s*=\s*"([^"]*?)\$\{([^}]+)\}([^"]*?)"/g;
  fixed = fixed.replace(isActiveClassNameRegex, (match, prefix, expression, suffix) => {
    changes++;
    return `className={\`${prefix}\${${expression}}${suffix}\`}`;
  });

  // Fix specific patterns like 'text-white' : 'hover:bg-opacity-20'` to proper template literal
  const isActivePattern = /className\s*=\s*"([^"]*?)\$\{([^}]+)\}([^"]*?)"/g;
  fixed = fixed.replace(isActivePattern, (match, prefix, expression, suffix) => {
    changes++;
    return `className={\`${prefix}\${${expression}}${suffix}\`}`;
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
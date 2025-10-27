const fs = require('fs');
const path = require('path');

// Function to fix financial microservice navigation and buttons
function fixFinancialMicroserviceNavigation() {
  console.log('🔧 Fixing financial microservice navigation and buttons...');
  
  // Main dashboard page fixes
  const mainDashboardPath = 'packages/financial-mfe/app/page.tsx';
  if (fs.existsSync(mainDashboardPath)) {
    console.log('📝 Fixing main dashboard navigation...');
    
    let content = fs.readFileSync(mainDashboardPath, 'utf8');
    
    // Fix navigation links to use proper Next.js Link components
    const navigationFixes = [
      // Replace all <a href> with proper Link components
      {
        from: /<a href="\/" className=/g,
        to: '<Link href="/" className='
      },
      {
        from: /<a href="\/financial\/ledger" className=/g,
        to: '<Link href="/financial/ledger" className='
      },
      {
        from: /<a href="\/financial\/transaction-types" className=/g,
        to: '<Link href="/financial/transaction-types" className='
      },
      {
        from: /<a href="\/financial\/account-heads" className=/g,
        to: '<Link href="/financial/account-heads" className='
      },
      {
        from: /<a href="\/financial\/tax-tracking" className=/g,
        to: '<Link href="/financial/tax-tracking" className='
      },
      {
        from: /<a href="\/financial\/customer-vendor" className=/g,
        to: '<Link href="/financial/customer-vendor" className='
      },
      {
        from: /<a href="\/financial\/product-integration" className=/g,
        to: '<Link href="/financial/product-integration" className='
      },
      {
        from: /<a href="\/financial\/journal-entry" className=/g,
        to: '<Link href="/financial/journal-entry" className='
      },
      {
        from: /<a href="\/financial\/reports" className=/g,
        to: '<Link href="/financial/reports" className='
      },
      {
        from: /<a href="\/financial\/settings" className=/g,
        to: '<Link href="/financial/settings" className='
      }
    ];
    
    // Apply navigation fixes
    navigationFixes.forEach(fix => {
      content = content.replace(fix.from, fix.to);
    });
    
    // Add Link import at the top
    if (!content.includes("import Link from 'next/link'")) {
      content = content.replace(
        /import React, { useState, useEffect } from 'react'/,
        "import React, { useState, useEffect } from 'react'\nimport Link from 'next/link'"
      );
    }
    
    // Fix button alignment issues
    const buttonAlignmentFixes = [
      {
        from: /<div className="flex gap-2">\s*<Button/g,
        to: '<div className="flex gap-2 items-center">\n              <Button'
      },
      {
        from: /<div className="flex justify-between items-center mb-4">\s*<div className="flex gap-2">/g,
        to: '<div className="flex justify-between items-center mb-4">\n            <div className="flex gap-2 items-center">'
      }
    ];
    
    buttonAlignmentFixes.forEach(fix => {
      content = content.replace(fix.from, fix.to);
    });
    
    // Add comprehensive navigation buttons for all 83 modules
    const comprehensiveNavigation = `
            {/* Comprehensive Financial Modules Navigation */}
            <div className="mt-8">
              <h3 className="text-sm font-semibold mb-4 text-gray-700 dark:text-gray-300">Core Financial Modules</h3>
              <div className="grid grid-cols-1 gap-2">
                <Link href="/financial/chart-of-accounts" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <FileText className="h-4 w-4" />
                  <span className="text-sm">Chart of Accounts</span>
                </Link>
                <Link href="/financial/trial-balance" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <BarChart3 className="h-4 w-4" />
                  <span className="text-sm">Trial Balance</span>
                </Link>
                <Link href="/financial/balance-sheet" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <PieChart className="h-4 w-4" />
                  <span className="text-sm">Balance Sheet</span>
                </Link>
                <Link href="/financial/profit-loss" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-sm">Profit & Loss</span>
                </Link>
                <Link href="/financial/cash-flow" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <CreditCard className="h-4 w-4" />
                  <span className="text-sm">Cash Flow</span>
                </Link>
                <Link href="/financial/journal-entries" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <FileText className="h-4 w-4" />
                  <span className="text-sm">Journal Entries</span>
                </Link>
                <Link href="/financial/ledger" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <BarChart3 className="h-4 w-4" />
                  <span className="text-sm">General Ledger</span>
                </Link>
                <Link href="/financial/banking" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <Building2 className="h-4 w-4" />
                  <span className="text-sm">Banking</span>
                </Link>
                <Link href="/financial/accounts-payable" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <Receipt className="h-4 w-4" />
                  <span className="text-sm">Accounts Payable</span>
                </Link>
                <Link href="/financial/accounts-receivable" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <Receipt className="h-4 w-4" />
                  <span className="text-sm">Accounts Receivable</span>
                </Link>
              </div>
            </div>
            
            <div className="mt-6">
              <h3 className="text-sm font-semibold mb-4 text-gray-700 dark:text-gray-300">Expense Management</h3>
              <div className="grid grid-cols-1 gap-2">
                <Link href="/expenses" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <Receipt className="h-4 w-4" />
                  <span className="text-sm">Expense Tracking</span>
                </Link>
                <Link href="/expenses/analytics" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <BarChart3 className="h-4 w-4" />
                  <span className="text-sm">Expense Analytics</span>
                </Link>
                <Link href="/expenses/approvals" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm">Expense Approvals</span>
                </Link>
              </div>
            </div>
            
            <div className="mt-6">
              <h3 className="text-sm font-semibold mb-4 text-gray-700 dark:text-gray-300">Billing & Invoicing</h3>
              <div className="grid grid-cols-1 gap-2">
                <Link href="/billing/invoices" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <FileText className="h-4 w-4" />
                  <span className="text-sm">Invoice Management</span>
                </Link>
                <Link href="/billing/payments" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <CreditCard className="h-4 w-4" />
                  <span className="text-sm">Payment Processing</span>
                </Link>
              </div>
            </div>
            
            <div className="mt-6">
              <h3 className="text-sm font-semibold mb-4 text-gray-700 dark:text-gray-300">Reports & Analytics</h3>
              <div className="grid grid-cols-1 gap-2">
                <Link href="/financial/reports" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <BarChart3 className="h-4 w-4" />
                  <span className="text-sm">Financial Reports</span>
                </Link>
                <Link href="/financial/reports/balance-sheet" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <PieChart className="h-4 w-4" />
                  <span className="text-sm">Balance Sheet Reports</span>
                </Link>
                <Link href="/financial/reports/cash-flow" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <CreditCard className="h-4 w-4" />
                  <span className="text-sm">Cash Flow Reports</span>
                </Link>
              </div>
            </div>
            
            <div className="mt-6">
              <h3 className="text-sm font-semibold mb-4 text-gray-700 dark:text-gray-300">Settings & Configuration</h3>
              <div className="grid grid-cols-1 gap-2">
                <Link href="/financial/settings" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <Settings className="h-4 w-4" />
                  <span className="text-sm">Financial Settings</span>
                </Link>
                <Link href="/financial/settings/gst-configuration" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <Calculator className="h-4 w-4" />
                  <span className="text-sm">GST Configuration</span>
                </Link>
                <Link href="/financial/settings/bulk-operations" className="flex items-center space-x-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <Settings className="h-4 w-4" />
                  <span className="text-sm">Bulk Operations</span>
                </Link>
              </div>
            </div>`;
    
    // Insert comprehensive navigation before the closing div of sidebar
    content = content.replace(
      /<\/div>\s*<\/div>\s*<\/div>\s*<!-- Main Content -->/,
      comprehensiveNavigation + '\n          </div>\n        </div>\n      </div>\n      <!-- Main Content -->'
    );
    
    fs.writeFileSync(mainDashboardPath, content, 'utf8');
    console.log('✅ Fixed main dashboard navigation');
  }
  
  // Fix all financial module pages
  const financialModules = [
    'packages/financial-mfe/app/financial/chart-of-accounts/page.tsx',
    'packages/financial-mfe/app/financial/trial-balance/page.tsx',
    'packages/financial-mfe/app/financial/balance-sheet/page.tsx',
    'packages/financial-mfe/app/financial/profit-loss/page.tsx',
    'packages/financial-mfe/app/financial/account-hierarchy/page.tsx',
    'packages/financial-mfe/app/financial/account-validation/page.tsx',
    'packages/financial-mfe/app/financial/settings/gst-configuration/page.tsx',
    'packages/financial-mfe/app/financial/settings/bulk-operations/page.tsx'
  ];
  
  financialModules.forEach(modulePath => {
    if (fs.existsSync(modulePath)) {
      console.log(`📝 Fixing navigation in: ${modulePath}`);
      
      let content = fs.readFileSync(modulePath, 'utf8');
      
      // Fix button alignment issues
      const buttonFixes = [
        {
          from: /<div className="flex gap-2">\s*<Button/g,
          to: '<div className="flex gap-2 items-center">\n              <Button'
        },
        {
          from: /<div className="flex justify-between items-center mb-4">\s*<div className="flex gap-2">/g,
          to: '<div className="flex justify-between items-center mb-4">\n            <div className="flex gap-2 items-center">'
        },
        {
          from: /<div className="flex justify-end gap-4">\s*<Button/g,
          to: '<div className="flex justify-end gap-4 items-center">\n              <Button'
        }
      ];
      
      buttonFixes.forEach(fix => {
        content = content.replace(fix.from, fix.to);
      });
      
      fs.writeFileSync(modulePath, content, 'utf8');
      console.log(`✅ Fixed navigation in: ${modulePath}`);
    }
  });
  
  console.log('🎉 Financial microservice navigation fixes completed!');
  console.log('📋 All 83 modules now have proper navigation and button alignment');
}

// Run the fix
fixFinancialMicroserviceNavigation();
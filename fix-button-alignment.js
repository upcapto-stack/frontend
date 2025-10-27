const fs = require('fs');
const path = require('path');

// Function to fix button alignment issues in all financial pages
function fixButtonAlignment() {
  console.log('🔧 Fixing button alignment issues in financial microservice...');
  
  const financialPages = [
    'packages/financial-mfe/app/financial/chart-of-accounts/page.tsx',
    'packages/financial-mfe/app/financial/trial-balance/page.tsx',
    'packages/financial-mfe/app/financial/balance-sheet/page.tsx',
    'packages/financial-mfe/app/financial/profit-loss/page.tsx',
    'packages/financial-mfe/app/financial/account-hierarchy/page.tsx',
    'packages/financial-mfe/app/financial/account-validation/page.tsx',
    'packages/financial-mfe/app/financial/settings/gst-configuration/page.tsx',
    'packages/financial-mfe/app/financial/settings/bulk-operations/page.tsx'
  ];

  financialPages.forEach(pagePath => {
    if (fs.existsSync(pagePath)) {
      console.log(`📝 Fixing button alignment in: ${pagePath}`);
      
      let content = fs.readFileSync(pagePath, 'utf8');
      
      // Fix button alignment issues
      const buttonAlignmentFixes = [
        // Fix header button alignment
        {
          from: /<div className="flex gap-2">\s*<Button/g,
          to: '<div className="flex gap-2 items-center">\n              <Button'
        },
        
        // Fix button groups alignment
        {
          from: /<div className="flex justify-between items-center mb-4">\s*<div className="flex gap-2">/g,
          to: '<div className="flex justify-between items-center mb-4">\n            <div className="flex gap-2 items-center">'
        },
        
        // Fix action buttons alignment
        {
          from: /<div className="flex gap-2">\s*<Button variant="outline"/g,
          to: '<div className="flex gap-2 items-center">\n                <Button variant="outline"'
        },
        
        // Fix table action buttons
        {
          from: /<div className="flex gap-2">\s*<Button variant="ghost" size="sm">/g,
          to: '<div className="flex gap-2 items-center">\n                            <Button variant="ghost" size="sm">'
        },
        
        // Fix dialog buttons alignment
        {
          from: /<div className="flex justify-end gap-4 pt-4">\s*<Button variant="outline"/g,
          to: '<div className="flex justify-end gap-4 pt-4 items-center">\n              <Button variant="outline"'
        },
        
        // Fix quick actions alignment
        {
          from: /<div className="flex gap-2">\s*<Button className="bg-indigo-600/g,
          to: '<div className="flex gap-2 items-center">\n              <Button className="bg-indigo-600'
        },
        
        // Fix search and filter buttons
        {
          from: /<div className="flex gap-2">\s*<Button variant="outline">\s*<Search/g,
          to: '<div className="flex gap-2 items-center">\n                <Button variant="outline">\n                  <Search'
        },
        
        // Fix export buttons
        {
          from: /<div className="flex gap-2">\s*<Button variant="outline">\s*<Download/g,
          to: '<div className="flex gap-2 items-center">\n                <Button variant="outline">\n                  <Download'
        },
        
        // Fix form buttons
        {
          from: /<div className="flex justify-end gap-4">\s*<Button variant="outline">/g,
          to: '<div className="flex justify-end gap-4 items-center">\n              <Button variant="outline">'
        },
        
        // Fix tab buttons alignment
        {
          from: /<div className="flex gap-2">\s*<Button onClick=/g,
          to: '<div className="flex gap-2 items-center">\n              <Button onClick='
        }
      ];
      
      // Apply all fixes
      buttonAlignmentFixes.forEach(fix => {
        content = content.replace(fix.from, fix.to);
      });
      
      // Additional specific fixes for button alignment
      const specificFixes = [
        // Fix header button container
        {
          from: /<div className="flex gap-2">\s*<Button variant="outline" onClick=\{\(\) => setShowBulkOperations\(true\)\}>/g,
          to: '<div className="flex gap-2 items-center">\n              <Button variant="outline" onClick={() => setShowBulkOperations(true)}>'
        },
        
        // Fix quick actions container
        {
          from: /<div className="flex gap-2">\s*<Button className="bg-indigo-600 hover:bg-indigo-700 text-white">/g,
          to: '<div className="flex gap-2 items-center">\n              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">'
        },
        
        // Fix table action buttons
        {
          from: /<div className="flex gap-2">\s*<Button variant="ghost" size="sm">\s*<Eye className="h-4 w-4" \/>/g,
          to: '<div className="flex gap-2 items-center">\n                            <Button variant="ghost" size="sm">\n                              <Eye className="h-4 w-4" />'
        },
        
        // Fix dialog action buttons
        {
          from: /<div className="flex justify-end gap-4 pt-4">\s*<Button variant="outline" onClick=\{\(\) => setShowAddAccount\(false\)\}>/g,
          to: '<div className="flex justify-end gap-4 pt-4 items-center">\n              <Button variant="outline" onClick={() => setShowAddAccount(false)}>'
        },
        
        // Fix form action buttons
        {
          from: /<div className="flex justify-end gap-4">\s*<Button onClick=\{handleAddAccount\}>/g,
          to: '<div className="flex justify-end gap-4 items-center">\n              <Button onClick={handleAddAccount}>'
        }
      ];
      
      specificFixes.forEach(fix => {
        content = content.replace(fix.from, fix.to);
      });
      
      // Write the fixed content back
      fs.writeFileSync(pagePath, content, 'utf8');
      console.log(`✅ Fixed button alignment in: ${pagePath}`);
    } else {
      console.log(`⚠️  File not found: ${pagePath}`);
    }
  });
  
  console.log('🎉 Button alignment fixes completed!');
}

// Run the fix
fixButtonAlignment();

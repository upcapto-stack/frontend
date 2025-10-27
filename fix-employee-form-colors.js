#!/usr/bin/env node

const fs = require('fs');

const filePath = '/Users/yuvrajsingh/hrms-frontend/packages/shell/app/admin/employees/new/page.tsx';

function fixEmployeeFormColors() {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Fix all Label components
    const labelRegex = /<Label htmlFor="[^"]*">([^<]*)<\/Label>/g;
    content = content.replace(labelRegex, (match, labelText) => {
      if (!match.includes('className=')) {
        modified = true;
        return `<Label htmlFor="${match.match(/htmlFor="([^"]*)"/)[1]}" className="text-white">${labelText}</Label>`;
      }
      return match;
    });

    // Fix all Input components
    const inputRegex = /<Input\s+([^>]*?)className={([^}]*?)}([^>]*?)>/g;
    content = content.replace(inputRegex, (match, before, className, after) => {
      if (!className.includes('bg-white/20')) {
        modified = true;
        const newClassName = `\`bg-white/20 border-white/30 text-white placeholder-gray-300 \${${className.replace(/`/g, '')}}\``;
        return `<Input ${before}className={${newClassName}}${after}>`;
      }
      return match;
    });

    // Fix Input components without className
    const inputNoClassRegex = /<Input\s+([^>]*?)(?<!className=)([^>]*?)>/g;
    content = content.replace(inputNoClassRegex, (match, before, after) => {
      if (!match.includes('className=')) {
        modified = true;
        return `<Input ${before}className="bg-white/20 border-white/30 text-white placeholder-gray-300"${after}>`;
      }
      return match;
    });

    // Fix section headers
    content = content.replace(/<h3 className="text-lg font-semibold text-gray-900 dark:text-white">/g, '<h3 className="text-lg font-semibold text-white">');
    content = content.replace(/<h3 className="text-lg font-semibold text-gray-800 dark:text-white">/g, '<h3 className="text-lg font-semibold text-white">');

    // Fix Card components
    content = content.replace(/<Card>/g, '<Card className="bg-white/10 backdrop-blur-sm border-white/20">');
    content = content.replace(/<Card className="[^"]*">/g, (match) => {
      if (!match.includes('bg-white/10')) {
        return '<Card className="bg-white/10 backdrop-blur-sm border-white/20">';
      }
      return match;
    });

    // Fix CardTitle and CardDescription
    content = content.replace(/<CardTitle className="[^"]*">/g, '<CardTitle className="text-white">');
    content = content.replace(/<CardDescription>/g, '<CardDescription className="text-gray-200">');
    content = content.replace(/<CardDescription className="[^"]*">/g, (match) => {
      if (!match.includes('text-gray-200')) {
        return '<CardDescription className="text-gray-200">';
      }
      return match;
    });

    if (modified) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log('✅ Fixed employee form colors');
      return true;
    }

    return false;
  } catch (error) {
    console.error('❌ Error fixing employee form colors:', error.message);
    return false;
  }
}

if (require.main === module) {
  fixEmployeeFormColors();
}

module.exports = { fixEmployeeFormColors };

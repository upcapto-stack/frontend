#!/usr/bin/env node

const fs = require('fs');

const filePath = '/Users/yuvrajsingh/hrms-frontend/packages/shell/app/admin/employees/new/page.tsx';

function updateFormInputs() {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Update all remaining Input components with beautiful 3D styling
    const inputPatterns = [
      {
        find: /<Label htmlFor="email"[^>]*>Email Address \*<\/Label>\s*<Input[^>]*className={[^}]*errors\.email[^}]*}[^>]*>/g,
        replace: `<Label htmlFor="email" className="text-white font-semibold text-sm flex items-center space-x-2">
                      <span>Email Address</span>
                      <span className="text-red-400">*</span>
                    </Label>
                    <div className="relative">
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={\`w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl \${errors.email ? 'border-red-400 shadow-red-500/25' : ''}\`}
                        placeholder="Enter email address"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-xl pointer-events-none"></div>
                    </div>`
      },
      {
        find: /<Label htmlFor="phone"[^>]*>Phone Number \*<\/Label>\s*<Input[^>]*className={[^}]*errors\.phone[^}]*}[^>]*>/g,
        replace: `<Label htmlFor="phone" className="text-white font-semibold text-sm flex items-center space-x-2">
                      <span>Phone Number</span>
                      <span className="text-red-400">*</span>
                    </Label>
                    <div className="relative">
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={\`w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl \${errors.phone ? 'border-red-400 shadow-red-500/25' : ''}\`}
                        placeholder="Enter phone number"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl pointer-events-none"></div>
                    </div>`
      }
    ];

    // Apply all patterns
    inputPatterns.forEach(pattern => {
      if (pattern.find.test(content)) {
        content = content.replace(pattern.find, pattern.replace);
        modified = true;
      }
    });

    // Update all other Input components that don't have the new styling
    const remainingInputs = content.match(/<Input[^>]*className={[^}]*}(?!.*bg-gradient-to-r)[^>]*>/g);
    if (remainingInputs) {
      content = content.replace(/<Input([^>]*?)className={([^}]*?)}([^>]*?)>/g, (match, before, className, after) => {
        if (!className.includes('bg-gradient-to-r')) {
          const newClassName = `\`w-full px-4 py-3 bg-gradient-to-r from-white/20 to-white/10 border-2 border-white/30 text-white placeholder-gray-300 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300 hover:from-white/30 hover:to-white/20 hover:border-white/50 focus:from-white/30 focus:to-white/20 focus:border-blue-400 focus:shadow-blue-500/25 focus:shadow-xl \${${className.replace(/`/g, '')}}\``;
          return `<Input${before}className={${newClassName}}${after}>`;
        }
        return match;
      });
      modified = true;
    }

    // Update all Label components that don't have the new styling
    content = content.replace(/<Label htmlFor="([^"]*)"[^>]*>([^<]*)<\/Label>/g, (match, htmlFor, labelText) => {
      if (!match.includes('font-semibold')) {
        const isRequired = labelText.includes('*');
        const cleanLabel = labelText.replace(' *', '');
        if (isRequired) {
          return `<Label htmlFor="${htmlFor}" className="text-white font-semibold text-sm flex items-center space-x-2">
                      <span>${cleanLabel}</span>
                      <span className="text-red-400">*</span>
                    </Label>`;
        } else {
          return `<Label htmlFor="${htmlFor}" className="text-white font-semibold text-sm">${cleanLabel}</Label>`;
        }
      }
      return match;
    });

    if (modified) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log('✅ Updated form inputs with 3D styling');
      return true;
    }

    return false;
  } catch (error) {
    console.error('❌ Error updating form inputs:', error.message);
    return false;
  }
}

if (require.main === module) {
  updateFormInputs();
}

module.exports = { updateFormInputs };

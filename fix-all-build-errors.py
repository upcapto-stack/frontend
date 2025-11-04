#!/usr/bin/env python3
"""
Comprehensive Build Error Fixer
Fixes common syntax errors in TSX files
"""

import os
import re
import sys

def fix_file(filepath):
    """Fix common syntax errors in a TSX file"""
    if not os.path.exists(filepath):
        return False, "File not found"
    
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original = content
        fixes_applied = []
        
        # Fix 1: Remove duplicate 'use client'
        use_client_count = content.count("'use client'")
        if use_client_count > 1:
            # Keep only first occurrence
            parts = content.split("'use client'", 2)
            if len(parts) > 2:
                content = parts[0] + "'use client'" + parts[1]
                fixes_applied.append(f"Removed {use_client_count - 1} duplicate 'use client'")
        
        # Fix 2: Fix incomplete JSX tags (like <Link> followed by })
        if re.search(r'</Link>\s*\n\s*\}\s*$', content, re.MULTILINE):
            content = re.sub(
                r'</Link>\s*\n\s*\}(?!\s*\n\s*\})',
                '</Link>\n            </div>\n          </div>\n        </div>\n      </div>\n    </AppLayout>\n  )\n}',
                content
            )
            fixes_applied.append("Fixed incomplete Link tag")
        
        # Fix 3: Fix unexpected } in JSX (like <Link>\n})
        if re.search(r'<Link[^>]*>\s*\n\s*\}\s*$', content, re.MULTILINE):
            content = re.sub(
                r'<Link([^>]*)>\s*\n\s*\}(?!\s*\n\s*\})',
                r'<Link\1>\n              <Button variant="outline">Back</Button>\n            </Link>\n          </div>\n        </div>\n      </div>\n    </AppLayout>\n  )\n}',
                content
            )
            fixes_applied.append("Fixed incomplete Link tag (2)")
        
        # Fix 4: Fix incomplete return statements
        if 'return (' in content and not content.rstrip().endswith('}'):
            last_applayout = content.rfind('</AppLayout>')
            if last_applayout != -1 and not content[last_applayout:].strip().endswith('}'):
                closing = '\n      </div>\n    </AppLayout>\n  )\n}'
                if '</AppLayout>' in content[last_applayout:last_applayout+200]:
                    content = content[:last_applayout] + closing
                    fixes_applied.append("Added missing closing tags")
        
        # Fix 5: Fix import statement errors (X} from)
        if re.search(r'\s+X\}\s+from', content):
            content = re.sub(r'\s+X\}\s+from', '\n} from', content)
            fixes_applied.append("Fixed import statement")
        
        # Fix 6: Remove orphaned JS code in JSX (like ], or } in wrong place)
        # Look for patterns like </Link> followed by JS code
        lines = content.split('\n')
        fixed_lines = []
        skip_until_close = False
        
        for i, line in enumerate(lines):
            if '</Link>' in line and i + 1 < len(lines):
                next_line = lines[i + 1].strip()
                # If next line starts with ], or }, it's likely orphaned JS
                if next_line.startswith('],') or (next_line.startswith('}') and next_line != '}'):
                    fixed_lines.append(line)
                    # Skip the orphaned JS lines until we find proper JSX or closing
                    skip_until_close = True
                    continue
            
            if skip_until_close:
                # Skip JS code until we find proper closing or new section
                if line.strip().startswith(('<', 'export', 'const ', 'function ')) or line.strip() == '}':
                    skip_until_close = False
                    if not line.strip().startswith('}'):
                        fixed_lines.append(line)
                continue
            
            fixed_lines.append(line)
        
        if skip_until_close:
            # Add proper closing if we ended in skip mode
            if not any('</AppLayout>' in line for line in fixed_lines[-10:]):
                fixed_lines.append('      </div>')
                fixed_lines.append('    </AppLayout>')
                fixed_lines.append('  )')
                fixed_lines.append('}')
        
        content = '\n'.join(fixed_lines)
        
        # Ensure file ends properly
        if not content.rstrip().endswith('}'):
            if '</AppLayout>' in content:
                last_idx = content.rfind('</AppLayout>')
                content = content[:last_idx] + '</AppLayout>\n  )\n}'
            else:
                content = content.rstrip() + '\n}'
        
        if content != original:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            return True, ", ".join(fixes_applied) if fixes_applied else "Applied fixes"
        
        return False, "No fixes needed"
    
    except Exception as e:
        return False, f"Error: {str(e)}"

def main():
    # Find all problematic files
    print("🔍 Finding files with build errors...\n")
    
    packages = ['shell', 'crm-mfe', 'hrms-mfe', 'inventory-mfe']
    all_files = []
    
    for pkg in packages:
        pkg_path = f'packages/{pkg}'
        if os.path.exists(pkg_path):
            # Find all TSX files
            for root, dirs, files in os.walk(pkg_path):
                for file in files:
                    if file.endswith('.tsx'):
                        filepath = os.path.join(root, file)
                        with open(filepath, 'r', encoding='utf-8') as f:
                            content = f.read()
                            # Check for common issues
                            if (content.count("'use client'") > 1 or
                                '</Link>\n}' in content or
                                '<Link' in content and '\n}' in content.split('</Link>')[-1][:50] or
                                'X}' in content and 'from \'lucide-react\'' in content):
                                all_files.append(filepath)
    
    print(f"Found {len(all_files)} files to check\n")
    
    fixed = 0
    failed = 0
    
    for filepath in all_files[:50]:  # Fix first 50
        success, msg = fix_file(filepath)
        if success:
            print(f"✅ {os.path.basename(filepath)}: {msg}")
            fixed += 1
        elif "No fixes needed" not in msg:
            print(f"⚠️  {os.path.basename(filepath)}: {msg}")
            failed += 1
    
    print(f"\n✅ Fixed: {fixed}")
    print(f"⚠️  Issues: {failed}")
    print(f"📁 Total checked: {len(all_files[:50])}")

if __name__ == '__main__':
    main()


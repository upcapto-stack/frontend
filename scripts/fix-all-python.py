#!/usr/bin/env python3
"""
Comprehensive Python script to fix ALL remaining API route files
Handles various code patterns and structures more reliably
"""

import os
import re
import subprocess
import sys

def find_files_to_fix():
    """Find all route files that need fixing"""
    result = subprocess.run(
        ['find', 'packages', '-name', 'route.ts', '-path', '*/api/*', '-type', 'f'],
        capture_output=True,
        text=True
    )
    all_files = [f for f in result.stdout.strip().split('\n') if f and 'node_modules' not in f]
    
    files_to_fix = []
    for file in all_files:
        try:
            with open(file, 'r') as f:
                content = f.read()
                if 'if (response.ok)' in content and 'if (response.status === 404)' not in content:
                    files_to_fix.append(file)
        except:
            pass
    
    return files_to_fix

def determine_endpoint_type(filepath):
    """Determine if endpoint is list, stats, or single item"""
    is_single = bool(re.search(r'/\[[^\]]+\]', filepath))
    is_stats = bool(re.search(r'stats|Stats|dashboard|analytics|metrics', filepath))
    is_list = not is_single
    
    return is_list, is_stats, is_single

def fix_file(filepath):
    """Fix a single file"""
    try:
        with open(filepath, 'r') as f:
            content = f.read()
        
        original = content
        is_list, is_stats, is_single = determine_endpoint_type(filepath)
        
        # Determine empty data
        if is_stats:
            empty_data = '{\n              total: 0,\n              active: 0,\n              inactive: 0\n            }'
            empty_msg = 'No statistics available'
        elif is_list:
            empty_data = '[]'
            empty_msg = 'No data found'
        else:
            empty_data = None
            empty_msg = 'Resource not found'
        
        # Pattern 1: Fix response.ok block followed by catch/continue/}
        pattern1 = r'(\s+if\s*\(\s*response\.ok\s*\)\s*\{[^}]*?return\s+NextResponse\.json\([^}]+\)\s*;\s*\})(\s+)(catch|continue|\})'
        
        def replace1(match):
            before = match.group(1)
            whitespace = match.group(2)
            after = match.group(3)
            
            if is_single:
                handler = '''

          // Handle 404 - resource not found
          if (response.status === 404) {
            return NextResponse.json(
              {
                success: false,
                error: 'Resource not found',
                message: 'Resource not found'
              },
              { status: 404 }
            )
          }

          // Handle 429 - rate limit
          if (response.status === 429) {
            return NextResponse.json(
              {
                success: false,
                error: 'Rate limit exceeded',
                message: 'Too many requests. Please try again later.'
              },
              { status: 429 }
            )
          }

          // Handle 500 - server error
          if (response.status === 500) {
            console.error('Backend returned 500 error')
            continue
          }

          // Handle 502/503/504 - service unavailable
          if ([502, 503, 504].includes(response.status)) {
            console.warn(`Backend returned ${response.status}, trying next endpoint`)
            continue
          }

          // Other errors - log and continue
          console.warn(`Backend returned ${response.status}`)
          continue'''
            else:
                handler = f'''

          // Handle 404 - return appropriate response
          if (response.status === 404) {{
            return NextResponse.json({{
              success: true,
              data: {empty_data},
              message: '{empty_msg}'
            }})
          }}

          // Handle 429 - rate limit
          if (response.status === 429) {{
            return NextResponse.json(
              {{
                success: false,
                error: 'Rate limit exceeded',
                message: 'Too many requests. Please try again later.'
              }},
              {{ status: 429 }}
            )
          }}

          // Handle 500 - server error
          if (response.status === 500) {{
            console.error('Backend returned 500 error')
            continue
          }}

          // Handle 502/503/504 - service unavailable
          if ([502, 503, 504].includes(response.status)) {{
            console.warn(`Backend returned ${{response.status}}, trying next endpoint`)
            continue
          }}

          // Other errors - log and continue
          console.warn(`Backend returned ${{response.status}}`)
          continue'''
            
            return before + handler + whitespace + after
        
        content = re.sub(pattern1, replace1, content, flags=re.DOTALL)
        
        # Pattern 2: Fix final error return
        pattern2 = r'(//\s*All\s+backend\s+endpoints\s+failed[^\n]*\n[^\n]*\n[^\n]*return\s+NextResponse\.json\([^}]*?status:\s*503\s*\))'
        
        def replace2(match):
            if is_single:
                return '''// All backend endpoints failed - determine error type
      if (response?.status === 404) {
        return NextResponse.json(
          {
            success: false,
            error: 'Resource not found',
            message: 'Resource not found'
          },
          { status: 404 }
        )
      }

      if (response?.status === 429) {
        return NextResponse.json(
          {
            success: false,
            error: 'Rate limit exceeded',
            message: 'Too many requests. Please try again later.'
          },
          { status: 429 }
        )
      }

      if (response?.status === 500) {
        return NextResponse.json(
          {
            success: false,
            error: 'Internal server error',
            message: 'Backend server error. Please try again later.'
          },
          { status: 500 }
        )
      }

      // Network error or service unavailable
      return NextResponse.json('''
            else:
                return f'''// All backend endpoints failed - determine error type
      if (response?.status === 404) {{
        return NextResponse.json({{
          success: true,
          data: {empty_data},
          message: '{empty_msg}'
        }})
      }}

      if (response?.status === 429) {{
        return NextResponse.json(
          {{
            success: false,
            error: 'Rate limit exceeded',
            message: 'Too many requests. Please try again later.'
          }},
          {{ status: 429 }}
        )
      }}

      if (response?.status === 500) {{
        return NextResponse.json(
          {{
            success: false,
            error: 'Internal server error',
            message: 'Backend server error. Please try again later.'
          }},
          {{ status: 500 }}
        )
      }}

      // Network error or service unavailable
      return NextResponse.json('''
        
        content = re.sub(pattern2, replace2, content, flags=re.DOTALL)
        
        if content != original:
            with open(filepath, 'w') as f:
                f.write(content)
            return True
        
        return False
    except Exception as e:
        print(f"Error processing {filepath}: {e}")
        return False

def main():
    files = find_files_to_fix()
    print(f"Found {len(files)} files to fix\n")
    
    fixed = 0
    for i, file in enumerate(files, 1):
        if fix_file(file):
            fixed += 1
            if fixed % 10 == 0:
                print(f"Fixed {fixed} files...")
    
    print(f"\n✅ Fixed {fixed} files")
    print(f"⏭️  Skipped {len(files) - fixed} files")

if __name__ == '__main__':
    main()


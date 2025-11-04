#!/bin/bash

# Fix Corrupted Files Script
# Removes duplicate 'use client' directives and fixes file structure

echo "🔧 Fixing corrupted files with duplicate 'use client' directives..."

CORRUPTED_FILES=$(find packages -name "*.tsx" -type f -exec sh -c 'count=$(grep -c "\x27use client\x27" "$1" 2>/dev/null || echo "0"); if [ "$count" -gt 1 ]; then echo "$1"; fi' _ {} \;)

TOTAL=$(echo "$CORRUPTED_FILES" | grep -v "^$" | wc -l | xargs)
echo "Found $TOTAL corrupted files"

FIXED=0
FAILED=0

for file in $CORRUPTED_FILES; do
    if [ ! -f "$file" ]; then
        continue
    fi
    
    echo "Fixing: $file"
    
    # Create backup
    cp "$file" "${file}.backup"
    
    # Find first 'use client' line number
    FIRST_LINE=$(grep -n "'use client'" "$file" | head -1 | cut -d: -f1)
    
    if [ -z "$FIRST_LINE" ]; then
        echo "  ⚠️  No 'use client' found, skipping..."
        continue
    fi
    
    # Find where duplicate content starts (usually right after a closing tag or before imports)
    # Look for pattern: 'use client' followed by blank line and imports
    DUPLICATE_START=$(awk -v first="$FIRST_LINE" '
        NR > first && /^[[:space:]]*'\''use client'\''[[:space:]]*$/ {
            # Check if next lines have imports
            getline next_line
            if (next_line ~ /^[[:space:]]*$/) {
                getline next_line
            }
            if (next_line ~ /^import/) {
                print NR
                exit
            }
        }
    ' "$file")
    
    if [ -n "$DUPLICATE_START" ]; then
        # Keep everything before duplicate, find proper closing
        head -n $((DUPLICATE_START - 1)) "$file" > "${file}.tmp"
        
        # Try to find proper closing brace
        tail -n +$((DUPLICATE_START)) "$file" | python3 << 'PYEOF'
import sys
import re

content = sys.stdin.read()
# Find first complete function/component ending
match = re.search(r'(\s*\}\s*)$', content, re.MULTILINE)
if match:
    # Find all closing braces and take the first that makes sense
    lines = content.split('\n')
    brace_count = 0
    for i, line in enumerate(lines):
        brace_count += line.count('}')
        brace_count -= line.count('{')
        if brace_count >= 0 and '}' in line and i < 50:
            # Found early closing
            print('\n'.join(lines[:i+1]))
            sys.exit(0)
    print('\n'.join(lines[:20]))  # Fallback
else:
    print('}')
PYEOF
        >> "${file}.tmp"
        
        if [ $? -eq 0 ]; then
            mv "${file}.tmp" "$file"
            echo "  ✅ Fixed"
            ((FIXED++))
        else
            echo "  ❌ Failed to fix, restoring backup"
            mv "${file}.backup" "$file"
            ((FAILED++))
        fi
    else
        echo "  ⚠️  Duplicate pattern not found, trying alternative method..."
        
        # Alternative: Remove all but first 'use client' and clean up duplicate imports
        python3 << PYEOF > "${file}.tmp"
with open("$file", 'r') as f:
    lines = f.readlines()

# Find first 'use client'
first_use_client = -1
for i, line in enumerate(lines):
    if "'use client'" in line and first_use_client == -1:
        first_use_client = i
        break

if first_use_client == -1:
    print(''.join(lines))
    exit(0)

# Find where duplicate starts (look for second 'use client')
duplicate_start = -1
for i in range(first_use_client + 1, len(lines)):
    if "'use client'" in lines[i]:
        duplicate_start = i
        break

if duplicate_start == -1:
    print(''.join(lines))
    exit(0)

# Keep valid content up to duplicate
valid_content = lines[:duplicate_start]

# Try to find proper closing in valid content
content_str = ''.join(valid_content)
if 'return (' in content_str and '</AppLayout>' in content_str:
    # File seems complete, just remove duplicates
    last_applayout = ''.join(valid_content).rfind('</AppLayout>')
    if last_applayout != -1:
        # Find the line number
        pos = 0
        for i, line in enumerate(valid_content):
            pos += len(line)
            if pos > last_applayout:
                # Add closing brace
                result = valid_content[:i+1]
                if result[-1].strip() != '}':
                    result.append('}\n')
                print(''.join(result))
                exit(0)

# Fallback: keep first part and add minimal closing
print(''.join(valid_content))
if not valid_content[-1].strip().endswith('}'):
    print('}')
PYEOF
        
        if [ $? -eq 0 ]; then
            mv "${file}.tmp" "$file"
            echo "  ✅ Fixed (alternative method)"
            ((FIXED++))
        else
            echo "  ❌ Failed, restoring backup"
            mv "${file}.backup" "$file"
            ((FAILED++))
        fi
    fi
done

echo ""
echo "✅ Fixed: $FIXED"
echo "❌ Failed: $FAILED"
echo "Total: $TOTAL"


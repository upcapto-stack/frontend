#!/bin/bash

# 🚀 PRE-PUSH CHECKLIST SCRIPT
# यह script push करने से पहले सभी important checks करेगा

set -e  # Exit on error

echo "🔍 PRE-PUSH DEPLOYMENT CHECKLIST"
echo "================================="
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

ERRORS=0
WARNINGS=0

# Function to check command
check_command() {
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ $1${NC}"
    else
        echo -e "${RED}❌ $1${NC}"
        ERRORS=$((ERRORS + 1))
        return 1
    fi
}

# 1. Check Git Status
echo "1️⃣  Checking Git Status..."
git status --short | head -20
echo ""

# 2. Check for uncommitted changes
echo "2️⃣  Checking for uncommitted changes..."
if [ -n "$(git status --porcelain)" ]; then
    echo -e "${YELLOW}⚠️  Uncommitted changes found${NC}"
    WARNINGS=$((WARNINGS + 1))
else
    echo -e "${GREEN}✅ All changes committed${NC}"
fi
echo ""

# 3. Check .gitignore for important files
echo "3️⃣  Checking .gitignore..."
if grep -q "node_modules" .gitignore && grep -q ".next" .gitignore && grep -q ".env" .gitignore; then
    echo -e "${GREEN}✅ .gitignore looks good${NC}"
else
    echo -e "${YELLOW}⚠️  Check .gitignore configuration${NC}"
    WARNINGS=$((WARNINGS + 1))
fi
echo ""

# 4. Check for node_modules in tracked files (shouldn't be there)
echo "4️⃣  Checking for accidentally tracked files..."
if git ls-files | grep -E "(node_modules|\.next|\.env\.local)" | head -5; then
    echo -e "${RED}❌ Found tracked files that should be ignored${NC}"
    ERRORS=$((ERRORS + 1))
else
    echo -e "${GREEN}✅ No sensitive files tracked${NC}"
fi
echo ""

# 5. Check TypeScript compilation (quick check)
echo "5️⃣  Checking TypeScript compilation..."
cd packages/hrms-mfe 2>/dev/null && npx tsc --noEmit --skipLibCheck 2>&1 | head -20 || echo -e "${YELLOW}⚠️  TypeScript check skipped (may take time)${NC}"
cd ../..
echo ""

# 6. Check for build artifacts
echo "6️⃣  Checking build artifacts..."
if [ -d "packages/shell/.next" ] || [ -d "packages/hrms-mfe/.next" ]; then
    echo -e "${YELLOW}⚠️  Build artifacts found (.next directories)${NC}"
    echo -e "${YELLOW}   Make sure these are in .gitignore${NC}"
    WARNINGS=$((WARNINGS + 1))
fi
echo ""

# 7. Check package.json scripts
echo "7️⃣  Checking package.json..."
if [ -f "package.json" ]; then
    if grep -q "\"build\"" package.json; then
        echo -e "${GREEN}✅ Build script exists${NC}"
    else
        echo -e "${RED}❌ Build script missing${NC}"
        ERRORS=$((ERRORS + 1))
    fi
fi
echo ""

# 8. Check Dockerfile
echo "8️⃣  Checking Dockerfile..."
if [ -f "Dockerfile" ]; then
    echo -e "${GREEN}✅ Dockerfile exists${NC}"
else
    echo -e "${YELLOW}⚠️  Dockerfile not found${NC}"
    WARNINGS=$((WARNINGS + 1))
fi
echo ""

# 9. Check for large files
echo "9️⃣  Checking for large files (>10MB)..."
LARGE_FILES=$(find . -type f -size +10M -not -path "./node_modules/*" -not -path "./.git/*" -not -path "./.next/*" 2>/dev/null | head -5)
if [ -n "$LARGE_FILES" ]; then
    echo -e "${YELLOW}⚠️  Large files found:${NC}"
    echo "$LARGE_FILES"
    WARNINGS=$((WARNINGS + 1))
else
    echo -e "${GREEN}✅ No large files found${NC}"
fi
echo ""

# 10. Check for environment files
echo "🔟 Checking environment files..."
if [ -f ".env.local" ] || [ -f ".env.production" ]; then
    if git ls-files | grep -E "\.env\.(local|production)" > /dev/null; then
        echo -e "${RED}❌ Environment files are tracked! Remove them from git${NC}"
        ERRORS=$((ERRORS + 1))
    else
        echo -e "${GREEN}✅ Environment files not tracked${NC}"
    fi
else
    echo -e "${YELLOW}⚠️  No .env files found (may need to create .env.example)${NC}"
fi
echo ""

# Summary
echo "================================="
echo "📊 SUMMARY"
echo "================================="
echo -e "Errors: ${RED}$ERRORS${NC}"
echo -e "Warnings: ${YELLOW}$WARNINGS${NC}"
echo ""

if [ $ERRORS -gt 0 ]; then
    echo -e "${RED}❌ CRITICAL ERRORS FOUND - DO NOT PUSH${NC}"
    echo "Please fix the errors above before pushing."
    exit 1
elif [ $WARNINGS -gt 0 ]; then
    echo -e "${YELLOW}⚠️  WARNINGS FOUND - Review before pushing${NC}"
    echo "You can push, but review the warnings above."
    exit 0
else
    echo -e "${GREEN}✅ ALL CHECKS PASSED - Ready to push!${NC}"
    exit 0
fi


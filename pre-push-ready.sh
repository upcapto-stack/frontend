#!/bin/bash

# 🚀 PRE-PUSH READINESS CHECK - COMPREHENSIVE VERIFICATION
# This script verifies everything is ready for deployment push

set -e

echo "🚀 PRE-PUSH DEPLOYMENT READINESS CHECK"
echo "=========================================="
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

ERRORS=0
WARNINGS=0

# Function to check command
check_pass() {
    echo -e "${GREEN}✅ $1${NC}"
}

check_fail() {
    echo -e "${RED}❌ $1${NC}"
    ERRORS=$((ERRORS + 1))
}

check_warn() {
    echo -e "${YELLOW}⚠️  $1${NC}"
    WARNINGS=$((WARNINGS + 1))
}

# 1. Check pnpm-lock.yaml
echo "1️⃣  Checking pnpm-lock.yaml..."
if [ -f "pnpm-lock.yaml" ]; then
    SIZE=$(stat -f%z pnpm-lock.yaml 2>/dev/null || stat -c%s pnpm-lock.yaml 2>/dev/null)
    if [ "$SIZE" -gt 1000 ]; then
        check_pass "pnpm-lock.yaml exists and has content ($(numfmt --to=iec-i --suffix=B $SIZE 2>/dev/null || echo "${SIZE} bytes"))"
    else
        check_fail "pnpm-lock.yaml exists but is too small"
    fi
else
    check_fail "pnpm-lock.yaml missing - run 'pnpm install'"
fi
echo ""

# 2. Check package-lock.json is NOT present
echo "2️⃣  Checking package-lock.json (should NOT exist)..."
if [ -f "package-lock.json" ]; then
    check_warn "package-lock.json exists (should be removed, using pnpm)"
else
    check_pass "package-lock.json not present (correct)"
fi
echo ""

# 3. Check all Dockerfile.prod files exist
echo "3️⃣  Checking production Dockerfiles..."
REQUIRED_DOCKERFILES=(
    "packages/shell/Dockerfile.prod"
    "packages/crm-mfe/Dockerfile.prod"
    "packages/hrms-mfe/Dockerfile.prod"
    "packages/inventory-mfe/Dockerfile.prod"
    "packages/financial-mfe/Dockerfile.prod"
    "packages/sales-mfe/Dockerfile.prod"
    "packages/admin-mfe/Dockerfile.prod"
)

MISSING=0
for dockerfile in "${REQUIRED_DOCKERFILES[@]}"; do
    if [ -f "$dockerfile" ]; then
        if grep -q "pnpm install" "$dockerfile"; then
            check_pass "$(basename $(dirname $dockerfile)) Dockerfile.prod exists and uses pnpm"
        else
            check_fail "$dockerfile does not use pnpm"
        fi
    else
        check_fail "$dockerfile missing"
        MISSING=$((MISSING + 1))
    fi
done
echo ""

# 4. Check Azure pipeline
echo "4️⃣  Checking Azure DevOps pipeline..."
if [ -f "azure-pipelines.yml" ]; then
    if grep -q "pnpm@8.0.0" azure-pipelines.yml; then
        check_pass "Azure pipeline configured with pnpm"
    else
        check_warn "Azure pipeline may not use pnpm"
    fi
    
    if grep -q "Dockerfile.prod" azure-pipelines.yml; then
        check_pass "Azure pipeline uses Dockerfile.prod"
    else
        check_warn "Azure pipeline may not use Dockerfile.prod"
    fi
else
    check_warn "azure-pipelines.yml not found"
fi
echo ""

# 5. Check health check endpoints
echo "5️⃣  Checking health check endpoints..."
HEALTH_ENDPOINTS=(
    "packages/shell/app/api/health/route.ts"
    "packages/crm-mfe/app/api/health/route.ts"
    "packages/hrms-mfe/app/api/health/route.ts"
    "packages/inventory-mfe/app/api/health/route.ts"
    "packages/financial-mfe/app/api/health/route.ts"
    "packages/sales-mfe/app/api/health/route.ts"
    "packages/admin-mfe/app/api/health/route.ts"
)

for endpoint in "${HEALTH_ENDPOINTS[@]}"; do
    if [ -f "$endpoint" ]; then
        check_pass "$(basename $(dirname $(dirname $(dirname $endpoint)))) health endpoint exists"
    else
        check_warn "$endpoint missing"
    fi
done
echo ""

# 6. Check environment template
echo "6️⃣  Checking environment configuration..."
if [ -f "production.env.example" ]; then
    check_pass "production.env.example exists"
else
    check_warn "production.env.example missing"
fi

if [ -f "docker-compose.prod.yml" ]; then
    check_pass "docker-compose.prod.yml exists"
else
    check_warn "docker-compose.prod.yml missing"
fi
echo ""

# 7. Check .gitignore
echo "7️⃣  Checking .gitignore..."
if grep -q "package-lock.json" .gitignore; then
    check_pass ".gitignore includes package-lock.json"
else
    check_warn ".gitignore should include package-lock.json"
fi

if grep -q "node_modules" .gitignore; then
    check_pass ".gitignore includes node_modules"
else
    check_fail ".gitignore missing node_modules"
fi

if grep -q ".next" .gitignore; then
    check_pass ".gitignore includes .next"
else
    check_warn ".gitignore should include .next"
fi
echo ""

# 8. Check root Dockerfile
echo "8️⃣  Checking root Dockerfile..."
if [ -f "Dockerfile" ]; then
    if grep -q "pnpm-lock.yaml" Dockerfile; then
        check_pass "Root Dockerfile uses pnpm-lock.yaml"
    else
        check_warn "Root Dockerfile may not use pnpm-lock.yaml"
    fi
    
    if ! grep -q "package-lock.json" Dockerfile; then
        check_pass "Root Dockerfile does not reference package-lock.json"
    else
        check_warn "Root Dockerfile references package-lock.json"
    fi
else
    check_warn "Root Dockerfile not found (may not be needed)"
fi
echo ""

# 9. Check package.json packageManager
echo "9️⃣  Checking package.json configuration..."
if [ -f "package.json" ]; then
    if grep -q '"packageManager": "pnpm@8.0.0"' package.json; then
        check_pass "package.json specifies pnpm@8.0.0"
    else
        check_warn "package.json may not specify pnpm@8.0.0"
    fi
else
    check_fail "package.json missing"
fi
echo ""

# 10. Check for sensitive files
echo "🔟 Checking for sensitive files..."
if git ls-files | grep -E "\.env\.(local|production)" > /dev/null 2>&1; then
    check_fail "Environment files (.env.local, .env.production) are tracked in git"
else
    check_pass "No environment files tracked in git"
fi

if git ls-files | grep -E "node_modules" > /dev/null 2>&1; then
    check_fail "node_modules tracked in git"
else
    check_pass "No node_modules tracked in git"
fi
echo ""

# 11. Check git status
echo "1️⃣1️⃣  Checking git status..."
if [ -n "$(git status --porcelain 2>/dev/null)" ]; then
    echo "Uncommitted changes:"
    git status --short | head -10
    echo ""
    check_warn "You have uncommitted changes"
else
    check_pass "All changes committed"
fi
echo ""

# Summary
echo "=========================================="
echo "📊 SUMMARY"
echo "=========================================="
echo -e "Errors: ${RED}$ERRORS${NC}"
echo -e "Warnings: ${YELLOW}$WARNINGS${NC}"
echo ""

if [ $ERRORS -gt 0 ]; then
    echo -e "${RED}❌ CRITICAL ERRORS FOUND${NC}"
    echo "Please fix the errors above before pushing."
    echo ""
    exit 1
elif [ $WARNINGS -gt 0 ]; then
    echo -e "${YELLOW}⚠️  WARNINGS FOUND${NC}"
    echo "Review warnings above, but you can proceed with push."
    echo ""
    echo -e "${GREEN}✅ READY TO PUSH (with warnings)${NC}"
    exit 0
else
    echo -e "${GREEN}✅ ALL CHECKS PASSED - READY TO PUSH!${NC}"
    echo ""
    echo "Next steps:"
    echo "1. Review changes: git status"
    echo "2. Add files: git add ."
    echo "3. Commit: git commit -m 'Your message'"
    echo "4. Push: git push origin main"
    echo ""
    exit 0
fi




# Docker Build Source Verification - Forensic Investigation

## Investigation Setup Complete

### STEP 1 — Build Context Identified

**Dockerfile Location:**
- `packages/hrms-mfe/Dockerfile.prod`

**Azure Pipeline Build Command:**
```yaml
dockerfile: '$(Build.SourcesDirectory)/$(servicePath)/Dockerfile.prod'
buildContext: '$(Build.SourcesDirectory)'
```

**Build Context Path:**
- `$(Build.SourcesDirectory)` = Repository root directory
- Service path: `packages/hrms-mfe`
- Dockerfile copies files relative to repo root

**Key Finding:**
- Build context is **repo root**, not `packages/hrms-mfe`
- Dockerfile copies: `COPY packages/hrms-mfe ./packages/hrms-mfe`
- Source files should be at: `/app/packages/hrms-mfe/app/page.tsx` inside container

---

### STEP 2 — Intentional Failure Test Added

**File Modified:** `packages/hrms-mfe/app/page.tsx`

**Change Applied:**
```typescript
throw new Error("DOCKER SOURCE VERIFICATION TEST");

'use client'
import { useEffect, useState } from 'react'
...
```

**Expected Behavior:**
- If Docker build uses **correct/latest source**: Build will **FAIL** with this error
- If Docker build uses **old/cached source**: Build will **SUCCEED** (error not present)

---

### STEP 3 — Build-Time File Content Echo Added

**File Modified:** `packages/hrms-mfe/Dockerfile.prod`

**Location:** Builder stage, immediately before `pnpm run build`

**Command Added:**
```dockerfile
# ===== DOCKER BUILD SOURCE CHECK =====
# TEMPORARY: Echo file contents to verify correct source is being used
RUN echo "===== DOCKER BUILD SOURCE CHECK =====" && \
    echo "Checking app/page.tsx first 20 lines:" && \
    sed -n '1,20p' /app/packages/hrms-mfe/app/page.tsx || true && \
    echo "===== END SOURCE CHECK ====="
```

**Expected Output in Build Logs:**
```
===== DOCKER BUILD SOURCE CHECK =====
Checking app/page.tsx first 20 lines:
throw new Error("DOCKER SOURCE VERIFICATION TEST");

'use client'
...
===== END SOURCE CHECK =====
```

---

## Expected Outcomes Classification

### CASE A: Build FAILS with thrown error
**Indicates:** ✅ Docker build IS using correct/latest frontend source

**Evidence:**
- Build logs show: `Error: DOCKER SOURCE VERIFICATION TEST`
- Build fails during `pnpm run build` step
- File content echo shows the error line

**Conclusion:** Source code is correct, issue is elsewhere (deployment, caching, etc.)

---

### CASE B: Build SUCCEEDS + Build logs show OLD code
**Indicates:** ❌ Docker build context or .dockerignore is WRONG

**Evidence:**
- Build succeeds (no error thrown)
- File content echo shows OLD code (without error line)
- OR file content echo shows different file entirely

**Possible Causes:**
- `.dockerignore` excluding source files
- Build context pointing to wrong directory
- Docker layer caching using old source
- Git checkout not happening before build

**Conclusion:** Infrastructure/build configuration issue

---

### CASE C: Build logs show NEW code + Build succeeds + Prod UI unchanged
**Indicates:** ⚠️ Shell/MFE loading issue (not infrastructure)

**Evidence:**
- Build succeeds (error line present but not executed)
- File content echo shows NEW code with error line
- Production UI still shows old code

**Possible Causes:**
- Next.js client-side caching
- Browser caching
- Module Federation loading old chunks
- Shell loading wrong MFE version
- CDN/proxy caching

**Conclusion:** Runtime/loading issue, not build issue

---

## Cleanup Instructions (After Investigation)

### 1. Remove Intentional Failure Test

**File:** `packages/hrms-mfe/app/page.tsx`

**Remove this line:**
```typescript
throw new Error("DOCKER SOURCE VERIFICATION TEST");
```

**Restore to:**
```typescript
'use client'

import { useEffect, useState } from 'react'
```

---

### 2. Remove Build-Time File Content Echo

**File:** `packages/hrms-mfe/Dockerfile.prod`

**Remove this block:**
```dockerfile
# ===== DOCKER BUILD SOURCE CHECK =====
# TEMPORARY: Echo file contents to verify correct source is being used
RUN echo "===== DOCKER BUILD SOURCE CHECK =====" && \
    echo "Checking app/page.tsx first 20 lines:" && \
    sed -n '1,20p' /app/packages/hrms-mfe/app/page.tsx || true && \
    echo "===== END SOURCE CHECK ====="
```

**Restore to:**
```dockerfile
# CRITICAL: Clear Next.js cache before build to ensure fresh build
RUN rm -rf .next/cache 2>/dev/null || true && \
    rm -rf .next/static 2>/dev/null || true && \
    echo "🧹 Cleared Next.js cache before build" && \
    echo "🏗️ Building with BUILD_ID=${BUILD_ID:-unknown}"

# Run build - this will create fresh .next folder
RUN pnpm run build
```

---

## Investigation Status

✅ **Setup Complete**
- Intentional failure test added
- Build-time file content echo added
- Ready for pipeline execution

⏳ **Awaiting Results**
- Commit and push changes
- Monitor Azure Pipeline build logs
- Classify result (CASE A / B / C)

---

**Created:** 2026-01-16  
**Purpose:** Forensic investigation to prove Docker build source correctness  
**Status:** Test changes in place, awaiting pipeline execution

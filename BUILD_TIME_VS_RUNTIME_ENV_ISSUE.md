# 🔴 BUILD TIME vs RUNTIME ENVIRONMENT VARIABLES - REAL ISSUE

**Problem:** Environment variables Azure App Service mein set hain, phir bhi localhost pe redirect ho raha hai.

**Root Cause:** `NEXT_PUBLIC_*` variables **BUILD TIME** pe embed hote hain, **RUNTIME** pe nahi!

---

## 🎯 THE REAL PROBLEM

### Next.js Environment Variables Behavior:

1. **`NEXT_PUBLIC_*` variables** → **BUILD TIME** pe JavaScript bundle mein embed ho jate hain
2. **Azure App Service Configuration** → **RUNTIME** pe available hoti hai
3. **Result:** Agar build time pe variables set nahi the, to runtime pe `undefined` hoga, chahe Azure mein set ho ya nahi

### Example:

```javascript
// Build time pe agar NEXT_PUBLIC_HRMS_URL set nahi hai:
const HRMS_URL = process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:3002'
// Result: HRMS_URL = 'http://localhost:3002' (hardcoded in bundle)

// Runtime pe Azure mein variable set karne se kuch nahi hoga
// Kyunki bundle already build ho chuka hai with localhost value
```

---

## 🔍 CODE ANALYSIS

### Problem 1: Direct Environment Variable Access with Fallback

**Files:**
- `packages/shell/components/layout/SimpleSidebar.tsx` (Line 76-81)
- `packages/shell/components/layout/Sidebar.tsx` (Line 32-37)
- `packages/shell/components/layout/AdminSidebar.tsx` (Line 35-40)

**Code:**
```typescript
const HRMS_URL = process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:3002'
const CRM_URL = process.env.NEXT_PUBLIC_CRM_URL || 'http://localhost:3001'
// ... etc
```

**Problem:** 
- Agar build time pe `NEXT_PUBLIC_HRMS_URL` set nahi hai, to `process.env.NEXT_PUBLIC_HRMS_URL` = `undefined`
- `undefined || 'http://localhost:3002'` = `'http://localhost:3002'`
- Ye value **bundle mein hardcoded** ho jayegi
- Runtime pe Azure mein variable set karne se kuch nahi hoga

---

### Problem 2: Helper Function Better Hai, But Still Has Issue

**File:** `packages/shell/lib/microservice-urls.ts`

**Code:**
```typescript
export function getHRMSUrl(): string {
  return getMicroserviceUrl(
    process.env.NEXT_PUBLIC_HRMS_URL,  // ❌ Build time pe undefined ho sakta hai
    'HRMS',
    3002
  )
}
```

**Inside `getMicroserviceUrl`:**
```typescript
if (envVar && envVar !== 'undefined' && ...) {
  return envVar.trim()  // ✅ Agar set hai to use karega
}

// Browser check
if (typeof window !== 'undefined') {
  const currentOrigin = window.location.origin
  
  // Localhost check
  if (currentOrigin.includes('localhost') || currentOrigin.includes('127.0.0.1')) {
    return `http://localhost:${servicePort}`  // ⚠️ Localhost pe return karega
  }
  
  // Production fallback
  return currentOrigin  // ✅ Current origin return karega (better)
}
```

**Problem:**
- Agar build time pe env var set nahi hai, to `envVar` = `undefined`
- Function current origin return karega (line 53) - **ye theek hai**
- **BUT:** Kuch files direct `process.env.NEXT_PUBLIC_*_URL || 'localhost'` use karte hain, jo helper function use nahi karte

---

## 📊 AFFECTED CODE PATTERNS

### Pattern 1: Direct Access (BAD) ❌

```typescript
// ❌ YEH PROBLEM HAI
const HRMS_URL = process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:3002'
window.location.href = HRMS_URL
```

**Files:**
- `packages/shell/components/layout/SimpleSidebar.tsx:76-81`
- `packages/shell/components/layout/Sidebar.tsx:32-37`
- `packages/shell/components/layout/AdminSidebar.tsx:35-40`
- `packages/shell/lib/mfe-loader.tsx:86-112`

**Impact:** Build time pe agar env var nahi hai, to localhost hardcoded ho jayega.

---

### Pattern 2: Helper Function (BETTER) ✅

```typescript
// ✅ YEH BETTER HAI
const HRMS_URL = getHRMSUrl()  // Returns currentOrigin if env var not set
if (HRMS_URL && HRMS_URL !== window.location.origin) {
  window.location.href = HRMS_URL
}
```

**Files:**
- `packages/shell/app/hr/page.tsx:12`
- `packages/shell/app/sales/page.tsx:11`
- `packages/shell/app/crm/page.tsx:11`
- `packages/shell/app/financial/page.tsx:11`
- `packages/shell/app/inventory/page.tsx:11`
- `packages/shell/app/admin/page.tsx:11`
- `packages/shell/app/page.tsx:60,69`

**Impact:** Agar env var set nahi hai, to current origin return karega (better fallback).

---

## 🔧 SOLUTION

### Solution 1: Build Time Variables Set Karo (REQUIRED)

**Docker Build ke time pe variables pass karo:**

#### Option A: Dockerfile mein ARG + ENV

```dockerfile
# packages/shell/Dockerfile.prod
ARG NEXT_PUBLIC_HRMS_URL
ARG NEXT_PUBLIC_SALES_URL
ARG NEXT_PUBLIC_CRM_URL
# ... etc

ENV NEXT_PUBLIC_HRMS_URL=${NEXT_PUBLIC_HRMS_URL}
ENV NEXT_PUBLIC_SALES_URL=${NEXT_PUBLIC_SALES_URL}
# ... etc
```

#### Option B: Azure Pipeline mein Build Arguments

```yaml
# azure-pipelines.yml
- task: Docker@2
  inputs:
    command: build
    arguments: |
      --build-arg NEXT_PUBLIC_HRMS_URL=$(NEXT_PUBLIC_HRMS_URL)
      --build-arg NEXT_PUBLIC_SALES_URL=$(NEXT_PUBLIC_SALES_URL)
      # ... etc
```

**Important:** Pipeline Variables mein ye values set karo:
- `NEXT_PUBLIC_HRMS_URL=https://hrms-app.azurewebsites.net`
- `NEXT_PUBLIC_SALES_URL=https://sales-app.azurewebsites.net`
- etc.

---

### Solution 2: Sab Code Helper Function Use Kare (RECOMMENDED)

**Replace direct env var access with helper functions:**

**Before:**
```typescript
// ❌ BAD
const HRMS_URL = process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:3002'
```

**After:**
```typescript
// ✅ GOOD
import { getHRMSUrl } from '@/lib/microservice-urls'
const HRMS_URL = getHRMSUrl()  // Better fallback logic
```

**Files to fix:**
1. `packages/shell/components/layout/SimpleSidebar.tsx`
2. `packages/shell/components/layout/Sidebar.tsx`
3. `packages/shell/components/layout/AdminSidebar.tsx`
4. `packages/shell/lib/mfe-loader.tsx`

---

### Solution 3: Runtime Environment Variables (ADVANCED)

Agar runtime pe variables change karna hai, to `NEXT_PUBLIC_*` prefix mat use karo. Instead:

1. **Server-side API route banao** jo environment variables return kare
2. **Client-side pe fetch karo** build time pe nahi, runtime pe
3. **Ya:** `window.__ENV__` object use karo jo server-side inject kare

**Example:**
```typescript
// Server-side: Inject in HTML
<script>
  window.__ENV__ = {
    HRMS_URL: process.env.NEXT_PUBLIC_HRMS_URL,
    SALES_URL: process.env.NEXT_PUBLIC_SALES_URL
  }
</script>

// Client-side: Use from window
const HRMS_URL = window.__ENV__?.HRMS_URL || getHRMSUrl()
```

---

## 🔍 VERIFICATION

### Check 1: Build Logs

Docker build logs mein check karo:

```bash
# Build logs mein ye dikhna chahiye:
Step X/Y : RUN pnpm run build
...
NEXT_PUBLIC_HRMS_URL=https://hrms-app.azurewebsites.net
NEXT_PUBLIC_SALES_URL=https://sales-app.azurewebsites.net
```

### Check 2: Browser Console

Browser console mein check karo:

```javascript
// Browser console mein type karo:
console.log(process.env.NEXT_PUBLIC_HRMS_URL)

// Agar undefined hai, to build time pe set nahi hua
// Agar value hai, to theek hai
```

### Check 3: Network Tab

Browser DevTools → Network tab:
- Microservice links click karo
- Check karo ki requests Azure URLs pe ja rahe hain ya localhost pe

---

## 📋 CHECKLIST

### Build Time Variables:
- [ ] Dockerfile mein ARG statements hain?
- [ ] Dockerfile mein ENV statements hain?
- [ ] Azure Pipeline mein build arguments pass ho rahe hain?
- [ ] Pipeline Variables set hain?
- [ ] Build logs mein variables dikh rahe hain?

### Code:
- [ ] Sab files helper functions use kar rahe hain?
- [ ] Direct `process.env.NEXT_PUBLIC_* || 'localhost'` pattern remove ho gaya?
- [ ] Helper functions proper fallback logic use kar rahe hain?

### Deployment:
- [ ] New Docker image build hui?
- [ ] Azure App Service restart hua?
- [ ] Browser cache clear kiya?
- [ ] Production mein test kiya?

---

## 🎯 QUICK FIX

Agar abhi bhi localhost redirect ho raha hai:

1. **Check karo:** Build time pe variables set the ya nahi
2. **Fix karo:** Dockerfile aur Pipeline mein build arguments add karo
3. **Rebuild:** New Docker image build karo
4. **Redeploy:** Azure App Service pe deploy karo
5. **Test:** Browser mein verify karo

---

## 📝 SUMMARY

**Main Issue:**
- `NEXT_PUBLIC_*` variables **BUILD TIME** pe embed hote hain
- Azure App Service Configuration **RUNTIME** pe available hoti hai
- Agar build time pe set nahi the, to runtime pe set karne se kuch nahi hoga

**Solution:**
1. **Build time pe variables set karo** (Dockerfile + Pipeline)
2. **Code mein helper functions use karo** (better fallback)
3. **Direct env var access remove karo** (localhost fallback se bachne ke liye)

---

**Report End**




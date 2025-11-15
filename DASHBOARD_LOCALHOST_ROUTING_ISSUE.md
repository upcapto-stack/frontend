# 🚨 DASHBOARD LOCALHOST ROUTING ISSUE - DETAILED ANALYSIS

**Issue:** Dashboards localhost pe route ho rahe hain (Dashboards are routing to localhost)

---

## 🔴 MAIN PROBLEM

Jab user login karta hai ya dashboard access karta hai, to **environment variables set nahi hone par sab dashboards `http://localhost:3002`, `http://localhost:3005`, etc. pe redirect ho rahe hain**.

**Azure App Service mein ye URLs kaam nahi karenge** kyunki:
- Localhost sirf local machine pe available hota hai
- Production mein microfrontends different URLs pe hote hain
- Environment variables properly set nahi hain to localhost fallback use hota hai

---

## 📍 PROBLEM LOCATIONS

### 1. **Home Page (Root) - `/` Route** [CRITICAL]

**File:** `packages/shell/app/page.tsx`

**Lines 60-76:** Jab user role 'hr' ya 'accountant' hai, to direct localhost URLs pe redirect:

```typescript
case 'hr':
case 'hr_manager':
  const HRMS_URL = getHRMSUrl()  // Returns localhost:3002 if env var not set
  if (HRMS_URL && HRMS_URL !== window.location.origin) {
    window.location.href = HRMS_URL  // ❌ Redirects to localhost:3002
  }
  break
case 'accountant':
  const FINANCIAL_URL = getFinancialUrl()  // Returns localhost:3004 if env var not set
  if (FINANCIAL_URL && FINANCIAL_URL !== window.location.origin) {
    window.location.href = FINANCIAL_URL  // ❌ Redirects to localhost:3004
  }
  break
```

**Problem:** `getHRMSUrl()` aur `getFinancialUrl()` functions agar env var nahi mila to localhost return karte hain.

---

### 2. **All Sidebar Components** [CRITICAL]

**Files:**
- `packages/shell/components/layout/SimpleSidebar.tsx` (Lines 76-81)
- `packages/shell/components/layout/Sidebar.tsx` (Lines 32-37)
- `packages/shell/components/layout/AdminSidebar.tsx` (Lines 35-40)

**Problem:** Direct environment variable access with localhost fallback:

```typescript
const HRMS_URL = process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:3002'
const CRM_URL = process.env.NEXT_PUBLIC_CRM_URL || 'http://localhost:3001'
const INVENTORY_URL = process.env.NEXT_PUBLIC_INVENTORY_URL || 'http://localhost:3003'
const FINANCE_URL = process.env.NEXT_PUBLIC_FINANCE_URL || process.env.NEXT_PUBLIC_FINANCIAL_URL || 'http://localhost:3004'
const SALES_URL = process.env.NEXT_PUBLIC_SALES_URL || 'http://localhost:3005'
const ADMIN_URL = process.env.NEXT_PUBLIC_ADMIN_URL || 'http://localhost:3006'
```

**Impact:** Agar environment variable set nahi hai, to **har sidebar link localhost pe redirect karega**.

---

### 3. **Module Redirect Pages** [CRITICAL]

**Files:**
- `packages/shell/app/hr/page.tsx` (Line 16)
- `packages/shell/app/sales/page.tsx` (Line 11)
- `packages/shell/app/crm/page.tsx` (Line 13)
- `packages/shell/app/financial/page.tsx` (Line 13)
- `packages/shell/app/inventory/page.tsx` (Line 13)
- `packages/shell/app/admin/page.tsx` (Line 13)

**Problem:** Har page mein same pattern:

```typescript
// packages/shell/app/hr/page.tsx
const HRMS_URL = process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:3002'
// ...
window.location.href = HRMS_URL  // ❌ Localhost pe redirect
```

---

### 4. **Tenant Admin Dashboard** [CRITICAL]

**File:** `packages/shell/app/tenant-admin/page.tsx`

**Lines 466-497:** `getMicroserviceUrl` function use karta hai, jo `getHRMSUrl()`, `getSalesUrl()`, etc. call karta hai.

**Problem:** Agar env vars set nahi hain, to ye functions localhost return karte hain.

---

### 5. **Microservice URLs Helper** [WARNING]

**File:** `packages/shell/lib/microservice-urls.ts`

**Lines 14-59:** `getMicroserviceUrl` function mein fallback logic:

```typescript
export function getMicroserviceUrl(
  envVar: string | undefined,
  serviceName: string,
  defaultPort: number
): string {
  // If environment variable is set and valid, use it
  if (envVar && envVar !== 'undefined' && ...) {
    return envVar.trim()
  }

  // Check if we're in browser
  if (typeof window !== 'undefined') {
    const currentOrigin = window.location.origin
    // ...
    // Only use localhost fallback if we're already on localhost
    if (currentOrigin.includes('localhost') || currentOrigin.includes('127.0.0.1')) {
      const localhostUrl = `http://localhost:${servicePort}`
      console.warn(`⚠️  ${serviceName} URL not set, using localhost fallback: ${localhostUrl}`)
      return localhostUrl  // ⚠️ Still returns localhost
    }
    
    // In production, if env var is not set, return current origin
    return currentOrigin  // ✅ This is better, but not all code uses this function
  }

  // Server-side fallback (should not happen in client components)
  return `http://localhost:${defaultPort}`  // ❌ Server-side pe bhi localhost
}
```

**Problem:** 
- Function try karta hai to handle production, but **server-side pe still localhost return karta hai**
- **Sab code is function ko use nahi karta** - kuch direct `process.env.NEXT_PUBLIC_*_URL || 'http://localhost:XXXX'` use karte hain

---

### 6. **MFE Loader** [WARNING]

**File:** `packages/shell/lib/mfe-loader.tsx`

**Lines 84-115:** Module Federation config mein bhi localhost defaults:

```typescript
const MFE_CONFIG = {
  crm: {
    url: process.env.NEXT_PUBLIC_CRM_MFE_URL || 'http://localhost:3001',  // ❌
  },
  hrms: {
    url: process.env.NEXT_PUBLIC_HRMS_MFE_URL || 'http://localhost:3002',  // ❌
  },
  // ... same for all
}
```

---

## 🔍 ROOT CAUSE ANALYSIS

### Why This Happens:

1. **Environment Variables Not Set in Azure:**
   - `NEXT_PUBLIC_HRMS_URL` set nahi hai
   - `NEXT_PUBLIC_SALES_URL` set nahi hai
   - `NEXT_PUBLIC_CRM_URL` set nahi hai
   - etc.

2. **Fallback to Localhost:**
   - Code mein `|| 'http://localhost:XXXX'` pattern use hota hai
   - Development ke liye ye theek hai, but production mein fail hota hai

3. **Inconsistent URL Handling:**
   - Kuch files `getMicroserviceUrl()` use karte hain (better)
   - Kuch files direct `process.env.NEXT_PUBLIC_*_URL || 'localhost'` use karte hain (bad)
   - `microservice-urls.ts` mein better logic hai, but sab code use nahi karta

---

## 📊 AFFECTED DASHBOARDS

### Direct Localhost Redirects:

1. **HR Dashboard** → `http://localhost:3002` (if `NEXT_PUBLIC_HRMS_URL` not set)
2. **Sales Dashboard** → `http://localhost:3005` (if `NEXT_PUBLIC_SALES_URL` not set)
3. **CRM Dashboard** → `http://localhost:3001` (if `NEXT_PUBLIC_CRM_URL` not set)
4. **Financial Dashboard** → `http://localhost:3004` (if `NEXT_PUBLIC_FINANCIAL_URL` not set)
5. **Inventory Dashboard** → `http://localhost:3003` (if `NEXT_PUBLIC_INVENTORY_URL` not set)
6. **Admin Dashboard** → `http://localhost:3006` (if `NEXT_PUBLIC_ADMIN_URL` not set)

### When It Happens:

- User login karta hai with 'hr' role → Redirects to `localhost:3002`
- User clicks on "HR Dashboard" in sidebar → Redirects to `localhost:3002`
- User visits `/hr` directly → Redirects to `localhost:3002`
- User visits `/sales` → Redirects to `localhost:3005`
- Same for all other modules

---

## 🎯 SPECIFIC CODE EXAMPLES

### Example 1: Home Page Redirect

```typescript
// packages/shell/app/page.tsx:60-66
case 'hr':
case 'hr_manager':
  const HRMS_URL = getHRMSUrl()  // Returns 'http://localhost:3002' if env var not set
  if (HRMS_URL && HRMS_URL !== window.location.origin) {
    sessionStorage.setItem('hrms_referrer', window.location.href)
    window.location.href = HRMS_URL  // ❌ Redirects to localhost
  }
  break
```

### Example 2: Sidebar Navigation

```typescript
// packages/shell/components/layout/SimpleSidebar.tsx:76-81
const HRMS_URL = process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:3002'
const CRM_URL = process.env.NEXT_PUBLIC_CRM_URL || 'http://localhost:3001'
// ...
// Later in code:
window.location.href = `${HRMS_URL}/employees`  // ❌ Uses localhost if env var not set
```

### Example 3: Module Page Redirect

```typescript
// packages/shell/app/hr/page.tsx:16-20
const HRMS_URL = process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:3002'
// ...
useEffect(() => {
  window.location.href = HRMS_URL  // ❌ Always redirects, even if localhost
}, [])
```

---

## ✅ SOLUTION APPROACH (For Reference)

> **Note:** Sirf reference ke liye. Implement mat karo unless explicitly asked.

### Solution 1: Set Environment Variables in Azure

Azure App Service Configuration mein set karo:
```
NEXT_PUBLIC_HRMS_URL=https://hrms-app.azurewebsites.net
NEXT_PUBLIC_SALES_URL=https://sales-app.azurewebsites.net
NEXT_PUBLIC_CRM_URL=https://crm-app.azurewebsites.net
NEXT_PUBLIC_FINANCIAL_URL=https://financial-app.azurewebsites.net
NEXT_PUBLIC_INVENTORY_URL=https://inventory-app.azurewebsites.net
NEXT_PUBLIC_ADMIN_URL=https://admin-app.azurewebsites.net
```

### Solution 2: Fix Fallback Logic

`microservice-urls.ts` mein already better logic hai, but:
- Server-side pe bhi localhost return karta hai (line 58)
- Sab code is function ko use nahi karta

### Solution 3: Standardize URL Handling

Sab jagah `getMicroserviceUrl()` ya similar helper function use karo, direct env var access nahi.

### Solution 4: Production Check

Production mein agar env var set nahi hai, to:
- Error show karo (don't redirect to localhost)
- Ya current origin use karo (same domain pe serve karo)

---

## 📋 FILES THAT NEED FIXING

### Critical Priority:
1. `packages/shell/app/page.tsx` - Home page redirects
2. `packages/shell/components/layout/SimpleSidebar.tsx` - Sidebar URLs
3. `packages/shell/components/layout/Sidebar.tsx` - Sidebar URLs
4. `packages/shell/components/layout/AdminSidebar.tsx` - Sidebar URLs
5. `packages/shell/app/hr/page.tsx` - HR redirect
6. `packages/shell/app/sales/page.tsx` - Sales redirect
7. `packages/shell/app/crm/page.tsx` - CRM redirect
8. `packages/shell/app/financial/page.tsx` - Financial redirect
9. `packages/shell/app/inventory/page.tsx` - Inventory redirect
10. `packages/shell/app/admin/page.tsx` - Admin redirect

### High Priority:
11. `packages/shell/lib/microservice-urls.ts` - Fix server-side fallback
12. `packages/shell/lib/mfe-loader.tsx` - Fix MFE config defaults
13. `packages/shell/app/tenant-admin/page.tsx` - Check URL handling

---

## 🔧 QUICK CHECK

Azure App Service mein check karo ki ye environment variables set hain ya nahi:

```bash
# Azure CLI se check karo
az webapp config appsettings list --name <app-name> --resource-group <resource-group>

# Ya Azure Portal mein:
# App Service → Configuration → Application settings
```

**Required Variables:**
- `NEXT_PUBLIC_HRMS_URL`
- `NEXT_PUBLIC_SALES_URL`
- `NEXT_PUBLIC_CRM_URL`
- `NEXT_PUBLIC_FINANCIAL_URL`
- `NEXT_PUBLIC_INVENTORY_URL`
- `NEXT_PUBLIC_ADMIN_URL`

Agar ye set nahi hain, to **yehi main issue hai**.

---

**Report End**




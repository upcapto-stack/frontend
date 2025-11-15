# 🔍 Routing & Module Federation Diagnostic Report

**Generated:** $(date)  
**Scope:** Next.js Shell + Microfrontend Architecture  
**Deployment Target:** Azure App Service

---

## 📊 Executive Summary

This report identifies **critical routing issues** that cause 404 errors on routes like `/sales/orders` when deployed to Azure App Service. The application uses a **hybrid approach** combining client-side redirects with Module Federation, but several critical components are missing or misconfigured.

---

## 🚨 CRITICAL ISSUES

### 1. **Missing Catch-All Routes for Microfrontend Paths** [CRITICAL]

**Problem:** The shell application (`packages/shell/app/`) does not have catch-all routes (`[...slug]` or `[[...slug]]`) to handle nested microfrontend routes like `/sales/orders`, `/sales/orders/[id]`, etc.

**Impact:** 
- Routes like `/sales/orders` will return **404 Not Found** in production
- Only `/sales` route exists (which redirects), but nested routes are not handled
- Users cannot access deep-linked microfrontend pages

**Affected Routes:**
- `/sales/orders` → 404
- `/sales/orders/[id]` → 404
- `/sales/invoices` → 404
- `/hr/employees` → 404 (if accessed directly)
- `/crm/customers` → 404 (if accessed directly)
- All nested microfrontend routes

**Files:**
- `packages/shell/app/sales/page.tsx` - Only handles `/sales`, not `/sales/*`
- No `packages/shell/app/sales/[...slug]/page.tsx` or similar catch-all route

**Evidence:**
```typescript
// packages/shell/app/sales/page.tsx
// Only redirects to SALES_URL, doesn't handle /sales/orders
window.location.href = SALES_URL  // This only works for /sales, not /sales/orders
```

---

### 2. **Module Federation Not Configured in Shell** [CRITICAL]

**Problem:** The shell's `next.config.js` does not include Module Federation plugin configuration, even though:
- `@module-federation/nextjs-mf` is installed in `package.json`
- `packages/shell/lib/mfe-loader.tsx` attempts to use Module Federation
- Microfrontends have Module Federation disabled (commented out)

**Impact:**
- Module Federation remotes cannot be loaded
- `mfe-loader.tsx` will fail when trying to access `window[remoteName]`
- The intended Module Federation architecture is not functional

**Files:**
- `packages/shell/next.config.js` - No `NextFederationPlugin` configuration
- `packages/shell/lib/mfe-loader.tsx` - References Module Federation but it's not set up
- `packages/hrms-mfe/next.config.js` - Module Federation is commented out (line 2, 49-78)

**Evidence:**
```javascript
// packages/hrms-mfe/next.config.js:1-2
// Temporarily disabled Module Federation to support App Directory
// const { NextFederationPlugin } = require('@module-federation/nextjs-mf');
```

---

### 3. **Hardcoded localhost:3000 in Azure web.config** [CRITICAL]

**Problem:** `packages/shell/public/web.config` contains hardcoded `http://localhost:3000` which will fail in Azure App Service.

**Impact:**
- Azure IIS rewrite rules will fail
- All routes will be rewritten to non-existent localhost URL
- Application will not function in production

**File:** `packages/shell/public/web.config:44`

**Evidence:**
```xml
<!-- packages/shell/public/web.config:44 -->
<action type="Rewrite" url="http://localhost:3000/{R:1}" />
```

**Should be:** Dynamic URL based on environment or relative path

---

### 4. **No Next.js Rewrites for Microfrontend Routes** [CRITICAL]

**Problem:** The shell's `next.config.js` only has rewrites for API routes (`/api/*`), but no rewrites to proxy microfrontend routes.

**Impact:**
- Routes like `/sales/orders` cannot be proxied to the sales microfrontend
- Server-side routing to microfrontends is not possible
- All routing must happen client-side (which fails for direct navigation)

**File:** `packages/shell/next.config.js:198-213`

**Current Configuration:**
```javascript
async rewrites() {
  // Only handles /api/* routes
  return [
    {
      source: '/api/:path*',
      destination: `${apiBaseUrl}/:path*`,
    },
  ];
}
```

**Missing:** Rewrites for `/sales/*`, `/hr/*`, `/crm/*`, etc.

---

### 5. **Client-Side Redirects Don't Work for Direct Navigation** [CRITICAL]

**Problem:** The shell uses client-side `window.location.href` redirects, which:
- Don't work for direct URL navigation (user types `/sales/orders` in browser)
- Don't work for server-side rendering
- Don't work for browser refresh on nested routes
- Cause 404 errors before JavaScript executes

**Files:**
- `packages/shell/app/sales/page.tsx` - Uses `window.location.href`
- `packages/shell/app/hr/page.tsx` - Likely similar pattern
- `packages/shell/app/crm/page.tsx` - Likely similar pattern

**Evidence:**
```typescript
// packages/shell/app/sales/page.tsx:20
window.location.href = SALES_URL  // Client-side only, fails on direct navigation
```

---

## ⚠️ WARNING ISSUES

### 6. **Inconsistent Environment Variable Naming** [WARNING]

**Problem:** Different files use different environment variable names for the same microfrontend:

**Sales MFE:**
- `NEXT_PUBLIC_SALES_URL` (used in sidebars, microservice-urls.ts)
- `NEXT_PUBLIC_SALES_MFE_URL` (used in mfe-loader.tsx)

**Financial MFE:**
- `NEXT_PUBLIC_FINANCIAL_URL` (used in some places)
- `NEXT_PUBLIC_FINANCE_URL` (used as fallback in some places)

**Impact:**
- Configuration confusion
- Some components may not find the correct URL
- Deployment configuration errors

**Files:**
- `packages/shell/lib/mfe-loader.tsx:106` - Uses `NEXT_PUBLIC_SALES_MFE_URL`
- `packages/shell/lib/microservice-urls.ts:110` - Uses `NEXT_PUBLIC_SALES_URL`
- `packages/shell/components/layout/Sidebar.tsx:36` - Uses `NEXT_PUBLIC_SALES_URL`

---

### 7. **Extensive Hardcoded localhost URLs** [WARNING]

**Problem:** 414+ instances of hardcoded `localhost` URLs found across the codebase.

**Impact:**
- Development-only URLs will fail in production
- Environment variables may not be properly set in Azure
- Fallback to localhost causes production failures

**Examples:**
- `packages/shell/lib/mfe-loader.tsx:86-112` - All MFE URLs default to localhost
- `packages/shell/components/layout/Sidebar.tsx:32-37` - All URLs default to localhost
- `packages/shell/public/web.config:44` - Hardcoded localhost:3000

**Count:** 414+ matches for `localhost:\d+`

---

### 8. **Middleware Doesn't Handle Microfrontend Route Proxying** [WARNING]

**Problem:** The middleware (`packages/shell/middleware.ts`) only handles authentication and route access control, but doesn't proxy requests to microfrontends.

**Impact:**
- Server-side requests to `/sales/orders` are not forwarded to sales microfrontend
- Middleware allows the request through, but Next.js returns 404 because route doesn't exist

**File:** `packages/shell/middleware.ts:359-499`

**Current Behavior:**
- Checks authentication ✓
- Checks route permissions ✓
- Does NOT proxy to microfrontends ✗

---

### 9. **Route Access Control May Block Valid Microfrontend Routes** [WARNING]

**Problem:** The middleware's `roleRoutes` object may not include all valid microfrontend routes, causing access denied errors.

**Example:** `/sales/orders` is not explicitly listed in `roleRoutes`, but `/sales` is. The middleware checks:
```typescript
if (pathname.startsWith(route + '/')) return true
```

This should work, but if `/sales/orders` is accessed before `/sales` is checked, it might fail.

**File:** `packages/shell/middleware.ts:31-32` - Only `/sales` and `/sales/dashboard` are listed

---

## ℹ️ INFO ISSUES

### 10. **No Route Definition for /orders (Standalone)** [INFO]

**Problem:** The codebase references `/orders` as a standalone route, but it's handled as part of `/sales/orders`.

**Files:**
- `packages/shell/components/layout/AdminSidebar.tsx:70` - Checks for `/orders`
- `packages/sales-mfe/app/orders/page.tsx` - Exists in sales-mfe

**Impact:** Low - Routes are handled, but naming is inconsistent

---

### 11. **Module Federation Exposes Not Configured** [INFO]

**Problem:** Even if Module Federation were enabled, the microfrontends don't have proper `exposes` configuration for nested routes.

**Example:** HRMS MFE has commented-out exposes, but they only expose top-level components, not route handlers.

**File:** `packages/hrms-mfe/next.config.js:56-65` (commented out)

---

### 12. **Static Web App Config May Conflict** [INFO]

**Problem:** `public/staticwebapp.config.json` exists but may not be used if deploying to Azure App Service (not Static Web Apps).

**File:** `public/staticwebapp.config.json`

**Impact:** Low - File may be ignored if not using Static Web Apps

---

## 📋 Summary of Issues by Severity

### Critical (5 issues)
1. Missing catch-all routes for microfrontend paths
2. Module Federation not configured in shell
3. Hardcoded localhost:3000 in Azure web.config
4. No Next.js rewrites for microfrontend routes
5. Client-side redirects don't work for direct navigation

### Warning (4 issues)
6. Inconsistent environment variable naming
7. Extensive hardcoded localhost URLs
8. Middleware doesn't handle microfrontend route proxying
9. Route access control may block valid microfrontend routes

### Info (3 issues)
10. No route definition for /orders (standalone)
11. Module Federation exposes not configured
12. Static Web App config may conflict

---

## 🎯 Root Cause Analysis

The primary issue is an **architectural mismatch**:

1. **Intended Architecture:** Module Federation with server-side routing
2. **Actual Implementation:** Client-side redirects with no server-side routing support
3. **Result:** Routes like `/sales/orders` return 404 because:
   - No catch-all route exists in shell app
   - No Next.js rewrites to proxy to microfrontends
   - Client-side redirects only work after initial page load
   - Module Federation is disabled/not configured

---

## 🔧 Recommended Solutions (For Reference Only)

> **Note:** These are suggestions for when you're ready to fix. Do not implement automatically.

### Solution 1: Add Catch-All Routes
Create `packages/shell/app/sales/[...slug]/page.tsx` that proxies to sales microfrontend.

### Solution 2: Add Next.js Rewrites
Add rewrites in `next.config.js` to proxy microfrontend routes.

### Solution 3: Fix web.config
Use environment variables or relative paths instead of hardcoded localhost.

### Solution 4: Standardize Environment Variables
Choose one naming convention and update all files.

### Solution 5: Enable Module Federation (Optional)
If using Module Federation, properly configure it in all microfrontends and shell.

---

## 📁 Files Requiring Attention

### Critical Priority
- `packages/shell/app/sales/page.tsx` - Add catch-all route
- `packages/shell/next.config.js` - Add rewrites for microfrontends
- `packages/shell/public/web.config` - Fix hardcoded localhost
- `packages/shell/lib/mfe-loader.tsx` - Either enable Module Federation or remove it

### High Priority
- `packages/shell/components/layout/*.tsx` - Standardize env var names
- `packages/shell/middleware.ts` - Consider adding route proxying logic
- All microfrontend `next.config.js` files - Decide on Module Federation strategy

### Medium Priority
- Environment variable documentation
- Deployment configuration files
- Docker configuration files

---

**Report End**




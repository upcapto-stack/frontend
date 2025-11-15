# ✅ Localhost Redirect Loop Fix

## Problem
- Environment variables set to relative paths like `/hrms`, `/crm`, etc.
- Code was converting `/hrms` → `http://localhost:3000/hrms` 
- But HRMS runs on port 3002, not 3000!
- Result: Infinite redirect loop on loading page

## Root Cause
In `packages/shell/lib/microservice-urls.ts`, when a relative path was detected, it was always prepending `window.location.origin` (port 3000), even in localhost where each MFE runs on a different port.

## Fix Applied
Updated `microservice-urls.ts` to detect localhost and use correct ports:

```typescript
// Handle relative paths (starts with /)
if (trimmedUrl.startsWith('/')) {
  // In localhost, relative paths mean different ports, not same origin!
  if (typeof window !== 'undefined') {
    const currentOrigin = window.location.origin
    // Check if we're on localhost - if yes, use the correct port for the service
    if (currentOrigin.includes('localhost') || currentOrigin.includes('127.0.0.1')) {
      // In localhost, use the default port for this service
      const localhostUrl = `http://localhost:${defaultPort}`
      return localhostUrl
    }
    // In production, relative paths mean same origin with path
    const fullUrl = currentOrigin + trimmedUrl
    return fullUrl
  }
}
```

## How It Works Now

### Localhost (Development):
- `/hrms` → `http://localhost:3002` ✅
- `/crm` → `http://localhost:3001` ✅
- `/sales` → `http://localhost:3005` ✅
- etc.

### Production (Azure):
- `/hrms` → `https://your-app.azurewebsites.net/hrms` ✅
- `/crm` → `https://your-app.azurewebsites.net/crm` ✅
- etc.

## Testing
1. Restart shell server: `cd packages/shell && pnpm dev`
2. Test redirects:
   - Go to `http://localhost:3000/hr` → Should redirect to `http://localhost:3002`
   - Go to `http://localhost:3000/crm` → Should redirect to `http://localhost:3001`
   - Go to `http://localhost:3000/sales` → Should redirect to `http://localhost:3005`

## Environment Variables
For localhost, you can optionally create `.env.local` in `packages/shell/`:
```
NEXT_PUBLIC_CRM_URL=http://localhost:3001
NEXT_PUBLIC_HRMS_URL=http://localhost:3002
NEXT_PUBLIC_INVENTORY_URL=http://localhost:3003
NEXT_PUBLIC_FINANCIAL_URL=http://localhost:3004
NEXT_PUBLIC_SALES_URL=http://localhost:3005
NEXT_PUBLIC_ADMIN_URL=http://localhost:3006
```

But the fix works even without this - it will automatically use correct ports when relative paths are detected in localhost.


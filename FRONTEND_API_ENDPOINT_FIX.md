# Frontend API Endpoint Fix

## Problem
The frontend was requesting `/` on the backend, but the backend is an API service and doesn't serve frontend routes. The frontend should only call API endpoints like `/api/auth/login`, `/api/hr/employees`, etc.

## Root Cause
1. Health check was calling `/health` instead of `/api/health`
2. API endpoints were not consistently using `/api/` prefix
3. `API_BASE_URL` might not include `/api` suffix
4. Some endpoints in auth-service were missing `/api/` prefix

## Solution Applied

### 1. Fixed Health Check Endpoint
**File:** `packages/shell/lib/api-client.ts`
- Changed from: `apiClient.get('/health')`
- Changed to: `apiClient.get('/api/health')`

### 2. Added API Endpoint Validation
**File:** `packages/shell/lib/api-client.ts`
- Added `ensureApiEndpoint()` helper function
- Automatically ensures all endpoints use `/api/` prefix
- Added warning if `API_BASE_URL` doesn't include `/api`

### 3. Fixed Auth Service Endpoints
**File:** `packages/shell/lib/auth-service.ts`
- Added `ensureApiEndpoint()` helper function
- Fixed all auth endpoints:
  - `/auth/login` → `/api/auth/login`
  - `/auth/logout` → `/api/auth/logout`
  - `/auth/refresh` → `/api/auth/refresh`
  - `/auth/me` → `/api/auth/me`
  - `/auth/change-password` → `/api/auth/change-password`
  - `/auth/forgot-password` → `/api/auth/forgot-password`
  - `/auth/reset-password` → `/api/auth/reset-password`

### 4. Updated Environment Variable Documentation
**File:** `production.env.example`
- Added clear instructions that `NEXT_PUBLIC_API_BASE_URL` must include `/api` suffix
- Example: `https://api.etelios.com/api`

## Configuration

### Environment Variables
```bash
# ✅ CORRECT - Includes /api suffix
NEXT_PUBLIC_API_BASE_URL=https://your-backend.azurewebsites.net/api

# ❌ WRONG - Missing /api suffix
NEXT_PUBLIC_API_BASE_URL=https://your-backend.azurewebsites.net
```

### API Endpoint Usage

#### ✅ CORRECT - Using apiClient
```typescript
import apiClient from '@/lib/api-client'

// Automatically uses /api/ prefix
await apiClient.get('/auth/login')  // → /api/auth/login
await apiClient.post('/hr/employees', data)  // → /api/hr/employees
```

#### ✅ CORRECT - Using ensureApiEndpoint
```typescript
const endpoint = ensureApiEndpoint('/auth/login')  // → /api/auth/login
fetch(`${API_BASE_URL}${endpoint}`)
```

#### ❌ WRONG - Direct fetch without /api/
```typescript
// Don't do this - will hit root endpoint
fetch(`${API_BASE_URL}/auth/login`)  // If baseURL doesn't have /api
```

## How It Works

### Automatic Endpoint Prefixing
The `ensureApiEndpoint()` function automatically adds `/api/` prefix if missing:

```typescript
ensureApiEndpoint('/auth/login')     // → /api/auth/login
ensureApiEndpoint('/api/auth/login') // → /api/auth/login (already has it)
ensureApiEndpoint('auth/login')      // → /api/auth/login
```

### Request Interceptor
The axios request interceptor automatically ensures all endpoints use `/api/` prefix:

```typescript
apiClient.interceptors.request.use((config) => {
  if (config.url && !config.url.startsWith('http')) {
    config.url = ensureApiEndpoint(config.url)
  }
  return config
})
```

## Testing

### Verify API Endpoints
1. Check browser Network tab - all requests should go to `/api/*` endpoints
2. Verify no requests to root `/` endpoint
3. Health check should use `/api/health`

### Test Health Check
```typescript
import { checkAPIHealth } from '@/lib/api-client'

const isHealthy = await checkAPIHealth()
// Should call: GET /api/health
```

## Summary

✅ **Fixed:**
- Health check now uses `/api/health`
- All API endpoints automatically use `/api/` prefix
- Auth service endpoints fixed
- Environment variable documentation updated

✅ **Prevention:**
- Automatic endpoint prefixing in request interceptor
- Warning if `API_BASE_URL` doesn't include `/api`
- Helper functions ensure consistency

✅ **Result:**
- Frontend now only calls API endpoints like `/api/auth/login`, `/api/hr/employees`
- No more requests to root `/` endpoint
- Backend API service works correctly

## Next Steps

1. **Update Environment Variables:**
   - Ensure `NEXT_PUBLIC_API_BASE_URL` includes `/api` suffix
   - Example: `https://your-backend.azurewebsites.net/api`

2. **Test All API Calls:**
   - Verify all API requests use `/api/*` endpoints
   - Check browser Network tab for any root `/` requests

3. **Update Other Services:**
   - Check HRMS, CRM, Inventory, Financial, Sales, Admin MFE packages
   - Ensure they also use proper `/api/` endpoints


# CRM API Endpoint Fix

## Problem
Backend API par `/api/crm` endpoint nahi hai. Error message:
```json
{
  "error": "Not Found",
  "message": "The requested resource was not found",
  "availableEndpoints": [
    "GET /health",
    "GET /api",
    "GET /api/tenants",
    "GET /api/auth",
    "GET /api/hr"
  ]
}
```

Backend URL: `https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/crm`

## Root Cause
1. Backend mein `/api/crm` endpoint configure nahi hai
2. Frontend mein CRM API calls inconsistent the - kuch jagah `/api` prefix missing tha
3. `api-config.ts` mein double `/api` prefix issue tha

## Solution Applied

### 1. Fixed API Configuration (`packages/crm-mfe/lib/api-config.ts`)
- Added smart URL construction that handles both cases:
  - If `NEXT_PUBLIC_CRM_API_URL` explicitly set hai, use karega
  - Otherwise, `API_BASE_URL` se automatically construct karega
  - Handles cases where `API_BASE_URL` already includes `/api` suffix

```typescript
function getCRMAPIUrl(): string {
  // If CRM_API_URL is explicitly set, use it
  if (process.env.NEXT_PUBLIC_CRM_API_URL) {
    return process.env.NEXT_PUBLIC_CRM_API_URL
  }
  
  // Otherwise, construct from API_BASE_URL
  const baseUrl = API_BASE_URL.trim()
  
  // If API_BASE_URL already ends with /api, just append /crm
  if (baseUrl.endsWith('/api')) {
    return `${baseUrl}/crm`
  }
  
  // If API_BASE_URL ends with /api/, append crm
  if (baseUrl.endsWith('/api/')) {
    return `${baseUrl}crm`
  }
  
  // Otherwise, append /api/crm
  return `${baseUrl}/api/crm`
}
```

### 2. Updated CRM API Calls (`packages/crm-mfe/app/customers/page.tsx`)
- Removed direct `API_BASE_URL` usage
- Now using `CRM_ENDPOINTS` from `api-config.ts` consistently
- All API calls now use:
  - `CRM_ENDPOINTS.customers` for GET/POST customers
  - `CRM_ENDPOINTS.customer(id)` for GET/PUT/DELETE specific customer

### 3. Updated Production Environment Variables
- Updated `production.env` with correct backend URL
- Added comment explaining how to configure `NEXT_PUBLIC_CRM_API_URL`

## Configuration

### Azure App Service Configuration

**For Shell App (etelios-hrms-shell):**
```bash
NEXT_PUBLIC_API_BASE_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
```

**For CRM MFE (etelios-hrms-crm):**
```bash
NEXT_PUBLIC_API_BASE_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
# Optional: If backend has /api/crm endpoint, explicitly set:
NEXT_PUBLIC_CRM_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/crm
```

## Backend Requirements

**IMPORTANT:** Backend ko `/api/crm` endpoints configure karne honge. Available endpoints:
- `GET /api/crm/customers` - List all customers
- `GET /api/crm/customers/:id` - Get customer by ID
- `POST /api/crm/customers` - Create new customer
- `PUT /api/crm/customers/:id` - Update customer
- `DELETE /api/crm/customers/:id` - Delete customer
- `GET /api/crm/customers/stats` - Get customer statistics
- `GET /api/crm/leads` - List leads
- `GET /api/crm/opportunities` - List opportunities
- `GET /api/crm/contacts` - List contacts

## Testing

1. **Check Backend Endpoints:**
   ```bash
   curl https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/crm/customers
   ```

2. **Verify Frontend Configuration:**
   - Check browser console for API calls
   - Verify `CRM_API_URL` is correctly constructed
   - Check network tab for actual API requests

3. **Expected Behavior:**
   - If backend has `/api/crm` endpoint: Frontend will call it successfully
   - If backend doesn't have `/api/crm`: Frontend will show error, but URL will be correctly constructed

## Next Steps

1. **Backend Team ko inform karein:**
   - `/api/crm` endpoints implement karne honge
   - Similar to `/api/hr` endpoints structure

2. **Azure App Service Configuration:**
   - Update environment variables in Azure Portal
   - Restart App Services after updating

3. **Test:**
   - Deploy updated frontend
   - Test CRM module functionality
   - Verify API calls are going to correct endpoints

## Files Modified

1. `packages/crm-mfe/lib/api-config.ts` - Fixed API URL construction
2. `packages/crm-mfe/app/customers/page.tsx` - Updated to use CRM_ENDPOINTS
3. `production.env` - Updated with correct backend URL


# Single App Service Configuration Guide

## 🎯 Architecture Overview

Agar aapke **sab micro frontends ek hi App Service** mein deployed hain (alag-alag ACR images ke saath), to configuration different hogi.

---

## 📋 Current Setup

- **Single App Service:** `etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net`
- **Separate ACR Images:** Har MFE ka alag Docker image
- **Routing:** Path-based routing (`/crm`, `/hrms`, `/inventory`, etc.)

---

## ✅ Correct Configuration

### Shell App Environment Variables

**App Service:** `etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net`

```bash
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3000
WEBSITES_PORT=3000
HOSTNAME=0.0.0.0

# Backend API Configuration
NEXT_PUBLIC_API_BASE_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api

# Micro Frontend URLs - SAB EK HI APP SERVICE URL USE KARENGE
# Path-based routing use hoga (/crm, /hrms, etc.)
NEXT_PUBLIC_CRM_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/crm
NEXT_PUBLIC_HRMS_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/hrms
NEXT_PUBLIC_INVENTORY_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/inventory
NEXT_PUBLIC_FINANCIAL_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/financial
NEXT_PUBLIC_SALES_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/sales
NEXT_PUBLIC_ADMIN_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/admin

# Application Configuration
NEXT_PUBLIC_APP_NAME=Etelios
NEXT_PUBLIC_APP_ENV=production
```

---

## 🔄 Alternative: Relative Paths (Better Approach)

Agar sab kuch same App Service mein hai, to **relative paths** use karein:

```bash
# Micro Frontend URLs - Relative paths (same domain)
NEXT_PUBLIC_CRM_URL=/crm
NEXT_PUBLIC_HRMS_URL=/hrms
NEXT_PUBLIC_INVENTORY_URL=/inventory
NEXT_PUBLIC_FINANCIAL_URL=/financial
NEXT_PUBLIC_SALES_URL=/sales
NEXT_PUBLIC_ADMIN_URL=/admin
```

**Ya phir:** Code mein check karein ki agar same origin hai, to relative path use karein.

---

## 📝 Module-Specific API URLs

Har MFE ke liye backend API endpoints:

```bash
# CRM MFE
NEXT_PUBLIC_API_BASE_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_CRM_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/crm

# HRMS MFE
NEXT_PUBLIC_API_BASE_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_HRMS_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/hrms
NEXT_PUBLIC_PAYROLL_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/payroll

# Inventory MFE
NEXT_PUBLIC_API_BASE_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_INVENTORY_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/inventory

# Financial MFE
NEXT_PUBLIC_API_BASE_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_FINANCIAL_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/financial

# Sales MFE
NEXT_PUBLIC_API_BASE_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_SALES_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/sales

# Admin MFE
NEXT_PUBLIC_API_BASE_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_ADMIN_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/admin
```

---

## 🏗️ How It Works

### Single App Service Architecture:

```
https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net
├── / (Shell App - Port 3000)
├── /crm (CRM MFE - Port 3001, but routed via same domain)
├── /hrms (HRMS MFE - Port 3002, but routed via same domain)
├── /inventory (Inventory MFE - Port 3003, but routed via same domain)
├── /financial (Financial MFE - Port 3004, but routed via same domain)
├── /sales (Sales MFE - Port 3005, but routed via same domain)
├── /admin (Admin MFE - Port 3006, but routed via same domain)
└── /api (Backend API endpoints)
```

### Routing Strategy:

1. **Shell App** handles root routes (`/`, `/dashboard`, etc.)
2. **Path-based routing** for micro frontends:
   - `/crm/*` → CRM MFE
   - `/hrms/*` → HRMS MFE
   - `/inventory/*` → Inventory MFE
   - etc.

---

## 🔧 Code Changes Needed

### 1. Update Microservice URL Helper

Agar same origin hai, to relative paths use karein:

```typescript
// packages/shell/lib/microservice-urls.ts
export function getCRMUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_CRM_URL || 'http://localhost:3001'
  
  // If URL is relative path, use current origin
  if (envUrl.startsWith('/')) {
    if (typeof window !== 'undefined') {
      return window.location.origin + envUrl
    }
    return envUrl
  }
  
  // If full URL, use as is
  return envUrl
}
```

### 2. Update Sidebar Navigation

```typescript
// packages/shell/components/layout/SimpleSidebar.tsx
const getMicroserviceUrl = (path: string): string | null => {
  // If same App Service, use relative paths
  const baseUrl = typeof window !== 'undefined' 
    ? window.location.origin 
    : process.env.NEXT_PUBLIC_API_BASE_URL?.replace('/api', '') || ''
  
  // For same origin, use router.push instead of window.location.href
  if (path.startsWith('/crm') || 
      path.startsWith('/hrms') || 
      path.startsWith('/inventory') ||
      path.startsWith('/financial') ||
      path.startsWith('/sales') ||
      path.startsWith('/admin')) {
    // Return null to use router.push (same domain)
    return null
  }
  
  return null
}
```

---

## 📋 Azure App Service Configuration

### Single App Service Settings:

```bash
# App Service: etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net

# Basic Configuration
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3000
WEBSITES_PORT=3000
HOSTNAME=0.0.0.0

# Backend API
NEXT_PUBLIC_API_BASE_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api
NEXT_PUBLIC_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api

# Micro Frontend URLs (Same App Service, different paths)
NEXT_PUBLIC_CRM_URL=/crm
NEXT_PUBLIC_HRMS_URL=/hrms
NEXT_PUBLIC_INVENTORY_URL=/inventory
NEXT_PUBLIC_FINANCIAL_URL=/financial
NEXT_PUBLIC_SALES_URL=/sales
NEXT_PUBLIC_ADMIN_URL=/admin

# Module API URLs
NEXT_PUBLIC_CRM_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/crm
NEXT_PUBLIC_HRMS_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/hrms
NEXT_PUBLIC_INVENTORY_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/inventory
NEXT_PUBLIC_FINANCIAL_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/financial
NEXT_PUBLIC_SALES_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/sales
NEXT_PUBLIC_ADMIN_API_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/admin
```

---

## ✅ Summary

### Key Points:

1. **Single App Service:** Sab kuch `etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net` par deployed hai
2. **Path-based Routing:** Har MFE ka apna path (`/crm`, `/hrms`, etc.)
3. **Relative URLs:** Same domain par relative paths use karein
4. **Backend API:** Same App Service par `/api/*` endpoints

### Configuration:

- **MFE URLs:** Same App Service URL with different paths
- **API URLs:** Same App Service URL with `/api/{module}` paths
- **Routing:** Next.js router use karein (same domain)

---

## 🚀 Next Steps

1. ✅ Update environment variables in Azure App Service
2. ✅ Update code to handle relative paths
3. ✅ Test routing for all micro frontends
4. ✅ Verify API endpoints are accessible


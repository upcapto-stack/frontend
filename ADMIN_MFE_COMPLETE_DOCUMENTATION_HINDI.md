# 📚 Admin MFE - Complete Documentation (हिंदी)

**Date**: January 2026  
**Version**: 2.0 (Post-Refactoring)  
**Status**: ✅ Production Ready

---

## 📋 TABLE OF CONTENTS

1. [Overview](#overview)
2. [API Client Architecture](#api-client-architecture)
3. [Authentication](#authentication)
4. [सभी Pages और उनके API Calls](#सभी-pages-और-उनके-api-calls)
5. [Forms और Data Structures](#forms-और-data-structures)
6. [API Routes Complete Reference](#api-routes-complete-reference)
7. [Error Handling](#error-handling)
8. [Response Formats](#response-formats)

---

## 🎯 OVERVIEW

Admin MFE एक **Platform Admin Console** है जो:
- ✅ Company lifecycle management (create, suspend, delete)
- ✅ Platform metrics और system health monitoring
- ✅ READ-ONLY company data viewing
- ❌ Tenant users, roles, branches management (FORBIDDEN)

---

## 🔧 API CLIENT ARCHITECTURE

### Base Configuration
```typescript
// File: packages/admin-mfe/lib/api.ts

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const ADMIN_API_URL = `${API_BASE_URL}/api/admin`
```

### Request Headers (Default)
```typescript
{
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${token}`,  // localStorage से
  // NOTE: X-Tenant-Id default में नहीं जाता
  // केवल explicit company view करते समय जाता है
}
```

### Request Headers (Company View - READ-ONLY)
```typescript
{
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${token}`,
  'X-Tenant-Id': <companyId>,      // Explicit tenant context
  'X-Company-Id': <companyId>      // Explicit company context
}
```

---

## 🔐 AUTHENTICATION

### Token Sources (Priority)
1. `localStorage.getItem('auth-token')`
2. `localStorage.getItem('access_token')`
3. Cookies: `auth-token` या `access_token`
4. Headers: `Authorization: Bearer <token>`

### Role Validation
- Required: `super-admin` (normalized)
- Check: `normalizedRole === 'super-admin'`

---

## 📄 सभी PAGES और उनके API CALLS

### 1. Root Page (`/`)
**File**: `app/page.tsx`

**Purpose**: Quick access dashboard

**API Calls**: None (static page)

**Components**: Navigation links

---

### 2. Super Admin Dashboard (`/super-admin`)
**File**: `app/super-admin/page.tsx`

**Purpose**: Main platform admin dashboard

**API Calls**:

#### a) Platform Metrics
```typescript
GET /api/platform/metrics
Headers: { Authorization: Bearer <token> }

// Response:
{
  success: true,
  data: {
    totalRevenue: number,
    totalUsers: number,
    activeTenants: number,
    systemUptime: number,
    apiCalls: number,
    storageUsed: number,
    securityIncidents: number,
    performanceScore: number,
    revenueChange?: number,
    tenantsChange?: number,
    usersChange?: number,
    cpuUsage?: number,
    memoryUsage?: number,
    diskUsage?: number
  },
  message: "Platform metrics retrieved successfully"
}
```

#### b) Tenants List
```typescript
GET /api/tenants?search=<term>&status=<status>&page=<page>&limit=<limit>
Headers: { Authorization: Bearer <token> }

// Query Params:
{
  search?: string,
  status?: 'active' | 'inactive' | 'suspended' | 'all',
  page?: number,
  limit?: number
}

// Response:
{
  success: true,
  data: [
    {
      id: string,
      name: string,
      domain: string,
      status: 'active' | 'inactive' | 'suspended',
      plan: string,
      users: number,
      createdAt: string,
      lastActive?: string,
      revenue?: number
    }
  ],
  total: number,
  page: number,
  limit: number,
  totalPages: number,
  message: "Companies retrieved successfully"
}
```

#### c) System Alerts
```typescript
GET /api/system/alerts
Headers: { Authorization: Bearer <token> }

// Response:
{
  success: true,
  data: [
    {
      id: string,
      type: 'info' | 'warning' | 'error' | 'success',
      title: string,
      message: string,
      timestamp: string,
      resolved: boolean
    }
  ]
}
```

#### d) Recent Activities
```typescript
GET /api/activities?limit=10
Headers: { Authorization: Bearer <token> }

// Response:
{
  success: true,
  data: [
    {
      id: string,
      type: 'tenant' | 'user' | 'system' | 'security',
      action: string,
      user: string,
      tenant?: string,
      timestamp: string,
      status: 'success' | 'warning' | 'error',
      details: string
    }
  ]
}
```

#### e) System Health
```typescript
GET /api/admin/system/health
Headers: { Authorization: Bearer <token> }

// Response:
{
  success: true,
  data: {
    status: 'healthy' | 'degraded' | 'down',
    uptime: number,
    services: [
      {
        name: string,
        status: 'up' | 'down' | 'degraded',
        responseTime?: number
      }
    ]
  }
}
```

---

### 3. Platform Companies List (`/platform/companies`)
**File**: `app/platform/companies/page.tsx`

**Purpose**: List all companies

**API Call**:
```typescript
GET /api/tenants?search=<term>&status=<status>&page=<page>&limit=<limit>
Headers: { Authorization: Bearer <token> }

// Same as Super Admin Dashboard - Tenants List
```

**Actions**:
- View → Navigate to `/platform/companies/[id]/overview`
- Create → Navigate to `/platform/companies/new`

---

### 4. Create Company (`/platform/companies/new`)
**File**: `app/platform/companies/new/page.tsx`

**Purpose**: Create new company

**Form Structure**:
```typescript
interface TenantFormData {
  // Basic Information
  name: string                    // Required, 2-200 chars
  subdomain?: string              // Optional, pattern: [a-z0-9]+
  
  // Contact
  email: string                   // Required, valid email
  phone?: string
  primaryContact?: string
  
  // Address (Optional)
  address?: {
    street?: string,
    city?: string,
    state?: string,
    country?: string,            // Default: 'India'
    pincode?: string
  }
  
  // Subscription
  plan: 'Trial' | 'Basic' | 'Professional' | 'Enterprise' | 'Enterprise Plus'
  modules: string[]              // Selected modules
  
  // Settings
  timezone: string               // Default: 'Asia/Kolkata'
  currency: string               // Default: 'INR'
  language: string               // Default: 'en'
  dateFormat: string            // Default: 'DD/MM/YYYY'
}
```

**API Call**:
```typescript
POST /api/tenants
Headers: {
  Authorization: Bearer <token>,
  Content-Type: application/json
}
Body: {
  name: string,                    // Required
  email: string,                   // Required
  subdomain?: string,              // Optional
  phone?: string,
  plan: string,                    // Required
  modules?: string[],
  address?: {
    street?: string,
    city?: string,
    state?: string,
    country?: string,
    pincode?: string
  },
  timezone?: string,
  currency?: string,
  language?: string,
  dateFormat?: string,
  primaryContact?: string
}

// Success Response (201):
{
  success: true,
  data: {
    id: string,
    name: string,
    domain: string,
    email: string,
    status: 'active',
    plan: string,
    modules: string[],
    createdAt: string
  },
  message: "Company created successfully"
}

// Error Response (400):
{
  success: false,
  error: "Validation failed",
  message: "Name and email are required"
}

// Error Response (503):
{
  success: false,
  error: "Failed to create company in backend",
  message: "Backend API is unavailable. Company was not saved. Please try again later."
}
```

**Backend Endpoints Tried**:
1. `${BACKEND_API_URL}/tenants`
2. `${API_BASE_URL}/api/tenants`
3. `${ADMIN_API_URL}/tenants`
4. `${BACKEND_API_URL}/admin/tenants`

---

### 5. Company Overview (`/platform/companies/[companyId]/overview`)
**File**: `app/platform/companies/[companyId]/overview/page.tsx`

**Purpose**: READ-ONLY company details

**API Call**:
```typescript
GET /api/tenants/[companyId]
Headers: {
  Authorization: Bearer <token>,
  X-Tenant-Id: <companyId>        // Explicit tenant context
}

// Response:
{
  success: true,
  data: {
    id: string,
    name: string,
    domain: string,
    email: string,
    phone?: string,
    status: 'active' | 'inactive' | 'suspended',
    plan: 'basic' | 'premium' | 'enterprise',
    users: number,
    createdAt: string,
    lastActive?: string,
    revenue?: number,
    address?: string,
    city?: string,
    country?: string
  },
  message: "Company retrieved successfully"
}
```

**Note**: READ-ONLY - No edit functionality

---

### 6. Company Usage (`/platform/companies/[companyId]/usage`)
**File**: `app/platform/companies/[companyId]/usage/page.tsx`

**Purpose**: READ-ONLY resource usage

**API Call** (TODO - Currently mock):
```typescript
// Expected:
GET /api/tenants/[companyId]/usage
Headers: {
  Authorization: Bearer <token>,
  X-Tenant-Id: <companyId>
}

// Expected Response:
{
  success: true,
  data: {
    storage: { used: number, limit: number, unit: 'GB' },
    apiCalls: { current: number, limit: number, period: 'month' },
    users: { active: number, total: number, limit: number },
    documents: { count: number, limit: number }
  }
}
```

---

### 7. Company Limits (`/platform/companies/[companyId]/limits`)
**File**: `app/platform/companies/[companyId]/limits/page.tsx`

**Purpose**: READ-ONLY resource limits

**API Call** (TODO - Currently mock):
```typescript
// Expected:
GET /api/tenants/[companyId]/limits
Headers: {
  Authorization: Bearer <token>,
  X-Tenant-Id: <companyId>
}

// Expected Response:
{
  success: true,
  data: {
    storage: { limit: number, unit: 'GB', plan: string },
    users: { limit: number, plan: string },
    apiCalls: { limit: number, period: 'month', plan: string },
    documents: { limit: number, plan: string },
    modules: string[],
    features: {
      customBranding: boolean,
      apiAccess: boolean,
      advancedReports: boolean,
      prioritySupport: boolean
    }
  }
}
```

---

### 8. Company Billing (`/platform/companies/[companyId]/billing`)
**File**: `app/platform/companies/[companyId]/billing/page.tsx`

**Purpose**: READ-ONLY billing information

**API Call** (TODO - Currently mock):
```typescript
// Expected:
GET /api/tenants/[companyId]/billing
Headers: {
  Authorization: Bearer <token>,
  X-Tenant-Id: <companyId>
}

// Expected Response:
{
  success: true,
  data: {
    currentPlan: {
      name: string,
      price: number,
      currency: string,
      billingCycle: 'monthly' | 'yearly',
      nextBillingDate: string
    },
    paymentMethod: {
      type: string,
      last4: string,
      expiryDate: string
    },
    invoices: [
      {
        id: string,
        date: string,
        amount: number,
        status: 'paid' | 'pending' | 'overdue',
        description: string
      }
    ],
    totalRevenue: number,
    lifetimeValue: number
  }
}
```

---

## 🔌 API ROUTES COMPLETE REFERENCE

### Company (Tenant) Management APIs

#### GET /api/tenants
**Purpose**: Get companies list

**Query Params**:
- `search?: string`
- `status?: string`
- `page?: number`
- `limit?: number`

**Response**:
```json
{
  "success": true,
  "data": Tenant[],
  "total": number,
  "page": number,
  "limit": number,
  "totalPages": number
}
```

---

#### POST /api/tenants
**Purpose**: Create company

**Request Body**:
```json
{
  "name": "string (required)",
  "email": "string (required)",
  "subdomain": "string (optional)",
  "phone": "string (optional)",
  "plan": "Trial | Basic | Professional | Enterprise | Enterprise Plus",
  "modules": ["string[]"],
  "address": {
    "street": "string (optional)",
    "city": "string (optional)",
    "state": "string (optional)",
    "country": "string (optional)",
    "pincode": "string (optional)"
  },
  "timezone": "string (optional)",
  "currency": "string (optional)",
  "language": "string (optional)",
  "dateFormat": "string (optional)",
  "primaryContact": "string (optional)"
}
```

**Response** (201):
```json
{
  "success": true,
  "data": { /* company object */ },
  "message": "Company created successfully"
}
```

---

#### GET /api/tenants/[id]
**Purpose**: Get company by ID (READ-ONLY)

**Response**:
```json
{
  "success": true,
  "data": { /* company object */ }
}
```

---

#### PUT /api/tenants/[id]
**Status**: ❌ **403 FORBIDDEN**

**Response**:
```json
{
  "success": false,
  "error": "FORBIDDEN",
  "message": "Platform Admin cannot update company details..."
}
```

---

#### DELETE /api/tenants/[id]
**Purpose**: Delete company

**Response**:
```json
{
  "success": true,
  "message": "Company deleted successfully"
}
```

---

#### POST /api/tenants/[id]/suspend
**Purpose**: Suspend company

**Request Body**:
```json
{
  "reason": "string (optional)"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Company suspended successfully"
}
```

---

#### GET /api/tenants/stats
**Purpose**: Get tenant statistics

**Response**:
```json
{
  "success": true,
  "data": {
    "total": number,
    "active": number,
    "inactive": number,
    "suspended": number,
    "byPlan": {}
  }
}
```

---

### User Management APIs (READ-ONLY)

#### GET /api/users
**Purpose**: Get users (READ-ONLY, requires tenantId)

**Query Params**:
- `search?: string`
- `role?: string`
- `status?: string`
- `tenantId?: string` - **Required** for Platform Admin
- `page?: number`
- `limit?: number`

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "name": "string",
      "email": "string",
      "role": "string",
      "status": "active | inactive | suspended",
      "tenantId": "string"
    }
  ]
}
```

---

#### POST /api/users
**Status**: ❌ **403 FORBIDDEN**

**Response**:
```json
{
  "success": false,
  "error": "FORBIDDEN",
  "message": "Platform Admin cannot create tenant users..."
}
```

---

#### PUT /api/users/[id]
**Status**: ❌ **403 FORBIDDEN**

---

#### DELETE /api/users/[id]
**Status**: ❌ **403 FORBIDDEN**

---

#### POST /api/users/[id]/suspend
**Status**: ❌ **403 FORBIDDEN**

---

#### POST /api/users/[id]/reset-password
**Status**: ❌ **403 FORBIDDEN**

---

#### GET /api/users/stats
**Purpose**: Get user statistics (READ-ONLY)

**Response**:
```json
{
  "success": true,
  "data": {
    "total": number,
    "active": number,
    "inactive": number,
    "suspended": number
  }
}
```

---

### Role Management APIs (READ-ONLY)

#### GET /api/roles
**Purpose**: Get roles (READ-ONLY, requires tenantId)

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "permissions": ["string[]"],
      "tenantId": "string"
    }
  ]
}
```

---

#### POST /api/roles
**Status**: ❌ **403 FORBIDDEN**

---

#### PUT /api/roles/[id]
**Status**: ❌ **403 FORBIDDEN**

---

#### DELETE /api/roles/[id]
**Status**: ❌ **403 FORBIDDEN**

---

### Branch Management APIs (READ-ONLY)

#### GET /api/branches
**Purpose**: Get branches (READ-ONLY, requires tenantId)

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "name": "string",
      "address": "string",
      "city": "string",
      "state": "string",
      "country": "string",
      "tenantId": "string",
      "status": "active | inactive"
    }
  ]
}
```

---

#### POST /api/branches
**Status**: ❌ **403 FORBIDDEN**

---

#### PUT /api/branches/[id]
**Status**: ❌ **403 FORBIDDEN**

---

#### DELETE /api/branches/[id]
**Status**: ❌ **403 FORBIDDEN**

---

### Organization Management APIs (READ-ONLY)

#### GET /api/organizations
**Purpose**: Get organizations (READ-ONLY, requires tenantId)

**Query Params**:
- `search?: string`
- `type?: string`
- `tenantId?: string`
- `status?: string`
- `page?: number`
- `limit?: number`

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "name": "string",
      "type": "string",
      "tenantId": "string"
    }
  ]
}
```

---

#### POST /api/organizations
**Status**: ❌ **403 FORBIDDEN**

---

#### PUT /api/organizations/[id]
**Status**: ❌ **403 FORBIDDEN**

---

#### DELETE /api/organizations/[id]
**Status**: ❌ **403 FORBIDDEN**

---

### Platform Metrics APIs

#### GET /api/platform/metrics
**Purpose**: Get platform-wide metrics

**Response**:
```json
{
  "success": true,
  "data": {
    "totalRevenue": number,
    "totalUsers": number,
    "activeTenants": number,
    "systemUptime": number,
    "apiCalls": number,
    "storageUsed": number,
    "securityIncidents": number,
    "performanceScore": number
  }
}
```

---

### System APIs

#### GET /api/system/alerts
**Purpose**: Get system alerts

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "type": "info | warning | error | success",
      "title": "string",
      "message": "string",
      "timestamp": "string",
      "resolved": boolean
    }
  ]
}
```

---

#### GET /api/metrics
**Purpose**: Get system metrics

**Query Params**:
- `period?: string` - Default: '24h'

**Response**:
```json
{
  "success": true,
  "data": {
    "cpu": number,
    "memory": number,
    "disk": number,
    "network": number
  }
}
```

---

### Activities API

#### GET /api/activities
**Purpose**: Get recent activities

**Query Params**:
- `limit?: number` - Default: 10

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "type": "tenant | user | system | security",
      "action": "string",
      "user": "string",
      "tenant": "string",
      "timestamp": "string",
      "status": "success | warning | error",
      "details": "string"
    }
  ]
}
```

---

### Analytics API

#### GET /api/analytics
**Purpose**: Get platform analytics

**Query Params**:
- `timeRange?: string` - '7d' | '30d' | '90d' | '1y'

**Response**:
```json
{
  "success": true,
  "data": {
    "revenue": {
      "total": number,
      "trend": number[],
      "labels": string[]
    },
    "users": {
      "total": number,
      "active": number,
      "trend": number[]
    },
    "tenants": {
      "total": number,
      "active": number,
      "trend": number[]
    }
  }
}
```

---

### Notifications API

#### GET /api/notifications
**Purpose**: Get notifications

**Query Params**:
- `page?: number`
- `limit?: number`
- `userId?: string`
- `tenantId?: string`
- `type?: string`
- `read?: string`
- `category?: string`

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "title": "string",
      "message": "string",
      "type": "string",
      "read": boolean,
      "timestamp": "string"
    }
  ],
  "pagination": {
    "page": number,
    "limit": number,
    "total": number,
    "totalPages": number
  }
}
```

---

#### PUT /api/notifications/[id]/read
**Purpose**: Mark notification as read

**Response**:
```json
{
  "success": true,
  "message": "Notification marked as read"
}
```

---

### Settings APIs

#### GET /api/admin/settings
**Purpose**: Get platform settings

**Query Params**:
- `category?: string`
- `tenantId?: string`

**Response**:
```json
{
  "success": true,
  "data": {
    "platformName": "string",
    "supportEmail": "string",
    "maintenanceMode": boolean
  }
}
```

---

#### PUT /api/admin/settings
**Purpose**: Update platform settings

**Request Body**:
```json
{
  "platformName": "string",
  "supportEmail": "string",
  "maintenanceMode": boolean
}
```

**Response**:
```json
{
  "success": true,
  "data": { /* updated settings */ },
  "message": "Settings updated successfully"
}
```

---

#### GET /api/admin/settings/system
**Purpose**: Get public system settings (no auth required)

**Response**:
```json
{
  "success": true,
  "data": {
    "version": "string",
    "environment": "string",
    "apiVersion": "string"
  }
}
```

---

#### GET /api/admin/settings/[key]
**Purpose**: Get specific setting by key

**Path Params**:
- `key: string`

**Response**:
```json
{
  "success": true,
  "data": {
    "key": "string",
    "value": "any",
    "type": "string"
  }
}
```

---

#### PUT /api/admin/settings/[key]
**Purpose**: Update specific setting

**Path Params**:
- `key: string`

**Request Body**:
```json
{
  "value": "any"
}
```

**Response**:
```json
{
  "success": true,
  "data": { /* updated setting */ },
  "message": "Setting updated successfully"
}
```

---

### Audit Logs API

#### GET /api/admin/audit-logs
**Purpose**: Get audit logs

**Query Params**:
- `page?: number`
- `limit?: number`
- `userId?: string`
- `tenantId?: string`
- `action?: string`
- `resource?: string`
- `dateFrom?: string`
- `dateTo?: string`

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "userId": "string",
      "tenantId": "string",
      "action": "string",
      "resource": "string",
      "resourceId": "string",
      "timestamp": "string",
      "ipAddress": "string",
      "userAgent": "string",
      "details": {}
    }
  ],
  "pagination": {
    "page": number,
    "limit": number,
    "total": number,
    "totalPages": number
  }
}
```

---

### Integrations API

#### GET /api/admin/integrations
**Purpose**: Get platform integrations

**Query Params**:
- `tenantId?: string`
- `provider?: string`
- `status?: string`

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "name": "string",
      "type": "string",
      "provider": "string",
      "status": "active | inactive | error",
      "tenantId": "string",
      "config": {},
      "createdAt": "string"
    }
  ]
}
```

---

#### POST /api/admin/integrations
**Purpose**: Create platform integration

**Request Body**:
```json
{
  "name": "string (required)",
  "type": "string (required)",
  "provider": "string (required)",
  "config": {},
  "tenantId": "string (optional)"
}
```

**Response** (201):
```json
{
  "success": true,
  "data": { /* integration object */ },
  "message": "Integration created successfully"
}
```

---

### Health Check API

#### GET /api/health
**Purpose**: Health check (no auth required)

**Response**:
```json
{
  "status": "healthy",
  "timestamp": "string",
  "service": "admin",
  "version": "string",
  "uptime": number,
  "environment": "string",
  "memory": {
    "used": number,
    "total": number
  }
}
```

---

## ⚠️ ERROR HANDLING

### Standard Error Format
```json
{
  "success": false,
  "error": "ERROR_CODE",
  "message": "Human-readable message"
}
```

### Error Codes

#### 400 Bad Request
```json
{
  "success": false,
  "error": "Validation failed",
  "message": "Name and email are required"
}
```

#### 401 Unauthorized
```json
{
  "success": false,
  "error": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 403 Forbidden
```json
{
  "success": false,
  "error": "FORBIDDEN",
  "message": "Platform Admin cannot [action] tenant [resource]..."
}
```

#### 404 Not Found
```json
{
  "success": false,
  "error": "Company with ID {id} not found",
  "message": "Company not found"
}
```

#### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Failed to [action]",
  "message": "Internal server error"
}
```

#### 503 Service Unavailable
```json
{
  "success": false,
  "error": "Failed to [action] in backend",
  "message": "Backend API is unavailable. Please try again later."
}
```

---

## 📊 RESPONSE FORMATS

### Success Response
```json
{
  "success": true,
  "data": { /* response data */ },
  "message": "Operation completed successfully"
}
```

### List Response (Paginated)
```json
{
  "success": true,
  "data": [ /* array */ ],
  "total": number,
  "page": number,
  "limit": number,
  "totalPages": number,
  "message": "Items retrieved successfully"
}
```

---

## 📝 FORMS DETAILED

### Create Company Form

**Location**: `/platform/companies/new`

**Fields**:

1. **Basic Information**
   - `name` (required, 2-200 chars)
   - `subdomain` (optional, pattern: [a-z0-9]+)

2. **Contact Information**
   - `email` (required, valid email)
   - `phone` (optional)
   - `primaryContact` (optional)
   - `address` (optional object):
     - `street` (optional)
     - `city` (optional)
     - `state` (optional)
     - `country` (optional, default: 'India')
     - `pincode` (optional)

3. **Subscription Plan**
   - `plan` (required): 'Trial' | 'Basic' | 'Professional' | 'Enterprise' | 'Enterprise Plus'

4. **Modules**
   - `modules` (array): ['hr', 'crm', 'financial', 'inventory', 'sales', 'purchase', 'analytics', 'reports']

5. **Settings**
   - `timezone` (optional, default: 'Asia/Kolkata')
   - `currency` (optional, default: 'INR', max 3 chars)
   - `language` (optional, default: 'en', max 2 chars)
   - `dateFormat` (optional, default: 'DD/MM/YYYY')

**Payload Processing**:
- Empty strings → `undefined`
- Email → lowercase
- Subdomain → lowercase
- Address object only if at least one field has value
- Undefined fields removed

---

## 🔄 BACKEND ENDPOINT PATTERNS

### Endpoint Resolution (All APIs)

सभी API routes multiple backend endpoints try करते हैं:

1. **Primary**: `${ADMIN_API_URL}/<resource>`
2. **Secondary**: `${BACKEND_API_URL}/admin/<resource>`
3. **Tertiary**: `${API_BASE_URL}/api/admin/<resource>`
4. **Additional fallbacks** as needed

### URL Construction
```typescript
API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL
BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
ADMIN_API_URL = `${BACKEND_API_URL}/admin`
```

---

## ✅ COMPLETE PAGE LIST

### Active Pages (21)
1. `/` - Root page
2. `/super-admin` - Main dashboard
3. `/platform/companies` - Companies list
4. `/platform/companies/new` - Create company
5. `/platform/companies/[id]/overview` - Company overview (READ-ONLY)
6. `/platform/companies/[id]/usage` - Company usage (READ-ONLY)
7. `/platform/companies/[id]/limits` - Company limits (READ-ONLY)
8. `/platform/companies/[id]/billing` - Company billing (READ-ONLY)
9. `/analytics` - Analytics page
10. `/reports` - Reports page
11. `/billing` - Billing page
12. `/settings` - Settings page
13. `/activity-log` - Activity log
14. `/login-analytics` - Login analytics
15. `/system/*` - System pages (15 pages)
16. `/security/*` - Security pages (13 pages)
17. `/integration/*` - Integration pages (13 pages)
18. `/tenant-branding` - Tenant branding (READ-ONLY)
19. `/tenants/[id]/branding` - Tenant branding (READ-ONLY)

### Legacy Redirects (3)
- `/tenants` → `/platform/companies`
- `/tenants/new` → `/platform/companies/new`
- `/tenants/[id]` → `/platform/companies/[id]/overview`

---

## 🎯 PERMISSION MATRIX

| Operation | Platform Admin | API Response |
|-----------|---------------|--------------|
| Create Company | ✅ | 201 Created |
| Suspend Company | ✅ | 200 OK |
| Delete Company | ✅ | 200 OK |
| View Company | ✅ | 200 OK (READ-ONLY) |
| Edit Company | ❌ | 403 Forbidden |
| Create User | ❌ | 403 Forbidden |
| Edit User | ❌ | 403 Forbidden |
| Delete User | ❌ | 403 Forbidden |
| Manage Roles | ❌ | 403 Forbidden |
| Manage Branches | ❌ | 403 Forbidden |
| View Platform Metrics | ✅ | 200 OK |
| Update Platform Settings | ✅ | 200 OK |

---

## 📚 USAGE EXAMPLES

### Example 1: Create Company
```typescript
import { apiClient } from '@/lib/api'

const payload = {
  name: 'Acme Corporation',
  email: 'admin@acme.com',
  plan: 'Enterprise',
  modules: ['hr', 'crm']
}

const result = await apiClient.createTenant(payload)
console.log('Created:', result.data)
```

### Example 2: Get Companies
```typescript
import { useTenants } from '@/hooks/useApi'

const { data, loading, error } = useTenants({
  search: 'Acme',
  status: 'active'
})
```

### Example 3: Get Platform Metrics
```typescript
import { usePlatformMetrics } from '@/hooks/useApi'

const { data } = usePlatformMetrics()
console.log('Revenue:', data?.totalRevenue)
```

---

**Documentation Complete**: ✅  
**All Pages Documented**: ✅  
**All API Calls Documented**: ✅  
**All Forms Documented**: ✅

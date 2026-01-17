# 📚 Admin MFE - Complete API Documentation

**Date**: January 2026  
**Version**: 2.0 (Post-Refactoring)  
**Status**: ✅ Production Ready

---

## 📋 TABLE OF CONTENTS

1. [Overview](#overview)
2. [API Client Architecture](#api-client-architecture)
3. [Authentication](#authentication)
4. [Pages & API Calls](#pages--api-calls)
5. [Forms & Data Structures](#forms--data-structures)
6. [API Routes Reference](#api-routes-reference)
7. [Error Handling](#error-handling)
8. [Response Formats](#response-formats)

---

## 🎯 OVERVIEW

Admin MFE एक **Platform Admin Console** है जो company lifecycle management, platform metrics, और system health monitoring करता है।

### Key Principles
- ✅ Platform Admin **ONLY** manages company lifecycle (create, suspend, delete)
- ✅ Platform Admin **CANNOT** manage tenant users, roles, branches, settings
- ✅ All company detail views are **READ-ONLY**
- ✅ No tenantId in default context (only when explicitly viewing a company)

---

## 🔧 API CLIENT ARCHITECTURE

### Base Configuration
```typescript
// Location: packages/admin-mfe/lib/api.ts

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const ADMIN_API_URL = `${API_BASE_URL}/api/admin`
```

### API Client Class
```typescript
class ApiClient {
  private async request(url: string, options: RequestInit = {}, explicitTenantId?: string)
  
  // Platform Metrics
  async getPlatformMetrics()
  
  // Tenants (Companies)
  async getTenants(params?: { search?, status?, page?, limit? })
  async getTenant(id: string, explicitTenantId?: string)
  async createTenant(data: Record<string, unknown>)
  async deleteTenant(id: string)
  async suspendTenant(id: string)
  
  // Users (READ-ONLY)
  async getUsers(params?: { search?, role?, tenantId?, page?, limit? })
  
  // System
  async getSystemAlerts()
  async getRecentActivities(limit: number)
  async getAnalytics(timeRange: string)
  async getSystemHealth()
  
  // Billing
  async getBillingData(params?: { tenantId?, timeRange? })
  
  // Security
  async getSecurityMetrics()
  async getSecurityIncidents()
  
  // Settings
  async getSettings()
  async updateSettings(data: Record<string, unknown>)
}
```

### Request Headers
```typescript
{
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${token}`,  // From localStorage
  'X-Tenant-Id': explicitTenantId,      // Only when viewing company (READ-ONLY)
  'X-Company-Id': explicitTenantId      // Only when viewing company (READ-ONLY)
}
```

**Note**: Platform Admin operates **WITHOUT** tenantId by default. TenantId is only added when explicitly viewing a specific company.

---

## 🔐 AUTHENTICATION

### Token Sources (Priority Order)
1. `localStorage.getItem('auth-token')`
2. `localStorage.getItem('access_token')`
3. Request cookies: `auth-token` or `access_token`
4. Request headers: `Authorization: Bearer <token>`

### Role Validation
- Required Role: `super-admin` (normalized from `super_admin`)
- Validation: `normalizedRole === 'super-admin'`

### Unauthorized Response
```json
{
  "success": false,
  "error": "UNAUTHORIZED",
  "message": "Authentication required"
}
```
**Status Code**: `401`

---

## 📄 PAGES & API CALLS

### 1. Root Page (`/`)
**File**: `app/page.tsx`

**Purpose**: Quick access dashboard with links to main sections

**API Calls**: None (static page)

**Components**:
- Quick access cards
- Navigation links

---

### 2. Super Admin Dashboard (`/super-admin`)
**File**: `app/super-admin/page.tsx`

**Purpose**: Main platform admin dashboard with tabs

**API Calls**:
```typescript
// Platform Metrics
GET /api/platform/metrics
Headers: { Authorization: Bearer <token> }
Response: {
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
    // ... more metrics
  }
}

// Tenants List
GET /api/tenants?search=<term>&status=<status>&page=<page>&limit=<limit>
Headers: { Authorization: Bearer <token> }
Response: {
  success: true,
  data: Tenant[],
  total: number,
  page: number,
  limit: number,
  totalPages: number
}

// System Alerts
GET /api/system/alerts
Headers: { Authorization: Bearer <token> }
Response: {
  success: true,
  data: SystemAlert[]
}

// Recent Activities
GET /api/activities?limit=10
Headers: { Authorization: Bearer <token> }
Response: {
  success: true,
  data: RecentActivity[]
}

// System Health
GET /api/admin/system/health
Headers: { Authorization: Bearer <token> }
Response: {
  success: true,
  data: SystemHealth
}
```

**Tabs**:
- Overview Tab
- Tenants Tab
- Analytics Tab
- System Tab
- Security Tab
- Billing Tab
- Settings Tab

---

### 3. Platform Companies List (`/platform/companies`)
**File**: `app/platform/companies/page.tsx`

**Purpose**: List all companies (tenants) - READ-ONLY overview

**API Calls**:
```typescript
// Get Companies
GET /api/tenants?search=<term>&status=<status>&page=<page>&limit=<limit>
Headers: { Authorization: Bearer <token> }

// Request Query Params:
{
  search?: string,      // Search term
  status?: string,      // 'active' | 'inactive' | 'suspended' | 'all'
  page?: number,        // Page number (default: 1)
  limit?: number        // Items per page (default: 25)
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
      lastActive?: string
    }
  ],
  total: number,
  page: number,
  limit: number,
  totalPages: number,
  message: "Companies retrieved successfully"
}
```

**Actions**:
- View Company → Navigate to `/platform/companies/[id]/overview`
- Create Company → Navigate to `/platform/companies/new`

---

### 4. Create Company (`/platform/companies/new`)
**File**: `app/platform/companies/new/page.tsx`

**Purpose**: Create a new company (tenant)

**Form Fields**:
```typescript
interface TenantFormData {
  // Basic Information
  name: string                    // Required, 2-200 chars
  subdomain?: string              // Optional, auto-generated if empty
  
  // Contact Information
  email: string                   // Required, valid email
  phone?: string                  // Optional
  primaryContact?: string         // Optional
  
  // Address (Optional)
  address?: {
    street?: string,
    city?: string,
    state?: string,
    country?: string,
    pincode?: string
  }
  
  // Subscription
  plan: 'Trial' | 'Basic' | 'Professional' | 'Enterprise' | 'Enterprise Plus'
  modules: string[]               // ['hr', 'crm', 'financial', 'inventory', 'sales', 'purchase', 'analytics', 'reports']
  
  // Settings
  timezone?: string               // Default: 'Asia/Kolkata'
  currency?: string               // Default: 'INR'
  language?: string               // Default: 'en'
  dateFormat?: string            // Default: 'DD/MM/YYYY'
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
  phone?: string,                  // Optional
  plan: string,                    // Required
  modules?: string[],              // Optional
  address?: {                     // Optional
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

**Backend Endpoints Tried** (in order):
1. `${BACKEND_API_URL}/tenants`
2. `${API_BASE_URL}/api/tenants`
3. `${ADMIN_API_URL}/tenants`
4. `${BACKEND_API_URL}/admin/tenants`

---

### 5. Company Overview (`/platform/companies/[companyId]/overview`)
**File**: `app/platform/companies/[companyId]/overview/page.tsx`

**Purpose**: READ-ONLY view of company details

**API Call**:
```typescript
GET /api/tenants/[companyId]
Headers: {
  Authorization: Bearer <token>,
  X-Tenant-Id: <companyId>        // Explicit tenant context for READ-ONLY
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
    primaryColor?: string,
    secondaryColor?: string,
    description?: string,
    address?: string,
    city?: string,
    country?: string
  },
  message: "Company retrieved successfully"
}

// Error Response (404):
{
  success: false,
  error: "Company with ID {id} not found",
  message: "Company not found"
}
```

**Note**: This is READ-ONLY. No edit functionality.

---

### 6. Company Usage (`/platform/companies/[companyId]/usage`)
**File**: `app/platform/companies/[companyId]/usage/page.tsx`

**Purpose**: READ-ONLY view of company resource usage

**API Call** (TODO - Currently using mock data):
```typescript
// Expected API:
GET /api/tenants/[companyId]/usage
Headers: {
  Authorization: Bearer <token>,
  X-Tenant-Id: <companyId>
}

// Expected Response:
{
  success: true,
  data: {
    storage: {
      used: number,        // GB
      limit: number,       // GB
      unit: 'GB'
    },
    apiCalls: {
      current: number,
      limit: number,
      period: 'month'
    },
    users: {
      active: number,
      total: number,
      limit: number
    },
    documents: {
      count: number,
      limit: number
    }
  }
}
```

---

### 7. Company Limits (`/platform/companies/[companyId]/limits`)
**File**: `app/platform/companies/[companyId]/limits/page.tsx`

**Purpose**: READ-ONLY view of company resource limits

**API Call** (TODO - Currently using mock data):
```typescript
// Expected API:
GET /api/tenants/[companyId]/limits
Headers: {
  Authorization: Bearer <token>,
  X-Tenant-Id: <companyId>
}

// Expected Response:
{
  success: true,
  data: {
    storage: {
      limit: number,
      unit: 'GB',
      plan: string
    },
    users: {
      limit: number,
      plan: string
    },
    apiCalls: {
      limit: number,
      period: 'month',
      plan: string
    },
    documents: {
      limit: number,
      plan: string
    },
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

**Purpose**: READ-ONLY view of company billing information

**API Call** (TODO - Currently using mock data):
```typescript
// Expected API:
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

### 9. Overview Tab (`/super-admin` - Overview Tab)
**File**: `app/super-admin/overview-tab.tsx`

**Purpose**: Platform overview with metrics, alerts, and activities

**API Calls**:
```typescript
// Platform Metrics
GET /api/platform/metrics
Response: {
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
  }
}

// System Alerts
GET /api/system/alerts
Response: {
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

// Recent Activities
GET /api/activities?limit=10
Response: {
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

---

### 10. Tenants Tab (`/super-admin` - Tenants Tab)
**File**: `app/super-admin/tenants-tab.tsx`

**Purpose**: Display and manage companies list

**API Calls**:
```typescript
// Get Tenants
GET /api/tenants?search=<term>&status=<status>&page=<page>&limit=<limit>
Response: {
  success: true,
  data: Tenant[],
  total: number,
  page: number,
  limit: number,
  totalPages: number
}

// Delete Tenant (via parent component)
DELETE /api/tenants/[id]
Headers: { Authorization: Bearer <token> }
Response: {
  success: true,
  message: "Company deleted successfully"
}

// Suspend Tenant (via parent component)
POST /api/tenants/[id]/suspend
Headers: { Authorization: Bearer <token> }
Body: {
  reason?: string
}
Response: {
  success: true,
  message: "Company suspended successfully"
}
```

**Actions**:
- View → Navigate to `/platform/companies/[id]/overview`
- Delete → DELETE `/api/tenants/[id]`
- Suspend → POST `/api/tenants/[id]/suspend`

---

### 11. Analytics Tab (`/super-admin` - Analytics Tab)
**File**: `app/super-admin/analytics-tab.tsx`

**Purpose**: Platform analytics and metrics

**API Calls**:
```typescript
GET /api/analytics?timeRange=<range>
Headers: { Authorization: Bearer <token> }

// Query Params:
{
  timeRange: '7d' | '30d' | '90d' | '1y'
}

// Response:
{
  success: true,
  data: {
    revenue: {
      total: number,
      trend: number[],
      labels: string[]
    },
    users: {
      total: number,
      active: number,
      trend: number[]
    },
    tenants: {
      total: number,
      active: number,
      trend: number[]
    }
  }
}
```

---

### 12. System Tab (`/super-admin` - System Tab)
**File**: `app/super-admin/system-tab.tsx`

**Purpose**: System health and monitoring

**API Calls**:
```typescript
GET /api/admin/system/health
Headers: { Authorization: Bearer <token> }

// Response:
{
  success: true,
  data: {
    status: 'healthy' | 'degraded' | 'down',
    uptime: number,
    cpuUsage: number,
    memoryUsage: number,
    diskUsage: number,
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

### 13. Security Tab (`/super-admin` - Security Tab)
**File**: `app/super-admin/security-tab.tsx`

**Purpose**: Security overview and incidents

**API Calls**:
```typescript
GET /api/admin/security/metrics
Headers: { Authorization: Bearer <token> }

// Response:
{
  success: true,
  data: {
    securityScore: number,
    incidents: number,
    threats: number,
    vulnerabilities: number
  }
}

GET /api/admin/security/incidents
Headers: { Authorization: Bearer <token> }

// Response:
{
  success: true,
  data: [
    {
      id: string,
      type: string,
      severity: 'low' | 'medium' | 'high' | 'critical',
      description: string,
      timestamp: string,
      resolved: boolean
    }
  ]
}
```

---

### 14. Billing Tab (`/super-admin` - Billing Tab)
**File**: `app/super-admin/billing-tab.tsx`

**Purpose**: Platform billing overview

**API Calls**:
```typescript
GET /api/admin/billing?timeRange=<range>
Headers: { Authorization: Bearer <token> }

// Query Params:
{
  timeRange?: '7d' | '30d' | '90d' | '1y',
  tenantId?: string
}

// Response:
{
  success: true,
  data: {
    totalRevenue: number,
    monthlyRecurringRevenue: number,
    activeSubscriptions: number,
    averageRevenuePerCompany: number
  }
}
```

---

### 15. Settings Tab (`/super-admin` - Settings Tab)
**File**: `app/super-admin/settings-tab.tsx`

**Purpose**: Platform settings management

**API Calls**:
```typescript
GET /api/admin/settings
Headers: { Authorization: Bearer <token> }

// Response:
{
  success: true,
  data: {
    platformName: string,
    supportEmail: string,
    maintenanceMode: boolean,
    // ... more settings
  }
}

PUT /api/admin/settings
Headers: {
  Authorization: Bearer <token>,
  Content-Type: application/json
}
Body: {
  platformName?: string,
  supportEmail?: string,
  maintenanceMode?: boolean,
  // ... settings to update
}

// Response:
{
  success: true,
  data: { /* updated settings */ },
  message: "Settings updated successfully"
}
```

---

### 16. Analytics Page (`/analytics`)
**File**: `app/analytics/page.tsx`

**Purpose**: Detailed platform analytics

**API Calls**:
```typescript
GET /api/analytics?timeRange=<range>
Headers: { Authorization: Bearer <token> }

// Same as Analytics Tab
```

---

### 17. Reports Page (`/reports`)
**File**: `app/reports/page.tsx`

**Purpose**: Platform reports listing

**API Calls**: (To be implemented)

---

### 18. System Pages (`/system/*`)

#### System Dashboard (`/system`)
**File**: `app/system/page.tsx`

**API Calls**: (To be implemented)

#### System Monitoring (`/system/monitoring`)
**File**: `app/system/monitoring/page.tsx`

**API Calls**: (To be implemented)

#### System Performance (`/system/performance`)
**File**: `app/system/performance/page.tsx`

**API Calls**: (To be implemented)

#### System Backup (`/system/backup`)
**File**: `app/system/backup/page.tsx`

**API Calls**: (To be implemented)

---

### 19. Security Pages (`/security/*`)

#### Security Dashboard (`/security`)
**File**: `app/security/page.tsx`

**API Calls**:
```typescript
GET /api/admin/security/metrics
GET /api/admin/security/incidents
```

#### Security Audit (`/security/audit`)
**File**: `app/security/audit/page.tsx`

**API Calls**: (To be implemented)

#### Security Compliance (`/security/compliance`)
**File**: `app/security/compliance/page.tsx`

**API Calls**: (To be implemented)

---

### 20. Settings Page (`/settings`)
**File**: `app/settings/page.tsx`

**Purpose**: Platform settings

**API Calls**:
```typescript
GET /api/admin/settings
PUT /api/admin/settings
```

---

### 21. Activity Log (`/activity-log`)
**File**: `app/activity-log/page.tsx`

**API Calls**:
```typescript
GET /api/activities?limit=<limit>&type=<type>
Headers: { Authorization: Bearer <token> }

// Query Params:
{
  limit?: number,
  type?: 'tenant' | 'user' | 'system' | 'security'
}

// Response:
{
  success: true,
  data: RecentActivity[]
}
```

---

### 22. Login Analytics (`/login-analytics`)
**File**: `app/login-analytics/page.tsx`

**API Calls**: (To be implemented)

---

### 23. Integration Pages (`/integration/*`)

All integration pages are informational/static. No API calls currently.

---

### 24. Tenant Branding (READ-ONLY) (`/tenants/[id]/branding`)
**File**: `app/tenants/[id]/branding/page.tsx`

**Purpose**: READ-ONLY view of tenant branding

**Status**: All inputs disabled, VIEW ONLY badge displayed

**API Calls**: None (static display)

---

## 📝 FORMS & DATA STRUCTURES

### Create Company Form

**Location**: `/platform/companies/new`

**Form Fields**:
```typescript
{
  // Basic Information
  name: string,                    // Required, min 2, max 200
  subdomain?: string,              // Optional, pattern: [a-z0-9]+
  
  // Contact
  email: string,                   // Required, valid email
  phone?: string,
  primaryContact?: string,
  
  // Address (Optional)
  address: {
    street?: string,
    city?: string,
    state?: string,
    country?: string,              // Default: 'India'
    pincode?: string
  },
  
  // Subscription
  plan: 'Trial' | 'Basic' | 'Professional' | 'Enterprise' | 'Enterprise Plus',
  modules: string[],              // Selected from available modules
  
  // Settings
  timezone: string,                // Default: 'Asia/Kolkata'
  currency: string,                // Default: 'INR', max 3 chars
  language: string,                // Default: 'en', max 2 chars
  dateFormat: string               // Default: 'DD/MM/YYYY'
}
```

**Validation**:
- `name`: Required, 2-200 characters
- `email`: Required, valid email format
- `subdomain`: Optional, lowercase alphanumeric only
- `phone`: Optional
- `plan`: Required, must be one of the valid plans
- `modules`: Optional array

**Payload Transformation**:
- Empty strings converted to `undefined`
- Address object only included if at least one field has value
- Undefined fields removed from payload
- Email converted to lowercase
- Subdomain converted to lowercase

---

## 🔌 API ROUTES REFERENCE

### Company (Tenant) Management

#### GET /api/tenants
**Purpose**: Get list of companies

**Query Parameters**:
- `search?: string` - Search term
- `status?: string` - Filter by status
- `page?: number` - Page number
- `limit?: number` - Items per page

**Response**:
```json
{
  "success": true,
  "data": Tenant[],
  "total": number,
  "page": number,
  "limit": number,
  "totalPages": number,
  "message": "Companies retrieved successfully"
}
```

**Backend Endpoints Tried**:
1. `${ADMIN_API_URL}/tenants?${params}`
2. `${BACKEND_API_URL}/admin/tenants?${params}`
3. `${API_BASE_URL}/api/admin/tenants?${params}`

---

#### POST /api/tenants
**Purpose**: Create new company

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
  "data": {
    "id": "string",
    "name": "string",
    "domain": "string",
    "email": "string",
    "status": "active",
    "plan": "string",
    "modules": ["string[]"],
    "createdAt": "string"
  },
  "message": "Company created successfully"
}
```

**Backend Endpoints Tried**:
1. `${BACKEND_API_URL}/tenants`
2. `${API_BASE_URL}/api/tenants`
3. `${ADMIN_API_URL}/tenants`
4. `${BACKEND_API_URL}/admin/tenants`

---

#### GET /api/tenants/[id]
**Purpose**: Get company by ID (READ-ONLY)

**Response**:
```json
{
  "success": true,
  "data": {
    "id": "string",
    "name": "string",
    "domain": "string",
    "email": "string",
    "phone": "string",
    "status": "active | inactive | suspended",
    "plan": "basic | premium | enterprise",
    "users": number,
    "createdAt": "string",
    "lastActive": "string",
    "revenue": number,
    "address": "string",
    "city": "string",
    "country": "string"
  },
  "message": "Company retrieved successfully"
}
```

---

#### PUT /api/tenants/[id]
**Status**: ❌ **FORBIDDEN (403)**

**Response**:
```json
{
  "success": false,
  "error": "FORBIDDEN",
  "message": "Platform Admin cannot update company details. Company management is tenant-operational and must be performed by company admins."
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

### User Management (READ-ONLY)

#### GET /api/users
**Purpose**: Get users (READ-ONLY, requires tenantId filter)

**Query Parameters**:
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
      "tenantId": "string",
      "createdAt": "string"
    }
  ]
}
```

**Note**: Platform Admin can only VIEW users with tenantId filter. Cannot create/edit/delete.

---

#### POST /api/users
**Status**: ❌ **FORBIDDEN (403)**

**Response**:
```json
{
  "success": false,
  "error": "FORBIDDEN",
  "message": "Platform Admin cannot create tenant users. User management is tenant-operational and must be performed by tenant admins."
}
```

---

#### PUT /api/users/[id]
**Status**: ❌ **FORBIDDEN (403)**

---

#### DELETE /api/users/[id]
**Status**: ❌ **FORBIDDEN (403)**

---

#### POST /api/users/[id]/suspend
**Status**: ❌ **FORBIDDEN (403)**

---

#### POST /api/users/[id]/reset-password
**Status**: ❌ **FORBIDDEN (403)**

---

### Role Management (READ-ONLY)

#### GET /api/roles
**Purpose**: Get roles (READ-ONLY, requires tenantId filter)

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

#### POST /api/roles
**Status**: ❌ **FORBIDDEN (403)**

#### PUT /api/roles/[id]
**Status**: ❌ **FORBIDDEN (403)**

#### DELETE /api/roles/[id]
**Status**: ❌ **FORBIDDEN (403)**

---

### Branch Management (READ-ONLY)

#### GET /api/branches
**Purpose**: Get branches (READ-ONLY, requires tenantId filter)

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

#### POST /api/branches
**Status**: ❌ **FORBIDDEN (403)**

#### PUT /api/branches/[id]
**Status**: ❌ **FORBIDDEN (403)**

#### DELETE /api/branches/[id]
**Status**: ❌ **FORBIDDEN (403)**

---

### Organization Management (READ-ONLY)

#### GET /api/organizations
**Purpose**: Get organizations (READ-ONLY, requires tenantId filter)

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

#### POST /api/organizations
**Status**: ❌ **FORBIDDEN (403)**

#### PUT /api/organizations/[id]
**Status**: ❌ **FORBIDDEN (403)**

#### DELETE /api/organizations/[id]
**Status**: ❌ **FORBIDDEN (403)**

---

### Platform Metrics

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
    "performanceScore": number,
    "revenueChange": number,
    "tenantsChange": number,
    "usersChange": number,
    "cpuUsage": number,
    "memoryUsage": number,
    "diskUsage": number
  },
  "message": "Platform metrics retrieved successfully"
}
```

**Backend Endpoints Tried**:
1. `${ADMIN_API_URL}/platform/metrics`
2. `${BACKEND_API_URL}/admin/platform/metrics`
3. `${API_BASE_URL}/api/admin/platform/metrics`

---

### System Alerts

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

### Activities

#### GET /api/activities
**Purpose**: Get recent activities

**Query Parameters**:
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

### Analytics

#### GET /api/analytics
**Purpose**: Get platform analytics

**Query Parameters**:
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

### Notifications

#### GET /api/notifications
**Purpose**: Get notifications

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
  ]
}
```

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

### Settings

#### GET /api/admin/settings
**Purpose**: Get platform settings

**Response**:
```json
{
  "success": true,
  "data": {
    "platformName": "string",
    "supportEmail": "string",
    "maintenanceMode": boolean,
    // ... more settings
  }
}
```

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

#### GET /api/admin/settings/[key]
**Purpose**: Get specific setting by key

**Path Parameters**:
- `key: string` - Setting key

**Response**:
```json
{
  "success": true,
  "data": {
    "key": "string",
    "value": "any",
    "type": "string"
  },
  "message": "Setting retrieved successfully"
}
```

#### PUT /api/admin/settings/[key]
**Purpose**: Update specific setting by key

**Path Parameters**:
- `key: string` - Setting key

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

### Statistics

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
    "byPlan": {
      "Trial": number,
      "Basic": number,
      "Professional": number,
      "Enterprise": number
    }
  },
  "message": "Tenant statistics retrieved successfully"
}
```

**Backend Endpoints Tried**:
1. `${ADMIN_API_URL}/tenants/stats`
2. `${BACKEND_API_URL}/admin/tenants/stats`
3. `${API_BASE_URL}/api/admin/tenants/stats`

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
  },
  "message": "User statistics retrieved successfully"
}
```

**Backend Endpoints Tried**:
1. `${ADMIN_API_URL}/users/stats`
2. `${BACKEND_API_URL}/admin/users/stats`
3. `${API_BASE_URL}/api/admin/users/stats`

---

### Audit Logs

#### GET /api/admin/audit-logs
**Purpose**: Get audit logs

**Query Parameters**:
- `page?: number` - Page number
- `limit?: number` - Items per page
- `userId?: string` - Filter by user ID
- `tenantId?: string` - Filter by tenant ID
- `action?: string` - Filter by action
- `resource?: string` - Filter by resource
- `dateFrom?: string` - Filter from date
- `dateTo?: string` - Filter to date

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
  },
  "message": "Audit logs retrieved successfully"
}
```

**Backend Endpoints Tried**:
1. `${ADMIN_API_URL}/audit-logs?${params}`
2. `${BACKEND_API_URL}/admin/audit-logs?${params}`
3. `${API_BASE_URL}/api/admin/audit-logs?${params}`

---

### Integrations

#### GET /api/admin/integrations
**Purpose**: Get platform integrations

**Query Parameters**:
- `tenantId?: string` - Filter by tenant
- `provider?: string` - Filter by provider
- `status?: string` - Filter by status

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
  ],
  "message": "Integrations retrieved successfully"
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
  "data": {
    "id": "string",
    "name": "string",
    "type": "string",
    "provider": "string",
    "status": "active",
    "createdAt": "string"
  },
  "message": "Integration created successfully"
}
```

**Backend Endpoints Tried**:
1. `${ADMIN_API_URL}/integrations`
2. `${BACKEND_API_URL}/admin/integrations`
3. `${API_BASE_URL}/api/admin/integrations`

---

### Health Check

#### GET /api/health
**Purpose**: Health check endpoint

**Response**:
```json
{
  "status": "healthy",
  "timestamp": "string",
  "version": "string"
}
```

---

### Metrics

#### GET /api/metrics
**Purpose**: Get system metrics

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

## ⚠️ ERROR HANDLING

### Standard Error Response Format
```json
{
  "success": false,
  "error": "ERROR_CODE",
  "message": "Human-readable error message"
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
  "message": "Platform Admin cannot [action] tenant [resource]. [Resource] management is tenant-operational and must be performed by tenant admins."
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

### Success Response (Standard)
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
  "data": [ /* array of items */ ],
  "total": number,
  "page": number,
  "limit": number,
  "totalPages": number,
  "message": "Items retrieved successfully"
}
```

### Single Item Response
```json
{
  "success": true,
  "data": { /* single item object */ },
  "message": "Item retrieved successfully"
}
```

---

## 🔄 API CLIENT METHODS

### Available Methods

```typescript
// Platform Metrics
apiClient.getPlatformMetrics()

// Companies
apiClient.getTenants({ search?, status?, page?, limit? })
apiClient.getTenant(id, explicitTenantId?)
apiClient.createTenant(data)
apiClient.deleteTenant(id)
apiClient.suspendTenant(id)

// Users (READ-ONLY)
apiClient.getUsers({ search?, role?, tenantId?, page?, limit? })

// System
apiClient.getSystemAlerts()
apiClient.getRecentActivities(limit)
apiClient.getAnalytics(timeRange)
apiClient.getSystemHealth()

// Billing
apiClient.getBillingData({ tenantId?, timeRange? })

// Security
apiClient.getSecurityMetrics()
apiClient.getSecurityIncidents()

// Settings
apiClient.getSettings()
apiClient.updateSettings(data)
```

---

## 📝 HOOKS (React Hooks)

### Available Hooks

```typescript
// Location: packages/admin-mfe/hooks/useApi.ts

usePlatformMetrics()
useTenants(params?)
useUsers(params?)
useSystemAlerts()
useRecentActivities(limit)
useAnalytics(timeRange)
useSystemHealth()
useBilling(params?)
useSecurityMetrics()
useSettings()
```

### Hook Return Format
```typescript
{
  data: T | null,
  loading: boolean,
  error: string | null,
  refetch: () => Promise<void>
}
```

---

## 🎯 BACKEND ENDPOINT PATTERNS

### Endpoint Resolution Strategy

All API routes try multiple backend endpoints in order:

1. **Primary**: `${ADMIN_API_URL}/<resource>`
2. **Secondary**: `${BACKEND_API_URL}/admin/<resource>`
3. **Tertiary**: `${API_BASE_URL}/api/admin/<resource>`
4. **Fallback**: Additional endpoints as needed

### URL Construction
```typescript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`
```

---

## 🔒 PERMISSION MATRIX

| Operation | Platform Admin | Status |
|-----------|---------------|--------|
| Create Company | ✅ | Allowed |
| Suspend Company | ✅ | Allowed |
| Delete Company | ✅ | Allowed |
| View Company (READ-ONLY) | ✅ | Allowed |
| Edit Company Details | ❌ | 403 Forbidden |
| Create Tenant Users | ❌ | 403 Forbidden |
| Edit Tenant Users | ❌ | 403 Forbidden |
| Delete Tenant Users | ❌ | 403 Forbidden |
| Manage Tenant Roles | ❌ | 403 Forbidden |
| Manage Tenant Branches | ❌ | 403 Forbidden |
| Edit Tenant Branding | ❌ | 403 Forbidden |
| View Platform Metrics | ✅ | Allowed |
| View System Health | ✅ | Allowed |
| Update Platform Settings | ✅ | Allowed |

---

## 📋 COMPLETE PAGE LIST

### Platform Routes (Active)
1. `/platform/companies` - Companies list
2. `/platform/companies/new` - Create company
3. `/platform/companies/[id]/overview` - Company overview (READ-ONLY)
4. `/platform/companies/[id]/usage` - Company usage (READ-ONLY)
5. `/platform/companies/[id]/limits` - Company limits (READ-ONLY)
6. `/platform/companies/[id]/billing` - Company billing (READ-ONLY)

### Super Admin Dashboard
7. `/super-admin` - Main dashboard with tabs

### Legacy Routes (Redirects)
8. `/tenants` → Redirects to `/platform/companies`
9. `/tenants/new` → Redirects to `/platform/companies/new`
10. `/tenants/[id]` → Redirects to `/platform/companies/[id]/overview`

### Other Pages
11. `/analytics` - Analytics page
12. `/reports` - Reports page
13. `/billing` - Billing page
14. `/settings` - Settings page
15. `/activity-log` - Activity log
16. `/login-analytics` - Login analytics
17. `/system/*` - System management pages
18. `/security/*` - Security pages
19. `/integration/*` - Integration pages
20. `/tenant-branding` - Tenant branding (READ-ONLY)
21. `/tenants/[id]/branding` - Tenant branding (READ-ONLY)

---

## 🚀 USAGE EXAMPLES

### Example 1: Create Company
```typescript
import { apiClient } from '@/lib/api'

const payload = {
  name: 'Acme Corporation',
  email: 'admin@acme.com',
  plan: 'Enterprise',
  modules: ['hr', 'crm', 'financial']
}

try {
  const result = await apiClient.createTenant(payload)
  console.log('Company created:', result.data)
} catch (error) {
  console.error('Error:', error.message)
}
```

### Example 2: Get Companies List
```typescript
import { useTenants } from '@/hooks/useApi'

function CompaniesList() {
  const { data, loading, error } = useTenants({
    search: 'Acme',
    status: 'active',
    page: 1,
    limit: 25
  })
  
  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>
  
  return (
    <div>
      {data?.data.map(company => (
        <div key={company.id}>{company.name}</div>
      ))}
    </div>
  )
}
```

### Example 3: Get Platform Metrics
```typescript
import { usePlatformMetrics } from '@/hooks/useApi'

function Dashboard() {
  const { data, loading, error } = usePlatformMetrics()
  
  if (loading) return <div>Loading metrics...</div>
  if (error) return <div>Error: {error}</div>
  
  return (
    <div>
      <p>Total Revenue: {data?.totalRevenue}</p>
      <p>Active Tenants: {data?.activeTenants}</p>
    </div>
  )
}
```

---

## 📚 ADDITIONAL RESOURCES

### Service Layer
- `lib/services/tenants.service.ts` - Company management
- `lib/services/billing.service.ts` - Billing operations
- `lib/services/metrics.service.ts` - Metrics operations
- `lib/services/system.service.ts` - System operations

### Auth Utilities
- `lib/utils/auth.ts` - Centralized auth utilities

### API Client
- `lib/api.ts` - Main API client

---

## ✅ VALIDATION CHECKLIST

- [x] All API routes documented
- [x] All request formats documented
- [x] All response formats documented
- [x] All error codes documented
- [x] All forms documented
- [x] All pages listed
- [x] Permission matrix included
- [x] Usage examples provided

---

**Documentation Version**: 1.0  
**Last Updated**: January 2026  
**Status**: ✅ Complete

# 📚 Admin MFE - Complete Documentation

## 📊 Overview

**Package**: `packages/admin-mfe`  
**Port**: `3007`  
**Framework**: Next.js 15.5.4  
**React**: 19.1.0  
**Total Pages**: **84 pages**  
**Total API Routes**: **28 routes**  
**Total Routes**: **112 routes**

---

## 🏗️ Architecture

### Multi-Tenant System
- **Purpose**: Complete system administration panel for multi-tenant ERP platform
- **Role**: Super Admin dashboard for managing tenants, users, system settings, security, and integrations
- **Integration**: Works with Shell (port 3000) and other MFEs (HRMS, CRM, Financial, etc.)

### Technology Stack
- **Frontend**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS, Radix UI components
- **State Management**: React Hooks (useState, useEffect)
- **API Client**: Custom `apiClient` class in `lib/api.ts`
- **Authentication**: JWT tokens via localStorage, Zustand store

---

## 🔄 Navigation Flow

### Entry Points
1. **Root (`/`)**: Landing page → Redirects based on user role
2. **Super Admin (`/super-admin`)**: Main dashboard with tabs
3. **Direct Navigation**: From Shell or other MFEs

### Main Navigation Structure

```
/ (Root)
├── /super-admin (Main Dashboard)
│   ├── Overview Tab
│   ├── Tenants Tab
│   ├── Users Tab
│   ├── Analytics Tab
│   ├── System Tab
│   ├── Security Tab
│   ├── Billing Tab
│   └── Settings Tab
├── /tenants
│   ├── /tenants (List)
│   ├── /tenants/new (Create)
│   ├── /tenants/[id] (Details)
│   └── /tenants/[id]/branding (Branding)
├── /users (User Management)
├── /roles (Role Management)
├── /organizations (Organizations)
├── /security (Security Hub)
│   ├── /security/dashboard
│   ├── /security/access
│   ├── /security/audit
│   ├── /security/compliance
│   ├── /security/data-protection
│   ├── /security/encryption
│   ├── /security/incidents
│   ├── /security/monitoring
│   ├── /security/penetration
│   ├── /security/policies
│   ├── /security/reporting
│   ├── /security/risk
│   ├── /security/threats
│   ├── /security/training
│   └── /security/vulnerabilities
├── /system (System Management)
│   ├── /system/audit
│   ├── /system/backup
│   ├── /system/backup-schedule
│   ├── /system/configuration
│   ├── /system/health-check
│   ├── /system/integrations
│   ├── /system/licensing
│   ├── /system/logs
│   ├── /system/maintenance
│   ├── /system/monitoring
│   ├── /system/patches
│   ├── /system/performance
│   ├── /system/restore-points
│   ├── /system/security
│   └── /system/updates
├── /integration (Integration Management)
│   ├── /integration/analytics
│   ├── /integration/apis
│   ├── /integration/custom
│   ├── /integration/deployment
│   ├── /integration/docs
│   ├── /integration/errors
│   ├── /integration/monitoring
│   ├── /integration/performance
│   ├── /integration/security
│   ├── /integration/sync
│   ├── /integration/testing
│   ├── /integration/third-party
│   ├── /integration/troubleshooting
│   ├── /integration/versions
│   └── /integration/webhooks
├── /tenant (Tenant-Specific Pages)
│   ├── /tenant/analytics
│   ├── /tenant/backup
│   ├── /tenant/billing
│   ├── /tenant/branches
│   ├── /tenant/branding
│   ├── /tenant/compliance
│   ├── /tenant/dashboard
│   ├── /tenant/isolation
│   ├── /tenant/limits
│   ├── /tenant/migration
│   ├── /tenant/onboarding
│   ├── /tenant/restore
│   ├── /tenant/scaling
│   ├── /tenant/security
│   ├── /tenant/settings
│   └── /tenant/usage
├── /reports (Reports)
│   ├── /reports (List)
│   └── /reports/[id] (Details)
├── /analytics (Analytics Dashboard)
├── /audit (Audit Logs)
├── /activity-log (Activity Log)
├── /login-analytics (Login Analytics)
├── /domain-mapping (Domain Mapping)
├── /billing (Billing)
├── /settings (Settings)
├── /theme-manager (Theme Manager)
├── /theme-customizer (Theme Customizer)
└── /tenant-branding (Tenant Branding)
```

---

## 📄 All Pages (84 Pages) - Detailed Breakdown

### 1. Root Page (`/`)
**File**: `app/page.tsx`  
**Purpose**: Landing page that redirects based on user role  
**API Calls**: None (client-side redirect)  
**Flow**:
- Checks `localStorage.getItem('userRole')`
- Redirects to appropriate dashboard:
  - `super-admin` → `/admin/super-admin` (Shell)
  - `admin` → `/admin/dashboard` (Shell)
  - `hr-manager` → `/hr/dashboard` (Shell)
  - `employee` → `/employee/dashboard` (Shell)
- Shows quick access cards for User Management, System Settings, Monitoring

---

### 2. Super Admin Dashboard (`/super-admin`)
**File**: `app/super-admin/page.tsx`  
**Purpose**: Main dashboard with tabbed interface  
**API Calls**:
- `GET /api/platform/metrics` - Platform metrics
- `GET /api/tenants` - Tenant list
- `GET /api/system/alerts` - System alerts
- `GET /api/activities` - Recent activities
- `GET /api/health` - System health

**Tabs**:
- **Overview**: Platform metrics, quick actions, alerts, activities
- **Tenants**: Tenant management table
- **Users**: User management table
- **Analytics**: Platform analytics
- **System**: System management
- **Security**: Security overview
- **Billing**: Billing information
- **Settings**: Platform settings

**Components Used**:
- `overview-tab.tsx`
- `tenants-tab.tsx`
- `users-tab.tsx`
- `analytics-tab.tsx`
- `system-tab.tsx`
- `security-tab.tsx`
- `billing-tab.tsx`
- `settings-tab.tsx`

**Navigation**:
- Click "Add Tenant" → `/tenants/new`
- Click tenant → `/tenants/[id]`
- Click "Manage Users" → `/users`

---

### 3. Tenants List (`/tenants`)
**File**: `app/tenants/page.tsx`  
**Purpose**: List all tenants with search and filters  
**API Calls**:
- `GET /api/tenants?page=1&limit=25&search=&status=&plan=`

**Request Parameters**:
```typescript
{
  page?: number      // Default: 1
  limit?: number     // Default: 25
  search?: string     // Search by name, domain, email
  status?: string     // 'active' | 'inactive' | 'suspended' | 'all'
  plan?: string       // 'Trial' | 'Basic' | 'Professional' | 'Enterprise' | 'all'
}
```

**Response Format**:
```json
{
  "success": true,
  "data": [
    {
      "id": "tenant-id",
      "name": "Tenant Name",
      "domain": "tenant.etelios.com",
      "subdomain": "tenant",
      "email": "admin@tenant.com",
      "phone": "+91-9876543210",
      "status": "active",
      "plan": "Enterprise",
      "users": 150,
      "createdAt": "2024-01-15T10:00:00.000Z",
      "lastActive": "2024-12-19T15:30:00.000Z",
      "modules": ["hr", "crm", "financial"],
      "address": {
        "street": "123 Street",
        "city": "Mumbai",
        "state": "Maharashtra",
        "country": "India",
        "pincode": "400001"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 100,
    "totalPages": 4
  },
  "message": "Tenants retrieved successfully"
}
```

**Features**:
- Search by name, domain, email
- Filter by status and plan
- Pagination
- Stats cards (Total, Active, Suspended, Total Users)
- Actions: View, Edit, Delete, Suspend

**Navigation**:
- Click "Add Tenant" → `/tenants/new`
- Click tenant row → `/tenants/[id]`
- Click "Edit" → `/tenants/[id]/edit` (if exists)

---

### 4. Create Tenant (`/tenants/new`)
**File**: `app/tenants/new/page.tsx`  
**Purpose**: Create new tenant with complete form  
**API Calls**:
- `POST /api/tenants`

**Request Payload**:
```typescript
{
  name: string                    // Required
  email: string                   // Required, valid email
  subdomain?: string              // Optional, auto-generated if empty
  phone?: string
  address?: {
    street?: string
    city?: string
    state?: string
    country?: string
    pincode?: string
  }
  plan?: 'Trial' | 'Basic' | 'Professional' | 'Enterprise' | 'Enterprise Plus'  // Default: 'Basic'
  modules?: string[]              // ['hr', 'crm', 'financial', 'inventory', 'sales', ...]
  timezone?: string               // Default: 'Asia/Kolkata'
  currency?: string               // Default: 'INR'
  language?: string               // Default: 'en'
  dateFormat?: string            // Default: 'DD/MM/YYYY'
  primaryContact?: string
  primaryEmail?: string
  primaryPhone?: string
}
```

**Response (201 Created)**:
```json
{
  "success": true,
  "data": {
    "id": "new-tenant-id",
    "name": "Tenant Name",
    "domain": "tenant.etelios.com",
    "subdomain": "tenant",
    "email": "admin@tenant.com",
    "status": "active",
    "plan": "Basic",
    "createdAt": "2024-01-20T10:00:00.000Z"
  },
  "message": "Tenant created successfully"
}
```

**Response (400 Validation Error)**:
```json
{
  "success": false,
  "error": "VALIDATION_ERROR",
  "message": "Validation failed",
  "errors": ["name is required", "email must be a valid email"]
}
```

**Response (409 Conflict)**:
```json
{
  "success": false,
  "error": "TENANT_EXISTS",
  "message": "Tenant already exists",
  "details": "A tenant with this email, domain, or subdomain already exists"
}
```

**Features**:
- Form validation (name, email required)
- Email format validation
- Plan selection (Trial, Basic, Professional, Enterprise, Enterprise Plus)
- Module selection (HR, CRM, Financial, Inventory, Sales, Purchase, Analytics, Reports)
- Address fields (street, city, state, country, pincode)
- Settings (timezone, currency, language, dateFormat)
- Auto-generates subdomain from name if not provided

**Navigation**:
- On success → `/tenants` or `/tenants/[id]`
- Cancel → `/tenants`

---

### 5. Tenant Details (`/tenants/[id]`)
**File**: `app/tenants/[id]/page.tsx`  
**Purpose**: View and edit tenant details  
**API Calls**:
- `GET /api/tenants/[id]` - Get tenant details
- `PUT /api/tenants/[id]` - Update tenant

**GET Request**:
```
GET /api/tenants/{id}
Headers: Authorization: Bearer {token}
```

**GET Response (200 OK)**:
```json
{
  "success": true,
  "data": {
    "id": "tenant-id",
    "name": "Tenant Name",
    "domain": "tenant.etelios.com",
    "subdomain": "tenant",
    "email": "admin@tenant.com",
    "phone": "+91-9876543210",
    "status": "active",
    "plan": "Enterprise",
    "users": 150,
    "modules": ["hr", "crm", "financial"],
    "address": {
      "street": "123 Street",
      "city": "Mumbai",
      "state": "Maharashtra",
      "country": "India",
      "pincode": "400001"
    },
    "createdAt": "2024-01-15T10:00:00.000Z",
    "lastActive": "2024-12-19T15:30:00.000Z",
    "revenue": 25000,
    "primaryColor": "#3B82F6",
    "secondaryColor": "#1E40AF"
  },
  "message": "Tenant retrieved successfully"
}
```

**PUT Request**:
```
PUT /api/tenants/{id}
Headers: Authorization: Bearer {token}
Body: { ...tenant fields to update }
```

**PUT Response (200 OK)**:
```json
{
  "success": true,
  "data": { ...updated tenant },
  "message": "Tenant updated successfully"
}
```

**Features**:
- View tenant information
- Edit mode (inline editing)
- Status badge (active/inactive/suspended)
- Plan display
- User count
- Revenue display
- Last active timestamp

**Navigation**:
- Click "Edit" → Edit mode
- Click "Branding" → `/tenants/[id]/branding`
- Back → `/tenants`

---

### 6. Tenant Branding (`/tenants/[id]/branding`)
**File**: `app/tenants/[id]/branding/page.tsx`  
**Purpose**: Manage tenant branding (logo, colors)  
**API Calls**:
- `GET /api/tenants/[id]` - Get tenant (includes branding)
- `PUT /api/tenants/[id]` - Update branding

**Features**:
- Logo upload
- Primary color picker
- Secondary color picker
- Preview branding
- Save branding settings

---

### 7. Users Management (`/users`)
**File**: `app/users/page.tsx`  
**Purpose**: List and manage all users across tenants  
**API Calls**:
- `GET /api/users?page=1&limit=25&search=&role=&status=&tenantId=`

**Request Parameters**:
```typescript
{
  page?: number      // Default: 1
  limit?: number     // Default: 25
  search?: string     // Search by name, email
  role?: string       // Filter by role
  status?: string     // 'active' | 'inactive' | 'suspended' | 'all'
  tenantId?: string   // Filter by tenant
}
```

**Response Format**:
```json
{
  "success": true,
  "data": [
    {
      "id": "user-id",
      "name": "John Doe",
      "email": "john@company.com",
      "role": "Admin",
      "store": "Store A",
      "status": "active",
      "lastLogin": "2024-12-19T10:30:00Z",
      "createdAt": "2024-01-15"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 100,
    "totalPages": 4
  },
  "message": "Users retrieved successfully"
}
```

**Features**:
- Search by name, email, ID
- Filter by role, store, status
- Bulk selection
- Actions: View, Edit, Delete, Suspend, Reset Password
- Status badges (active/inactive/suspended)

**Navigation**:
- Click user → User details (if page exists)
- Click "Edit" → Edit user (if page exists)

---

### 8. Roles Management (`/roles`)
**File**: `app/roles/page.tsx`  
**Purpose**: Manage roles and permissions  
**API Calls**:
- `GET /api/roles` - Get all roles
- `POST /api/roles` - Create role
- `GET /api/roles/[id]` - Get role details
- `PUT /api/roles/[id]` - Update role
- `DELETE /api/roles/[id]` - Delete role

**GET /api/roles Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "role-id",
      "name": "HR Manager",
      "code": "HR_MANAGER",
      "description": "Manages HR operations",
      "permissions": [
        {
          "id": "manage_employees",
          "name": "Manage Employees",
          "category": "hr_management",
          "checked": true
        }
      ],
      "modules": ["hr"],
      "createdAt": "2024-01-15T10:00:00.000Z"
    }
  ],
  "message": "Roles retrieved successfully"
}
```

**POST /api/roles Request**:
```json
{
  "name": "Role Name",
  "code": "ROLE_CODE",
  "description": "Role description",
  "permissions": ["permission1", "permission2"],
  "modules": ["hr", "crm"]
}
```

**Features**:
- Create, edit, delete roles
- Permission management
- Module assignment
- Role hierarchy

---

### 9. Organizations (`/organizations`)
**File**: `app/organizations/page.tsx`  
**Purpose**: Manage organizations (sub-entities within tenants)  
**API Calls**:
- `GET /api/organizations?page=1&limit=25&search=&type=&tenantId=&status=`
- `POST /api/organizations` - Create organization
- `GET /api/organizations/[id]` - Get organization
- `PUT /api/organizations/[id]` - Update organization
- `DELETE /api/organizations/[id]` - Delete organization

**Features**:
- List organizations
- Create new organization
- Edit organization
- Delete organization
- Filter by type, tenant, status

---

### 10. Security Dashboard (`/security/dashboard`)
**File**: `app/security/dashboard/page.tsx`  
**Purpose**: Security overview dashboard  
**API Calls**: None (static page with placeholders)

**Features**:
- Security stats cards
- Recent security events
- Threat overview
- Compliance status

---

### 11-23. Security Pages (13 pages)

#### 11. Security Overview (`/security`)
**File**: `app/security/page.tsx`  
**Purpose**: Main security hub with navigation to all security features

#### 12. Security Access (`/security/access`)
**File**: `app/security/access/page.tsx`  
**Purpose**: Access control management

#### 13. Security Audit (`/security/audit`)
**File**: `app/security/audit/page.tsx`  
**Purpose**: Security audit logs

#### 14. Security Compliance (`/security/compliance`)
**File**: `app/security/compliance/page.tsx`  
**Purpose**: Compliance management

#### 15. Security Data Protection (`/security/data-protection`)
**File**: `app/security/data-protection/page.tsx`  
**Purpose**: Data protection policies

#### 16. Security Encryption (`/security/encryption`)
**File**: `app/security/encryption/page.tsx`  
**Purpose**: Encryption settings

#### 17. Security Incidents (`/security/incidents`)
**File**: `app/security/incidents/page.tsx`  
**Purpose**: Security incident management

#### 18. Security Monitoring (`/security/monitoring`)
**File**: `app/security/monitoring/page.tsx`  
**Purpose**: Real-time security monitoring

#### 19. Security Penetration (`/security/penetration`)
**File**: `app/security/penetration/page.tsx`  
**Purpose**: Penetration testing results

#### 20. Security Policies (`/security/policies`)
**File**: `app/security/policies/page.tsx`  
**Purpose**: Security policy management

#### 21. Security Reporting (`/security/reporting`)
**File**: `app/security/reporting/page.tsx`  
**Purpose**: Security reports

#### 22. Security Risk (`/security/risk`)
**File**: `app/security/risk/page.tsx`  
**Purpose**: Risk assessment

#### 23. Security Threats (`/security/threats`)
**File**: `app/security/threats/page.tsx`  
**Purpose**: Threat management

#### 24. Security Training (`/security/training`)
**File**: `app/security/training/page.tsx`  
**Purpose**: Security training materials

#### 25. Security Vulnerabilities (`/security/vulnerabilities`)
**File**: `app/security/vulnerabilities/page.tsx`  
**Purpose**: Vulnerability scanning and management

---

### 26-40. System Management Pages (15 pages)

#### 26. System Overview (`/system`)
**File**: `app/system/page.tsx`  
**Purpose**: System management hub with module cards

**Navigation Cards**:
- System Monitoring → `/system/monitoring`
- Performance Analytics → `/system/performance`
- Backup Management → `/system/backup`
- System Logs → `/system/logs`
- System Maintenance → `/system/maintenance`
- Health Check → `/system/health-check`
- And more...

#### 27. System Audit (`/system/audit`)
**File**: `app/system/audit/page.tsx`  
**Purpose**: System audit logs

#### 28. System Backup (`/system/backup`)
**File**: `app/system/backup/page.tsx`  
**Purpose**: Backup management

#### 29. System Backup Schedule (`/system/backup-schedule`)
**File**: `app/system/backup-schedule/page.tsx`  
**Purpose**: Schedule automated backups

#### 30. System Configuration (`/system/configuration`)
**File**: `app/system/configuration/page.tsx`  
**Purpose**: System configuration settings

#### 31. System Health Check (`/system/health-check`)
**File**: `app/system/health-check/page.tsx`  
**Purpose**: System health monitoring

**API Calls**:
- `GET /api/health` - Health check

**Response**:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-20T10:00:00.000Z",
  "service": "admin",
  "version": "1.0.0",
  "uptime": 86400,
  "environment": "production",
  "memory": {
    "used": 256,
    "total": 512
  }
}
```

#### 32. System Integrations (`/system/integrations`)
**File**: `app/system/integrations/page.tsx`  
**Purpose**: System integrations management

#### 33. System Licensing (`/system/licensing`)
**File**: `app/system/licensing/page.tsx`  
**Purpose**: License management

#### 34. System Logs (`/system/logs`)
**File**: `app/system/logs/page.tsx`  
**Purpose**: View system logs

#### 35. System Maintenance (`/system/maintenance`)
**File**: `app/system/maintenance/page.tsx`  
**Purpose**: Schedule maintenance windows

#### 36. System Monitoring (`/system/monitoring`)
**File**: `app/system/monitoring/page.tsx`  
**Purpose**: Real-time system monitoring

**API Calls**:
- `GET /api/metrics?period=24h` - System metrics

**Response**:
```json
{
  "success": true,
  "data": {
    "cpu": 45.2,
    "memory": 67.8,
    "disk": 34.5,
    "network": {
      "inbound": 1024,
      "outbound": 2048
    },
    "requests": {
      "total": 10000,
      "success": 9800,
      "error": 200
    }
  }
}
```

#### 37. System Patches (`/system/patches`)
**File**: `app/system/patches/page.tsx`  
**Purpose**: System patch management

#### 38. System Performance (`/system/performance`)
**File**: `app/system/performance/page.tsx`  
**Purpose**: Performance analytics

#### 39. System Restore Points (`/system/restore-points`)
**File**: `app/system/restore-points/page.tsx`  
**Purpose**: Manage restore points

#### 40. System Security (`/system/security`)
**File**: `app/system/security/page.tsx`  
**Purpose**: System-level security settings

#### 41. System Updates (`/system/updates`)
**File**: `app/system/updates/page.tsx`  
**Purpose**: System update management

---

### 42-54. Integration Pages (13 pages)

#### 42. Integration Analytics (`/integration/analytics`)
**File**: `app/integration/analytics/page.tsx`  
**Purpose**: Integration analytics

#### 43. Integration APIs (`/integration/apis`)
**File**: `app/integration/apis/page.tsx`  
**Purpose**: API management

#### 44. Integration Custom (`/integration/custom`)
**File**: `app/integration/custom/page.tsx`  
**Purpose**: Custom integrations

#### 45. Integration Deployment (`/integration/deployment`)
**File**: `app/integration/deployment/page.tsx`  
**Purpose**: Integration deployment

#### 46. Integration Docs (`/integration/docs`)
**File**: `app/integration/docs/page.tsx`  
**Purpose**: Integration documentation

#### 47. Integration Errors (`/integration/errors`)
**File**: `app/integration/errors/page.tsx`  
**Purpose**: Integration error logs

#### 48. Integration Monitoring (`/integration/monitoring`)
**File**: `app/integration/monitoring/page.tsx`  
**Purpose**: Integration monitoring

#### 49. Integration Performance (`/integration/performance`)
**File**: `app/integration/performance/page.tsx`  
**Purpose**: Integration performance metrics

#### 50. Integration Security (`/integration/security`)
**File**: `app/integration/security/page.tsx`  
**Purpose**: Integration security

#### 51. Integration Sync (`/integration/sync`)
**File**: `app/integration/sync/page.tsx`  
**Purpose**: Data synchronization

#### 52. Integration Testing (`/integration/testing`)
**File**: `app/integration/testing/page.tsx`  
**Purpose**: Integration testing

#### 53. Integration Third-Party (`/integration/third-party`)
**File**: `app/integration/third-party/page.tsx`  
**Purpose**: Third-party integrations

#### 54. Integration Troubleshooting (`/integration/troubleshooting`)
**File**: `app/integration/troubleshooting/page.tsx`  
**Purpose**: Troubleshooting guide

#### 55. Integration Versions (`/integration/versions`)
**File**: `app/integration/versions/page.tsx`  
**Purpose**: Integration version management

#### 56. Integration Webhooks (`/integration/webhooks`)
**File**: `app/integration/webhooks/page.tsx`  
**Purpose**: Webhook management

**API Calls**:
- `GET /api/integrations?tenantId=&provider=&status=`
- `POST /api/integrations` - Create integration

---

### 57-69. Tenant-Specific Pages (13 pages)

#### 57. Tenant Dashboard (`/tenant/dashboard`)
**File**: `app/tenant/dashboard/page.tsx`  
**Purpose**: Tenant-specific dashboard

**API Calls**:
- `GET /api/admin/tenants/dashboard` (if exists)
- `GET /api/tenants` - Get tenant list

**Features**:
- Current tenant info
- All tenants list
- Tenant stats
- Recent activities

#### 58. Tenant Analytics (`/tenant/analytics`)
**File**: `app/tenant/analytics/page.tsx`  
**Purpose**: Tenant analytics

#### 59. Tenant Backup (`/tenant/backup`)
**File**: `app/tenant/backup/page.tsx`  
**Purpose**: Tenant backup management

#### 60. Tenant Billing (`/tenant/billing`)
**File**: `app/tenant/billing/page.tsx`  
**Purpose**: Tenant billing information

#### 61. Tenant Branches (`/tenant/branches`)
**File**: `app/tenant/branches/page.tsx`  
**Purpose**: Manage tenant branches/stores

**API Calls**:
- `GET /api/branches?limit=100&search=&status=&nature=`
- `POST /api/branches` - Create branch
- `GET /api/branches/[id]` - Get branch
- `PUT /api/branches/[id]` - Update branch
- `DELETE /api/branches/[id]` - Delete branch

#### 62. Tenant Branding (`/tenant/branding`)
**File**: `app/tenant/branding/page.tsx`  
**Purpose**: Tenant branding customization

#### 63. Tenant Compliance (`/tenant/compliance`)
**File**: `app/tenant/compliance/page.tsx`  
**Purpose**: Tenant compliance management

#### 64. Tenant Isolation (`/tenant/isolation`)
**File**: `app/tenant/isolation/page.tsx`  
**Purpose**: Tenant data isolation settings

#### 65. Tenant Limits (`/tenant/limits`)
**File**: `app/tenant/limits/page.tsx`  
**Purpose**: Resource limits and quotas

#### 66. Tenant Migration (`/tenant/migration`)
**File**: `app/tenant/migration/page.tsx`  
**Purpose**: Tenant migration tools

#### 67. Tenant Onboarding (`/tenant/onboarding`)
**File**: `app/tenant/onboarding/page.tsx`  
**Purpose**: Tenant onboarding wizard

#### 68. Tenant Restore (`/tenant/restore`)
**File**: `app/tenant/restore/page.tsx`  
**Purpose**: Restore tenant from backup

#### 69. Tenant Scaling (`/tenant/scaling`)
**File**: `app/tenant/scaling/page.tsx`  
**Purpose**: Scale tenant resources

#### 70. Tenant Security (`/tenant/security`)
**File**: `app/tenant/security/page.tsx`  
**Purpose**: Tenant security settings

#### 71. Tenant Settings (`/tenant/settings`)
**File**: `app/tenant/settings/page.tsx`  
**Purpose**: Tenant configuration

#### 72. Tenant Usage (`/tenant/usage`)
**File**: `app/tenant/usage/page.tsx`  
**Purpose**: Resource usage metrics

---

### 73-75. Reports & Analytics (3 pages)

#### 73. Reports List (`/reports`)
**File**: `app/reports/page.tsx`  
**Purpose**: List all available reports

**Features**:
- Report cards with module, type, size
- Filter by module
- Download reports
- View report details

**Navigation**:
- Click report → `/reports/[id]`

#### 74. Report Details (`/reports/[id]`)
**File**: `app/reports/[id]/page.tsx`  
**Purpose**: View specific report

#### 75. Analytics Dashboard (`/analytics`)
**File**: `app/analytics/page.tsx`  
**Purpose**: Platform analytics

**API Calls**:
- `GET /api/analytics?timeRange=7d`

**Request Parameters**:
```typescript
{
  timeRange?: '24h' | '7d' | '30d' | '90d' | '1y'  // Default: '7d'
}
```

**Response**:
```json
{
  "users": {
    "total": 1000,
    "active": 750,
    "new": 50
  },
  "tenants": {
    "total": 25,
    "active": 20,
    "new": 2
  },
  "revenue": {
    "total": 500000,
    "monthly": 50000,
    "growth": 12.5
  },
  "apiCalls": {
    "total": 100000,
    "success": 98000,
    "error": 2000
  }
}
```

---

### 76-78. Theme & Branding (3 pages)

#### 76. Theme Manager (`/theme-manager`)
**File**: `app/theme-manager/page.tsx`  
**Purpose**: Manage themes for tenants

#### 77. Theme Customizer (`/theme-customizer`)
**File**: `app/theme-customizer/page.tsx`  
**Purpose**: Customize theme settings

#### 78. Tenant Branding (`/tenant-branding`)
**File**: `app/tenant-branding/page.tsx`  
**Purpose**: Global tenant branding settings

---

### 79-84. Other Pages (6 pages)

#### 79. Audit Logs (`/audit`)
**File**: `app/audit/page.tsx`  
**Purpose**: View audit logs

**API Calls**:
- `GET /api/audit-logs?page=1&limit=25&userId=&tenantId=&action=&resource=&dateFrom=&dateTo=`

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "log-id",
      "userId": "user-id",
      "tenantId": "tenant-id",
      "action": "CREATE",
      "resource": "tenant",
      "resourceId": "tenant-id",
      "timestamp": "2024-01-20T10:00:00.000Z",
      "ipAddress": "192.168.1.1",
      "userAgent": "Mozilla/5.0...",
      "details": {}
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 1000,
    "totalPages": 40
  }
}
```

#### 80. Activity Log (`/activity-log`)
**File**: `app/activity-log/page.tsx`  
**Purpose**: Recent activities

**API Calls**:
- `GET /api/activities?limit=10`

**Response**:
```json
[
  {
    "id": "activity-id",
    "type": "tenant",
    "action": "Created",
    "user": "Admin User",
    "tenant": "Tenant Name",
    "timestamp": "2024-01-20T10:00:00.000Z",
    "status": "success",
    "details": "Tenant created successfully"
  }
]
```

#### 81. Login Analytics (`/login-analytics`)
**File**: `app/login-analytics/page.tsx`  
**Purpose**: Login analytics and statistics

#### 82. Domain Mapping (`/domain-mapping`)
**File**: `app/domain-mapping/page.tsx`  
**Purpose**: Map custom domains to tenants

#### 83. Billing (`/billing`)
**File**: `app/billing/page.tsx`  
**Purpose**: Billing dashboard

**API Calls**:
- `GET /api/admin/billing?tenantId=&timeRange=`

#### 84. Settings (`/settings`)
**File**: `app/settings/page.tsx`  
**Purpose**: Platform settings

**API Calls**:
- `GET /api/settings?category=&tenantId=`
- `PUT /api/settings` - Update settings
- `GET /api/settings/[key]` - Get specific setting
- `PUT /api/settings/[key]` - Update specific setting
- `GET /api/settings/system` - Get system settings

---

## 🔌 All API Routes (28 Routes) - Detailed

### 1. Tenants API (`/api/tenants`)

#### GET /api/tenants
**File**: `app/api/tenants/route.ts`  
**Method**: GET  
**Purpose**: Get all tenants with pagination and filters

**Query Parameters**:
```typescript
{
  page?: number      // Default: 1
  limit?: number     // Default: 25
  search?: string     // Search by name, domain, email
  status?: string     // 'active' | 'inactive' | 'suspended' | 'all'
  plan?: string       // 'Trial' | 'Basic' | 'Professional' | 'Enterprise' | 'all'
}
```

**Backend Endpoints Tried**:
1. `${ADMIN_API_URL}/tenants?{params}`
2. `${BACKEND_API_URL}/admin/tenants?{params}`
3. `${API_BASE_URL}/api/admin/tenants?{params}`

**Response (200 OK)**:
```json
{
  "success": true,
  "data": [ /* tenant array */ ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 100,
    "totalPages": 4
  },
  "message": "Tenants retrieved successfully"
}
```

**Response (404 Not Found)**:
```json
{
  "success": true,
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 0,
    "totalPages": 0
  },
  "message": "No tenants found"
}
```

**Response (429 Rate Limit)**:
```json
{
  "success": false,
  "error": "Rate limit exceeded",
  "message": "Too many requests. Please try again later."
}
```

**Response (503 Service Unavailable)**:
```json
{
  "success": false,
  "error": "Failed to fetch tenants from backend",
  "message": "Backend API is unavailable. Please try again later."
}
```

---

#### POST /api/tenants
**Method**: POST  
**Purpose**: Create new tenant

**Request Body**:
```json
{
  "name": "Tenant Name",              // Required
  "email": "admin@tenant.com",        // Required, valid email
  "subdomain": "tenant",              // Optional, auto-generated
  "phone": "+91-9876543210",          // Optional
  "address": {                        // Optional
    "street": "123 Street",
    "city": "Mumbai",
    "state": "Maharashtra",
    "country": "India",
    "pincode": "400001"
  },
  "plan": "Basic",                    // Optional, default: "Basic"
  "modules": ["hr", "crm"],           // Optional
  "timezone": "Asia/Kolkata",          // Optional, default: "Asia/Kolkata"
  "currency": "INR",                  // Optional, default: "INR"
  "language": "en",                    // Optional, default: "en"
  "dateFormat": "DD/MM/YYYY",         // Optional, default: "DD/MM/YYYY"
  "primaryContact": "Contact Name",   // Optional
  "primaryEmail": "contact@tenant.com", // Optional
  "primaryPhone": "+91-9876543210"    // Optional
}
```

**Backend Endpoints Tried**:
1. `${BACKEND_API_URL}/tenants` (Primary per documentation)
2. `${API_BASE_URL}/api/tenants`
3. `${ADMIN_API_URL}/tenants`
4. `${BACKEND_API_URL}/admin/tenants`

**Response (201 Created)**:
```json
{
  "success": true,
  "data": {
    "id": "new-tenant-id",
    "name": "Tenant Name",
    "domain": "tenant.etelios.com",
    "subdomain": "tenant",
    "email": "admin@tenant.com",
    "status": "active",
    "plan": "Basic",
    "createdAt": "2024-01-20T10:00:00.000Z"
  },
  "message": "Tenant created successfully"
}
```

**Response (400 Validation Error)**:
```json
{
  "success": false,
  "error": "VALIDATION_ERROR",
  "message": "Validation failed",
  "errors": ["name is required", "email must be a valid email"]
}
```

**Response (409 Conflict)**:
```json
{
  "success": false,
  "error": "TENANT_EXISTS",
  "message": "Tenant already exists",
  "details": "A tenant with this email, domain, or subdomain already exists"
}
```

**Response (401 Unauthorized)**:
```json
{
  "success": false,
  "error": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

**Response (403 Forbidden)**:
```json
{
  "success": false,
  "error": "FORBIDDEN",
  "message": "Insufficient permissions"
}
```

**Response (404 Endpoint Not Found)**:
```json
{
  "success": false,
  "error": "ENDPOINT_NOT_FOUND",
  "message": "Tenant creation endpoint is not available. Please contact administrator."
}
```

**Response (503 Service Unavailable)**:
```json
{
  "success": false,
  "error": "SERVICE_UNAVAILABLE",
  "message": "Backend API is unavailable. Tenant was not saved. Please try again later."
}
```

---

#### PUT /api/tenants
**Method**: PUT  
**Purpose**: Update tenant

**Request Body**:
```json
{
  "id": "tenant-id",                  // Required
  "name": "Updated Name",             // Optional
  "email": "new@tenant.com",          // Optional
  "status": "active",                 // Optional
  "plan": "Enterprise",               // Optional
  // ... other fields
}
```

**Response (200 OK)**:
```json
{
  "success": true,
  "data": { /* updated tenant */ },
  "message": "Tenant updated successfully"
}
```

---

#### DELETE /api/tenants
**Method**: DELETE  
**Purpose**: Delete tenant

**Query Parameters**:
```typescript
{
  id: string  // Required
}
```

**Response (200 OK)**:
```json
{
  "success": true,
  "message": "Tenant deleted successfully"
}
```

---

### 2. Tenant by ID API (`/api/tenants/[id]`)

#### GET /api/tenants/[id]
**File**: `app/api/tenants/[id]/route.ts`  
**Method**: GET  
**Purpose**: Get tenant by ID

**Response (200 OK)**:
```json
{
  "success": true,
  "data": { /* tenant object */ },
  "message": "Tenant retrieved successfully"
}
```

**Response (404 Not Found)**:
```json
{
  "success": false,
  "error": "Tenant with ID {id} not found",
  "message": "Tenant not found"
}
```

---

#### PUT /api/tenants/[id]
**Method**: PUT  
**Purpose**: Update tenant by ID

**Request Body**: Same as PUT /api/tenants

**Response**: Same as PUT /api/tenants

---

#### DELETE /api/tenants/[id]
**Method**: DELETE  
**Purpose**: Delete tenant by ID

**Response**: Same as DELETE /api/tenants

---

### 3. Tenant Suspend API (`/api/tenants/[id]/suspend`)

#### POST /api/tenants/[id]/suspend
**File**: `app/api/tenants/[id]/suspend/route.ts`  
**Method**: POST  
**Purpose**: Suspend a tenant

**Request Body**:
```json
{
  "reason": "Suspended by admin",           // Optional
  "suspensionDate": "2024-01-20"            // Optional, ISO date
}
```

**Response (200 OK)**:
```json
{
  "success": true,
  "data": { /* updated tenant with status: 'suspended' */ },
  "message": "Tenant suspended successfully"
}
```

---

### 4. Tenant Stats API (`/api/tenants/stats`)

#### GET /api/tenants/stats
**File**: `app/api/tenants/stats/route.ts`  
**Method**: GET  
**Purpose**: Get tenant statistics

**Response (200 OK)**:
```json
{
  "success": true,
  "data": {
    "total": 100,
    "active": 80,
    "inactive": 15,
    "suspended": 5,
    "byPlan": {
      "Trial": 10,
      "Basic": 40,
      "Professional": 30,
      "Enterprise": 15,
      "Enterprise Plus": 5
    }
  },
  "message": "Tenant statistics retrieved successfully"
}
```

**Response (404 Not Found)**:
```json
{
  "success": true,
  "data": {
    "total": 0,
    "active": 0,
    "inactive": 0,
    "suspended": 0,
    "byPlan": {}
  },
  "message": "No tenant statistics available"
}
```

---

### 5. Users API (`/api/users`)

#### GET /api/users
**File**: `app/api/users/route.ts`  
**Method**: GET  
**Purpose**: Get all users

**Query Parameters**:
```typescript
{
  page?: number      // Default: 1
  limit?: number     // Default: 25
  search?: string     // Search by name, email
  role?: string       // Filter by role
  status?: string     // 'active' | 'inactive' | 'suspended' | 'all'
  tenantId?: string   // Filter by tenant
}
```

**Response (200 OK)**:
```json
{
  "success": true,
  "data": [
    {
      "id": "user-id",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@company.com",
      "role": "Admin",
      "tenantId": "tenant-id",
      "status": "active",
      "lastLogin": "2024-12-19T10:30:00Z",
      "createdAt": "2024-01-15T10:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 100,
    "totalPages": 4
  },
  "message": "Users retrieved successfully"
}
```

---

#### POST /api/users
**Method**: POST  
**Purpose**: Create new user

**Request Body**:
```json
{
  "firstName": "John",              // Required (or name)
  "lastName": "Doe",                // Required (or name)
  "name": "John Doe",               // Alternative to firstName/lastName
  "email": "john@company.com",     // Required
  "role": "admin",                  // Required
  "tenantId": "tenant-id",         // Required
  "modules": ["hr", "crm"],        // Optional
  "permissions": ["permission1"]   // Optional
}
```

**Response (201 Created)**:
```json
{
  "success": true,
  "data": { /* created user */ },
  "message": "User created successfully"
}
```

**Response (400 Validation Error)**:
```json
{
  "success": false,
  "error": "name or firstName is required",
  "message": "Validation failed"
}
```

---

#### PUT /api/users
**Method**: PUT  
**Purpose**: Update user

**Request Body**:
```json
{
  "id": "user-id",                  // Required
  "firstName": "John",              // Optional
  "lastName": "Doe",                 // Optional
  "email": "new@company.com",       // Optional
  "role": "manager",                 // Optional
  // ... other fields
}
```

**Response (200 OK)**:
```json
{
  "success": true,
  "data": { /* updated user */ },
  "message": "User updated successfully"
}
```

---

#### DELETE /api/users
**Method**: DELETE  
**Purpose**: Delete user

**Query Parameters**:
```typescript
{
  id: string  // Required
}
```

**Response (200 OK)**:
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

---

### 6. User by ID API (`/api/users/[id]`)

#### GET /api/users/[id]
**File**: `app/api/users/[id]/route.ts`  
**Method**: GET  
**Purpose**: Get user by ID

**Response (200 OK)**:
```json
{
  "success": true,
  "data": { /* user object */ },
  "message": "User retrieved successfully"
}
```

---

#### PUT /api/users/[id]
**Method**: PUT  
**Purpose**: Update user by ID

**Request Body**: Same as PUT /api/users

**Response**: Same as PUT /api/users

---

#### DELETE /api/users/[id]
**Method**: DELETE  
**Purpose**: Delete user by ID

**Response**: Same as DELETE /api/users

---

### 7. User Suspend API (`/api/users/[id]/suspend`)

#### POST /api/users/[id]/suspend
**File**: `app/api/users/[id]/suspend/route.ts`  
**Method**: POST  
**Purpose**: Suspend a user

**Request Body**:
```json
{
  "reason": "Suspended by admin"  // Optional
}
```

**Response (200 OK)**:
```json
{
  "success": true,
  "data": { /* updated user with status: 'suspended' */ },
  "message": "User suspended successfully"
}
```

---

### 8. User Reset Password API (`/api/users/[id]/reset-password`)

#### POST /api/users/[id]/reset-password
**File**: `app/api/users/[id]/reset-password/route.ts`  
**Method**: POST  
**Purpose**: Reset user password

**Request Body**:
```json
{
  "newPassword": "NewPassword123!",  // Required
  "forceChange": true                // Optional, default: true
}
```

**Response (200 OK)**:
```json
{
  "success": true,
  "message": "Password reset successfully"
}
```

---

### 9. User Stats API (`/api/users/stats`)

#### GET /api/users/stats
**File**: `app/api/users/stats/route.ts`  
**Method**: GET  
**Purpose**: Get user statistics

**Response (200 OK)**:
```json
{
  "success": true,
  "data": {
    "total": 1000,
    "active": 750,
    "inactive": 200,
    "suspended": 50
  },
  "message": "User statistics retrieved successfully"
}
```

---

### 10. Roles API (`/api/roles`)

#### GET /api/roles
**File**: `app/api/roles/route.ts`  
**Method**: GET  
**Purpose**: Get all roles

**Response (200 OK)**:
```json
{
  "success": true,
  "data": [
    {
      "id": "role-id",
      "name": "HR Manager",
      "code": "HR_MANAGER",
      "description": "Manages HR operations",
      "permissions": ["manage_employees", "view_reports"],
      "modules": ["hr"],
      "createdAt": "2024-01-15T10:00:00.000Z"
    }
  ],
  "message": "Roles retrieved successfully"
}
```

---

#### POST /api/roles
**Method**: POST  
**Purpose**: Create role

**Request Body**:
```json
{
  "name": "Role Name",              // Required
  "code": "ROLE_CODE",              // Required
  "description": "Role description", // Optional
  "permissions": ["perm1", "perm2"], // Optional
  "modules": ["hr", "crm"]         // Optional
}
```

**Response (201 Created)**:
```json
{
  "success": true,
  "data": { /* created role */ },
  "message": "Role created successfully"
}
```

---

### 11. Role by ID API (`/api/roles/[id]`)

#### GET /api/roles/[id]
**File**: `app/api/roles/[id]/route.ts`  
**Method**: GET  
**Purpose**: Get role by ID

**Response (200 OK)**:
```json
{
  "success": true,
  "data": { /* role object */ },
  "message": "Role retrieved successfully"
}
```

---

#### PUT /api/roles/[id]
**Method**: PUT  
**Purpose**: Update role

**Request Body**: Same as POST /api/roles

**Response (200 OK)**:
```json
{
  "success": true,
  "data": { /* updated role */ },
  "message": "Role updated successfully"
}
```

---

#### DELETE /api/roles/[id]
**Method**: DELETE  
**Purpose**: Delete role

**Response (200 OK)**:
```json
{
  "success": true,
  "message": "Role deleted successfully"
}
```

**Response (403 Forbidden - System Role)**:
```json
{
  "success": false,
  "error": "Cannot delete system role",
  "message": "System roles cannot be deleted"
}
```

---

### 12. Organizations API (`/api/organizations`)

#### GET /api/organizations
**File**: `app/api/organizations/route.ts`  
**Method**: GET  
**Purpose**: Get all organizations

**Query Parameters**:
```typescript
{
  page?: number      // Default: 1
  limit?: number     // Default: 25
  search?: string
  type?: string
  tenantId?: string
  status?: string
}
```

**Response (200 OK)**:
```json
{
  "success": true,
  "data": [ /* organizations array */ ],
  "pagination": { /* pagination object */ },
  "message": "Organizations retrieved successfully"
}
```

---

#### POST /api/organizations
**Method**: POST  
**Purpose**: Create organization

**Request Body**:
```json
{
  "name": "Organization Name",     // Required
  "code": "ORG_CODE",              // Required
  "type": "Retail",                // Required
  "tenantId": "tenant-id",         // Required
  "address": { /* address object */ }, // Optional
  "status": "active"               // Optional
}
```

**Response (201 Created)**:
```json
{
  "success": true,
  "data": { /* created organization */ },
  "message": "Organization created successfully"
}
```

---

### 13. Organization by ID API (`/api/organizations/[id]`)

#### GET /api/organizations/[id]
**File**: `app/api/organizations/[id]/route.ts`  
**Method**: GET  
**Purpose**: Get organization by ID

**Response (200 OK)**:
```json
{
  "success": true,
  "data": { /* organization object */ },
  "message": "Organization retrieved successfully"
}
```

---

#### PUT /api/organizations/[id]
**Method**: PUT  
**Purpose**: Update organization

**Response (200 OK)**:
```json
{
  "success": true,
  "data": { /* updated organization */ },
  "message": "Organization updated successfully"
}
```

---

#### DELETE /api/organizations/[id]
**Method**: DELETE  
**Purpose**: Delete organization

**Response (200 OK)**:
```json
{
  "success": true,
  "message": "Organization deleted successfully"
}
```

---

### 14. Branches API (`/api/branches`)

#### GET /api/branches
**File**: `app/api/branches/route.ts`  
**Method**: GET  
**Purpose**: Get all branches/stores

**Query Parameters**:
```typescript
{
  limit?: number     // Default: 100
  search?: string
  status?: string
  nature?: string    // 'STORE' | 'WAREHOUSE' | 'OFFICE'
}
```

**Backend Endpoints**:
- `${BACKEND_API_URL}/hr/stores?{params}`
- `${HR_API_URL}/stores?{params}`
- `${API_BASE_URL}/api/hr/stores?{params}`

**Response (200 OK)**:
```json
{
  "success": true,
  "data": [
    {
      "id": "branch-id",
      "name": "Store Name",
      "code": "STORE-001",
      "address": "123 Street, Mumbai, Maharashtra - 400001",
      "latitude": 19.0760,
      "longitude": 72.8777,
      "googleMapsLink": "https://www.google.com/maps?q=19.0760,72.8777",
      "gst": "27ABCDE1234F1Z5",
      "gstPercentage": 18,
      "nature": "STORE",
      "useAsWarehouse": false,
      "status": "ACTIVE",
      "createdAt": "2024-01-15T10:00:00.000Z",
      "updatedAt": "2024-01-20T10:00:00.000Z"
    }
  ],
  "message": "Branches retrieved successfully"
}
```

---

#### POST /api/branches
**Method**: POST  
**Purpose**: Create branch/store

**Request Body**:
```json
{
  "name": "Store Name",             // Required
  "code": "STORE-001",              // Required
  "address": "123 Street, City",    // Required
  "gst": "27ABCDE1234F1Z5",        // Required
  "latitude": 19.0760,              // Optional
  "longitude": 72.8777,             // Optional
  "gstPercentage": 18,             // Optional
  "nature": "STORE",                // Optional, default: "STORE"
  "useAsWarehouse": false,          // Optional
  "status": "ACTIVE"                // Optional, default: "ACTIVE"
}
```

**Response (200 OK)**:
```json
{
  "success": true,
  "data": { /* created branch */ },
  "message": "Branch created successfully"
}
```

---

### 15. Branch by ID API (`/api/branches/[id]`)

#### GET /api/branches/[id]
**File**: `app/api/branches/[id]/route.ts`  
**Method**: GET  
**Purpose**: Get branch by ID

**Response (200 OK)**:
```json
{
  "success": true,
  "data": { /* branch object */ },
  "message": "Branch retrieved successfully"
}
```

---

#### PUT /api/branches/[id]
**Method**: PUT  
**Purpose**: Update branch

**Request Body**: Same as POST /api/branches

**Response (200 OK)**:
```json
{
  "success": true,
  "data": { /* updated branch */ },
  "message": "Branch updated successfully"
}
```

---

#### DELETE /api/branches/[id]
**Method**: DELETE  
**Purpose**: Delete branch

**Response (200 OK)**:
```json
{
  "success": true,
  "message": "Branch deleted successfully"
}
```

---

### 16. Platform Metrics API (`/api/platform/metrics`)

#### GET /api/platform/metrics
**File**: `app/api/platform/metrics/route.ts`  
**Method**: GET  
**Purpose**: Get platform-wide metrics

**Backend Endpoints**:
- `${ADMIN_API_URL}/platform/metrics`
- `${BACKEND_API_URL}/admin/platform/metrics`
- `${API_BASE_URL}/api/admin/platform/metrics`
- `${BACKEND_API_URL}/dashboard/superadmin`

**Response (200 OK)**:
```json
{
  "totalRevenue": 5000000,
  "totalUsers": 1000,
  "activeTenants": 25,
  "systemUptime": 99.9,
  "apiCalls": 100000,
  "storageUsed": 2100,
  "securityIncidents": 5,
  "performanceScore": 95
}
```

---

### 17. System Alerts API (`/api/system/alerts`)

#### GET /api/system/alerts
**File**: `app/api/system/alerts/route.ts`  
**Method**: GET  
**Purpose**: Get system alerts

**Response (200 OK)**:
```json
[
  {
    "id": "alert-id",
    "type": "warning",
    "title": "High CPU Usage",
    "message": "CPU usage is above 80%",
    "timestamp": "2024-01-20T10:00:00.000Z",
    "resolved": false
  }
]
```

---

### 18. Activities API (`/api/activities`)

#### GET /api/activities
**File**: `app/api/activities/route.ts`  
**Method**: GET  
**Purpose**: Get recent activities

**Query Parameters**:
```typescript
{
  limit?: number  // Default: 10
}
```

**Response (200 OK)**:
```json
[
  {
    "id": "activity-id",
    "type": "tenant",
    "action": "Created",
    "user": "Admin User",
    "tenant": "Tenant Name",
    "timestamp": "2024-01-20T10:00:00.000Z",
    "status": "success",
    "details": "Tenant created successfully"
  }
]
```

---

### 19. Analytics API (`/api/analytics`)

#### GET /api/analytics
**File**: `app/api/analytics/route.ts`  
**Method**: GET  
**Purpose**: Get analytics data

**Query Parameters**:
```typescript
{
  timeRange?: '24h' | '7d' | '30d' | '90d' | '1y'  // Default: '7d'
}
```

**Response (200 OK)**:
```json
{
  "users": {
    "total": 1000,
    "active": 750,
    "new": 50,
    "growth": 12.5
  },
  "tenants": {
    "total": 25,
    "active": 20,
    "new": 2,
    "growth": 8.0
  },
  "revenue": {
    "total": 500000,
    "monthly": 50000,
    "growth": 15.2
  },
  "apiCalls": {
    "total": 100000,
    "success": 98000,
    "error": 2000,
    "successRate": 98.0
  }
}
```

---

### 20. Metrics API (`/api/metrics`)

#### GET /api/metrics
**File**: `app/api/metrics/route.ts`  
**Method**: GET  
**Purpose**: Get system metrics

**Query Parameters**:
```typescript
{
  period?: '1h' | '24h' | '7d' | '30d'  // Default: '24h'
}
```

**Response (200 OK)**:
```json
{
  "success": true,
  "data": {
    "cpu": 45.2,
    "memory": 67.8,
    "disk": 34.5,
    "network": {
      "inbound": 1024,
      "outbound": 2048
    },
    "requests": {
      "total": 10000,
      "success": 9800,
      "error": 200
    }
  },
  "message": "System metrics retrieved successfully"
}
```

---

### 21. Audit Logs API (`/api/audit-logs`)

#### GET /api/audit-logs
**File**: `app/api/audit-logs/route.ts`  
**Method**: GET  
**Purpose**: Get audit logs

**Query Parameters**:
```typescript
{
  page?: number      // Default: 1
  limit?: number     // Default: 25
  userId?: string
  tenantId?: string
  action?: string    // 'CREATE' | 'UPDATE' | 'DELETE' | 'LOGIN' | etc.
  resource?: string  // 'tenant' | 'user' | 'role' | etc.
  dateFrom?: string  // ISO date
  dateTo?: string    // ISO date
}
```

**Response (200 OK)**:
```json
{
  "success": true,
  "data": [
    {
      "id": "log-id",
      "userId": "user-id",
      "tenantId": "tenant-id",
      "action": "CREATE",
      "resource": "tenant",
      "resourceId": "tenant-id",
      "timestamp": "2024-01-20T10:00:00.000Z",
      "ipAddress": "192.168.1.1",
      "userAgent": "Mozilla/5.0...",
      "details": {}
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 1000,
    "totalPages": 40
  },
  "message": "Audit logs retrieved successfully"
}
```

---

### 22. Integrations API (`/api/integrations`)

#### GET /api/integrations
**File**: `app/api/integrations/route.ts`  
**Method**: GET  
**Purpose**: Get integrations

**Query Parameters**:
```typescript
{
  tenantId?: string
  provider?: string
  status?: string
}
```

**Response (200 OK)**:
```json
{
  "success": true,
  "data": [
    {
      "id": "integration-id",
      "name": "Integration Name",
      "type": "api",
      "provider": "Provider Name",
      "status": "active",
      "tenantId": "tenant-id",
      "config": {},
      "createdAt": "2024-01-15T10:00:00.000Z"
    }
  ],
  "message": "Integrations retrieved successfully"
}
```

---

#### POST /api/integrations
**Method**: POST  
**Purpose**: Create integration

**Request Body**:
```json
{
  "name": "Integration Name",       // Required
  "type": "api",                    // Required
  "provider": "Provider Name",      // Required
  "tenantId": "tenant-id",         // Optional
  "config": { /* config object */ } // Optional
}
```

**Response (201 Created)**:
```json
{
  "success": true,
  "data": { /* created integration */ },
  "message": "Integration created successfully"
}
```

---

### 23. Notifications API (`/api/notifications`)

#### GET /api/notifications
**File**: `app/api/notifications/route.ts`  
**Method**: GET  
**Purpose**: Get notifications

**Query Parameters**:
```typescript
{
  page?: number      // Default: 1
  limit?: number     // Default: 25
  userId?: string
  tenantId?: string
  type?: string
  read?: boolean
  category?: string
}
```

**Response (200 OK)**:
```json
{
  "success": true,
  "data": [
    {
      "id": "notification-id",
      "userId": "user-id",
      "tenantId": "tenant-id",
      "type": "info",
      "category": "system",
      "title": "Notification Title",
      "message": "Notification message",
      "read": false,
      "createdAt": "2024-01-20T10:00:00.000Z"
    }
  ],
  "pagination": { /* pagination object */ },
  "message": "Notifications retrieved successfully"
}
```

---

### 24. Notification Read API (`/api/notifications/[id]/read`)

#### PUT /api/notifications/[id]/read
**File**: `app/api/notifications/[id]/read/route.ts`  
**Method**: PUT  
**Purpose**: Mark notification as read

**Response (200 OK)**:
```json
{
  "success": true,
  "data": { /* updated notification with read: true */ },
  "message": "Notification marked as read"
}
```

---

### 25. Settings API (`/api/settings`)

#### GET /api/settings
**File**: `app/api/settings/route.ts`  
**Method**: GET  
**Purpose**: Get system settings

**Query Parameters**:
```typescript
{
  category?: string   // Filter by category
  tenantId?: string   // Filter by tenant
}
```

**Response (200 OK)**:
```json
{
  "success": true,
  "data": {
    "general": {
      "appName": "Etelios ERP",
      "timezone": "Asia/Kolkata"
    },
    "security": {
      "passwordPolicy": {
        "minLength": 8,
        "requireUppercase": true
      }
    }
  },
  "message": "Settings retrieved successfully"
}
```

---

### 26. Setting by Key API (`/api/settings/[key]`)

#### GET /api/settings/[key]
**File**: `app/api/settings/[key]/route.ts`  
**Method**: GET  
**Purpose**: Get specific setting by key

**Response (200 OK)**:
```json
{
  "success": true,
  "data": {
    "key": "setting-key",
    "value": "setting-value",
    "category": "general"
  },
  "message": "Setting retrieved successfully"
}
```

---

#### PUT /api/settings/[key]
**Method**: PUT  
**Purpose**: Update specific setting

**Request Body**:
```json
{
  "value": "new-value"
}
```

**Response (200 OK)**:
```json
{
  "success": true,
  "data": { /* updated setting */ },
  "message": "Setting updated successfully"
}
```

---

### 27. System Settings API (`/api/settings/system`)

#### GET /api/settings/system
**File**: `app/api/settings/system/route.ts`  
**Method**: GET  
**Purpose**: Get public system settings (no auth required)

**Response (200 OK)**:
```json
{
  "success": true,
  "data": {
    "appName": "Etelios ERP",
    "version": "1.0.0",
    "maintenanceMode": false
  },
  "message": "System settings retrieved successfully"
}
```

---

### 28. Health Check API (`/api/health`)

#### GET /api/health
**File**: `app/api/health/route.ts`  
**Method**: GET  
**Purpose**: Health check endpoint (no backend call)

**Response (200 OK)**:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-20T10:00:00.000Z",
  "service": "admin",
  "version": "1.0.0",
  "uptime": 86400,
  "environment": "production",
  "memory": {
    "used": 256,
    "total": 512
  }
}
```

**Response (500 Unhealthy)**:
```json
{
  "status": "unhealthy",
  "timestamp": "2024-01-20T10:00:00.000Z",
  "service": "admin",
  "error": "Error message"
}
```

---

## 🔄 Data Flow

### Request Flow
```
Frontend Page
    ↓
API Route (Next.js) → /api/{endpoint}
    ↓
Multiple Backend Endpoints (Fallback Chain)
    ├─ ${ADMIN_API_URL}/{endpoint}
    ├─ ${BACKEND_API_URL}/admin/{endpoint}
    └─ ${API_BASE_URL}/api/admin/{endpoint}
    ↓
Backend API Response
    ↓
Transform & Return to Frontend
```

### Authentication Flow
```
1. User logs in via Shell
2. Token stored in localStorage
3. Token passed in Authorization header
4. API routes forward token to backend
5. Backend validates token
6. Response returned to frontend
```

### Error Handling Flow
```
API Request
    ↓
Try Endpoint 1 → Fail? → Try Endpoint 2 → Fail? → Try Endpoint 3
    ↓
All Failed?
    ↓
Return 503 Service Unavailable
    OR
Return Specific Error (400, 401, 403, 404, 409, 429, 500)
```

---

## 🔗 Page Connections & Navigation

### Main Navigation Paths

1. **Super Admin Dashboard** (`/super-admin`)
   - Overview Tab → Shows metrics, alerts, activities
   - Tenants Tab → Links to `/tenants`
   - Users Tab → Links to `/users`
   - Analytics Tab → Links to `/analytics`
   - System Tab → Links to `/system`
   - Security Tab → Links to `/security`
   - Billing Tab → Links to `/billing`
   - Settings Tab → Links to `/settings`

2. **Tenant Management Flow**
   ```
   /tenants (List)
       ↓
   /tenants/new (Create) → /tenants (List)
       ↓
   /tenants/[id] (Details) → /tenants/[id]/branding
   ```

3. **User Management Flow**
   ```
   /users (List)
       ↓
   /users/[id] (Details) → Edit/Delete/Suspend
   ```

4. **System Management Flow**
   ```
   /system (Hub)
       ↓
   /system/monitoring
   /system/performance
   /system/backup
   /system/logs
   /system/maintenance
   /system/health-check
   ... (all system pages)
   ```

5. **Security Management Flow**
   ```
   /security (Hub)
       ↓
   /security/dashboard
   /security/access
   /security/audit
   /security/compliance
   ... (all security pages)
   ```

6. **Integration Management Flow**
   ```
   /integration/* (All integration pages)
   ```

7. **Tenant-Specific Flow**
   ```
   /tenant/dashboard
       ↓
   /tenant/analytics
   /tenant/settings
   /tenant/billing
   /tenant/branches
   ... (all tenant pages)
   ```

---

## 🎯 Key Features

### 1. Multi-Tenant Support
- Complete tenant lifecycle management
- Tenant isolation
- Tenant-specific settings and branding
- Resource limits and quotas

### 2. User & Role Management
- User CRUD operations
- Role-based access control (RBAC)
- Permission management
- User suspension and password reset

### 3. Security
- 13 security-related pages
- Access control
- Audit logging
- Compliance management
- Threat detection
- Vulnerability scanning

### 4. System Management
- 15 system management pages
- Backup and restore
- Performance monitoring
- Health checks
- Log management
- Maintenance scheduling

### 5. Integration Management
- 13 integration pages
- API management
- Webhook configuration
- Third-party integrations
- Data synchronization

### 6. Analytics & Reporting
- Platform analytics
- Tenant analytics
- User analytics
- Report generation
- Custom reports

---

## 🔐 Authentication & Authorization

### Token Management
- **Storage**: `localStorage.getItem('access_token')`
- **Header**: `Authorization: Bearer {token}`
- **Tenant Header**: `X-Tenant-Id: {tenantId}`

### Protected Routes
All routes except `/api/health` and `/api/settings/system` require authentication.

**Middleware**: `middleware.ts` checks for:
- `auth-token` or `access_token` cookie
- `Authorization` header
- `userRole` cookie (should be 'super-admin' or 'super_admin')

---

## 📊 API Response Patterns

### Success Response
```json
{
  "success": true,
  "data": { /* data object or array */ },
  "message": "Operation successful",
  "pagination": { /* if applicable */ }
}
```

### Error Response
```json
{
  "success": false,
  "error": "ERROR_CODE",
  "message": "User-friendly error message",
  "errors": [ /* validation errors array */ ],
  "details": "Detailed error description"
}
```

### Common Error Codes
- `VALIDATION_ERROR` - 400
- `UNAUTHORIZED` - 401
- `FORBIDDEN` - 403
- `NOT_FOUND` - 404
- `TENANT_EXISTS` - 409
- `RATE_LIMIT_EXCEEDED` - 429
- `SERVICE_UNAVAILABLE` - 503
- `INTERNAL_SERVER_ERROR` - 500

---

## 🛠️ Development

### Environment Variables
```bash
NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87/api
NEXT_PUBLIC_SHELL_URL=http://localhost:3000
NODE_ENV=development
```

### Running Locally
```bash
cd packages/admin-mfe
pnpm dev
# Runs on http://localhost:3007
```

### Building
```bash
pnpm build
```

---

## 📝 Summary

### Total Count
- **Pages**: 84
- **API Routes**: 28
- **Total Routes**: 112

### Categories
- **Main Pages**: 4
- **Tenant Management**: 4 pages + 4 API routes
- **User Management**: 1 page + 5 API routes
- **Security**: 13 pages
- **System Management**: 15 pages + 3 API routes
- **Integration**: 13 pages + 1 API route
- **Tenant-Specific**: 13 pages
- **Reports & Analytics**: 3 pages + 3 API routes
- **Theme & Branding**: 3 pages
- **Other**: 10 pages + 12 API routes

---

**Last Updated**: January 2026  
**Version**: 1.0.0  
**Maintained by**: Etelios Development Team

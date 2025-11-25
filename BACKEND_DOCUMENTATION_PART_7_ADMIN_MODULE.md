# ⚙️ BACKEND DOCUMENTATION - PART 7: ADMIN MODULE & SYSTEM CONFIGURATION

## 📋 Table of Contents
1. [Admin Module Overview](#admin-module-overview)
2. [Tenant Management APIs](#tenant-management-apis)
3. [User Management APIs](#user-management-apis)
4. [Role & Permission Management APIs](#role--permission-management-apis)
5. [Organization Management APIs](#organization-management-apis)
6. [System Settings APIs](#system-settings-apis)
7. [Audit Log APIs](#audit-log-apis)
8. [System Health & Monitoring APIs](#system-health--monitoring-apis)
9. [Notification Management APIs](#notification-management-apis)
10. [Integration Management APIs](#integration-management-apis)

---

## 🎯 Admin Module Overview

### Service Details
- **Base URL**: `/api/admin`
- **Service Port**: 3008 (or shared with main API)
- **Production URL**: `https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net/api/admin`

### Module Purpose
System administration, tenant management, user management, role/permission management, system configuration, and monitoring.

---

## 🏢 Tenant Management APIs

### Tenant Data Model

```typescript
interface Tenant {
  id: string
  tenantId: string              // Unique tenant identifier
  name: string
  companyName: string
  domain?: string               // Custom domain
  email: string
  phone: string
  address: {
    street: string
    city: string
    state: string
    country: string
    pincode: string
  }
  subscription: {
    plan: 'Free' | 'Basic' | 'Professional' | 'Enterprise'
    startDate: string
    endDate?: string
    status: 'Active' | 'Suspended' | 'Cancelled' | 'Expired'
  }
  settings: {
    maxUsers?: number
    maxStorage?: number          // GB
    features: string[]           // Enabled features
  }
  status: 'Active' | 'Inactive' | 'Suspended'
  createdAt: string
  updatedAt: string
}
```

### 1. Get All Tenants

**Endpoint**: `GET /api/admin/tenants`

**Query Parameters**:
- `page`, `limit`
- `search`
- `status`
- `subscriptionPlan`

**Request Headers**:
```http
Authorization: Bearer {access_token}
X-Tenant-Id: {tenant_id}  // Optional for super-admin
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "tenant-001",
      "tenantId": "tenant-123",
      "name": "ABC Company",
      "companyName": "ABC Opticals Pvt Ltd",
      "email": "admin@abcopticals.com",
      "subscription": {
        "plan": "Professional",
        "status": "Active"
      },
      "status": "Active",
      "createdAt": "2023-01-01T00:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 50
  }
}
```

---

### 2. Get Tenant by ID

**Endpoint**: `GET /api/admin/tenants/{id}`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "tenant-001",
    "tenantId": "tenant-123",
    "name": "ABC Company",
    "companyName": "ABC Opticals Pvt Ltd",
    "email": "admin@abcopticals.com",
    "phone": "+91-9876543210",
    "address": {
      "street": "123 Company Street",
      "city": "Mumbai",
      "state": "Maharashtra",
      "country": "India",
      "pincode": "400001"
    },
    "subscription": {
      "plan": "Professional",
      "startDate": "2023-01-01",
      "endDate": "2024-12-31",
      "status": "Active"
    },
    "settings": {
      "maxUsers": 100,
      "maxStorage": 1000,
      "features": ["HRMS", "CRM", "Inventory", "Financial"]
    },
    "status": "Active",
    "createdAt": "2023-01-01T00:00:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 3. Create Tenant

**Endpoint**: `POST /api/admin/tenants`

**Request Body**:
```json
{
  "name": "ABC Company",
  "companyName": "ABC Opticals Pvt Ltd",
  "email": "admin@abcopticals.com",
  "phone": "+91-9876543210",
  "address": {
    "street": "123 Company Street",
    "city": "Mumbai",
    "state": "Maharashtra",
    "country": "India",
    "pincode": "400001"
  },
  "subscription": {
    "plan": "Professional",
    "startDate": "2024-01-15"
  },
  "settings": {
    "maxUsers": 100,
    "maxStorage": 1000,
    "features": ["HRMS", "CRM", "Inventory"]
  }
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "tenant-001",
    "tenantId": "tenant-123",
    "status": "Active",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Tenant created successfully"
}
```

---

### 4. Update Tenant

**Endpoint**: `PUT /api/admin/tenants/{id}`

**Request Body**:
```json
{
  "name": "ABC Company - Updated",
  "subscription": {
    "plan": "Enterprise",
    "endDate": "2025-12-31"
  },
  "settings": {
    "maxUsers": 200,
    "maxStorage": 2000
  }
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "tenant-001",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "message": "Tenant updated successfully"
}
```

---

### 5. Suspend Tenant

**Endpoint**: `POST /api/admin/tenants/{id}/suspend`

**Request Body**:
```json
{
  "reason": "Payment overdue",
  "suspensionDate": "2024-01-20"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "tenant-001",
    "status": "Suspended",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "message": "Tenant suspended successfully"
}
```

---

### 6. Get Tenant Stats

**Endpoint**: `GET /api/admin/tenants/stats`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "totalTenants": 100,
    "activeTenants": 85,
    "suspendedTenants": 10,
    "inactiveTenants": 5,
    "byPlan": {
      "Free": 20,
      "Basic": 30,
      "Professional": 35,
      "Enterprise": 15
    },
    "totalUsers": 5000,
    "totalStorage": 50000
  }
}
```

---

## 👥 User Management APIs

### User Data Model (Extended)

```typescript
interface AdminUser {
  id: string
  email: string
  name: string
  role: string
  permissions: string[]
  tenantId: string
  employeeId?: string
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED'
  lastLogin?: string
  createdAt: string
  updatedAt: string
  createdBy?: string
  metadata?: {
    department?: string
    designation?: string
    phone?: string
  }
}
```

### 1. Get All Users

**Endpoint**: `GET /api/admin/users`

**Query Parameters**:
- `page`, `limit`
- `search`
- `role`
- `status`
- `tenantId`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "user-001",
      "email": "user@example.com",
      "name": "John Doe",
      "role": "employee",
      "tenantId": "tenant-123",
      "status": "ACTIVE",
      "lastLogin": "2024-01-15T09:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 500
  }
}
```

---

### 2. Get User by ID

**Endpoint**: `GET /api/admin/users/{id}`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "user-001",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "employee",
    "permissions": ["read:employees", "write:attendance"],
    "tenantId": "tenant-123",
    "employeeId": "EMP-001",
    "status": "ACTIVE",
    "lastLogin": "2024-01-15T09:00:00Z",
    "metadata": {
      "department": "Sales",
      "designation": "Sales Executive",
      "phone": "+91-9876543210"
    },
    "createdAt": "2023-01-01T00:00:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 3. Create User

**Endpoint**: `POST /api/admin/users`

**Request Body**:
```json
{
  "email": "newuser@example.com",
  "name": "New User",
  "password": "SecurePassword123!",
  "role": "employee",
  "tenantId": "tenant-123",
  "permissions": ["read:employees"],
  "employeeId": "EMP-002",
  "metadata": {
    "department": "Sales",
    "designation": "Sales Executive"
  }
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "user-002",
    "email": "newuser@example.com",
    "status": "ACTIVE",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "User created successfully"
}
```

---

### 4. Update User

**Endpoint**: `PUT /api/admin/users/{id}`

**Request Body**:
```json
{
  "name": "Updated Name",
  "role": "manager",
  "permissions": ["read:employees", "write:employees", "approve:leaves"],
  "status": "ACTIVE"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "user-001",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "message": "User updated successfully"
}
```

---

### 5. Suspend User

**Endpoint**: `POST /api/admin/users/{id}/suspend`

**Request Body**:
```json
{
  "reason": "Policy violation"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "user-001",
    "status": "SUSPENDED",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "message": "User suspended successfully"
}
```

---

### 6. Reset User Password

**Endpoint**: `POST /api/admin/users/{id}/reset-password`

**Request Body**:
```json
{
  "newPassword": "NewSecurePassword123!",
  "forceChange": true
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Password reset successfully"
}
```

---

### 7. Get User Stats

**Endpoint**: `GET /api/admin/users/stats`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "totalUsers": 5000,
    "activeUsers": 4500,
    "inactiveUsers": 400,
    "suspendedUsers": 100,
    "byRole": {
      "super-admin": 5,
      "company-admin": 50,
      "manager": 500,
      "employee": 4400,
      "customer": 45
    },
    "byTenant": {
      "tenant-123": 100,
      "tenant-456": 150
    }
  }
}
```

---

## 🔐 Role & Permission Management APIs

### Role Data Model

```typescript
interface Role {
  id: string
  name: string
  code: string                  // Unique code (e.g., 'employee', 'manager')
  description?: string
  permissions: string[]
  isSystem: boolean             // System-defined roles cannot be deleted
  isDefault: boolean
  createdAt: string
  updatedAt: string
}
```

### 1. Get All Roles

**Endpoint**: `GET /api/admin/roles`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "role-001",
      "name": "Employee",
      "code": "employee",
      "description": "Standard employee role",
      "permissions": ["read:employees", "write:attendance"],
      "isSystem": true,
      "isDefault": true
    }
  ]
}
```

---

### 2. Get Role by ID

**Endpoint**: `GET /api/admin/roles/{id}`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "role-001",
    "name": "Employee",
    "code": "employee",
    "description": "Standard employee role",
    "permissions": [
      "read:employees",
      "write:attendance",
      "read:leaves",
      "write:leaves",
      "read:payroll"
    ],
    "isSystem": true,
    "isDefault": true,
    "createdAt": "2023-01-01T00:00:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 3. Create Role

**Endpoint**: `POST /api/admin/roles`

**Request Body**:
```json
{
  "name": "Custom Role",
  "code": "custom-role",
  "description": "Custom role for specific needs",
  "permissions": [
    "read:employees",
    "write:employees",
    "read:reports"
  ],
  "isDefault": false
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "role-002",
    "code": "custom-role",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Role created successfully"
}
```

---

### 4. Update Role

**Endpoint**: `PUT /api/admin/roles/{id}`

**Request Body**:
```json
{
  "name": "Updated Custom Role",
  "description": "Updated description",
  "permissions": [
    "read:employees",
    "write:employees",
    "read:reports",
    "write:reports"
  ]
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "role-002",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "message": "Role updated successfully"
}
```

---

### 5. Delete Role

**Endpoint**: `DELETE /api/admin/roles/{id}`

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Role deleted successfully"
}
```

**Note**: System roles cannot be deleted.

---

## 🏢 Organization Management APIs

### Organization Data Model

```typescript
interface Organization {
  id: string
  name: string
  code: string
  type: 'Company' | 'Division' | 'Department' | 'Branch'
  parentId?: string
  tenantId: string
  address?: {
    street: string
    city: string
    state: string
    country: string
    pincode: string
  }
  contact?: {
    phone: string
    email: string
  }
  settings?: {
    timezone: string
    currency: string
    dateFormat: string
    fiscalYearStart?: string
  }
  status: 'Active' | 'Inactive'
  createdAt: string
  updatedAt: string
}
```

### 1. Get Organizations

**Endpoint**: `GET /api/admin/organizations`

**Query Parameters**:
- `page`, `limit`
- `search`
- `type`
- `tenantId`
- `status`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "org-001",
      "name": "ABC Opticals",
      "code": "ABC",
      "type": "Company",
      "tenantId": "tenant-123",
      "status": "Active"
    }
  ]
}
```

---

### 2. Create Organization

**Endpoint**: `POST /api/admin/organizations`

**Request Body**:
```json
{
  "name": "ABC Opticals",
  "code": "ABC",
  "type": "Company",
  "tenantId": "tenant-123",
  "address": {
    "street": "123 Company Street",
    "city": "Mumbai",
    "state": "Maharashtra",
    "country": "India",
    "pincode": "400001"
  },
  "contact": {
    "phone": "+91-9876543210",
    "email": "contact@abcopticals.com"
  },
  "settings": {
    "timezone": "Asia/Kolkata",
    "currency": "INR",
    "dateFormat": "DD/MM/YYYY",
    "fiscalYearStart": "04-01"
  }
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "org-001",
    "code": "ABC",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Organization created successfully"
}
```

---

## ⚙️ System Settings APIs

### System Settings Data Model

```typescript
interface SystemSetting {
  id: string
  key: string                   // Unique setting key
  value: any                    // JSON value
  category: string              // 'General', 'Email', 'SMS', 'Integration', etc.
  description?: string
  type: 'string' | 'number' | 'boolean' | 'json' | 'array'
  isPublic: boolean             // Can be accessed by non-admin users
  tenantId?: string             // Tenant-specific setting (null for global)
  createdAt: string
  updatedAt: string
}
```

### 1. Get System Settings

**Endpoint**: `GET /api/admin/settings`

**Query Parameters**:
- `category`
- `tenantId`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "setting-001",
      "key": "app.name",
      "value": "Etelios ERP",
      "category": "General",
      "type": "string",
      "isPublic": true
    },
    {
      "id": "setting-002",
      "key": "email.smtp.host",
      "value": "smtp.gmail.com",
      "category": "Email",
      "type": "string",
      "isPublic": false
    }
  ]
}
```

---

### 2. Get Setting by Key

**Endpoint**: `GET /api/admin/settings/{key}`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "setting-001",
    "key": "app.name",
    "value": "Etelios ERP",
    "category": "General",
    "type": "string",
    "description": "Application name",
    "isPublic": true
  }
}
```

---

### 3. Update System Setting

**Endpoint**: `PUT /api/admin/settings/{key}`

**Request Body**:
```json
{
  "value": "Etelios ERP System",
  "description": "Updated application name"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "setting-001",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "message": "Setting updated successfully"
}
```

---

### 4. Get System Settings (Public)

**Endpoint**: `GET /api/admin/settings/system`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "app.name": "Etelios ERP",
    "app.version": "1.0.0",
    "features.enabled": ["HRMS", "CRM", "Inventory"]
  }
}
```

---

## 📋 Audit Log APIs

### Audit Log Data Model

```typescript
interface AuditLog {
  id: string
  userId: string
  userName: string
  tenantId: string
  action: string                // 'CREATE', 'UPDATE', 'DELETE', 'LOGIN', etc.
  resource: string              // 'employee', 'customer', etc.
  resourceId?: string
  details?: any                 // JSON object with change details
  ipAddress?: string
  userAgent?: string
  timestamp: string
}
```

### 1. Get Audit Logs

**Endpoint**: `GET /api/admin/audit-logs`

**Query Parameters**:
- `page`, `limit`
- `userId`
- `tenantId`
- `action`
- `resource`
- `dateFrom`, `dateTo`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "log-001",
      "userId": "user-001",
      "userName": "John Doe",
      "tenantId": "tenant-123",
      "action": "CREATE",
      "resource": "employee",
      "resourceId": "EMP-001",
      "details": {
        "name": "New Employee",
        "email": "new@example.com"
      },
      "ipAddress": "192.168.1.1",
      "timestamp": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 10000
  }
}
```

---

## 🏥 System Health & Monitoring APIs

### 1. Get System Health

**Endpoint**: `GET /api/admin/health`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "timestamp": "2024-01-15T10:30:00Z",
    "services": {
      "database": {
        "status": "online",
        "responseTime": 15
      },
      "cache": {
        "status": "online",
        "responseTime": 5
      },
      "storage": {
        "status": "online",
        "responseTime": 20
      }
    },
    "system": {
      "cpu": 45.5,
      "memory": 62.3,
      "disk": 78.9
    }
  }
}
```

---

### 2. Get System Metrics

**Endpoint**: `GET /api/admin/metrics`

**Query Parameters**:
- `period` (1h, 24h, 7d, 30d)

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "requests": {
      "total": 1000000,
      "successful": 950000,
      "failed": 50000,
      "averageResponseTime": 150
    },
    "users": {
      "active": 5000,
      "new": 100,
      "total": 10000
    },
    "tenants": {
      "active": 100,
      "new": 5,
      "total": 150
    },
    "errors": {
      "total": 5000,
      "byType": {
        "validation": 3000,
        "authentication": 1000,
        "authorization": 500,
        "server": 500
      }
    }
  }
}
```

---

## 🔔 Notification Management APIs

### Notification Data Model

```typescript
interface Notification {
  id: string
  userId: string
  tenantId: string
  type: 'Info' | 'Warning' | 'Error' | 'Success'
  title: string
  message: string
  category: string              // 'System', 'HRMS', 'CRM', etc.
  read: boolean
  readAt?: string
  actionUrl?: string
  metadata?: any
  createdAt: string
}
```

### 1. Get Notifications

**Endpoint**: `GET /api/admin/notifications`

**Query Parameters**:
- `page`, `limit`
- `userId`
- `tenantId`
- `type`
- `read` (boolean)
- `category`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "notif-001",
      "userId": "user-001",
      "type": "Info",
      "title": "New Leave Request",
      "message": "You have a new leave request to approve",
      "category": "HRMS",
      "read": false,
      "actionUrl": "/hr/leaves/123",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

### 2. Mark Notification as Read

**Endpoint**: `PUT /api/admin/notifications/{id}/read`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "notif-001",
    "read": true,
    "readAt": "2024-01-15T10:35:00Z"
  },
  "message": "Notification marked as read"
}
```

---

## 🔌 Integration Management APIs

### Integration Data Model

```typescript
interface Integration {
  id: string
  name: string
  type: string                  // 'API', 'Webhook', 'OAuth', etc.
  provider: string              // 'Stripe', 'Zapier', 'Slack', etc.
  status: 'Active' | 'Inactive' | 'Error'
  config: {
    apiKey?: string
    apiSecret?: string
    webhookUrl?: string
    [key: string]: any
  }
  tenantId?: string
  lastSync?: string
  errorMessage?: string
  createdAt: string
  updatedAt: string
}
```

### 1. Get Integrations

**Endpoint**: `GET /api/admin/integrations`

**Query Parameters**:
- `tenantId`
- `provider`
- `status`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "int-001",
      "name": "Stripe Payment Gateway",
      "type": "API",
      "provider": "Stripe",
      "status": "Active",
      "tenantId": "tenant-123",
      "lastSync": "2024-01-15T10:00:00Z"
    }
  ]
}
```

---

### 2. Create Integration

**Endpoint**: `POST /api/admin/integrations`

**Request Body**:
```json
{
  "name": "Stripe Payment Gateway",
  "type": "API",
  "provider": "Stripe",
  "config": {
    "apiKey": "sk_test_...",
    "apiSecret": "sk_test_..."
  },
  "tenantId": "tenant-123"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "int-001",
    "status": "Active",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Integration created successfully"
}
```

---

## ✅ Checklist for Admin Module Implementation

- [ ] Tenant CRUD operations
- [ ] Tenant suspension/activation
- [ ] User management
- [ ] User suspension/activation
- [ ] Password reset functionality
- [ ] Role management
- [ ] Permission management
- [ ] Organization management
- [ ] System settings management
- [ ] Audit logging
- [ ] System health monitoring
- [ ] System metrics collection
- [ ] Notification management
- [ ] Integration management
- [ ] Multi-tenant data isolation
- [ ] Super-admin access control
- [ ] Security and compliance

---

## 🔒 Security Considerations

### Admin Module Security

1. **Super-Admin Access**: Only super-admin users can access admin APIs
2. **Audit Logging**: All admin actions must be logged
3. **Rate Limiting**: Stricter rate limits for admin endpoints
4. **IP Whitelisting**: Optional IP whitelisting for admin access
5. **Two-Factor Authentication**: Required for admin users
6. **Session Management**: Shorter session timeout for admin users

---

**Document Version**: 1.0  
**Last Updated**: 2024-01-15  
**Author**: Frontend Team  
**Status**: Ready for Backend Implementation

---

## 📚 Complete Documentation Index

1. **Part 1**: System Architecture & Overview
2. **Part 2**: Authentication & Authorization
3. **Part 3**: HRMS Module APIs
4. **Part 4**: CRM Module APIs
5. **Part 5**: Inventory Module APIs
6. **Part 6**: Financial & Sales Module APIs
7. **Part 7**: Admin Module & System Configuration (This Document)

---

**🎉 Documentation Complete!**

All 7 parts of the backend documentation are now ready. Your backend developer can use these documents to implement the complete backend system that will work seamlessly with your frontend application.


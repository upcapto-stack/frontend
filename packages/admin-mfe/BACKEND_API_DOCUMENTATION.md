# 🚀 **ADMIN MFE BACKEND API DOCUMENTATION**

## 📋 **OVERVIEW**

This document provides comprehensive API specifications for the Admin MFE (Micro Frontend) backend implementation. The Admin MFE is a multi-tenant SaaS platform management system that requires robust backend APIs for tenant management, security, analytics, and system administration.

---

## 🏗️ **ARCHITECTURE REQUIREMENTS**

### **Base Configuration**
```
Base URL: https://api.yourdomain.com/admin/v1
Authentication: JWT Bearer Token
Content-Type: application/json
Tenant Header: X-Tenant-Id (for tenant-specific operations)
```

### **Authentication Headers**
```javascript
{
  "Authorization": "Bearer <jwt_token>",
  "X-Tenant-Id": "<tenant_id>", // Optional, for tenant-specific operations
  "Content-Type": "application/json"
}
```

---

## 🎯 **SUPER ADMIN DASHBOARD APIs**

### **1. Platform Metrics**
**Endpoint**: `GET /platform/metrics`
**Purpose**: Real-time platform statistics for Super Admin Dashboard

```javascript
// Request
GET /platform/metrics

// Response
{
  "success": true,
  "data": {
    "totalTenants": 1247,
    "activeTenants": 1198,
    "totalUsers": 45678,
    "activeUsers": 38901,
    "totalRevenue": 2847392.50,
    "monthlyRevenue": 234567.89,
    "systemUptime": "99.9%",
    "apiCalls": 8934567,
    "storageUsed": "2.4TB",
    "bandwidthUsed": "890GB",
    "growthRate": {
      "tenants": 12.5,
      "users": 18.3,
      "revenue": 15.7
    },
    "lastUpdated": "2024-11-18T10:30:00Z"
  }
}
```

### **2. System Alerts**
**Endpoint**: `GET /system/alerts`
**Purpose**: Critical system alerts and notifications

```javascript
// Request
GET /system/alerts?limit=10&severity=high

// Response
{
  "success": true,
  "data": [
    {
      "id": "alert_001",
      "type": "security",
      "severity": "high",
      "title": "Multiple Failed Login Attempts",
      "message": "Detected 50+ failed login attempts from IP 192.168.1.100",
      "timestamp": "2024-11-18T09:45:00Z",
      "status": "active",
      "affectedTenants": ["tenant_123", "tenant_456"],
      "actionRequired": true
    },
    {
      "id": "alert_002",
      "type": "performance",
      "severity": "medium",
      "title": "High CPU Usage",
      "message": "Server CPU usage above 85% for 10 minutes",
      "timestamp": "2024-11-18T09:30:00Z",
      "status": "resolved",
      "actionRequired": false
    }
  ],
  "pagination": {
    "total": 25,
    "page": 1,
    "limit": 10,
    "totalPages": 3
  }
}
```

### **3. Recent Activities**
**Endpoint**: `GET /system/activities`
**Purpose**: Recent system activities and user actions

```javascript
// Request
GET /system/activities?limit=20

// Response
{
  "success": true,
  "data": [
    {
      "id": "activity_001",
      "type": "tenant_created",
      "user": {
        "id": "user_123",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "tenant": {
        "id": "tenant_789",
        "name": "Acme Corp"
      },
      "description": "New tenant 'Acme Corp' created",
      "timestamp": "2024-11-18T10:15:00Z",
      "ipAddress": "192.168.1.50",
      "userAgent": "Mozilla/5.0..."
    }
  ]
}
```

---

## 🏢 **TENANT MANAGEMENT APIs**

### **1. Get All Tenants**
**Endpoint**: `GET /tenants`
**Purpose**: List all tenants with filtering and pagination

```javascript
// Request
GET /tenants?page=1&limit=20&status=active&search=acme

// Response
{
  "success": true,
  "data": [
    {
      "id": "tenant_123",
      "name": "Acme Corporation",
      "domain": "acme.yourdomain.com",
      "customDomain": "erp.acme.com",
      "email": "admin@acme.com",
      "status": "active",
      "plan": "enterprise",
      "users": 245,
      "storage": "15.2GB",
      "bandwidth": "2.1TB",
      "createdAt": "2024-01-15T08:30:00Z",
      "lastLogin": "2024-11-18T09:15:00Z",
      "billing": {
        "amount": 2499.99,
        "currency": "USD",
        "cycle": "monthly",
        "nextBilling": "2024-12-15T00:00:00Z"
      },
      "features": ["hrms", "crm", "inventory", "financial"],
      "limits": {
        "users": 500,
        "storage": "50GB",
        "apiCalls": 100000
      }
    }
  ],
  "pagination": {
    "total": 1247,
    "page": 1,
    "limit": 20,
    "totalPages": 63
  }
}
```

### **2. Create Tenant**
**Endpoint**: `POST /tenants`
**Purpose**: Create a new tenant

```javascript
// Request
POST /tenants
{
  "name": "New Company Ltd",
  "domain": "newcompany",
  "email": "admin@newcompany.com",
  "plan": "professional",
  "features": ["hrms", "crm"],
  "adminUser": {
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane@newcompany.com",
    "phone": "+1234567890"
  },
  "billing": {
    "plan": "professional",
    "cycle": "monthly"
  }
}

// Response
{
  "success": true,
  "data": {
    "id": "tenant_456",
    "name": "New Company Ltd",
    "domain": "newcompany.yourdomain.com",
    "status": "active",
    "createdAt": "2024-11-18T10:30:00Z",
    "adminUser": {
      "id": "user_789",
      "email": "jane@newcompany.com",
      "temporaryPassword": "TempPass123!"
    }
  },
  "message": "Tenant created successfully"
}
```

### **3. Update Tenant**
**Endpoint**: `PUT /tenants/{tenantId}`
**Purpose**: Update tenant information

```javascript
// Request
PUT /tenants/tenant_123
{
  "name": "Acme Corporation Updated",
  "status": "suspended",
  "plan": "enterprise",
  "features": ["hrms", "crm", "inventory", "financial", "sales"]
}

// Response
{
  "success": true,
  "data": {
    "id": "tenant_123",
    "name": "Acme Corporation Updated",
    "status": "suspended",
    "updatedAt": "2024-11-18T10:35:00Z"
  },
  "message": "Tenant updated successfully"
}
```

### **4. Delete Tenant**
**Endpoint**: `DELETE /tenants/{tenantId}`
**Purpose**: Delete/deactivate a tenant

```javascript
// Request
DELETE /tenants/tenant_123?permanent=false

// Response
{
  "success": true,
  "message": "Tenant deactivated successfully",
  "data": {
    "id": "tenant_123",
    "status": "deleted",
    "deletedAt": "2024-11-18T10:40:00Z",
    "dataRetentionUntil": "2024-12-18T10:40:00Z"
  }
}
```

---

## 👥 **USER MANAGEMENT APIs**

### **1. Get All Users**
**Endpoint**: `GET /users`
**Purpose**: List all users across all tenants

```javascript
// Request
GET /users?page=1&limit=50&role=admin&tenant=tenant_123

// Response
{
  "success": true,
  "data": [
    {
      "id": "user_123",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@acme.com",
      "role": "tenant_admin",
      "status": "active",
      "tenant": {
        "id": "tenant_123",
        "name": "Acme Corporation"
      },
      "lastLogin": "2024-11-18T09:15:00Z",
      "createdAt": "2024-01-15T08:30:00Z",
      "permissions": ["manage_users", "view_reports", "manage_settings"]
    }
  ],
  "pagination": {
    "total": 45678,
    "page": 1,
    "limit": 50,
    "totalPages": 914
  }
}
```

### **2. Create User**
**Endpoint**: `POST /users`
**Purpose**: Create a new user

```javascript
// Request
POST /users
{
  "firstName": "Alice",
  "lastName": "Johnson",
  "email": "alice@acme.com",
  "role": "hr_manager",
  "tenantId": "tenant_123",
  "permissions": ["manage_employees", "view_reports"],
  "sendWelcomeEmail": true
}

// Response
{
  "success": true,
  "data": {
    "id": "user_456",
    "email": "alice@acme.com",
    "temporaryPassword": "TempPass456!",
    "status": "active",
    "createdAt": "2024-11-18T10:45:00Z"
  },
  "message": "User created successfully"
}
```

---

## 📊 **ANALYTICS & REPORTS APIs**

### **1. Platform Analytics**
**Endpoint**: `GET /analytics/platform`
**Purpose**: Platform-wide analytics data

```javascript
// Request
GET /analytics/platform?period=30d&metrics=users,revenue,tenants

// Response
{
  "success": true,
  "data": {
    "period": "30d",
    "metrics": {
      "users": {
        "total": 45678,
        "growth": 12.5,
        "trend": [1200, 1250, 1300, 1350, 1400] // Daily values
      },
      "revenue": {
        "total": 234567.89,
        "growth": 15.7,
        "trend": [7500, 7800, 8100, 8200, 8300]
      },
      "tenants": {
        "total": 1247,
        "growth": 8.3,
        "trend": [40, 42, 41, 45, 43]
      }
    },
    "generatedAt": "2024-11-18T10:50:00Z"
  }
}
```

### **2. Tenant Analytics**
**Endpoint**: `GET /analytics/tenants/{tenantId}`
**Purpose**: Specific tenant analytics

```javascript
// Request
GET /analytics/tenants/tenant_123?period=7d

// Response
{
  "success": true,
  "data": {
    "tenantId": "tenant_123",
    "period": "7d",
    "metrics": {
      "activeUsers": 189,
      "apiCalls": 45678,
      "storageUsed": "12.4GB",
      "bandwidthUsed": "890MB",
      "loginSessions": 567,
      "featureUsage": {
        "hrms": 89,
        "crm": 67,
        "inventory": 45
      }
    }
  }
}
```

---

## 🛡️ **SECURITY MANAGEMENT APIs**

### **1. Security Dashboard**
**Endpoint**: `GET /security/dashboard`
**Purpose**: Security overview and metrics

```javascript
// Request
GET /security/dashboard

// Response
{
  "success": true,
  "data": {
    "threatLevel": "medium",
    "activeThreats": 3,
    "blockedAttacks": 127,
    "securityScore": 87,
    "vulnerabilities": {
      "critical": 0,
      "high": 2,
      "medium": 5,
      "low": 12
    },
    "recentIncidents": [
      {
        "id": "incident_001",
        "type": "brute_force",
        "severity": "high",
        "status": "mitigated",
        "timestamp": "2024-11-18T09:30:00Z"
      }
    ],
    "complianceStatus": {
      "gdpr": "compliant",
      "soc2": "compliant",
      "iso27001": "in_progress"
    }
  }
}
```

### **2. Security Incidents**
**Endpoint**: `GET /security/incidents`
**Purpose**: List security incidents

```javascript
// Request
GET /security/incidents?status=active&severity=high

// Response
{
  "success": true,
  "data": [
    {
      "id": "incident_001",
      "type": "unauthorized_access",
      "severity": "high",
      "status": "investigating",
      "title": "Suspicious Login Activity",
      "description": "Multiple failed login attempts detected",
      "affectedTenants": ["tenant_123"],
      "detectedAt": "2024-11-18T09:15:00Z",
      "assignedTo": "security_team",
      "actions": [
        {
          "action": "ip_blocked",
          "timestamp": "2024-11-18T09:20:00Z",
          "details": "Blocked IP 192.168.1.100"
        }
      ]
    }
  ]
}
```

---

## 🔧 **SYSTEM MANAGEMENT APIs**

### **1. System Health**
**Endpoint**: `GET /system/health`
**Purpose**: System health and status

```javascript
// Request
GET /system/health

// Response
{
  "success": true,
  "data": {
    "status": "healthy",
    "uptime": "99.9%",
    "services": {
      "database": {
        "status": "healthy",
        "responseTime": "12ms",
        "connections": 45
      },
      "redis": {
        "status": "healthy",
        "responseTime": "2ms",
        "memory": "1.2GB"
      },
      "storage": {
        "status": "healthy",
        "used": "2.4TB",
        "available": "7.6TB"
      }
    },
    "performance": {
      "cpu": "45%",
      "memory": "67%",
      "disk": "23%",
      "network": "12%"
    }
  }
}
```

### **2. System Configuration**
**Endpoint**: `GET /system/config`
**Purpose**: System configuration settings

```javascript
// Request
GET /system/config

// Response
{
  "success": true,
  "data": {
    "maintenance": {
      "enabled": false,
      "scheduledAt": null,
      "message": ""
    },
    "features": {
      "registration": true,
      "multiTenant": true,
      "apiRateLimit": 1000,
      "maxFileSize": "10MB"
    },
    "security": {
      "passwordPolicy": {
        "minLength": 8,
        "requireSpecialChars": true,
        "requireNumbers": true
      },
      "sessionTimeout": 3600,
      "maxLoginAttempts": 5
    }
  }
}
```

---

## 💰 **BILLING & SUBSCRIPTION APIs**

### **1. Billing Dashboard**
**Endpoint**: `GET /billing/dashboard`
**Purpose**: Billing overview and metrics

```javascript
// Request
GET /billing/dashboard?period=30d

// Response
{
  "success": true,
  "data": {
    "totalRevenue": 234567.89,
    "monthlyRecurring": 189234.56,
    "churnRate": 2.3,
    "subscriptions": {
      "active": 1198,
      "cancelled": 23,
      "pastDue": 15,
      "trialing": 45
    },
    "plans": {
      "basic": 456,
      "professional": 567,
      "enterprise": 175
    },
    "revenueByPlan": {
      "basic": 45600.00,
      "professional": 113400.00,
      "enterprise": 175567.89
    }
  }
}
```

### **2. Tenant Billing**
**Endpoint**: `GET /billing/tenants/{tenantId}`
**Purpose**: Specific tenant billing information

```javascript
// Request
GET /billing/tenants/tenant_123

// Response
{
  "success": true,
  "data": {
    "tenantId": "tenant_123",
    "subscription": {
      "id": "sub_123",
      "plan": "enterprise",
      "status": "active",
      "amount": 2499.99,
      "currency": "USD",
      "cycle": "monthly",
      "startDate": "2024-01-15T00:00:00Z",
      "nextBilling": "2024-12-15T00:00:00Z"
    },
    "usage": {
      "users": 245,
      "storage": "15.2GB",
      "apiCalls": 67890,
      "bandwidth": "2.1TB"
    },
    "invoices": [
      {
        "id": "inv_123",
        "amount": 2499.99,
        "status": "paid",
        "dueDate": "2024-11-15T00:00:00Z",
        "paidAt": "2024-11-14T10:30:00Z"
      }
    ]
  }
}
```

---

## 🔌 **INTEGRATION MANAGEMENT APIs**

### **1. API Management**
**Endpoint**: `GET /integrations/apis`
**Purpose**: Manage API keys and integrations

```javascript
// Request
GET /integrations/apis?tenantId=tenant_123

// Response
{
  "success": true,
  "data": [
    {
      "id": "api_123",
      "name": "HRMS Integration",
      "type": "rest_api",
      "status": "active",
      "tenantId": "tenant_123",
      "apiKey": "ak_***************",
      "endpoints": [
        {
          "method": "GET",
          "path": "/employees",
          "rateLimit": 1000,
          "usage": 567
        }
      ],
      "createdAt": "2024-01-15T08:30:00Z",
      "lastUsed": "2024-11-18T09:45:00Z"
    }
  ]
}
```

### **2. Third-party Integrations**
**Endpoint**: `GET /integrations/third-party`
**Purpose**: Manage third-party service integrations

```javascript
// Request
GET /integrations/third-party

// Response
{
  "success": true,
  "data": [
    {
      "id": "integration_123",
      "service": "slack",
      "name": "Slack Notifications",
      "status": "connected",
      "tenantId": "tenant_123",
      "config": {
        "webhookUrl": "https://hooks.slack.com/...",
        "channel": "#notifications"
      },
      "lastSync": "2024-11-18T10:00:00Z"
    }
  ]
}
```

---

## 🔍 **AUDIT & COMPLIANCE APIs**

### **1. Audit Logs**
**Endpoint**: `GET /audit/logs`
**Purpose**: System audit logs

```javascript
// Request
GET /audit/logs?tenantId=tenant_123&action=user_created&startDate=2024-11-01

// Response
{
  "success": true,
  "data": [
    {
      "id": "audit_123",
      "action": "user_created",
      "actor": {
        "id": "user_456",
        "email": "admin@acme.com",
        "role": "tenant_admin"
      },
      "target": {
        "type": "user",
        "id": "user_789",
        "email": "newuser@acme.com"
      },
      "tenantId": "tenant_123",
      "timestamp": "2024-11-18T10:30:00Z",
      "ipAddress": "192.168.1.50",
      "userAgent": "Mozilla/5.0...",
      "details": {
        "role": "employee",
        "department": "Engineering"
      }
    }
  ],
  "pagination": {
    "total": 5678,
    "page": 1,
    "limit": 50,
    "totalPages": 114
  }
}
```

---

## 🚨 **ERROR HANDLING**

### **Standard Error Response**
```javascript
{
  "success": false,
  "error": {
    "code": "TENANT_NOT_FOUND",
    "message": "Tenant with ID 'tenant_123' not found",
    "details": {
      "tenantId": "tenant_123",
      "timestamp": "2024-11-18T10:30:00Z"
    }
  }
}
```

### **Common Error Codes**
- `UNAUTHORIZED` (401): Invalid or missing authentication
- `FORBIDDEN` (403): Insufficient permissions
- `NOT_FOUND` (404): Resource not found
- `VALIDATION_ERROR` (422): Invalid request data
- `RATE_LIMIT_EXCEEDED` (429): Too many requests
- `INTERNAL_ERROR` (500): Server error

---

## 🔐 **AUTHENTICATION & AUTHORIZATION**

### **JWT Token Structure**
```javascript
{
  "sub": "user_123",
  "email": "admin@example.com",
  "role": "super_admin",
  "tenantId": "tenant_123", // Optional, for tenant-specific tokens
  "permissions": ["manage_tenants", "view_analytics"],
  "iat": 1700308200,
  "exp": 1700394600
}
```

### **Role-based Access Control**
- `super_admin`: Full platform access
- `tenant_admin`: Tenant-specific admin access
- `hr_manager`: HR module access
- `employee`: Basic employee access

---

## 📝 **WEBHOOK EVENTS**

### **Tenant Events**
```javascript
// tenant.created
{
  "event": "tenant.created",
  "data": {
    "tenantId": "tenant_123",
    "name": "Acme Corp",
    "createdAt": "2024-11-18T10:30:00Z"
  }
}

// tenant.updated
{
  "event": "tenant.updated",
  "data": {
    "tenantId": "tenant_123",
    "changes": ["status", "plan"],
    "updatedAt": "2024-11-18T10:35:00Z"
  }
}
```

### **Security Events**
```javascript
// security.incident.created
{
  "event": "security.incident.created",
  "data": {
    "incidentId": "incident_123",
    "type": "brute_force",
    "severity": "high",
    "tenantId": "tenant_123",
    "createdAt": "2024-11-18T10:30:00Z"
  }
}
```

---

## 🧪 **TESTING ENDPOINTS**

### **Health Check**
```javascript
GET /health
Response: { "status": "ok", "timestamp": "2024-11-18T10:30:00Z" }
```

### **API Version**
```javascript
GET /version
Response: { "version": "1.0.0", "build": "20241118.1" }
```

---

## 📚 **IMPLEMENTATION NOTES**

### **Database Requirements**
- **PostgreSQL** or **MySQL** for main data
- **Redis** for caching and sessions
- **Elasticsearch** for audit logs and search
- **S3-compatible** storage for file uploads

### **Security Requirements**
- JWT authentication with refresh tokens
- Rate limiting (1000 requests/hour per user)
- Input validation and sanitization
- SQL injection prevention
- XSS protection
- CORS configuration

### **Performance Requirements**
- Response time < 200ms for most endpoints
- Support for 10,000+ concurrent users
- Horizontal scaling capability
- Database connection pooling
- Caching strategy for frequently accessed data

### **Monitoring & Logging**
- Request/response logging
- Performance metrics
- Error tracking
- Security event logging
- Business metrics tracking

---

## 🔄 **API VERSIONING**

All APIs should support versioning through URL path:
- `/admin/v1/` - Current version
- `/admin/v2/` - Future version

Maintain backward compatibility for at least 2 major versions.

---

## 📞 **SUPPORT & MAINTENANCE**

For backend implementation support:
- Follow RESTful API design principles
- Implement proper error handling
- Add comprehensive logging
- Include API documentation (Swagger/OpenAPI)
- Implement automated testing
- Set up monitoring and alerting

---

**Document Version**: 1.0  
**Last Updated**: November 2024  
**Total Endpoints**: 50+  
**Coverage**: Complete Admin MFE functionality

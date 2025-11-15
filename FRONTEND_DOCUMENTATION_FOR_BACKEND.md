# Frontend Documentation for Backend Developers

**Version:** 2.0.0  
**Last Updated:** January 2025  
**Project:** Etelios ERP - Micro Frontend Architecture

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [Architecture Overview](#architecture-overview)
3. [Technology Stack](#technology-stack)
4. [API Integration](#api-integration)
5. [Authentication & Authorization](#authentication--authorization)
6. [Data Models & Types](#data-models--types)
7. [Module-Specific API Endpoints](#module-specific-api-endpoints)
8. [Request/Response Formats](#requestresponse-formats)
9. [Error Handling](#error-handling)
10. [Environment Variables](#environment-variables)
11. [Routing Structure](#routing-structure)
12. [State Management](#state-management)
13. [File Uploads](#file-uploads)
14. [WebSocket Integration](#websocket-integration)
15. [Multi-Tenant Support](#multi-tenant-support)
16. [Testing & Development](#testing--development)

---

## Executive Summary

This document provides comprehensive information about the Etelios ERP frontend architecture for backend developers. The frontend is built using a **Micro Frontend Architecture** with Next.js 15.5.3, consisting of 7 independent applications that communicate with backend APIs.

### Key Points:
- **Architecture**: Micro Frontend with Module Federation
- **Framework**: Next.js 15.5.3 with React 19.1.0
- **API Client**: Axios with interceptors for authentication
- **Authentication**: JWT-based with refresh token mechanism
- **Multi-Tenant**: Full support with tenant context headers
- **Modules**: 6 business modules + 1 shell application

---

## Architecture Overview

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      SHELL APPLICATION                       │
│              (Host/Container - Port 3000)                   │
│  - Authentication                                           │
│  - Routing Orchestration                                    │
│  - Shared Navigation                                        │
│  - Global State Management                                  │
└─────────────────────────────────────────────────────────────┘
                          ↓ ↓ ↓ ↓ ↓ ↓
    ┌──────────┬──────────┬──────────┬──────────┬──────────┬──────────┐
    │          │          │          │          │          │          │
    ▼          ▼          ▼          ▼          ▼          ▼          ▼
┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐
│  CRM   │ │  HRMS  │ │INVENTOR│ │FINANCIA│ │ SALES  │ │ ADMIN  │ │ SHARED │
│  MFE   │ │  MFE   │ │  Y MFE │ │  L MFE │ │  MFE   │ │  MFE   │ │  LIB   │
│:3001   │ │:3002   │ │:3003   │ │:3004   │ │:3005   │ │:3006   │ │        │
└────────┘ └────────┘ └────────┘ └────────┘ └────────┘ └────────┘ └────────┘
```

### Applications

| Application | Port | Purpose | API Base Path |
|------------|------|---------|---------------|
| **Shell** | 3000 | Main host application | `/api` |
| **CRM** | 3001 | Customer Relationship Management | `/api/crm` |
| **HRMS** | 3002 | Human Resource Management | `/api/hrms` |
| **Inventory** | 3003 | Inventory & Asset Management | `/api/inventory` |
| **Financial** | 3004 | Financial Management | `/api/financial` |
| **Sales** | 3005 | Sales & Retail | `/api/sales` |
| **Admin** | 3006 | System Administration | `/api/admin` |

---

## Technology Stack

### Core Technologies
- **Next.js**: 15.5.3 (App Router)
- **React**: 19.1.0
- **TypeScript**: 5.x
- **Node.js**: 18+

### Key Libraries
- **Axios**: 1.12.2 - HTTP client
- **React Query**: 5.90.2 - Server state management
- **Redux Toolkit**: 2.9.0 - Global state management
- **React Hook Form**: 7.63.0 - Form management
- **Zod**: 4.1.11 - Schema validation
- **Tailwind CSS**: 3.4.0 - Styling

### Build Tools
- **Turborepo**: Build orchestration
- **PNPM**: Package manager
- **Module Federation**: 8.0.0 - Micro frontend integration

---

## API Integration

### Base Configuration

The frontend uses a centralized API client located at `packages/shell/lib/api-client.ts`. All API requests go through this client which handles:

- Authentication token injection
- Request/response interceptors
- Error handling
- Token refresh
- Tenant context
- Idempotency keys

### API Base URL

```typescript
// Default configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.etelios.com/api'
const API_TIMEOUT = 30000 // 30 seconds
```

### Request Headers

All authenticated requests include:

```typescript
{
  'Content-Type': 'application/json',
  'Authorization': 'Bearer <access_token>',
  'X-Tenant-Id': '<tenant_id>',  // For multi-tenant requests
  'Idempotency-Key': '<unique_key>'  // For POST/PUT/PATCH requests
}
```

### API Client Usage

```typescript
import apiClient from '@/lib/api-client'

// GET request
const response = await apiClient.get('/api/hrms/employees')

// POST request
const newEmployee = await apiClient.post('/api/hrms/employees', {
  name: 'John Doe',
  email: 'john@example.com'
})

// PUT request
const updated = await apiClient.put(`/api/hrms/employees/${id}`, data)

// DELETE request
await apiClient.delete(`/api/hrms/employees/${id}`)
```

---

## Authentication & Authorization

### Authentication Flow

1. **Login**: User submits credentials → Backend validates → Returns JWT tokens
2. **Token Storage**: Access token (short-lived) and refresh token (long-lived) stored
3. **Request Authentication**: Access token sent in `Authorization` header
4. **Token Refresh**: On 401, frontend automatically refreshes token using refresh token
5. **Logout**: Clears tokens and notifies backend

### Authentication Endpoints

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "rememberMe": false
}
```

**Response:**
```json
{
  "user": {
    "id": "user-id",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "admin",
    "permissions": ["read:employees", "write:employees"],
    "tenantId": "tenant-123",
    "avatar": "https://...",
    "lastLogin": "2025-01-15T10:00:00Z"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 3600
}
```

#### Refresh Token
```http
POST /api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 3600
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <access_token>
```

**Response:**
```json
{
  "id": "user-id",
  "email": "user@example.com",
  "name": "John Doe",
  "role": "admin",
  "permissions": ["read:employees", "write:employees"],
  "tenantId": "tenant-123"
}
```

#### Logout
```http
POST /api/auth/logout
Authorization: Bearer <refresh_token>
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Token Refresh Mechanism

The frontend automatically handles token refresh:

1. On receiving 401 Unauthorized response
2. Attempts to refresh using stored refresh token
3. Retries original request with new access token
4. If refresh fails, redirects to login page

### User Roles & Permissions

The frontend expects a `permissions` array in the user object. Permissions follow the format:
- `read:<resource>` - Read access
- `write:<resource>` - Write access
- `delete:<resource>` - Delete access
- `admin:<resource>` - Admin access

Example permissions:
```json
[
  "read:employees",
  "write:employees",
  "read:payroll",
  "admin:system"
]
```

---

## Data Models & Types

### Common Response Format

All API responses should follow this structure:

```typescript
interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
  error?: string;
}

interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  message?: string;
  success: boolean;
}
```

### User Model

```typescript
interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  permissions: string[];
  tenantId?: string;
  avatar?: string;
  lastLogin?: string;
  createdAt?: string;
  updatedAt?: string;
}
```

### Error Response Format

```typescript
interface ErrorResponse {
  message: string;
  error?: string;
  code?: string;
  details?: Record<string, any>;
  timestamp?: string;
}
```

---

## Module-Specific API Endpoints

### HRMS Module (`/api/hrms`)

#### Employees
```http
GET    /api/hrms/employees              # List employees
GET    /api/hrms/employees/:id          # Get employee details
POST   /api/hrms/employees              # Create employee
PUT    /api/hrms/employees/:id          # Update employee
DELETE /api/hrms/employees/:id          # Delete employee
GET    /api/hrms/employees/:id/profile  # Get employee profile
GET    /api/hrms/employees/org-chart    # Get organization chart
GET    /api/hrms/employees/hierarchy    # Get hierarchy
```

#### Attendance
```http
GET    /api/hrms/attendance              # List attendance records
GET    /api/hrms/attendance/:id          # Get attendance record
POST   /api/hrms/attendance/check-in     # Check in
POST   /api/hrms/attendance/check-out    # Check out
GET    /api/hrms/attendance/today        # Today's attendance
GET    /api/hrms/attendance/stats        # Attendance statistics
GET    /api/hrms/attendance/reports      # Attendance reports
GET    /api/hrms/attendance/analytics    # Attendance analytics
```

#### Leave Management
```http
GET    /api/hrms/leaves                  # List leave requests
GET    /api/hrms/leaves/:id              # Get leave request
POST   /api/hrms/leaves                  # Create leave request
PUT    /api/hrms/leaves/:id              # Update leave request
POST   /api/hrms/leaves/:id/approve      # Approve leave
POST   /api/hrms/leaves/:id/reject       # Reject leave
```

#### Payroll
```http
GET    /api/payroll                      # Payroll overview
GET    /api/payroll/stats                # Payroll statistics
GET    /api/payroll/salary               # Employee salaries
GET    /api/payroll/payslips             # Payslips
POST   /api/payroll/process              # Process payroll
GET    /api/payroll/analytics            # Payroll analytics
```

#### Training
```http
GET    /api/hrms/training                # List training programs
GET    /api/hrms/training/programs       # Training programs
GET    /api/hrms/training/stats          # Training statistics
GET    /api/hrms/training/progress       # Training progress
GET    /api/hrms/training/reports        # Training reports
```

### CRM Module (`/api/crm`)

#### Customers
```http
GET    /api/crm/customers                # List customers
GET    /api/crm/customers/:id            # Get customer details
POST   /api/crm/customers                # Create customer
PUT    /api/crm/customers/:id            # Update customer
DELETE /api/crm/customers/:id            # Delete customer
```

#### Leads
```http
GET    /api/crm/leads                    # List leads
GET    /api/crm/leads/:id                # Get lead details
POST   /api/crm/leads                    # Create lead
PUT    /api/crm/leads/:id                # Update lead
POST   /api/crm/leads/:id/convert        # Convert lead to customer
```

#### Opportunities
```http
GET    /api/crm/opportunities            # List opportunities
GET    /api/crm/opportunities/:id        # Get opportunity details
POST   /api/crm/opportunities            # Create opportunity
PUT    /api/crm/opportunities/:id        # Update opportunity
```

### Inventory Module (`/api/inventory`)

#### Products
```http
GET    /api/inventory/products           # List products
GET    /api/inventory/products/:id       # Get product details
POST   /api/inventory/products           # Create product
PUT    /api/inventory/products/:id       # Update product
DELETE /api/inventory/products/:id       # Delete product
```

#### Stock
```http
GET    /api/inventory/stock              # List stock items
GET    /api/inventory/stock/:id          # Get stock details
POST   /api/inventory/stock              # Create stock entry
PUT    /api/inventory/stock/:id          # Update stock
```

#### Warehouses
```http
GET    /api/inventory/warehouses         # List warehouses
GET    /api/inventory/warehouses/:id     # Get warehouse details
POST   /api/inventory/warehouses         # Create warehouse
PUT    /api/inventory/warehouses/:id     # Update warehouse
```

### Financial Module (`/api/financial`)

#### Invoices
```http
GET    /api/financial/invoices           # List invoices
GET    /api/financial/invoices/:id       # Get invoice details
POST   /api/financial/invoices           # Create invoice
PUT    /api/financial/invoices/:id       # Update invoice
POST   /api/financial/invoices/:id/send  # Send invoice
```

#### Expenses
```http
GET    /api/financial/expenses            # List expenses
GET    /api/financial/expenses/:id        # Get expense details
POST   /api/financial/expenses            # Create expense
PUT    /api/financial/expenses/:id        # Update expense
```

### Sales Module (`/api/sales`)

#### Orders
```http
GET    /api/sales/orders                 # List orders
GET    /api/sales/orders/:id             # Get order details
POST   /api/sales/orders                 # Create order
PUT    /api/sales/orders/:id             # Update order
GET    /api/sales/orders/stats           # Order statistics
```

#### POS
```http
POST   /api/sales/pos                    # Create POS transaction
GET    /api/sales/pos/transactions       # List POS transactions
GET    /api/sales/pos/stats              # POS statistics
```

### Admin Module (`/api/admin`)

#### Users
```http
GET    /api/admin/users                  # List users
GET    /api/admin/users/:id              # Get user details
POST   /api/admin/users                  # Create user
PUT    /api/admin/users/:id              # Update user
DELETE /api/admin/users/:id              # Delete user
```

#### Tenants
```http
GET    /api/admin/tenants                # List tenants
GET    /api/admin/tenants/:id            # Get tenant details
POST   /api/admin/tenants                # Create tenant
PUT    /api/admin/tenants/:id            # Update tenant
```

---

## Request/Response Formats

### Standard GET Request

```http
GET /api/hrms/employees?page=1&limit=10&search=john
Authorization: Bearer <token>
X-Tenant-Id: tenant-123
```

**Response:**
```json
{
  "data": [
    {
      "id": "emp-1",
      "name": "John Doe",
      "email": "john@example.com",
      "department": "Engineering",
      "position": "Senior Developer"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  },
  "success": true
}
```

### Standard POST Request

```http
POST /api/hrms/employees
Authorization: Bearer <token>
X-Tenant-Id: tenant-123
Idempotency-Key: unique-key-123
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "department": "Engineering",
  "position": "Developer"
}
```

**Response:**
```json
{
  "data": {
    "id": "emp-2",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "department": "Engineering",
    "position": "Developer",
    "createdAt": "2025-01-15T10:00:00Z"
  },
  "message": "Employee created successfully",
  "success": true
}
```

### Standard PUT Request

```http
PUT /api/hrms/employees/emp-1
Authorization: Bearer <token>
X-Tenant-Id: tenant-123
Idempotency-Key: unique-key-456
Content-Type: application/json

{
  "name": "John Smith",
  "position": "Lead Developer"
}
```

**Response:**
```json
{
  "data": {
    "id": "emp-1",
    "name": "John Smith",
    "email": "john@example.com",
    "position": "Lead Developer",
    "updatedAt": "2025-01-15T11:00:00Z"
  },
  "message": "Employee updated successfully",
  "success": true
}
```

### Standard DELETE Request

```http
DELETE /api/hrms/employees/emp-1
Authorization: Bearer <token>
X-Tenant-Id: tenant-123
```

**Response:**
```json
{
  "message": "Employee deleted successfully",
  "success": true
}
```

---

## Error Handling

### HTTP Status Codes

The frontend handles the following status codes:

- **200 OK**: Success
- **201 Created**: Resource created
- **204 No Content**: Success with no content
- **400 Bad Request**: Validation error
- **401 Unauthorized**: Authentication required/expired
- **403 Forbidden**: Insufficient permissions
- **404 Not Found**: Resource not found
- **422 Unprocessable Entity**: Validation error
- **500 Internal Server Error**: Server error
- **503 Service Unavailable**: Service unavailable

### Error Response Format

```json
{
  "message": "Validation failed",
  "error": "VALIDATION_ERROR",
  "code": "ERR_001",
  "details": {
    "email": "Invalid email format",
    "name": "Name is required"
  },
  "timestamp": "2025-01-15T10:00:00Z"
}
```

### Frontend Error Handling

The API client automatically:
1. Logs errors in development
2. Handles 401 by attempting token refresh
3. Redirects to login on authentication failure
4. Displays user-friendly error messages
5. Queues requests for offline sync

---

## Environment Variables

### Required Environment Variables

```bash
# API Configuration
NEXT_PUBLIC_API_BASE_URL=https://api.etelios.com/api
NEXT_PUBLIC_API_TIMEOUT=30000

# Module-Specific API URLs (optional, defaults to base URL)
NEXT_PUBLIC_HRMS_API_URL=http://localhost:8000/api/hrms
NEXT_PUBLIC_CRM_API_URL=http://localhost:8000/api/crm
NEXT_PUBLIC_INVENTORY_API_URL=http://localhost:8000/api/inventory
NEXT_PUBLIC_FINANCIAL_API_URL=http://localhost:8000/api/financial
NEXT_PUBLIC_SALES_API_URL=http://localhost:8000/api/sales
NEXT_PUBLIC_PAYROLL_API_URL=http://localhost:3004/api/payroll

# Authentication
NEXT_PUBLIC_COOKIE_SECURE=true
NEXT_PUBLIC_COOKIE_SAME_SITE=strict

# Application
NEXT_PUBLIC_APP_ENV=production
NEXT_PUBLIC_USE_MOCK_API=false
```

### Development vs Production

- **Development**: Uses `http://localhost:8000` as default API URL
- **Production**: Uses environment variable `NEXT_PUBLIC_API_BASE_URL`

---

## Routing Structure

### Shell Application Routes

```
/                    # Dashboard
/auth/login          # Login page
/auth/register       # Registration
/auth/forgot-password # Forgot password
/auth/reset-password # Reset password
/profile             # User profile
/settings            # Settings
```

### HRMS Module Routes

```
/hr/employees        # Employee management
/hr/attendance       # Attendance system
/hr/payroll          # Payroll management
/hr/leave            # Leave management
/hr/training         # Training programs
/hr/performance      # Performance reviews
```

### CRM Module Routes

```
/crm/customers       # Customer management
/crm/leads           # Lead management
/crm/opportunities   # Opportunity management
/crm/appointments    # Appointment scheduling
/crm/loyalty         # Loyalty programs
```

### Inventory Module Routes

```
/inventory/products  # Product management
/inventory/stock     # Stock management
/inventory/warehouses # Warehouse management
/inventory/assets    # Asset management
```

### Financial Module Routes

```
/financial/invoices  # Invoice management
/financial/expenses  # Expense management
/financial/reports   # Financial reports
```

### Sales Module Routes

```
/sales/orders        # Order management
/sales/pos           # Point of Sale
/sales/quotations   # Quotation management
```

### Admin Module Routes

```
/admin/users         # User management
/admin/tenants       # Tenant management
/admin/settings      # System settings
/admin/roles         # Role management
```

---

## State Management

### Global State (Redux)

The frontend uses Redux Toolkit for global state management:

```typescript
// Store structure
{
  auth: {
    user: User | null;
    isAuthenticated: boolean;
    token: string | null;
  };
  tenant: {
    currentTenant: Tenant | null;
  };
  theme: {
    currentTheme: Theme;
  };
}
```

### Server State (React Query)

React Query is used for server state management:

```typescript
// Example usage
const { data, isLoading, error } = useQuery({
  queryKey: ['employees'],
  queryFn: () => apiClient.get('/api/hrms/employees')
});
```

---

## File Uploads

### Upload Endpoint

```http
POST /api/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

FormData:
  file: <File>
  type: "avatar" | "document" | "image"
  resourceId: "optional-resource-id"
```

### Response

```json
{
  "data": {
    "url": "https://cdn.etelios.com/files/abc123.jpg",
    "filename": "avatar.jpg",
    "size": 102400,
    "mimeType": "image/jpeg"
  },
  "success": true
}
```

### Frontend Upload Implementation

```typescript
const formData = new FormData();
formData.append('file', file);
formData.append('type', 'avatar');

const response = await apiClient.post('/api/upload', formData, {
  headers: {
    'Content-Type': 'multipart/form-data'
  }
});
```

---

## WebSocket Integration

### WebSocket Connection

The frontend supports WebSocket connections for real-time updates:

```typescript
// Connection URL
const wsUrl = process.env.NEXT_PUBLIC_WS_URL || 'wss://api.etelios.com/ws'

// Connection with authentication
const ws = new WebSocket(`${wsUrl}?token=${accessToken}`)
```

### WebSocket Events

The frontend listens for:
- `notification` - New notification
- `attendance:check-in` - Attendance check-in event
- `leave:approved` - Leave approval event
- `payroll:processed` - Payroll processing event

---

## Multi-Tenant Support

### Tenant Context

All API requests include tenant context:

```http
X-Tenant-Id: tenant-123
```

### Tenant Isolation

The backend should:
1. Validate tenant ID from header
2. Ensure data isolation per tenant
3. Return 403 if user doesn't have access to tenant

### Tenant Switching

Users can switch tenants (if they have access to multiple):

```http
POST /api/auth/switch-tenant
Authorization: Bearer <token>
Content-Type: application/json

{
  "tenantId": "tenant-456"
}
```

**Response:**
```json
{
  "user": { ... },
  "accessToken": "new-token",
  "tenantId": "tenant-456"
}
```

---

## Testing & Development

### Mock API Mode

For development/testing, the frontend supports mock API mode:

```bash
NEXT_PUBLIC_USE_MOCK_API=true
```

When enabled, API calls return mock data instead of making real requests.

### Health Check

The frontend checks API health:

```http
GET /api/health
```

**Expected Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-01-15T10:00:00Z",
  "version": "1.0.0"
}
```

### Development Tools

- **React DevTools**: For component debugging
- **Redux DevTools**: For state debugging
- **Network Tab**: For API request inspection

---

## API Best Practices

### Request Guidelines

1. **Use proper HTTP methods**: GET for reads, POST for creates, PUT for updates, DELETE for deletes
2. **Include pagination**: For list endpoints, support `page` and `limit` query parameters
3. **Support filtering**: Allow filtering via query parameters
4. **Support sorting**: Allow sorting via `sortBy` and `sortOrder` parameters
5. **Return consistent responses**: Use the standard response format
6. **Handle errors gracefully**: Return proper error responses with details

### Response Guidelines

1. **Always return consistent structure**: Use `ApiResponse<T>` or `PaginatedResponse<T>`
2. **Include timestamps**: Add `createdAt` and `updatedAt` to resources
3. **Return IDs**: Always return resource IDs
4. **Support partial updates**: Accept partial data in PUT requests
5. **Validate input**: Return 400 with validation errors

### Security Guidelines

1. **Validate tokens**: Verify JWT tokens on every request
2. **Check permissions**: Verify user permissions before operations
3. **Validate tenant access**: Ensure users can only access their tenant's data
4. **Sanitize input**: Sanitize all user input
5. **Rate limiting**: Implement rate limiting to prevent abuse

---

## Common Integration Patterns

### Pagination

```http
GET /api/hrms/employees?page=1&limit=20
```

**Response:**
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

### Filtering

```http
GET /api/hrms/employees?department=Engineering&status=active
```

### Sorting

```http
GET /api/hrms/employees?sortBy=name&sortOrder=asc
```

### Search

```http
GET /api/hrms/employees?search=john
```

### Bulk Operations

```http
POST /api/hrms/employees/bulk
Content-Type: application/json

{
  "action": "delete",
  "ids": ["emp-1", "emp-2", "emp-3"]
}
```

---

## Support & Contact

For questions or issues regarding frontend integration:

1. Check this documentation first
2. Review the API endpoint examples
3. Check the error responses for debugging
4. Contact the frontend development team

---

## Appendix

### A. Complete API Endpoint List

See module-specific sections above for complete endpoint lists.

### B. TypeScript Types

The frontend uses TypeScript. All types are defined in:
- `packages/shared/src/types/` - Shared types
- `packages/*/lib/types/` - Module-specific types

### C. Example Integration

See the API client implementation in:
- `packages/shell/lib/api-client.ts`
- `packages/shell/lib/auth-service.ts`

---

**Document Version:** 2.0.0  
**Last Updated:** January 2025  
**Maintained By:** Frontend Development Team




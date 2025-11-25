# 🔐 BACKEND DOCUMENTATION - PART 2: AUTHENTICATION & AUTHORIZATION

## 📋 Table of Contents
1. [Authentication Overview](#authentication-overview)
2. [User Model](#user-model)
3. [Authentication Endpoints](#authentication-endpoints)
4. [JWT Token Structure](#jwt-token-structure)
5. [Authorization & RBAC](#authorization--rbac)
6. [Password Management](#password-management)
7. [Session Management](#session-management)
8. [Multi-Tenant Authentication](#multi-tenant-authentication)
9. [Security Best Practices](#security-best-practices)

---

## 🎯 Authentication Overview

### Authentication Flow

```
1. User Login → POST /api/auth/login
2. Backend validates credentials
3. Backend generates JWT tokens (access + refresh)
4. Frontend stores tokens
5. Frontend includes token in subsequent requests
6. Backend validates token on each request
7. Token refresh when access token expires
```

### Authentication Service
- **Base URL**: `/api/auth`
- **Service Port**: 3001
- **Production URL**: `https://etelios-auth-service-h8btakd4byhncmgc.centralindia-01.azurewebsites.net`

---

## 👤 User Model

### User Interface

```typescript
interface User {
  id: string                    // Unique user ID (UUID)
  email: string                 // User email (unique, used for login)
  name: string                  // Full name
  role: string                  // User role (see RBAC section)
  permissions: string[]         // Array of permission strings
  tenantId?: string             // Tenant ID for multi-tenancy
  avatar?: string               // Profile picture URL
  lastLogin?: string            // ISO 8601 timestamp
  employeeId?: string           // Linked employee ID (if applicable)
  departmentId?: string         // Department ID (if applicable)
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED'
  createdAt: string
  updatedAt: string
}
```

### User Roles

| Role | Description | Permissions Level |
|------|-------------|-------------------|
| `super-admin` | System administrator | Full system access |
| `company-admin` | Company administrator | Full company access |
| `manager` | Department/Store manager | Team management access |
| `employee` | Regular employee | Limited access |
| `customer` | External customer | Customer portal access |

---

## 🔑 Authentication Endpoints

### 1. Login

**Endpoint**: `POST /api/auth/login`

**Request Headers**:
```http
Content-Type: application/json
```

**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "userpassword123",
  "rememberMe": false  // Optional, default: false
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "email": "user@example.com",
      "name": "John Doe",
      "role": "employee",
      "permissions": ["read:employees", "write:attendance"],
      "tenantId": "tenant-123",
      "avatar": "https://example.com/avatar.jpg",
      "lastLogin": "2024-01-15T10:30:00Z",
      "employeeId": "EMP-001",
      "departmentId": "DEPT-001",
      "status": "ACTIVE"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 86400  // 24 hours in seconds
  },
  "message": "Login successful"
}
```

**Error Responses**:

- **400 Bad Request**: Invalid request format
```json
{
  "success": false,
  "error": "Invalid request format",
  "message": "Email and password are required"
}
```

- **401 Unauthorized**: Invalid credentials
```json
{
  "success": false,
  "error": "Invalid credentials",
  "message": "Email or password is incorrect"
}
```

- **403 Forbidden**: Account suspended/inactive
```json
{
  "success": false,
  "error": "Account suspended",
  "message": "Your account has been suspended. Please contact administrator."
}
```

**Implementation Notes**:
- Validate email format
- Hash password comparison (use bcrypt)
- Check user status (ACTIVE/INACTIVE/SUSPENDED)
- Update `lastLogin` timestamp
- Generate JWT tokens (access + refresh)
- Set token expiry based on `rememberMe` flag

---

### 2. Logout

**Endpoint**: `POST /api/auth/logout`

**Request Headers**:
```http
Authorization: Bearer {access_token}
Content-Type: application/json
```

**Request Body**:
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Logout successful"
}
```

**Implementation Notes**:
- Invalidate refresh token (add to blacklist)
- Optionally invalidate access token
- Clear session data
- Log logout event

---

### 3. Refresh Token

**Endpoint**: `POST /api/auth/refresh`

**Request Headers**:
```http
Content-Type: application/json
```

**Request Body**:
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 86400
  }
}
```

**Error Responses**:

- **401 Unauthorized**: Invalid or expired refresh token
```json
{
  "success": false,
  "error": "Invalid refresh token",
  "message": "Refresh token is invalid or expired"
}
```

**Implementation Notes**:
- Validate refresh token signature
- Check token expiry
- Check if token is blacklisted
- Generate new access token
- Keep same refresh token (or rotate if needed)

---

### 4. Get Current User

**Endpoint**: `GET /api/auth/me`

**Request Headers**:
```http
Authorization: Bearer {access_token}
X-Tenant-Id: {tenant_id}  // Optional but recommended
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "employee",
    "permissions": ["read:employees", "write:attendance"],
    "tenantId": "tenant-123",
    "avatar": "https://example.com/avatar.jpg",
    "lastLogin": "2024-01-15T10:30:00Z",
    "employeeId": "EMP-001",
    "departmentId": "DEPT-001",
    "status": "ACTIVE"
  }
}
```

**Error Responses**:

- **401 Unauthorized**: Invalid or expired token
```json
{
  "success": false,
  "error": "Unauthorized",
  "message": "Invalid or expired token"
}
```

**Implementation Notes**:
- Validate access token
- Extract user ID from token
- Fetch user from database
- Return user data (exclude sensitive fields like password hash)

---

### 5. Register (Optional - if self-registration is enabled)

**Endpoint**: `POST /api/auth/register`

**Request Headers**:
```http
Content-Type: application/json
```

**Request Body**:
```json
{
  "email": "newuser@example.com",
  "password": "securepassword123",
  "name": "New User",
  "tenantId": "tenant-123"  // Optional, may be auto-assigned
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "email": "newuser@example.com",
      "name": "New User",
      "role": "employee",
      "status": "ACTIVE"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "Registration successful"
}
```

**Error Responses**:

- **400 Bad Request**: Validation errors
```json
{
  "success": false,
  "error": "Validation failed",
  "message": "Email already exists",
  "errors": {
    "email": ["Email is already registered"]
  }
}
```

---

## 🎫 JWT Token Structure

### Access Token Payload

```json
{
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "email": "user@example.com",
  "role": "employee",
  "tenantId": "tenant-123",
  "permissions": ["read:employees", "write:attendance"],
  "iat": 1642234567,  // Issued at
  "exp": 1642320967,  // Expires at (24 hours)
  "type": "access"
}
```

### Refresh Token Payload

```json
{
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "tokenId": "unique-token-id",
  "iat": 1642234567,
  "exp": 1642839367,  // Expires at (7 days)
  "type": "refresh"
}
```

### Token Configuration

```env
JWT_SECRET=your-super-secret-key-min-32-characters
JWT_ALGORITHM=HS256
JWT_ACCESS_EXPIRY=24h      # 24 hours
JWT_REFRESH_EXPIRY=7d      # 7 days
JWT_ISSUER=etelios-api
JWT_AUDIENCE=etelios-frontend
```

### Token Validation

1. **Signature Verification**: Verify token signature using JWT_SECRET
2. **Expiry Check**: Verify token hasn't expired
3. **Issuer Check**: Verify issuer matches
4. **Audience Check**: Verify audience matches
5. **Blacklist Check**: Check if token is blacklisted (for logout)

---

## 🛡️ Authorization & RBAC

### Permission Format

Permissions follow the pattern: `{action}:{resource}`

**Actions**:
- `read`: View/list resources
- `write`: Create/update resources
- `delete`: Delete resources
- `approve`: Approve requests
- `manage`: Full management access

**Resources**:
- `employees`, `attendance`, `payroll`, `leaves`, `customers`, `inventory`, etc.

### Example Permissions

```typescript
const permissions = [
  "read:employees",        // View employees
  "write:employees",       // Create/update employees
  "delete:employees",      // Delete employees
  "read:attendance",       // View attendance
  "write:attendance",      // Mark attendance
  "approve:leaves",        // Approve leave requests
  "manage:payroll",        // Full payroll management
  "read:reports",          // View reports
  "write:reports"          // Generate reports
]
```

### Role-Based Permissions

#### Super Admin
```typescript
[
  "*"  // All permissions
]
```

#### Company Admin
```typescript
[
  "read:*",           // Read all
  "write:*",          // Write all
  "delete:*",         // Delete all
  "approve:*",        // Approve all
  "manage:*"          // Manage all
]
```

#### Manager
```typescript
[
  "read:employees",
  "read:attendance",
  "write:attendance",
  "approve:leaves",
  "read:reports",
  "read:payroll"
]
```

#### Employee
```typescript
[
  "read:employees",     // View own profile
  "read:attendance",    // View own attendance
  "write:attendance",   // Mark own attendance
  "read:leaves",        // View own leaves
  "write:leaves",       // Apply for leave
  "read:payroll"        // View own payslips
]
```

### Authorization Middleware

**Check Permission**:
```typescript
// Pseudo-code
function hasPermission(user: User, requiredPermission: string): boolean {
  // Super admin has all permissions
  if (user.permissions.includes("*")) return true
  
  // Check exact permission
  if (user.permissions.includes(requiredPermission)) return true
  
  // Check wildcard permissions
  const [action, resource] = requiredPermission.split(":")
  if (user.permissions.includes(`${action}:*`)) return true
  if (user.permissions.includes(`*:${resource}`)) return true
  
  return false
}
```

**Check Role**:
```typescript
function hasRole(user: User, requiredRole: string): boolean {
  return user.role === requiredRole
}
```

**Check Multiple Roles**:
```typescript
function hasAnyRole(user: User, roles: string[]): boolean {
  return roles.includes(user.role)
}
```

---

## 🔒 Password Management

### 1. Change Password

**Endpoint**: `POST /api/auth/change-password`

**Request Headers**:
```http
Authorization: Bearer {access_token}
Content-Type: application/json
```

**Request Body**:
```json
{
  "currentPassword": "oldpassword123",
  "newPassword": "newpassword456"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Password changed successfully"
}
```

**Error Responses**:

- **400 Bad Request**: Invalid current password
```json
{
  "success": false,
  "error": "Invalid current password",
  "message": "Current password is incorrect"
}
```

**Password Requirements**:
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character

---

### 2. Forgot Password

**Endpoint**: `POST /api/auth/forgot-password`

**Request Headers**:
```http
Content-Type: application/json
```

**Request Body**:
```json
{
  "email": "user@example.com"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Password reset email sent"
}
```

**Implementation Notes**:
- Generate password reset token
- Store token with expiry (1 hour)
- Send email with reset link
- Don't reveal if email exists (security)

---

### 3. Reset Password

**Endpoint**: `POST /api/auth/reset-password`

**Request Headers**:
```http
Content-Type: application/json
```

**Request Body**:
```json
{
  "token": "reset-token-from-email",
  "newPassword": "newpassword456"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Password reset successful"
}
```

**Error Responses**:

- **400 Bad Request**: Invalid or expired token
```json
{
  "success": false,
  "error": "Invalid token",
  "message": "Password reset token is invalid or expired"
}
```

---

## 📱 Session Management

### Session Storage

**Options**:
1. **JWT Tokens Only** (Stateless)
   - Access token in localStorage/cookies
   - Refresh token in HTTP-only cookie (recommended)

2. **Database Sessions** (Stateful)
   - Store session in database
   - Session ID in HTTP-only cookie

### Token Refresh Flow

```
1. Access token expires
2. Frontend detects 401 response
3. Frontend calls /api/auth/refresh with refresh token
4. Backend validates refresh token
5. Backend returns new access token
6. Frontend retries original request with new token
```

### Token Blacklist

For logout and security:
- Store blacklisted tokens in Redis/cache
- Check blacklist on token validation
- TTL: Same as token expiry

---

## 🏢 Multi-Tenant Authentication

### Tenant Context

All authenticated requests must include tenant context:

**Header**:
```http
X-Tenant-Id: {tenant_id}
```

**Token Payload**:
```json
{
  "tenantId": "tenant-123",
  ...
}
```

### Tenant Validation

1. Extract tenant ID from header or token
2. Verify user belongs to tenant
3. Filter all data queries by tenant ID
4. Prevent cross-tenant access

### Tenant Assignment

- **Super Admin**: Can access all tenants
- **Company Admin**: Assigned to one tenant
- **Employee**: Assigned to one tenant
- **Customer**: Assigned to one tenant

---

## 🔐 Security Best Practices

### Password Hashing

- Use **bcrypt** with salt rounds: 10-12
- Never store plain text passwords
- Never return password hash in API responses

### Token Security

- Use strong JWT secret (min 32 characters)
- Set appropriate token expiry
- Use HTTPS only in production
- Store refresh tokens in HTTP-only cookies
- Implement token rotation (optional)

### Rate Limiting

- Login endpoint: 5 attempts per 15 minutes per IP
- Password reset: 3 attempts per hour per email
- Token refresh: 10 requests per minute per user

### Security Headers

```http
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000
```

### Audit Logging

Log all authentication events:
- Login attempts (success/failure)
- Logout events
- Password changes
- Token refresh
- Failed authorization attempts

---

## ✅ Checklist for Authentication Implementation

- [ ] Implement user model with all required fields
- [ ] Set up JWT token generation and validation
- [ ] Implement login endpoint with password validation
- [ ] Implement logout endpoint with token blacklisting
- [ ] Implement token refresh endpoint
- [ ] Implement get current user endpoint
- [ ] Set up password hashing (bcrypt)
- [ ] Implement password change endpoint
- [ ] Implement forgot/reset password flow
- [ ] Set up RBAC permission system
- [ ] Implement authorization middleware
- [ ] Add multi-tenant support
- [ ] Configure rate limiting
- [ ] Set up audit logging
- [ ] Add security headers
- [ ] Test all authentication flows
- [ ] Document error responses
- [ ] Set up token blacklist (Redis)

---

**Document Version**: 1.0  
**Last Updated**: 2024-01-15  
**Author**: Frontend Team  
**Status**: Ready for Backend Implementation


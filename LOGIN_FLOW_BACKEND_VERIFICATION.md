# 🔐 Frontend Login Flow & Backend Verification Guide

## 📋 Table of Contents
1. [Overview](#overview)
2. [Complete Login Flow](#complete-login-flow)
3. [API Endpoints Specification](#api-endpoints-specification)
4. [Request/Response Formats](#requestresponse-formats)
5. [Token Management](#token-management)
6. [Error Handling](#error-handling)
7. [Security Requirements](#security-requirements)
8. [Testing Checklist](#testing-checklist)

---

## Overview

This document provides **complete frontend login flow** and **detailed API specifications** for backend developers to verify their authentication implementation.

### Key Components
- **Login Page**: `packages/shell/app/login/page.tsx`
- **Auth Service**: `packages/shell/lib/auth-service.ts`
- **API Client**: `packages/shell/lib/api-client.ts`
- **Base URL**: `https://api.etelios.com/api` (configurable via `NEXT_PUBLIC_API_BASE_URL`)

---

## Complete Login Flow

### Step-by-Step Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│ 1. USER ENTERS CREDENTIALS                                      │
│    - Email (required, validated format)                         │
│    - Password (required, min 6 characters)                      │
│    - Remember Me (optional checkbox)                            │
└───────────────────────┬─────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────────┐
│ 2. FRONTEND VALIDATION                                          │
│    - Email format validation (regex: /\S+@\S+\.\S+/)           │
│    - Password length check (min 6 chars)                       │
│    - Clear previous errors                                      │
└───────────────────────┬─────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────────┐
│ 3. API REQUEST TO BACKEND                                       │
│    POST /api/auth/login                                         │
│    Headers:                                                     │
│      - Content-Type: application/json                          │
│      - Accept: application/json                                 │
│      - X-Requested-With: XMLHttpRequest                        │
│    Body:                                                        │
│      {                                                          │
│        "email": "user@example.com",                             │
│        "password": "password123",                               │
│        "rememberMe": false                                      │
│      }                                                          │
│    Timeout: 30 seconds                                          │
└───────────────────────┬─────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────────┐
│ 4. BACKEND PROCESSING                                           │
│    - Validate credentials                                       │
│    - Check user status (active/blocked)                         │
│    - Generate JWT tokens                                         │
│    - Return user data + tokens                                  │
└───────────────────────┬─────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────────┐
│ 5. FRONTEND RECEIVES RESPONSE                                   │
│    - Validate response structure                                │
│    - Check for required fields:                                │
│      ✓ user object                                              │
│      ✓ accessToken                                              │
│      ✓ refreshToken                                             │
└───────────────────────┬─────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────────┐
│ 6. TOKEN STORAGE                                                │
│    - Store accessToken in localStorage                          │
│    - Store refreshToken in localStorage                         │
│    - Store user data in localStorage                            │
│    - Set secure cookies (production)                            │
│    - Cookie expiry: 1 day (default) or 30 days (rememberMe)   │
└───────────────────────┬─────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────────┐
│ 7. ROLE-BASED REDIRECTION                                       │
│    Based on user.role:                                          │
│    - super-admin → /admin/super-admin                           │
│    - tenant-admin → /tenant-admin                               │
│    - hr-head → /dashboard/hr-head                               │
│    - finance-head → /dashboard/finance-head                     │
│    - sales-head → /dashboard/sales-head                         │
│    - inventory-head → /dashboard/inventory-head                 │
│    - manager → /dashboard/manager                               │
│    - employee → /employee-dashboard                             │
│    - customer → /customer-dashboard                             │
│    - default → /dashboard                                       │
└─────────────────────────────────────────────────────────────────┘
```

---

## API Endpoints Specification

### 1. Login Endpoint

#### **POST** `/api/auth/login`

**Purpose**: Authenticate user and return JWT tokens

**Request Headers**:
```http
Content-Type: application/json
Accept: application/json
X-Requested-With: XMLHttpRequest
```

**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "password123",
  "rememberMe": false
}
```

**Request Validation** (Frontend):
- `email`: Required, must be valid email format
- `password`: Required, minimum 6 characters
- `rememberMe`: Optional boolean (default: false)

**Success Response** (200 OK):
```json
{
  "user": {
    "id": "user-uuid-123",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "admin",
    "permissions": [
      "read:employees",
      "write:employees",
      "read:payroll",
      "write:payroll"
    ],
    "tenantId": "tenant-uuid-456",
    "avatar": "https://example.com/avatars/user.jpg",
    "lastLogin": "2025-01-15T10:30:00.000Z"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c",
  "expiresIn": 3600
}
```

**Response Field Requirements**:
- ✅ `user` (object, required)
  - ✅ `id` (string, required)
  - ✅ `email` (string, required)
  - ✅ `name` (string, required)
  - ✅ `role` (string, required)
  - ✅ `permissions` (array of strings, required)
  - ⚠️ `tenantId` (string, optional - for multi-tenant)
  - ⚠️ `avatar` (string, optional - URL)
  - ⚠️ `lastLogin` (string, optional - ISO 8601 date)
- ✅ `accessToken` (string, required - JWT)
- ✅ `refreshToken` (string, required - JWT)
- ✅ `expiresIn` (number, required - seconds, typically 3600)

**Error Responses**:

**400 Bad Request** - Invalid input:
```json
{
  "message": "Invalid email format",
  "error": "VALIDATION_ERROR"
}
```

**401 Unauthorized** - Invalid credentials:
```json
{
  "message": "Invalid email or password",
  "error": "INVALID_CREDENTIALS"
}
```

**403 Forbidden** - Account blocked/suspended:
```json
{
  "message": "Account is blocked. Please contact administrator.",
  "error": "ACCOUNT_BLOCKED"
}
```

**429 Too Many Requests** - Rate limiting:
```json
{
  "message": "Too many login attempts. Please try again later.",
  "error": "RATE_LIMIT_EXCEEDED",
  "retryAfter": 300
}
```

**500 Internal Server Error**:
```json
{
  "message": "Internal server error",
  "error": "INTERNAL_ERROR"
}
```

**Backend Implementation Checklist**:
- [ ] Validate email format
- [ ] Validate password (check against hashed password in DB)
- [ ] Check if user exists
- [ ] Check if account is active (not blocked/suspended)
- [ ] Implement rate limiting (prevent brute force)
- [ ] Generate JWT access token (short-lived, ~1 hour)
- [ ] Generate JWT refresh token (long-lived, ~30 days)
- [ ] Include user role and permissions in token payload
- [ ] Return all required fields in response
- [ ] Log login attempts (success/failure)
- [ ] Update lastLogin timestamp
- [ ] Handle rememberMe flag (affect token expiry)

---

### 2. Refresh Token Endpoint

#### **POST** `/api/auth/refresh`

**Purpose**: Get new access token using refresh token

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

**Success Response** (200 OK):
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 3600
}
```

**Error Responses**:

**401 Unauthorized** - Invalid/expired refresh token:
```json
{
  "message": "Invalid or expired refresh token",
  "error": "INVALID_REFRESH_TOKEN"
}
```

**Backend Implementation Checklist**:
- [ ] Validate refresh token signature
- [ ] Check if refresh token is expired
- [ ] Check if refresh token is revoked/blacklisted
- [ ] Generate new access token
- [ ] Return new access token and expiry
- [ ] Optionally rotate refresh token (security best practice)

---

### 3. Get Current User Endpoint

#### **GET** `/api/auth/me`

**Purpose**: Get current authenticated user information

**Request Headers**:
```http
Authorization: Bearer <access_token>
```

**Success Response** (200 OK):
```json
{
  "id": "user-uuid-123",
  "email": "user@example.com",
  "name": "John Doe",
  "role": "admin",
  "permissions": [
    "read:employees",
    "write:employees"
  ],
  "tenantId": "tenant-uuid-456",
  "avatar": "https://example.com/avatars/user.jpg",
  "lastLogin": "2025-01-15T10:30:00.000Z"
}
```

**Error Responses**:

**401 Unauthorized** - Invalid/expired access token:
```json
{
  "message": "Invalid or expired token",
  "error": "UNAUTHORIZED"
}
```

**Backend Implementation Checklist**:
- [ ] Validate access token from Authorization header
- [ ] Extract user ID from token
- [ ] Fetch latest user data from database
- [ ] Return user object with all required fields
- [ ] Include permissions based on role

---

### 4. Logout Endpoint

#### **POST** `/api/auth/logout`

**Purpose**: Invalidate refresh token and logout user

**Request Headers**:
```http
Content-Type: application/json
Authorization: Bearer <refresh_token>
```

**Request Body**:
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Success Response** (200 OK):
```json
{
  "message": "Logged out successfully"
}
```

**Note**: Frontend will clear local storage even if API call fails (graceful degradation)

**Backend Implementation Checklist**:
- [ ] Validate refresh token
- [ ] Add refresh token to blacklist/revoke list
- [ ] Optionally invalidate all user sessions
- [ ] Return success message

---

### 5. Change Password Endpoint

#### **POST** `/api/auth/change-password`

**Purpose**: Change user password

**Request Headers**:
```http
Content-Type: application/json
Authorization: Bearer <access_token>
```

**Request Body**:
```json
{
  "currentPassword": "oldpassword123",
  "newPassword": "newpassword456"
}
```

**Success Response** (200 OK):
```json
{
  "message": "Password changed successfully"
}
```

**Error Responses**:

**400 Bad Request** - Invalid current password:
```json
{
  "message": "Current password is incorrect",
  "error": "INVALID_PASSWORD"
}
```

**Backend Implementation Checklist**:
- [ ] Validate current password
- [ ] Check password strength requirements
- [ ] Hash new password
- [ ] Update password in database
- [ ] Optionally invalidate all existing tokens (force re-login)

---

### 6. Forgot Password Endpoint

#### **POST** `/api/auth/forgot-password`

**Purpose**: Request password reset email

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

**Success Response** (200 OK):
```json
{
  "message": "Password reset email sent"
}
```

**Note**: Always return success (even if email doesn't exist) to prevent email enumeration

**Backend Implementation Checklist**:
- [ ] Check if email exists (don't reveal if it doesn't)
- [ ] Generate secure reset token
- [ ] Store reset token with expiry (e.g., 1 hour)
- [ ] Send password reset email
- [ ] Return success message (don't reveal if email exists)

---

### 7. Reset Password Endpoint

#### **POST** `/api/auth/reset-password`

**Purpose**: Reset password using reset token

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

**Success Response** (200 OK):
```json
{
  "message": "Password reset successfully"
}
```

**Error Responses**:

**400 Bad Request** - Invalid/expired token:
```json
{
  "message": "Invalid or expired reset token",
  "error": "INVALID_RESET_TOKEN"
}
```

**Backend Implementation Checklist**:
- [ ] Validate reset token
- [ ] Check token expiry
- [ ] Check password strength
- [ ] Hash new password
- [ ] Update password in database
- [ ] Invalidate reset token (one-time use)
- [ ] Optionally invalidate all existing sessions

---

## Request/Response Formats

### Standard Request Format

All API requests follow this pattern:

```typescript
// Request
{
  method: 'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH',
  url: '/api/auth/{endpoint}',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'Authorization': 'Bearer <token>', // For authenticated requests
    'X-Tenant-Id': '<tenant-id>',      // For multi-tenant requests
    'Idempotency-Key': '<unique-key>'   // For POST/PUT/PATCH requests
  },
  body: { /* JSON payload */ },
  timeout: 30000 // 30 seconds
}
```

### Standard Response Format

**Success Response**:
```typescript
{
  // Response data varies by endpoint
  // Always includes relevant data fields
}
```

**Error Response**:
```typescript
{
  message: string,        // Human-readable error message
  error: string,          // Error code/type
  details?: any           // Optional additional error details
}
```

---

## Token Management

### Token Types

1. **Access Token** (Short-lived)
   - **Lifetime**: 1 hour (3600 seconds)
   - **Storage**: localStorage + cookies
   - **Usage**: Sent in `Authorization: Bearer <token>` header
   - **Purpose**: Authenticate API requests

2. **Refresh Token** (Long-lived)
   - **Lifetime**: 30 days (if rememberMe) or 1 day (default)
   - **Storage**: localStorage + cookies
   - **Usage**: Used to get new access token
   - **Purpose**: Maintain session without re-login

### Token Storage

**localStorage Keys**:
- `access_token`: Access token
- `refresh_token`: Refresh token
- `user_data`: User object (JSON stringified)

**Cookies** (Production):
- `access_token`: Secure, HttpOnly (if possible), SameSite=Strict
- `refresh_token`: Secure, HttpOnly (if possible), SameSite=Strict

### Token Refresh Flow

```
┌─────────────────────────────────────────────────────────────┐
│ 1. API Request with Access Token                            │
│    Authorization: Bearer <access_token>                     │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. Backend Returns 401 Unauthorized                         │
│    (Token expired or invalid)                               │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. Frontend Automatically Calls Refresh Endpoint            │
│    POST /api/auth/refresh                                    │
│    Body: { refreshToken: "<refresh_token>" }                │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ 4. Backend Returns New Access Token                         │
│    { accessToken: "<new_token>", expiresIn: 3600 }          │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────┐
│ 5. Frontend Retries Original Request with New Token         │
│    Authorization: Bearer <new_access_token>                 │
└─────────────────────────────────────────────────────────────┘
```

### Token Validation Requirements

**Access Token Payload** (JWT):
```json
{
  "sub": "user-id",
  "email": "user@example.com",
  "role": "admin",
  "permissions": ["read:employees", "write:employees"],
  "tenantId": "tenant-id",
  "iat": 1234567890,
  "exp": 1234571490
}
```

**Refresh Token Payload** (JWT):
```json
{
  "sub": "user-id",
  "type": "refresh",
  "iat": 1234567890,
  "exp": 1237246290
}
```

---

## Error Handling

### Frontend Error Handling

The frontend handles errors in the following way:

1. **Network Errors**:
   - Timeout: 30 seconds
   - Connection errors: Display "Network error occurred"
   - Abort errors: Handle gracefully

2. **HTTP Errors**:
   - **400**: Display error message from response
   - **401**: Attempt token refresh, if fails → redirect to login
   - **403**: Display "Access denied" message
   - **404**: Display "Resource not found"
   - **429**: Display rate limit message with retry time
   - **500**: Display "Server error, please try again"

3. **Response Validation**:
   - Check for required fields in response
   - Validate response structure
   - Handle malformed JSON

### Backend Error Response Format

Always return errors in this format:

```json
{
  "message": "Human-readable error message",
  "error": "ERROR_CODE",
  "details": {
    // Optional additional details
  }
}
```

**Common Error Codes**:
- `VALIDATION_ERROR`: Input validation failed
- `INVALID_CREDENTIALS`: Wrong email/password
- `ACCOUNT_BLOCKED`: User account is blocked
- `UNAUTHORIZED`: Invalid/expired token
- `RATE_LIMIT_EXCEEDED`: Too many requests
- `INTERNAL_ERROR`: Server error

---

## Security Requirements

### Backend Security Checklist

- [ ] **Password Hashing**: Use bcrypt/argon2 (never store plain text)
- [ ] **JWT Signing**: Use strong secret key (HS256 or RS256)
- [ ] **Token Expiry**: Access token (1 hour), Refresh token (30 days)
- [ ] **HTTPS Only**: All endpoints must use HTTPS in production
- [ ] **CORS**: Configure CORS to allow only frontend domain
- [ ] **Rate Limiting**: Implement rate limiting on login endpoint
- [ ] **Input Validation**: Validate all inputs (email, password, etc.)
- [ ] **SQL Injection Prevention**: Use parameterized queries
- [ ] **XSS Prevention**: Sanitize all user inputs
- [ ] **CSRF Protection**: Use CSRF tokens or SameSite cookies
- [ ] **Token Blacklist**: Implement refresh token blacklist on logout
- [ ] **Password Strength**: Enforce minimum password requirements
- [ ] **Account Lockout**: Lock account after N failed attempts
- [ ] **Audit Logging**: Log all authentication events

### Frontend Security

- [ ] **Token Storage**: Use secure storage (localStorage + cookies)
- [ ] **HTTPS**: All API calls over HTTPS
- [ ] **Token Refresh**: Automatic token refresh on 401
- [ ] **XSS Prevention**: Sanitize user inputs before display
- [ ] **CSRF Protection**: Include CSRF tokens in requests
- [ ] **Secure Cookies**: Use Secure, HttpOnly, SameSite flags

---

## Testing Checklist

### Backend Testing Checklist

#### Login Endpoint Tests

- [ ] ✅ Valid credentials → 200 OK with tokens
- [ ] ✅ Invalid email → 401 Unauthorized
- [ ] ✅ Invalid password → 401 Unauthorized
- [ ] ✅ Missing email → 400 Bad Request
- [ ] ✅ Missing password → 400 Bad Request
- [ ] ✅ Invalid email format → 400 Bad Request
- [ ] ✅ Short password (< 6 chars) → 400 Bad Request
- [ ] ✅ Blocked account → 403 Forbidden
- [ ] ✅ Rate limiting → 429 Too Many Requests
- [ ] ✅ Response contains all required fields
- [ ] ✅ Tokens are valid JWT format
- [ ] ✅ User object contains all required fields
- [ ] ✅ Permissions array is present
- [ ] ✅ RememberMe affects token expiry

#### Refresh Token Endpoint Tests

- [ ] ✅ Valid refresh token → 200 OK with new access token
- [ ] ✅ Invalid refresh token → 401 Unauthorized
- [ ] ✅ Expired refresh token → 401 Unauthorized
- [ ] ✅ Revoked refresh token → 401 Unauthorized
- [ ] ✅ Missing refresh token → 400 Bad Request
- [ ] ✅ New access token is valid
- [ ] ✅ New access token has correct expiry

#### Get Current User Tests

- [ ] ✅ Valid access token → 200 OK with user data
- [ ] ✅ Invalid access token → 401 Unauthorized
- [ ] ✅ Expired access token → 401 Unauthorized
- [ ] ✅ Missing Authorization header → 401 Unauthorized
- [ ] ✅ Response contains all user fields
- [ ] ✅ Permissions are correct for role

#### Logout Endpoint Tests

- [ ] ✅ Valid refresh token → 200 OK
- [ ] ✅ Refresh token is blacklisted after logout
- [ ] ✅ Cannot use blacklisted token for refresh

### Integration Testing

- [ ] ✅ Complete login flow works end-to-end
- [ ] ✅ Token refresh works automatically
- [ ] ✅ Logout clears all tokens
- [ ] ✅ Protected routes require authentication
- [ ] ✅ Role-based access control works
- [ ] ✅ Multi-tenant isolation works (if applicable)

### Performance Testing

- [ ] ✅ Login response time < 500ms
- [ ] ✅ Token refresh response time < 200ms
- [ ] ✅ Handles 100+ concurrent logins
- [ ] ✅ Rate limiting prevents abuse

---

## Environment Variables

### Frontend Environment Variables

```env
# API Configuration
NEXT_PUBLIC_API_BASE_URL=https://api.etelios.com/api
NEXT_PUBLIC_API_TIMEOUT=30000

# Cookie Configuration (Production)
NEXT_PUBLIC_APP_ENV=production
NEXT_PUBLIC_COOKIE_SECURE=true
NEXT_PUBLIC_COOKIE_SAME_SITE=strict
```

### Backend Environment Variables (Reference)

```env
# JWT Configuration
JWT_SECRET=your-secret-key-here
JWT_ACCESS_EXPIRY=3600
JWT_REFRESH_EXPIRY=2592000

# Database
DATABASE_URL=postgresql://...

# Security
BCRYPT_ROUNDS=12
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX_REQUESTS=5

# Email (for password reset)
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=...
SMTP_PASS=...
```

---

## Code Examples

### Frontend Login Implementation

```typescript
// packages/shell/lib/auth-service.ts

async login(credentials: LoginCredentials): Promise<AuthResponse> {
  const response = await fetch(`${this.baseURL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
    },
    body: JSON.stringify(credentials),
    signal: controller.signal, // 30 second timeout
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || 'Login failed')
  }

  const data: AuthResponse = await response.json()
  
  // Validate response structure
  if (!data.user || !data.accessToken || !data.refreshToken) {
    throw new Error('Invalid response format from server')
  }
  
  // Store tokens
  this.setTokens(data.accessToken, data.refreshToken, credentials.rememberMe)
  this.setUser(data.user)
  
  return data
}
```

### Backend Login Implementation (Example - Node.js/Express)

```javascript
// Example backend implementation

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password, rememberMe } = req.body

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required',
        error: 'VALIDATION_ERROR'
      })
    }

    // Find user
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password',
        error: 'INVALID_CREDENTIALS'
      })
    }

    // Check if account is active
    if (user.status !== 'active') {
      return res.status(403).json({
        message: 'Account is blocked',
        error: 'ACCOUNT_BLOCKED'
      })
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password)
    if (!isValidPassword) {
      return res.status(401).json({
        message: 'Invalid email or password',
        error: 'INVALID_CREDENTIALS'
      })
    }

    // Generate tokens
    const accessToken = jwt.sign(
      { 
        sub: user.id, 
        email: user.email, 
        role: user.role,
        permissions: user.permissions,
        tenantId: user.tenantId 
      },
      JWT_SECRET,
      { expiresIn: '1h' }
    )

    const refreshToken = jwt.sign(
      { sub: user.id, type: 'refresh' },
      JWT_SECRET,
      { expiresIn: rememberMe ? '30d' : '1d' }
    )

    // Update last login
    await User.updateOne(
      { id: user.id },
      { lastLogin: new Date() }
    )

    // Return response
    res.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        permissions: user.permissions,
        tenantId: user.tenantId,
        avatar: user.avatar,
        lastLogin: user.lastLogin
      },
      accessToken,
      refreshToken,
      expiresIn: 3600
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({
      message: 'Internal server error',
      error: 'INTERNAL_ERROR'
    })
  }
})
```

---

## Common Issues & Solutions

### Issue 1: CORS Errors

**Problem**: Frontend cannot make requests to backend

**Solution**:
```javascript
// Backend CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Tenant-Id']
}))
```

### Issue 2: Token Not Sent in Requests

**Problem**: Authorization header missing

**Solution**: Check API client interceptor:
```typescript
apiClient.interceptors.request.use((config) => {
  const token = authService.getAccessToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

### Issue 3: Token Refresh Loop

**Problem**: Infinite refresh attempts

**Solution**: Add retry flag:
```typescript
if (error.response?.status === 401 && !originalRequest._retry) {
  originalRequest._retry = true
  // ... refresh logic
}
```

### Issue 4: Response Format Mismatch

**Problem**: Frontend expects fields that backend doesn't return

**Solution**: Ensure backend returns all required fields:
- `user` object with all fields
- `accessToken`
- `refreshToken`
- `expiresIn`

---

## Support & Contact

For questions or issues:
1. Check this documentation first
2. Review frontend code in `packages/shell/lib/auth-service.ts`
3. Test API endpoints with Postman/curl
4. Check browser console for errors
5. Verify backend logs

---

## Version History

- **v1.0** (2025-01-15): Initial documentation
  - Complete login flow
  - API specifications
  - Token management
  - Security requirements
  - Testing checklist

---

**Last Updated**: January 15, 2025
**Maintained By**: Frontend Team
**Status**: ✅ Production Ready




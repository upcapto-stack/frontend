# 🔐 Login Flow - Quick Reference Guide

## Frontend Login Flow (संक्षिप्त)

### Step 1: User Input
```
User enters:
- Email: user@example.com
- Password: ********
- Remember Me: ☑ (optional)
```

### Step 2: Frontend Validation
```javascript
✅ Email format check: /\S+@\S+\.\S+/
✅ Password length: min 6 characters
```

### Step 3: API Call
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "rememberMe": false
}
```

### Step 4: Backend Response (Success)
```json
{
  "user": {
    "id": "user-id",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "admin",
    "permissions": ["read:employees", "write:employees"],
    "tenantId": "tenant-123"
  },
  "accessToken": "eyJhbGci...",
  "refreshToken": "eyJhbGci...",
  "expiresIn": 3600
}
```

### Step 5: Token Storage
```javascript
localStorage.setItem('access_token', accessToken)
localStorage.setItem('refresh_token', refreshToken)
localStorage.setItem('user_data', JSON.stringify(user))
```

### Step 6: Redirect Based on Role
```javascript
switch (user.role) {
  case 'super-admin': → /admin/super-admin
  case 'tenant-admin': → /tenant-admin
  case 'hr-head': → /dashboard/hr-head
  case 'employee': → /employee-dashboard
  default: → /dashboard
}
```

---

## Backend API Endpoints (Quick Reference)

### 1. Login
```http
POST /api/auth/login
Body: { email, password, rememberMe }
Response: { user, accessToken, refreshToken, expiresIn }
```

### 2. Refresh Token
```http
POST /api/auth/refresh
Body: { refreshToken }
Response: { accessToken, expiresIn }
```

### 3. Get Current User
```http
GET /api/auth/me
Headers: Authorization: Bearer <access_token>
Response: { user object }
```

### 4. Logout
```http
POST /api/auth/logout
Headers: Authorization: Bearer <refresh_token>
Body: { refreshToken }
Response: { message }
```

---

## Required Response Fields

### Login Response MUST Include:
- ✅ `user.id` (string)
- ✅ `user.email` (string)
- ✅ `user.name` (string)
- ✅ `user.role` (string)
- ✅ `user.permissions` (array)
- ✅ `accessToken` (string, JWT)
- ✅ `refreshToken` (string, JWT)
- ✅ `expiresIn` (number, seconds)

---

## Error Codes

| Status | Error Code | Meaning |
|--------|-----------|---------|
| 400 | `VALIDATION_ERROR` | Invalid input |
| 401 | `INVALID_CREDENTIALS` | Wrong email/password |
| 401 | `UNAUTHORIZED` | Invalid/expired token |
| 403 | `ACCOUNT_BLOCKED` | Account suspended |
| 429 | `RATE_LIMIT_EXCEEDED` | Too many requests |
| 500 | `INTERNAL_ERROR` | Server error |

---

## Token Details

### Access Token
- **Lifetime**: 1 hour (3600 seconds)
- **Usage**: Sent in `Authorization: Bearer <token>` header
- **Storage**: localStorage + cookies

### Refresh Token
- **Lifetime**: 30 days (if rememberMe) or 1 day
- **Usage**: Get new access token when expired
- **Storage**: localStorage + cookies

---

## Testing Checklist

### ✅ Must Test:
- [ ] Valid login → 200 OK
- [ ] Invalid credentials → 401
- [ ] Missing fields → 400
- [ ] Blocked account → 403
- [ ] Token refresh → 200 OK
- [ ] Get current user → 200 OK
- [ ] Logout → 200 OK

---

## Common Issues

### ❌ CORS Error
**Fix**: Configure CORS on backend to allow frontend domain

### ❌ Token Not Sent
**Fix**: Check API client adds `Authorization: Bearer <token>` header

### ❌ Invalid Response Format
**Fix**: Ensure backend returns all required fields (user, accessToken, refreshToken)

---

## Quick Test Commands

### Test Login (curl)
```bash
curl -X POST https://api.etelios.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "rememberMe": false
  }'
```

### Test Refresh Token
```bash
curl -X POST https://api.etelios.com/api/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "your-refresh-token"
  }'
```

### Test Get Current User
```bash
curl -X GET https://api.etelios.com/api/auth/me \
  -H "Authorization: Bearer your-access-token"
```

---

**For detailed documentation, see**: `LOGIN_FLOW_BACKEND_VERIFICATION.md`




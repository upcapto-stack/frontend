# 🔐 Admin User Creation Guide

## 📋 Overview

All backend API endpoints require authentication to create admin users. This guide provides multiple methods to create an admin user in the database.

---

## ⚠️ Current Status

**Backend API Endpoints:**
- ❌ `POST /api/admin/users` - Returns 404 (endpoint not found)
- ❌ `POST /api/auth/register` - Returns 401 (Access token required)

**All endpoints require authentication!**

---

## 🎯 Solution Options

### **Option 1: Use Mock Login First (Recommended for Development)**

Since the system has mock authentication, you can:

1. **Login with mock credentials:**
   - Email: `superadmin@etelios.com`
   - Password: Any (mock login doesn't check password)
   - This will give you an access token

2. **Then create admin user using the token:**
   ```bash
   # Get token from localStorage after mock login
   TOKEN="your_access_token_here"
   
   curl -k -X POST "https://98.70.245.87/api/admin/users" \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer $TOKEN" \
     -d '{
       "email": "admin@etelios.com",
       "firstName": "Admin",
       "lastName": "User",
       "password": "Admin@123456",
       "role": "admin",
       "tenantId": "default-tenant"
     }'
   ```

---

### **Option 2: Use Next.js API Route (Through Frontend)**

1. **Login first** (using mock or real credentials)
2. **Navigate to:** `http://localhost:3002/api/admin/users`
3. **Use the frontend UI** to create admin user

**API Route:** `packages/shell/app/api/admin/users/route.ts`
- Endpoint: `POST /api/admin/users`
- Requires: Authentication token in header

---

### **Option 3: Direct Database Access (Backend Team)**

If you have direct database access:

```sql
-- Example SQL (adjust based on your schema)
INSERT INTO users (
  email,
  name,
  password_hash,
  role,
  tenant_id,
  status,
  created_at
) VALUES (
  'admin@etelios.com',
  'Admin User',
  '$2b$10$hashed_password_here', -- Use bcrypt to hash password
  'admin',
  'default-tenant',
  'ACTIVE',
  NOW()
);
```

**Note:** You'll need to:
1. Hash the password using bcrypt
2. Know the exact database schema
3. Have database access credentials

---

### **Option 4: Backend Admin Panel**

If backend has an admin panel:
1. Access admin panel
2. Use the user creation interface
3. Create admin user with proper role

---

## 🚀 Quick Start (Development)

### **Step 1: Mock Login**

Open browser console and run:
```javascript
// Mock login as super-admin
localStorage.setItem('access_token', 'mock_access_token_super-admin_' + Date.now())
localStorage.setItem('refresh_token', 'mock_refresh_token_super-admin_' + Date.now())
localStorage.setItem('user', JSON.stringify({
  id: '1',
  email: 'superadmin@etelios.com',
  name: 'Super Admin',
  role: 'super-admin',
  tenantId: 'tenant-1'
}))

// Reload page
window.location.reload()
```

### **Step 2: Create Admin User**

After login, use the frontend UI or API:

**Via Frontend:**
- Navigate to: `http://localhost:3002/tenant-admin`
- Go to User Management
- Create new user with role: `admin`

**Via API (with token):**
```bash
# Get token from browser localStorage
TOKEN=$(cat <<EOF
# Paste token from localStorage.getItem('access_token')
EOF
)

curl -X POST "http://localhost:3002/api/admin/users" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "email": "admin@etelios.com",
    "firstName": "Admin",
    "lastName": "User",
    "password": "Admin@123456",
    "role": "admin",
    "tenantId": "default-tenant"
  }'
```

---

## 📝 Admin User Details

**Recommended Admin User:**
- **Email:** `admin@etelios.com`
- **Name:** `Admin User`
- **Password:** `Admin@123456` (change after first login)
- **Role:** `admin`
- **Tenant ID:** `default-tenant` (or your tenant ID)

---

## 🔍 Verify Admin User Creation

### **Check via API:**
```bash
curl -k -X GET "https://98.70.245.87/api/admin/users" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

### **Check via Frontend:**
- Navigate to: `http://localhost:3002/tenant-admin`
- Go to User Management
- Verify admin user appears in list

---

## 🐛 Troubleshooting

### **Issue: "Access token required"**
- **Solution:** Login first to get access token
- Use mock login for development

### **Issue: "404 Not Found"**
- **Solution:** Check if endpoint exists
- Try alternative endpoints:
  - `/api/admin/users`
  - `/api/users`
  - `/api/auth/register`

### **Issue: "Backend API unavailable"**
- **Solution:** 
  - Check backend server is running
  - Verify `NEXT_PUBLIC_API_BASE_URL` is set correctly
  - Check network connectivity

---

## 📚 Related Files

- **API Route:** `packages/shell/app/api/admin/users/route.ts`
- **Admin API Route:** `packages/admin-mfe/app/api/users/route.ts`
- **Mock Auth:** `packages/shell/lib/mock-auth.ts`
- **Auth Service:** `packages/shell/lib/auth-service.ts`

---

## ✅ Next Steps

1. **For Development:**
   - Use mock login (Option 1)
   - Create admin user via frontend UI

2. **For Production:**
   - Contact backend team for initial admin setup
   - Use database migration/seed script
   - Use backend admin panel

---

**Status:** ✅ All methods documented. Use mock login for quick development setup!


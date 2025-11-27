# 🔐 Mock Login Guide - Testing के लिए

## 📋 Problem

Production environment में mock login **disabled** है क्योंकि:
- Line 148: `if (isProduction)` check करता है
- Production में backend API fail होने पर mock login fallback नहीं होता
- Real credentials चाहिए

## ✅ Solutions

### **Solution 1: Browser Console से Manual Mock Login** (Easiest)

Production site पर directly browser console से login करें:

1. **Login page खोलें:** `https://etelios-shell-appservice-ewgde3dpewhubzhs.centralindia-01.azurewebsites.net/auth/login`

2. **Browser Console खोलें** (F12 या Right Click → Inspect → Console)

3. **ये code paste करें और Enter दबाएं:**

```javascript
// Mock Login Function
function mockLogin(email, role) {
  const mockUser = {
    id: 'mock-user-123',
    email: email,
    name: email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    role: role,
    permissions: [],
    lastLogin: new Date().toISOString()
  }
  
  const mockAccessToken = `mock_access_token_${role}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  const mockRefreshToken = `mock_refresh_token_${role}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  
  localStorage.setItem('access_token', mockAccessToken)
  localStorage.setItem('refresh_token', mockRefreshToken)
  localStorage.setItem('user_data', JSON.stringify(mockUser))
  
  const maxAge = 30 * 24 * 60 * 60 // 30 days
  // Set cookies with proper domain and path
  document.cookie = `access_token=${mockAccessToken}; path=/; max-age=${maxAge}; SameSite=lax; Secure=false`
  document.cookie = `refresh_token=${mockRefreshToken}; path=/; max-age=${maxAge}; SameSite=lax; Secure=false`
  // Also set userRole cookie for middleware compatibility
  document.cookie = `userRole=${role}; path=/; max-age=${maxAge}; SameSite=lax; Secure=false`
  
  console.log('✅ Mock login successful!', mockUser)
  console.log('🔑 Token:', mockAccessToken)
  console.log('👤 Role:', role)
  
  // Role-based redirect
  if (role === 'super-admin' || role === 'super_admin') {
    window.location.href = '/super-admin'
  } else if (role === 'admin' || role === 'tenant-admin') {
    window.location.href = '/tenant-admin'
  } else {
    window.location.href = '/dashboard'
  }
}

// Use करें:
// Super Admin के लिए:
mockLogin('superadmin@etelios.com', 'super-admin')

// Admin के लिए:
mockLogin('admin@etelios.com', 'admin')

// HR Head के लिए:
mockLogin('hrhead@etelios.com', 'hr-head')

// Employee के लिए:
mockLogin('employee@etelios.com', 'employee')
```

4. **Role के according redirect होगा:**
   - `super-admin` → `/tenant-admin` या Admin MFE
   - `admin` → `/tenant-admin`
   - बाकी सभी → `/dashboard`

---

### **Solution 2: Production में Mock Login Enable करें** (Temporary)

**⚠️ Warning:** Production में mock login enable करना **security risk** है। सिर्फ testing के लिए use करें।

**File:** `packages/shell/app/auth/login/page.tsx`

**Change करें (Line 148):**

```typescript
// BEFORE (Production में mock login disabled):
if (isProduction) {
  throw new Error(backendError.message || 'Login failed. Please check your credentials.')
}

// AFTER (Production में भी mock login enable):
if (isProduction) {
  // Temporary: Allow mock login in production for testing
  console.warn('Backend login failed, using mock login:', backendError.message)
  authResponse = await mockLogin(formData.email, formData.password)
}
```

**फिर deploy करें और test करें।**

---

### **Solution 3: Environment Variable से Control करें**

Better approach: Environment variable से control करें:

**File:** `packages/shell/app/auth/login/page.tsx`

**Change करें:**

```typescript
// Line 141 के बाद:
const isProduction = process.env.NEXT_PUBLIC_APP_ENV === 'production' || process.env.NODE_ENV === 'production'
const allowMockLogin = process.env.NEXT_PUBLIC_ALLOW_MOCK_LOGIN === 'true' // Add this

// Line 148:
if (isProduction && !allowMockLogin) {
  throw new Error(backendError.message || 'Login failed. Please check your credentials.')
} else {
  // Allow mock login if explicitly enabled or in development
  console.warn('Backend login failed, using mock login:', backendError.message)
  authResponse = await mockLogin(formData.email, formData.password)
}
```

**Azure App Service में Environment Variable add करें:**
```
NEXT_PUBLIC_ALLOW_MOCK_LOGIN=true
```

**Testing के बाद remove कर दें!**

---

## 🎯 Available Mock Users

Mock login में **email pattern** से role detect होता है:

| Email Pattern | Role | Dashboard |
|--------------|------|-----------|
| `superadmin@etelios.com` | `super-admin` | `/tenant-admin` |
| `admin@etelios.com` | `admin` | `/tenant-admin` |
| `hrhead@etelios.com` | `hr-head` | `/dashboard` |
| `hrmanager@etelios.com` | `hr-manager` | `/dashboard` |
| `hr@etelios.com` | `hr` | `/dashboard` |
| `financehead@etelios.com` | `finance-head` | `/dashboard` |
| `salesmanager@etelios.com` | `sales-manager` | `/dashboard` |
| `employee@etelios.com` | `employee` | `/dashboard` |
| `manager@etelios.com` | `manager` | `/dashboard` |

**Note:** Password कुछ भी हो सकता है - mock login में password check नहीं होता।

---

## 🔍 Current Status

**Production में:**
- ❌ Mock login **disabled** है
- ✅ Real backend API credentials चाहिए
- ✅ Browser console से manual mock login possible है

**Development में:**
- ✅ Mock login **enabled** है
- ✅ Backend fail होने पर automatically mock login use होता है

---

## 💡 Recommendation

**Testing के लिए:**
1. **Best:** Browser console से manual mock login (Solution 1)
2. **Alternative:** Environment variable से enable करें (Solution 3)
3. **Not Recommended:** Direct code change (Solution 2) - security risk

**Production में:**
- Mock login **permanently disabled** रखें
- Real authentication use करें
- Backend team से proper credentials लें

---

## 🚀 Quick Test Commands

Browser console में paste करें:

```javascript
// Super Admin Login
localStorage.setItem('access_token', 'mock_access_token_super-admin_' + Date.now())
localStorage.setItem('refresh_token', 'mock_refresh_token_super-admin_' + Date.now())
localStorage.setItem('user_data', JSON.stringify({
  id: 'mock-user-123',
  email: 'superadmin@etelios.com',
  name: 'Super Admin',
  role: 'super-admin',
  permissions: []
}))
document.cookie = `access_token=mock_access_token_super-admin_${Date.now()}; path=/; max-age=86400; SameSite=lax`
window.location.href = '/tenant-admin'
```

---

**Last Updated:** November 26, 2025


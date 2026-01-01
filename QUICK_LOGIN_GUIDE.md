# 🚀 Quick Login Guide - Get Authentication Token

## ❌ Problem: Token Not Found

Agar token nahi hai, to pehle login karna padega.

---

## ✅ Solution 1: Mock Login (Fastest - Development)

**Browser Console mein yeh script run karo:**

```javascript
// Mock Login as Admin
localStorage.setItem('access_token', 'mock_access_token_admin_' + Date.now())
localStorage.setItem('refresh_token', 'mock_refresh_token_admin_' + Date.now())
localStorage.setItem('user', JSON.stringify({
  id: '1',
  email: 'admin@etelios.com',
  name: 'Admin User',
  role: 'admin',
  tenantId: 'tenant-1',
  permissions: ['*']
}))

console.log('✅ Mock login successful!')
console.log('Token:', localStorage.getItem('access_token'))
window.location.reload()
```

**After reload, verify again:**
```javascript
const token = localStorage.getItem('access_token')
console.log('Token exists:', !!token)
```

---

## ✅ Solution 2: Real Login (Production)

### Step 1: Navigate to Login Page
```
http://localhost:3002/auth/login
```

### Step 2: Login with Credentials
- **Email:** `admin@etelios.com` (ya koi valid email)
- **Password:** (backend se valid password)

### Step 3: Check Token
Login ke baad, browser console mein:
```javascript
const token = localStorage.getItem('access_token')
console.log('Token:', token)
```

---

## ✅ Solution 3: Backend Mock Login Endpoint

**Agar backend mein mock-login endpoint hai:**

```javascript
// Browser console mein:
fetch('https://98.70.245.87/api/auth/mock-login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    email: 'admin@etelios.com',
    role: 'admin'
  })
})
.then(response => response.json())
.then(data => {
  if (data.success && data.data?.access_token) {
    localStorage.setItem('access_token', data.data.access_token)
    localStorage.setItem('refresh_token', data.data.refresh_token || '')
    localStorage.setItem('user', JSON.stringify(data.data.user || {}))
    console.log('✅ Login successful!')
    window.location.reload()
  } else {
    console.error('❌ Login failed:', data)
  }
})
.catch(error => {
  console.error('❌ Error:', error)
})
```

---

## 🔍 Verify Token After Login

**Login ke baad, yeh script run karo:**

```javascript
(async function verifyAfterLogin() {
  const token = localStorage.getItem('access_token')
  
  if (!token) {
    console.error('❌ Still no token! Login failed.')
    return
  }
  
  console.log('✅ Token found!')
  console.log('Token preview:', token.substring(0, 50) + '...')
  
  // Test with backend
  const response = await fetch('https://98.70.245.87/api/hr/employees?page=1&limit=1', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })
  
  console.log('Backend test status:', response.status)
  
  if (response.ok) {
    console.log('✅ Token is VALID!')
  } else {
    console.error('❌ Token test failed:', response.status)
  }
})()
```

---

## 📝 Complete Login + Verify Script

**Browser Console mein yeh complete script run karo:**

```javascript
(async function quickLoginAndVerify() {
  console.log('=== QUICK LOGIN & VERIFY ===\n')
  
  // Step 1: Mock Login
  console.log('Step 1: Setting up mock login...')
  localStorage.setItem('access_token', 'mock_access_token_admin_' + Date.now())
  localStorage.setItem('refresh_token', 'mock_refresh_token_admin_' + Date.now())
  localStorage.setItem('user', JSON.stringify({
    id: '1',
    email: 'admin@etelios.com',
    name: 'Admin User',
    role: 'admin',
    tenantId: 'tenant-1'
  }))
  console.log('✅ Mock login data set')
  
  // Step 2: Verify token exists
  const token = localStorage.getItem('access_token')
  console.log('Step 2: Token exists:', !!token)
  console.log('   Token:', token?.substring(0, 30) + '...')
  
  // Step 3: Test with backend
  console.log('Step 3: Testing with backend...')
  try {
    const response = await fetch('https://98.70.245.87/api/hr/employees?page=1&limit=1', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    })
    
    console.log('   Status:', response.status)
    
    if (response.ok) {
      console.log('✅ SUCCESS! Token is valid and backend is accessible!')
    } else {
      console.log('⚠️  Backend returned:', response.status)
      console.log('   (This might be expected if backend requires real auth)')
    }
  } catch (error) {
    console.error('❌ Network error:', error.message)
  }
  
  console.log('\n✅ Login complete! Reloading page...')
  setTimeout(() => window.location.reload(), 1000)
})()
```

---

## 🎯 Quick Fix (Copy-Paste Ready)

**Browser Console mein yeh ek line run karo:**

```javascript
localStorage.setItem('access_token', 'mock_access_token_admin_' + Date.now()) && localStorage.setItem('user', JSON.stringify({email:'admin@etelios.com',role:'admin'})) && console.log('✅ Login done! Reloading...') && setTimeout(() => window.location.reload(), 500)
```

---

**Ab browser console mein script run karo aur page reload karo!** 🚀


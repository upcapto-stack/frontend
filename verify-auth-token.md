# 🔐 Authentication Token Verification Guide

## ✅ Step 1: Check Token in Browser Console

**Browser Console mein yeh commands run karo:**

```javascript
// Check if token exists
const token = localStorage.getItem('access_token') || localStorage.getItem('accessToken')
console.log('Token exists:', !!token)
console.log('Token value:', token ? token.substring(0, 50) + '...' : 'NOT FOUND')

// Check all auth-related items
console.log('All auth items:', {
  access_token: localStorage.getItem('access_token'),
  refresh_token: localStorage.getItem('refresh_token'),
  accessToken: localStorage.getItem('accessToken'),
  user: localStorage.getItem('user')
})
```

---

## ✅ Step 2: Test Token with Backend API

**Browser Console mein yeh command run karo:**

```javascript
// Test token with backend
const token = localStorage.getItem('access_token') || localStorage.getItem('accessToken')
const backendUrl = 'https://98.70.245.87/api/hr/employees?page=1&limit=5'

fetch(backendUrl, {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  }
})
.then(response => {
  console.log('Status:', response.status)
  console.log('Headers:', Object.fromEntries(response.headers.entries()))
  return response.text()
})
.then(text => {
  console.log('Response:', text.substring(0, 500))
  try {
    const json = JSON.parse(text)
    console.log('Parsed JSON:', json)
  } catch (e) {
    console.log('Not JSON response')
  }
})
.catch(error => {
  console.error('Error:', error)
})
```

---

## ✅ Step 3: Check Network Tab

1. **Chrome DevTools kholo** (F12)
2. **Network tab** par jao
3. **Request filter:** `employees` type karo
4. **Request click karo:** `GET /api/employees`
5. **Headers tab** check karo:
   - **Request Headers** mein `Authorization: Bearer <token>` hona chahiye
   - Agar nahi hai, to token send nahi ho raha

---

## ✅ Step 4: Login Karke Token Get Karo

**Agar token nahi hai, to login karo:**

### Option 1: Mock Login (Development)
```javascript
// Browser console mein:
localStorage.setItem('access_token', 'mock_access_token_admin_' + Date.now())
localStorage.setItem('refresh_token', 'mock_refresh_token_admin_' + Date.now())
localStorage.setItem('user', JSON.stringify({
  id: '1',
  email: 'admin@etelios.com',
  name: 'Admin User',
  role: 'admin',
  tenantId: 'tenant-1'
}))
window.location.reload()
```

### Option 2: Real Login
1. Navigate to: `http://localhost:3002/auth/login`
2. Login karo with valid credentials
3. Token automatically save ho jayega

---

## ✅ Step 5: Test Backend Directly (Terminal)

**Terminal mein yeh command run karo:**

```bash
# Get token from browser console first, then:
TOKEN="your_token_here"

# Test with curl
curl -k -X GET "https://98.70.245.87/api/hr/employees?page=1&limit=5" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -v
```

**Expected Response:**
- **200 OK:** Token valid hai ✅
- **401 Unauthorized:** Token invalid/expired ❌
- **403 Forbidden:** Token valid but no permission ❌
- **404 Not Found:** Endpoint nahi hai ❌
- **503 Service Unavailable:** Backend down ❌

---

## ✅ Step 6: Check API Route Logs

**Next.js server console mein check karo:**

```
🔄 Fetching employees from backend: https://98.70.245.87/api/hr/employees?page=1&limit=10
```

Agar yeh log nahi dikh raha, to request Next.js route tak nahi pahunch rahi.

---

## 🐛 Common Issues

### Issue 1: Token Not Being Sent
**Symptom:** Network tab mein `Authorization` header nahi hai

**Fix:**
- Check `api-utils.ts` line 75 - token retrieval
- Check `localStorage` mein token hai ya nahi
- Login karke token get karo

### Issue 2: Token Expired
**Symptom:** 401 Unauthorized

**Fix:**
- Refresh token use karo
- Ya phir naya login karo

### Issue 3: Token Format Wrong
**Symptom:** 401 Unauthorized

**Fix:**
- Token format: `Bearer <token>` hona chahiye
- Check `Authorization` header format

### Issue 4: Backend Not Accessible
**Symptom:** 503 Service Unavailable

**Fix:**
- Backend server check karo
- Network connectivity check karo
- Backend URL verify karo

---

## 📝 Quick Verification Script

**Browser Console mein yeh complete script run karo:**

```javascript
(async function verifyAuth() {
  console.log('=== AUTH TOKEN VERIFICATION ===\n')
  
  // 1. Check token exists
  const token = localStorage.getItem('access_token') || localStorage.getItem('accessToken')
  console.log('1. Token exists:', !!token)
  if (!token) {
    console.error('❌ Token not found! Please login first.')
    return
  }
  console.log('   Token preview:', token.substring(0, 30) + '...')
  
  // 2. Check user info
  const userStr = localStorage.getItem('user')
  const user = userStr ? JSON.parse(userStr) : null
  console.log('2. User info:', user ? { email: user.email, role: user.role } : 'NOT FOUND')
  
  // 3. Test with backend
  console.log('3. Testing with backend...')
  const backendUrl = 'https://98.70.245.87/api/hr/employees?page=1&limit=1'
  
  try {
    const response = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    })
    
    console.log('   Status:', response.status, response.statusText)
    
    if (response.ok) {
      const data = await response.json()
      console.log('✅ Token is VALID!')
      console.log('   Response:', data)
    } else if (response.status === 401) {
      console.error('❌ Token is INVALID or EXPIRED (401)')
      const text = await response.text()
      console.log('   Error:', text.substring(0, 200))
    } else if (response.status === 403) {
      console.error('❌ Token valid but NO PERMISSION (403)')
    } else {
      console.error(`❌ Backend returned ${response.status}`)
      const text = await response.text()
      console.log('   Response:', text.substring(0, 200))
    }
  } catch (error) {
    console.error('❌ Network error:', error.message)
    console.log('   Backend might be down or unreachable')
  }
  
  console.log('\n=== VERIFICATION COMPLETE ===')
})()
```

---

## 🎯 Expected Results

**If Token is Valid:**
```
✅ Token is VALID!
Status: 200 OK
Response: { success: true, data: [...], ... }
```

**If Token is Invalid:**
```
❌ Token is INVALID or EXPIRED (401)
Status: 401 Unauthorized
```

**If Backend is Down:**
```
❌ Network error: fetch failed
Backend might be down or unreachable
```

---

**Ab browser console mein script run karke check karo!** 🚀


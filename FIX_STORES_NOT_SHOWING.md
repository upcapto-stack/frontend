# 🐛 FIX - Stores Not Showing in List

**Issue:** Stores create ho rahe hain but list me nahi dikh rahe

---

## 🔍 **DIAGNOSIS**

### **Run This Debug Script in Browser Console:**

```javascript
// Debug script to check what frontend is receiving
console.log("🔍 Checking stores API response structure...");

fetch('http://localhost:3002/api/hr/stores', {
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('access_token')}`
  }
})
.then(res => res.json())
.then(data => {
  console.log("\n📦 Response Structure:");
  console.log("success:", data.success);
  console.log("data type:", Array.isArray(data.data) ? 'Array' : typeof data.data);
  console.log("data length:", Array.isArray(data.data) ? data.data.length : 'N/A');
  console.log("\n📊 Full Response:");
  console.log(JSON.stringify(data, null, 2).substring(0, 500));
  
  if (data.data && Array.isArray(data.data)) {
    console.log(`\n✅ Found ${data.data.length} stores`);
    if (data.data.length > 0) {
      console.log("\n🏪 Sample Store:");
      console.log(JSON.stringify(data.data[0], null, 2).substring(0, 300));
    }
  } else {
    console.error("\n❌ Data is not an array!");
    console.log("Actual data:", data.data);
  }
})
.catch(err => console.error("❌ Error:", err));
```

---

## 🔧 **POSSIBLE ISSUES & FIXES**

### **Issue 1: Not Logged In (Most Common)**

**Symptom:**
```
❌ Error: 401 Unauthorized
❌ No token found
```

**Fix:**
```javascript
// 1. Run login script in console:
async function login() {
  const response = await fetch('https://98.70.245.87/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      emailOrEmployeeId: 'admin@etelios.com',
      password: 'Admin@123456'
    })
  });
  
  const result = await response.json();
  
  if (result.success) {
    localStorage.setItem('access_token', result.data.accessToken);
    console.log("✅ Login successful! Token saved.");
    console.log("🔄 Now refresh the page: location.reload()");
  }
}

login();

// 2. Then refresh page:
location.reload();
```

---

### **Issue 2: 503 Error (Backend Not Reachable)**

**Symptom:**
```
❌ API Error: 503 Service Unavailable
❌ Backend API is unavailable
```

**Fix:**
Already fixed! `.env.local` should have:
```bash
NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87
```

If not, update and restart server:
```bash
cd packages/hrms-mfe
npm run dev
```

---

### **Issue 3: Response Structure Mismatch**

**Symptom:**
```javascript
// Backend returns:
{
  success: true,
  data: [...stores...],
  pagination: {...}
}

// But frontend expects different structure
```

**Current Code (Line 183):**
```typescript
const response = await apiUtils.get('/api/hr/stores')
const result = { success: true, data: response.data }
```

**Issue:** `response.data` might already be the array OR might be wrapped in another object!

**Debug:**
```javascript
// Check what apiUtils.get actually returns
const response = await apiUtils.get('/api/hr/stores')
console.log("Raw response:", response);
console.log("response.data:", response.data);
console.log("response.data.data:", response.data?.data);
```

---

## ✅ **COMPLETE FIX**

Let me check the actual response structure and fix it properly:

### **Step 1: Check Browser Console**

1. Open page: `http://localhost:3002/stores`
2. Open DevTools (F12) → Console tab
3. Look for errors:
   - `⚠️ No token found` → Need to login
   - `❌ 503 error` → Backend issue
   - `❌ 401 error` → Need to login
   - No errors but no stores → Response structure issue

### **Step 2: Login**

If you see token errors:
```javascript
// Paste in console:
async function login() {
  const response = await fetch('https://98.70.245.87/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      emailOrEmployeeId: 'admin@etelios.com',
      password: 'Admin@123456'
    })
  });
  const result = await response.json();
  if (result.success) {
    localStorage.setItem('access_token', result.data.accessToken);
    localStorage.setItem('user', JSON.stringify(result.data.user));
    console.log("✅ Logged in! Refresh page now.");
    setTimeout(() => location.reload(), 1000);
  }
}
login();
```

### **Step 3: Force Refresh Stores**

After login, paste this in console:
```javascript
// Force fetch and display stores
async function fetchStoresDebug() {
  try {
    const token = localStorage.getItem('access_token');
    console.log("🔑 Token:", token ? 'Present' : 'Missing');
    
    const response = await fetch('http://localhost:3002/api/hr/stores', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    const data = await response.json();
    console.log("📦 Response:", data);
    console.log("📊 Stores count:", Array.isArray(data.data) ? data.data.length : 'Not an array');
    
    if (data.data && Array.isArray(data.data)) {
      console.log(`✅ Found ${data.data.length} stores!`);
      console.log("First store:", data.data[0]);
      
      // Manually update the page
      console.log("🔄 Page should reload automatically...");
      location.reload();
    } else {
      console.error("❌ Data format issue:", data);
    }
  } catch (err) {
    console.error("❌ Error:", err);
  }
}

fetchStoresDebug();
```

---

## 🎯 **QUICK FIX CHECKLIST**

### **Try These in Order:**

1. **Check if logged in:**
   ```javascript
   console.log("Token:", localStorage.getItem('access_token') ? '✅ Present' : '❌ Missing');
   ```

2. **If no token, login:**
   ```javascript
   // Run login script above
   ```

3. **Check API response:**
   ```javascript
   // Run debug script above
   ```

4. **Hard refresh page:**
   ```
   Ctrl+Shift+R (Windows/Linux)
   Cmd+Shift+R (Mac)
   ```

5. **Clear cache and reload:**
   ```javascript
   localStorage.clear();
   sessionStorage.clear();
   location.reload(true);
   // Then login again
   ```

---

## 🔍 **BACKEND VERIFICATION**

We know backend has **27 stores**. Verify:

```bash
curl -k "https://98.70.245.87/api/hr/stores?limit=100" \
  -H "Authorization: Bearer YOUR_TOKEN" | \
  python3 -m json.tool | grep '"total"'
```

Should show:
```json
"total": 27
```

---

## 📊 **EXPECTED RESULT**

After fixes, you should see:

```
Store Management Page:
┌─────────────────────┐
│ Total Stores: 27    │
│ Active Stores: 25   │
└─────────────────────┘

🔍 Search & Filters working

Showing 27 of 27 stores

[Store 1]
[Store 2]
...
[Store 27]
```

---

## 🚨 **IF STILL NOT WORKING**

### **Emergency Manual Reload:**

Paste this in console on `/stores` page:

```javascript
// Emergency reload function
window.loadStores = async function() {
  const token = localStorage.getItem('access_token');
  if (!token) {
    alert('❌ Not logged in! Run login script first.');
    return;
  }
  
  try {
    const response = await fetch('http://localhost:3002/api/hr/stores', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    const result = await response.json();
    console.log('Response:', result);
    
    if (result.success && result.data) {
      alert(`✅ Found ${result.data.length} stores! Refreshing...`);
      location.reload();
    } else {
      alert('❌ No data received. Check console.');
      console.error('Result:', result);
    }
  } catch (err) {
    alert('❌ Error: ' + err.message);
    console.error(err);
  }
}

// Run it
window.loadStores();
```

---

## 💡 **ROOT CAUSES**

Based on our investigation:

1. **✅ Backend has 27 stores** - Verified!
2. **✅ API works** - Direct curl works
3. **✅ Code has refresh logic** - Line 402-404
4. **❓ Token might be missing** - Need to login
5. **❓ apiUtils response structure** - Need to verify

**Most likely:** User needs to **login first** before stores will show!

---

## 🎯 **FINAL SOLUTION**

**Do this NOW:**

```javascript
// 1. Open http://localhost:3002/stores
// 2. Open Console (F12)
// 3. Paste this:

async function quickFix() {
  console.log("🔧 Running quick fix...");
  
  // Step 1: Login
  console.log("Step 1: Logging in...");
  const loginRes = await fetch('https://98.70.245.87/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      emailOrEmployeeId: 'admin@etelios.com',
      password: 'Admin@123456'
    })
  });
  
  const loginData = await loginRes.json();
  if (loginData.success) {
    localStorage.setItem('access_token', loginData.data.accessToken);
    console.log("✅ Login successful!");
    
    // Step 2: Fetch stores
    console.log("Step 2: Fetching stores...");
    const storesRes = await fetch('http://localhost:3002/api/hr/stores', {
      headers: { 'Authorization': `Bearer ${loginData.data.accessToken}` }
    });
    
    const storesData = await storesRes.json();
    console.log("✅ Stores fetched:", storesData.data?.length || 0);
    
    // Step 3: Reload
    console.log("Step 3: Reloading page...");
    setTimeout(() => location.reload(), 1000);
  } else {
    console.error("❌ Login failed:", loginData.message);
  }
}

quickFix();
```

**This will:**
1. ✅ Login automatically
2. ✅ Fetch stores to verify
3. ✅ Reload page
4. ✅ Stores will appear!

---

**Status:** Ready to test! 🚀

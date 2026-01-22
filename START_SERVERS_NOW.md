# 🚀 START DEV SERVERS - SUPER ADMIN TOKEN FIX

## ⚡ Quick Start Command

Open your terminal and run:

```bash
cd /Users/yuvrajsingh/Documents/hrms-frontend && pnpm dev
```

---

## 📊 Wait for these messages (30-60 seconds):

```
✓ Ready in Xms
  - Local:        http://localhost:3000
  - Local:        http://localhost:3006
```

---

## 🧪 After Servers Start - TEST STEPS:

### 1. Open Browser
- Chrome or Brave (Recommended)
- Press **F12** to open DevTools
- Go to **Console tab**

### 2. Clear Browser Data
- DevTools → **Application** tab
- Click **"Clear site data"** button
- This removes old cookies

### 3. Login
- Navigate to: `http://localhost:3000/auth/login`
- Enter credentials:
  ```
  Email: superadmin@lenstrack.etelios.com
  Password: Kadarkhan@123
  ```
- Click **LOGIN**

### 4. Navigate to Admin MFE
After successful login, click on any Admin link:
- **From Sidebar**: Click ☰ → Admin Panel
- **From Quick Actions**: Click "System Settings" card

### 5. ✅ Check Console Logs

You should see these SUCCESS logs:
```
🔓 [Admin MFE] Auth params detected in URL
🔐 [Admin MFE] Token found in URL params, validating before cookie set
✅ [Admin MFE] Valid super-admin token, role: "superadmin"
✅ [Admin MFE] Token cookie set, redirecting to clean URL
✅ [Admin MFE] Token was just set, cleaning URL and proceeding
```

### 6. 🎉 Success Indicators

✅ **Admin MFE dashboard loads successfully**
✅ **No logout/redirect to login page**
✅ **URL changes to: `http://localhost:3006/...`**
✅ **Console shows success logs (not errors)**

---

## ❌ If You See Errors

If console shows errors like:
- `❌ [Admin MFE] Invalid token`
- `❌ [Admin MFE] Access denied`

**Solution:**
1. Clear browser data again
2. Restart servers (Ctrl+C, then `pnpm dev`)
3. Retry test from step 1

---

## 🔍 What Was Fixed?

**Problem**: Admin MFE middleware wasn't handling `_auth_code` parameter

**Fix**: Modified `/packages/admin-mfe/middleware.ts` to:
```typescript
// Extract token from either 'token' or '_auth_code' param
const extractedToken = tokenParam || authCodeParam
```

Now it properly receives and validates the token from Shell navigation!

---

## 📝 Need Help?

Share:
1. Screenshot of Console logs
2. Current URL when error occurs
3. Any error messages

---

**NOW RUN THE COMMAND AND TEST!** 🚀

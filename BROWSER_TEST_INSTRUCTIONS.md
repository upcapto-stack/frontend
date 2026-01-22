# 🧪 Manual Browser Testing - Tenant Creation

## ✅ All Fixes Applied - Ready to Test!

**Date**: 2026-01-20  
**Status**: ✅ Backend Working | ✅ Frontend Fixed | ⏳ Manual Test Pending

---

## 🔧 What Was Fixed

### Problem: 503 Error
- **Root Cause**: Frontend was calling `https://api.etelios.com` (domain not resolving)
- **Solution**: Changed to `https://98.70.245.87` (IP address - confirmed working!)

### Files Modified:
✅ `packages/admin-mfe/app/api/tenants/route.ts`
- Added hardcoded IP: `const BACKEND_IP_URL = 'https://98.70.245.87'`
- Updated endpoint priority: IP first, domain fallback

### Confirmed Working:
✅ Direct API test script: **201 Created** (Tenant successfully created!)  
✅ Admin MFE restarted on port 3006  
✅ Logs showing IP endpoint will be tried first

---

## 📝 Manual Testing Steps

### Step 1: Open Browser
```
Navigate to: http://localhost:3006/platform/companies/new
```

### Step 2: Fill Minimum Required Fields

**Basic Information:**
- **Organization Name*** (required): `MyNewCompany`
- **Subdomain** (optional): Leave empty or fill `mynewcompany`

**Contact Information:**
- **Email Address*** (required): `admin@mynewcompany.com`
- **Phone Number** (optional): `+919876543210`
- **Primary Contact Name** (optional): `Test Admin`

**That's it!** These are the minimum fields needed.

### Step 3: Click "Create Company"

Scroll down and click the **"Create Company"** button.

### Step 4: Open Browser DevTools

Press **F12** to open DevTools, then go to **Console** tab.

---

## ✅ Expected Success Result

### Console Logs (F12 → Console):
```
📤 Creating company: {...}
✅ Tenant created successfully!
```

### Network Tab (F12 → Network):
```
POST /api/tenants
Status: 201 Created
Response: {
  "success": true,
  "data": {
    "id": "...",
    "name": "MyNewCompany",
    "adminUser": {
      "email": "admin@mynewcompany.com",
      "temporaryPassword": "ABC123xyz"  // ⚠️ SAVE THIS!
    },
    "superAdminUser": {
      "email": "superadmin@mynewcompany.com",
      "temporaryPassword": "XYZ789abc"  // ⚠️ SAVE THIS!
    }
  }
}
```

### UI:
- **Success modal/message** displayed
- **Credentials shown**: Admin & Super Admin passwords
- **IMPORTANT**: **SAVE THE PASSWORDS** - they can't be retrieved later!

---

## 🖥️ Admin MFE Server Logs

### Terminal where Admin MFE is running:

**Expected Logs:**
```
🔄 Attempting to create tenant at: https://98.70.245.87/api/tenants
📡 Response from https://98.70.245.87/api/tenants: 201
✅ Tenant created successfully via https://98.70.245.87/api/tenants
POST /api/tenants 201 in XXXms
```

**To view logs:**
```bash
# Admin MFE logs are in terminal or:
tail -f /Users/yuvrajsingh/.cursor/projects/Users-yuvrajsingh-Documents-hrms-frontend/terminals/938292.txt
```

---

## ❌ If It Fails

### Check Console for Errors:

**401 Unauthorized:**
- Issue: No authentication token
- Fix: Make sure you're logged in as super admin first
- Go to: `http://localhost:3000/auth/login`
- Use: `superadmin@lenstrack.etelios.com` / `Kadarkhan@123`

**400 Bad Request:**
- Issue: Validation error
- Fix: Check required fields (name, email)
- Check email format

**409 Conflict:**
- Issue: Tenant already exists
- Fix: Use a different name/email/subdomain

**503 Service Unavailable:**
- Issue: Backend not responding OR old code still running
- Fix: 
  1. Check Admin MFE was restarted (should show "Ready in XXXXms")
  2. Check IP endpoint is being tried: `https://98.70.245.87`
  3. Restart Admin MFE if needed

---

## 🔄 Restart Admin MFE (If Needed)

If you see 503 errors or old endpoints being tried:

```bash
# Kill old process
ps aux | grep "admin-mfe\|:3006" | grep -v grep | awk '{print $2}' | xargs kill -9

# Start fresh
cd /Users/yuvrajsingh/Documents/hrms-frontend/packages/admin-mfe
npx next dev -p 3006
```

Wait for: `✓ Ready in XXXXms`

---

## 🎯 Quick Test Checklist

Before testing:
- [ ] Admin MFE running on port 3006? (`lsof -i :3006`)
- [ ] Logged in as super admin? (Check localStorage: `access_token`)
- [ ] Browser DevTools open? (F12)
- [ ] Console tab visible?

During test:
- [ ] Form filled with required fields (name, email)
- [ ] Click "Create Company"
- [ ] Watch Console for logs
- [ ] Check Network tab for `/api/tenants` POST

After test (if successful):
- [ ] ⚠️ **SAVE the temporary passwords shown!**
- [ ] Take screenshot/note of credentials
- [ ] Test login with new tenant credentials

---

## 📊 Test Data Examples

### Test Case 1: Minimal
```
Name: TestCompany1
Email: admin@testcompany1.com
```

### Test Case 2: With Optional Fields
```
Name: TestCompany2
Email: admin@testcompany2.com
Phone: +919876543210
Primary Contact: Test Admin
Subdomain: testcompany2
```

### Test Case 3: Full Data
```
Name: TestCompany3
Email: admin@testcompany3.com
Phone: +919876543210
Primary Contact: Full Test Admin
Subdomain: testcompany3
Address:
  Street: Test Office
  City: Mumbai
  State: Maharashtra
  Country: India
  PIN: 400001
Settings:
  Timezone: Asia/Kolkata
  Currency: INR
  Language: en
  Date Format: DD/MM/YYYY
```

---

## 🐛 Troubleshooting

### Form doesn't submit:
- Check browser console for JavaScript errors
- Check all required fields filled (marked with *)
- Try hard refresh: Ctrl+F5 or Cmd+Shift+R

### No API call in Network tab:
- Form validation might be failing
- Check console for errors
- Look for red error messages on form

### API call made but 503:
- Admin MFE might not have latest code
- Restart Admin MFE
- Check server logs: Is it trying IP `98.70.245.87`?

### Success but no credentials shown:
- Check Console logs
- Check Network tab response
- Backend might not be returning passwords

---

## ✅ Success Indicators

1. **Console**: `✅ Tenant created successfully!`
2. **Network**: `POST /api/tenants` → `201 Created`
3. **UI**: Success modal/message with credentials
4. **Server Logs**: `✅ Tenant created successfully via https://98.70.245.87/api/tenants`

---

## 📞 If Still Failing

1. **Check Admin MFE is latest**:
   ```bash
   grep "BACKEND_IP_URL" packages/admin-mfe/app/api/tenants/route.ts
   # Should show: const BACKEND_IP_URL = 'https://98.70.245.87'
   ```

2. **Test backend directly**:
   ```bash
   cd /Users/yuvrajsingh/Documents/hrms-frontend
   node test-new-tenant.js
   # Should show: ✅ Tenant created successfully!
   ```

3. **Check browser localStorage**:
   ```javascript
   // Open Console (F12) and run:
   localStorage.getItem('access_token')
   // Should return a JWT token
   ```

---

## 🎉 Expected Final Result

When everything works:

```
🎊 SUCCESS! 🎊

Tenant Created:
  - Name: MyNewCompany
  - ID: 696f56bd2a02069705de573c
  - Subdomain: mynewcompany
  - Status: active

Admin Credentials:
  📧 Email: admin@mynewcompany.com
  🔑 Password: ABC123xyz (temporary)
  ⚠️  Must change on first login

Super Admin Credentials:
  📧 Email: superadmin@mynewcompany.com
  🔑 Password: XYZ789abc (temporary)
  ⚠️  Must change on first login
```

---

**Status**: ✅ **READY FOR MANUAL TESTING**  
**Backend API**: ✅ Working (Confirmed via test script)  
**Frontend Fix**: ✅ Applied (IP endpoint hardcoded)  
**Admin MFE**: ✅ Restarted  
**Next**: **Manual browser test** → Open `http://localhost:3006/platform/companies/new`

---

**अब browser में खोलो और manually test करो!** 🚀

यह automated test नहीं कर पा रहा, तुम manually form भरो और submit करो।  
Console logs check करना मत भूलना! (F12)

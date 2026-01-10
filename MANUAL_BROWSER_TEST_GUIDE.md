# 🧪 MANUAL BROWSER TEST - Store Management

**Date:** January 10, 2026  
**Purpose:** Complete manual test of Store Create/Edit functionality

---

## 🚀 **QUICK START**

### **Servers Running:**
```bash
✅ Shell:    http://localhost:3000 (for login)
✅ HRMS MFE: http://localhost:3002 (for stores)
```

---

## 📋 **STEP-BY-STEP TEST**

### **STEP 1: Open Browser Console** 🖥️

1. Open browser (Chrome/Firefox)
2. Press `F12` or `Cmd+Option+I` (Mac) to open DevTools
3. Go to **Console** tab

---

### **STEP 2: Run Login Script** 🔐

Copy-paste this script into browser console and press Enter:

```javascript
// Login Script
console.log("🚀 Starting Store Management Test...");

async function login() {
  console.log("\n=== STEP 1: LOGIN ===");
  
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
    console.log("✅ Login successful!");
    console.log("👤 User:", result.data.user.name);
    console.log("🎫 Token saved to localStorage");
    return result.data.accessToken;
  } else {
    console.error("❌ Login failed:", result.message);
    return null;
  }
}

login().then(token => {
  if (token) {
    console.log("\n✅ Ready! Now navigate to: http://localhost:3002/stores");
  }
});
```

**Expected Output:**
```
🚀 Starting Store Management Test...
=== STEP 1: LOGIN ===
✅ Login successful!
👤 User: System Administrator
🎫 Token saved to localStorage
✅ Ready! Now navigate to: http://localhost:3002/stores
```

---

### **STEP 3: Navigate to Stores** 🏪

1. In browser address bar, go to: `http://localhost:3002/stores`
2. Page should load WITHOUT 503 error
3. You should see "Store Management" page

---

### **STEP 4: Create New Store** ➕

1. Click **"Add Store"** button
2. Form will open in modal/dialog

**Fill the form with test data:**

```
Store Name *:        Test Store Mumbai
Store Code *:        MUM-TEST-001
Street Address *:    123 MG Road, Andheri East
City *:              Mumbai
State:               Maharashtra
Pincode:             400069
Google Maps URL:     https://maps.google.com/?q=19.0760,72.8777
Store Type *:        Retail (or try Field - NEW!)
Status *:            Active (or try Maintenance/Closed - NEW!)
Geofence Radius:     150
Phone:               9876543210
Email:               mumbai@etelios.com
```

3. Click **"Create Store"**
4. Wait for response

**Expected Results:**
- ✅ Coordinates auto-extracted from Google Maps URL
- ✅ Store created successfully
- ✅ Success message shown
- ✅ Store appears in list

---

### **STEP 5: Test NEW Features** 🆕

**Test NEW Status Values:**
```
Try creating stores with:
✅ Status: Maintenance (NEW!)
✅ Status: Closed (NEW!)
```

**Test NEW Store Type:**
```
Try creating store with:
✅ Store Type: Field (NEW!)
```

---

### **STEP 6: Test Edit** ✏️

1. Click on the created store to view details
2. Click **"Edit"** button
3. Change the following:

```
Name:         Updated Test Store Mumbai
Status:       Maintenance (change from Active) ✅
Store Type:   Field (change from Retail) ✅
Address:      456 New Road, Bandra West
Geofence:     200 (change from 150)
Phone:        9999888877
```

4. Click **"Update Store"**

**Expected Results:**
- ✅ All changes saved
- ✅ Status changed to "Maintenance"
- ✅ Store type changed to "Field"
- ✅ Success message shown

---

### **STEP 7: Test Validations** ✅

**Try creating store with INVALID data to test validations:**

#### **Test 1: Short Name**
```
Name: "A"  (only 1 character)
Expected: ❌ "Store name must be 2-100 characters"
```

#### **Test 2: Long Name**
```
Name: "A" repeated 101 times
Expected: ❌ "Store name must be 2-100 characters"
```

#### **Test 3: Short Code**
```
Code: "T"  (only 1 character)
Expected: ❌ "Store code must be 2-20 characters"
```

#### **Test 4: Invalid Geofence**
```
Geofence: 5000
Expected: ❌ "Geofence radius must be between 10-1000 meters"
```

#### **Test 5: Invalid ZIP**
```
Pincode: "12345"  (5 digits instead of 6)
Expected: ❌ "ZIP code must be exactly 6 digits"
```

#### **Test 6: Invalid Coordinates**
```
If manually entering:
Latitude: 91   (out of range -90 to 90)
Expected: ❌ "Latitude must be between -90 and 90"
```

#### **Test 7: Long Email**
```
Email: "a" repeated 250 times + "@test.com"  (more than 254 chars)
Expected: ❌ "Email must not exceed 254 characters"
```

---

## 📊 **VERIFICATION CHECKLIST**

### **✅ Login & Auth**
- [ ] Login script runs successfully
- [ ] Token saved in localStorage
- [ ] Can access /stores page

### **✅ Create Store**
- [ ] Form opens on "Add Store" click
- [ ] All fields visible and working
- [ ] Google Maps URL auto-extracts coordinates
- [ ] Phone number accepts 10 digits
- [ ] NEW: "Maintenance" status option visible
- [ ] NEW: "Closed" status option visible
- [ ] NEW: "Field" store type visible
- [ ] Create button works
- [ ] Success message shown
- [ ] Store appears in list

### **✅ Edit Store**
- [ ] Edit button works
- [ ] Form pre-filled with existing data
- [ ] Can change name
- [ ] Can change status to "Maintenance"
- [ ] Can change type to "Field"
- [ ] Can update address
- [ ] Can update geofence
- [ ] Can update contact info
- [ ] Update button works
- [ ] Success message shown
- [ ] Changes reflected in view

### **✅ Validations**
- [ ] Short name (1 char) rejected
- [ ] Long name (101 chars) rejected
- [ ] Short code rejected
- [ ] Invalid geofence rejected
- [ ] Invalid ZIP rejected
- [ ] Invalid latitude rejected
- [ ] Long email rejected
- [ ] Error messages clear and helpful

### **✅ No Errors**
- [ ] No 503 errors
- [ ] No console errors
- [ ] API calls succeed
- [ ] Page loads fast
- [ ] UI responsive

---

## 🐛 **IF YOU SEE ERRORS**

### **503 Error:**
```
❌ Backend API is unavailable

Fix:
1. Check .env.local has: NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87
2. Restart dev server: npm run dev
3. Refresh browser
```

### **401 Error (Unauthorized):**
```
❌ No valid token

Fix:
1. Run login script again in console
2. Check localStorage has 'access_token'
3. Refresh page
```

### **Network Error:**
```
❌ Failed to fetch

Fix:
1. Check backend is running on https://98.70.245.87
2. Check internet connection
3. Try curl: curl -k https://98.70.245.87/api/hr/stores
```

---

## 🎯 **SUCCESS CRITERIA**

### **Must Work:**
✅ Login generates token  
✅ Token saved in localStorage  
✅ Stores page loads (no 503)  
✅ Create store works  
✅ Edit store works  
✅ NEW status values work (maintenance, closed)  
✅ NEW store type works (field)  
✅ Validations work  
✅ Error messages clear  

### **Should Work:**
✅ Google Maps auto-extraction  
✅ Phone formatting  
✅ Email validation  
✅ Coordinate validation  
✅ Geofence validation  

---

## 📸 **SCREENSHOTS TO TAKE**

1. ✅ Login script console output
2. ✅ Stores list page (loaded successfully)
3. ✅ Create form with all fields
4. ✅ Success message after create
5. ✅ Edit form with changes
6. ✅ Success message after edit
7. ✅ Validation error message
8. ✅ Store with "Maintenance" status
9. ✅ Store with "Field" type

---

## 🎉 **EXPECTED FINAL RESULT**

```
✅ Login: Working
✅ Create: Working
✅ Edit: Working
✅ New Status (Maintenance): Working
✅ New Status (Closed): Working
✅ New Type (Field): Working
✅ Validations: Working
✅ No 503 Errors: Confirmed
✅ Test Script: Works perfectly

Overall Score: 100/100 (A++) 🏆
```

---

**Test Duration:** ~15-20 minutes  
**Difficulty:** Easy  
**Status:** Ready for testing!  

**Happy Testing! 🚀**

# 🔧 Store Edit Troubleshooting Guide

## Common Issues & Solutions

---

### Issue 1: Validation Failures ❌

#### Symptoms:
- Edit form doesn't submit
- Alert shows "Failed to update store"
- No API request sent

#### Root Causes & Fixes:

#### 1. **Store Code Validation** (NEW!)
```javascript
// Check if code is 2-20 characters
if (code.length < 2 || code.length > 20) {
  // ERROR: "Store code must be 2-20 characters"
}

// Check if code is alphanumeric
if (!/^[A-Z0-9-_]+$/i.test(code)) {
  // ERROR: "Store code must be alphanumeric"
}
```

**Fix:**
- Use codes like: `MUM-001`, `STORE_123`, `DEL-RETAIL-01`
- Avoid: `M` (too short), `VERY-LONG-STORE-CODE-THAT-EXCEEDS-LIMIT` (too long)
- Avoid special characters: `STORE@123`, `MUM#01`

---

#### 2. **Geofence Radius Validation** (NEW!)
```javascript
// Check if radius is between 10-1000 meters
if (geofenceRadius < 10 || geofenceRadius > 1000) {
  // ERROR: "Geofence radius must be between 10-1000 meters"
}
```

**Fix:**
- Minimum: 10 meters
- Maximum: 1000 meters
- Default: 100 meters

**Common Mistakes:**
```javascript
❌ geofenceRadius: 5      // Too small
❌ geofenceRadius: 1500   // Too large
✅ geofenceRadius: 100    // Perfect
✅ geofenceRadius: 250    // Valid
```

---

#### 3. **ZIP Code Validation** (NEW!)
```javascript
// Check if ZIP is exactly 6 digits (if provided)
if (zipCode && !/^\d{6}$/.test(zipCode)) {
  // ERROR: "ZIP code must be exactly 6 digits"
}
```

**Fix:**
```javascript
❌ zipCode: "4000"      // Too short
❌ zipCode: "ABC123"    // Not digits
❌ zipCode: "4000011"   // Too long
✅ zipCode: "400001"    // Perfect
✅ zipCode: ""          // Optional - blank is OK
```

---

#### 4. **Phone Number Validation**
```javascript
// Must be exactly 10 digits (after cleaning)
if (cleanDigits.length !== 10) {
  // ERROR: "Phone number must be exactly 10 digits"
}
```

**Fix:**
```javascript
❌ phone: "98765"          // Too short
❌ phone: "98765432100"    // Too long
✅ phone: "9876543210"     // Perfect (auto-formatted to +91-9876543210)
✅ phone: "919876543210"   // Also works (91 stripped, then formatted)
```

---

#### 5. **Email Validation**
```javascript
if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  // ERROR: "Invalid email format"
}
```

**Fix:**
```javascript
❌ email: "test@example"       // Missing domain
❌ email: "test.example.com"   // Missing @
✅ email: "test@example.com"   // Perfect
```

---

### Issue 2: Backend API Errors 🔴

#### Symptoms:
- Form validates successfully
- API request sent but fails
- Console shows backend error

#### Check Console Logs:

```javascript
// Open Browser Console (F12)
// Look for:

🔍 [PUT /api/hr/stores/:id] Trying backend endpoint: ...
🔑 [PUT] Auth header: Present / MISSING!
❌ Failed to update store at backend endpoint: ...
```

#### Common Backend Errors:

##### A. **401 Unauthorized**
```json
{
  "success": false,
  "message": "Access token required"
}
```

**Fix:**
- Login again to refresh token
- Check if token expired
- Verify `Authorization` header is sent

---

##### B. **404 Not Found**
```json
{
  "success": false,
  "message": "Store not found"
}
```

**Fix:**
- Verify store ID exists in database
- Check if store was deleted
- Ensure correct store ID in URL

---

##### C. **409 Conflict (Duplicate Code)**
```json
{
  "success": false,
  "message": "Store with code MUM-001 already exists"
}
```

**Fix:**
- Use a unique store code
- Don't change code to one that already exists

---

##### D. **400 Bad Request (Backend Validation)**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "geofenceRadius",
      "message": "Geofence radius must be between 10 and 1000 meters"
    }
  ]
}
```

**Fix:**
- Check backend validation rules
- Ensure all required fields are sent
- Verify data types match backend expectations

---

### Issue 3: Coordinates Not Auto-Extracted 🗺️

#### Symptoms:
- Google Maps URL pasted
- Coordinates remain `0, 0`
- No "Coordinates Extracted" message

#### Fix:

**Supported Google Maps URL Formats:**

```javascript
✅ https://maps.google.com/?q=19.0760,72.8777
✅ https://www.google.com/maps/@19.0760,72.8777,15z
✅ https://www.google.com/maps/place/@19.0760,72.8777
✅ https://www.google.com/maps/place/Mumbai/@19.0760,72.8777,17z
```

**Unsupported Formats:**
```javascript
❌ https://goo.gl/maps/xyz (shortened URL - needs expansion)
❌ https://maps.google.com/search?q=Mumbai (no coordinates)
```

**Manual Override:**
If auto-extraction fails, coordinates will still be sent if you:
1. Keep the Google Maps URL filled
2. Backend will extract coordinates server-side

---

### Issue 4: Phone Number Not Formatting ☎️

#### Symptoms:
- Phone entered as `9876543210`
- Not auto-formatted to `+91-9876543210`

#### This is EXPECTED!

Frontend sends formatted phone to backend:
```javascript
// You type: 9876543210
// Frontend validates: 10 digits ✅
// Frontend sends to backend: +91-9876543210
// Backend stores: +91-9876543210
```

You'll see the formatted version after saving and reloading!

---

## ✅ Complete Edit Test Script

### Test in Browser Console:

```javascript
// 1. GET current store data
const token = localStorage.getItem('access_token')

// 2. Test Update
fetch('http://localhost:3002/api/hr/stores/YOUR_STORE_ID_HERE', {
  method: 'PUT',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    // ONLY UPDATE THESE FIELDS (others will remain unchanged)
    name: "Updated Store Name",
    geofenceRadius: 150,
    contact: {
      phone: "+91-9999999999",
      email: "updated@example.com"
    }
  })
})
.then(res => res.json())
.then(data => {
  console.log('✅ Update Response:', data)
  if (data.success) {
    console.log('🎉 Store updated successfully!')
  } else {
    console.error('❌ Update failed:', data.message)
  }
})
.catch(err => console.error('❌ Network error:', err))
```

---

## 🔍 Debugging Checklist

### Frontend Validation (Check Browser Console):

```javascript
// Open DevTools Console (F12) and check:

1. Form data before submit:
   console.log('Form Data:', formData)

2. Validation errors:
   console.log('Errors:', errors)

3. Is validation passing?
   console.log('Validation:', Object.keys(errors).length === 0)
```

### Network Request (Check Network Tab):

```
1. Open DevTools → Network tab
2. Filter: XHR or Fetch
3. Submit form
4. Look for: PUT /api/hr/stores/[id]
5. Check:
   - Status Code (200 = success, 400/401/409/500 = error)
   - Request Payload (what was sent)
   - Response (what backend returned)
```

---

## 🎯 Quick Fixes for Common Validation Errors

### Error: "Store code must be 2-20 characters"
```javascript
// Current: M
// Fix: MUM-01

// Current: VERY-VERY-LONG-STORE-CODE-NAME
// Fix: VL-STORE-01
```

### Error: "Store code must be alphanumeric"
```javascript
// Current: MUM@01
// Fix: MUM-01

// Current: STORE#123
// Fix: STORE-123
```

### Error: "Geofence radius must be between 10-1000 meters"
```javascript
// Current: 5
// Fix: 10 or higher

// Current: 2000
// Fix: 1000 or lower
```

### Error: "Phone number must be exactly 10 digits"
```javascript
// Current: 98765
// Fix: 9876543210

// Current: 98765432100
// Fix: 9876543210 (remove extra digit)
```

### Error: "ZIP code must be exactly 6 digits"
```javascript
// Current: 4000
// Fix: 400001

// Current: ABC123
// Fix: 400001
```

---

## 📊 Validation Summary

| Field | Required | Validation Rule | Example |
|-------|----------|----------------|---------|
| **name** | ✅ Yes | 1-100 chars | "Mumbai Store" |
| **code** | ✅ Yes | 2-20 chars, alphanumeric | "MUM-001" |
| **address.street** | ✅ Yes | 1-200 chars | "123 Main St" |
| **address.city** | ✅ Yes | 1-100 chars | "Mumbai" |
| **address.state** | ⚪ No | Any | "Maharashtra" |
| **address.zipCode** | ⚪ No | 6 digits | "400001" |
| **contact.phone** | ⚪ No | 10 digits | "9876543210" |
| **contact.email** | ⚪ No | Valid email | "test@example.com" |
| **geofenceRadius** | ⚪ No | 10-1000 meters | 100 |
| **googleMapsUrl** | ⚪ No | Valid URL | "https://maps.google.com/?q=19,72" |
| **status** | ⚪ No | active/inactive/maintenance/closed | "active" |
| **store_type** | ⚪ No | retail/warehouse/office/field/other | "retail" |

---

## 🚀 Test Scenarios

### Scenario 1: Edit Basic Info
```json
{
  "name": "New Store Name",
  "store_type": "warehouse",
  "status": "inactive"
}
```
**Expected:** ✅ Updates successfully

---

### Scenario 2: Update Contact
```json
{
  "contact": {
    "phone": "9999999999",
    "email": "newcontact@example.com"
  }
}
```
**Expected:** ✅ Updates successfully, phone formatted to +91-9999999999

---

### Scenario 3: Change Geofence
```json
{
  "geofenceRadius": 250,
  "googleMapsUrl": "https://maps.google.com/?q=19.0800,72.8800"
}
```
**Expected:** ✅ Updates successfully, coordinates auto-extracted

---

### Scenario 4: Invalid Code (should FAIL)
```json
{
  "code": "M"  // Too short!
}
```
**Expected:** ❌ Frontend validation error: "Store code must be 2-20 characters"

---

### Scenario 5: Invalid Geofence (should FAIL)
```json
{
  "geofenceRadius": 5  // Too small!
}
```
**Expected:** ❌ Frontend validation error: "Geofence radius must be between 10-1000 meters"

---

## 💡 Tips

1. **Check Browser Console First**
   - Most errors show in console before API call
   - Look for validation error messages

2. **Check Network Tab**
   - See actual request/response
   - Verify backend error messages

3. **Test with Console Script**
   - Bypass frontend UI
   - Test backend directly
   - Isolate frontend vs backend issues

4. **Clear Form Errors**
   - If stuck with errors, refresh page
   - Re-enter data carefully

5. **Backend Logs**
   - Check backend console for detailed errors
   - May show database or business logic issues

---

**Last Updated:** January 10, 2026  
**Status:** ✅ ALL VALIDATIONS ACTIVE

# 🧪 Manual Employee Onboarding Test Guide

## 📋 Test Checklist

### ✅ Pre-Test Setup

1. **Check Environment Variables:**
   ```bash
   cat packages/hrms-mfe/.env.local
   # Should have: NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87
   ```

2. **Start Dev Server:**
   ```bash
   pnpm dev:all
   ```

3. **Open Browser:**
   - Navigate to: `http://localhost:3002/employees/onboarding`

---

## 🔄 Step-by-Step Manual Test

### **Step 1: Basic Information** ✅

**URL:** `http://localhost:3002/employees/onboarding/step1`

**Test Data:**
```json
{
  "employee_id": "EMP-2025-TEST001",
  "code": "ETELIOS-SALES-TEST001",
  "name": "Test Employee",
  "father_name": "Test Father",
  "date_of_birth": "1990-01-15",
  "email": "test.employee@example.com",
  "phone": "9876543210",
  "aadhar_number": "123456789012",
  "current_address": {
    "address_line_1": "123 Test Street",
    "address_line_2": "Test Building",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001",
    "country": "India"
  }
}
```

**Actions:**
1. ✅ Fill all required fields
2. ✅ Click "Save Draft" - Check localStorage
3. ✅ Click "Next" - Should navigate to Step 2
4. ✅ Check browser console for errors

**Expected:**
- ✅ Form validates correctly
- ✅ Data saves to localStorage
- ✅ No API errors in console

---

### **Step 2: Work Details** ✅

**URL:** `http://localhost:3002/employees/onboarding/step2`

**Test Data:**
```json
{
  "designation": "Sales Executive",
  "department": "Sales",
  "role_family": "Sales",
  "grade_band": "B1",
  "joining_date": "2025-01-01",
  "store_id": "STORE-001",
  "work_location_city": "Mumbai",
  "work_location_state": "Maharashtra",
  "work_location_pincode": "400001",
  "reporting_manager_id": "EMP-2024-001",
  "employee_status": "ACTIVE",
  "base_salary": 25000,
  "pf_applicable": true,
  "esic_applicable": true,
  "leave_entitlements": {
    "casual_leave": 12,
    "sick_leave": 12,
    "privilege_leave": 15
  }
}
```

**Actions:**
1. ✅ Fill all required fields
2. ✅ Click "Save Draft"
3. ✅ Click "Next" - Should navigate to Step 3
4. ✅ Check browser console for API calls

**Expected:**
- ✅ Form validates correctly
- ✅ Data saves to localStorage
- ✅ API endpoint: `POST /api/hr/employees` (if draft saved)

---

### **Step 3: Statutory Information** ✅

**URL:** `http://localhost:3002/employees/onboarding/step3`

**Test Data:**
```json
{
  "uan": "123456789012",
  "esi_number": "1234567890",
  "pan_number": "ABCDE1234F",
  "bank_account": {
    "account_number": "1234567890123",
    "ifsc_code": "HDFC0001234",
    "bank_name": "HDFC Bank",
    "branch_name": "Mumbai Main",
    "account_type": "Savings"
  },
  "previous_employment": {
    "has_previous_employment": false
  },
  "declaration": {
    "information_true": true,
    "terms_accepted": true
  }
}
```

**Actions:**
1. ✅ Fill all required fields
2. ✅ Click "Save Draft"
3. ✅ Click "Next" - Should navigate to Step 4
4. ✅ Check browser console for API calls

**Expected:**
- ✅ Form validates correctly
- ✅ Data saves to localStorage
- ✅ No API errors

---

### **Step 4: Documents Upload** ✅

**URL:** `http://localhost:3002/employees/onboarding/step4`

**Test Data:**
- Upload sample PDF files for:
  - Aadhar Card
  - PAN Card
  - Bank Statement
  - Photo

**Actions:**
1. ✅ Upload at least one document
2. ✅ Click "Save Draft"
3. ✅ Click "Next" - Should navigate to Step 5
4. ✅ Check browser console for upload API calls

**Expected:**
- ✅ Documents upload successfully
- ✅ API endpoint: `POST /api/documents/upload`
- ✅ No upload errors

---

### **Step 5: Review & Submit** ✅

**URL:** `http://localhost:3002/employees/onboarding/step5`

**Actions:**
1. ✅ Review all entered data
2. ✅ Click "Complete Onboarding"
3. ✅ Check browser console for API calls
4. ✅ Check network tab for all API requests

**Expected API Calls (in order):**

1. **Register Employee:**
   ```
   POST /api/auth/register
   Body: { email, password, employeeId, ... }
   ```

2. **Create Employee:**
   ```
   POST /api/hr/employees
   Body: { jobTitle, department, ... }
   ```

3. **Update Statutory Info:**
   ```
   PUT /api/hr/employees/{id}/statutory
   Body: { uan, esiNo, panNumber, bankAccount, ... }
   ```

4. **Upload Documents:**
   ```
   POST /api/documents/upload
   FormData: { file, employee_id, document_type, ... }
   ```

5. **Assign Role:**
   ```
   POST /api/hr/employees/{id}/assign-role
   Body: { roleName, ... }
   ```

**Expected:**
- ✅ All API calls succeed (200/201 status)
- ✅ Success message displayed
- ✅ Redirect to employee list or dashboard
- ✅ No errors in console

---

## 🐛 Common Issues to Check

### Issue 1: API 500 Error
**Symptom:** `GET http://localhost:3002/api/employees?page=1&limit=10 500`

**Check:**
- ✅ Environment variable set: `NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87`
- ✅ API route file exists: `app/api/employees/route.ts`
- ✅ Helper functions called at runtime (not module level)

**Fix:**
- Restart dev server
- Check console logs for backend URL

---

### Issue 2: 404 Not Found
**Symptom:** `GET https://98.70.245.87/api/hr/employees 404`

**Check:**
- ✅ Backend endpoint exists
- ✅ URL format correct: `/api/hr/employees`
- ✅ Authentication token present

**Fix:**
- Check backend API documentation
- Verify endpoint path

---

### Issue 3: CORS Error
**Symptom:** `CORS policy: No 'Access-Control-Allow-Origin' header`

**Check:**
- ✅ Requests going through Next.js API routes (proxy)
- ✅ Not calling backend directly from frontend

**Fix:**
- All API calls should go to `/api/*` (Next.js routes)
- Next.js routes proxy to backend

---

### Issue 4: Field Name Mismatch
**Symptom:** Backend rejects data due to field names

**Check:**
- ✅ Using `transformOnboardingData` utility
- ✅ Frontend uses `designation`, backend expects `jobTitle`
- ✅ Frontend uses `esi_number`, backend expects `esiNo`

**Fix:**
- Check `packages/shared/src/utils/field-transformer.ts`
- Ensure transformations applied before API calls

---

## 📊 Test Results Template

```
Date: ___________
Tester: ___________

Step 1: Basic Information
[ ] Form loads correctly
[ ] Validation works
[ ] Save draft works
[ ] Navigation works
[ ] Console errors: ___________

Step 2: Work Details
[ ] Form loads correctly
[ ] Validation works
[ ] Save draft works
[ ] Navigation works
[ ] API calls: ___________
[ ] Console errors: ___________

Step 3: Statutory Information
[ ] Form loads correctly
[ ] Validation works
[ ] Save draft works
[ ] Navigation works
[ ] Console errors: ___________

Step 4: Documents Upload
[ ] Upload works
[ ] Multiple files work
[ ] Save draft works
[ ] Navigation works
[ ] API calls: ___________
[ ] Console errors: ___________

Step 5: Review & Submit
[ ] All data displayed correctly
[ ] Submit button works
[ ] API calls in order:
  [ ] Register Employee: ___________
  [ ] Create Employee: ___________
  [ ] Update Statutory: ___________
  [ ] Upload Documents: ___________
  [ ] Assign Role: ___________
[ ] Success message: ___________
[ ] Redirect works: ___________
[ ] Console errors: ___________

Overall Status: [ ] PASS [ ] FAIL
Issues Found: ___________
```

---

## 🚀 Quick Test Commands

### Test API Routes Directly:

```bash
# Test employees list
curl -X GET "http://localhost:3002/api/employees?page=1&limit=10" \
  -H "Content-Type: application/json"

# Test departments
curl -X GET "http://localhost:3002/api/hr/departments" \
  -H "Content-Type: application/json"

# Test employee creation (with auth token)
curl -X POST "http://localhost:3002/api/hr/employees" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "jobTitle": "Test",
    "department": "Sales",
    "email": "test@example.com"
  }'
```

---

## ✅ Success Criteria

- [ ] All 5 steps complete without errors
- [ ] All API calls return 200/201 status
- [ ] Data persists in localStorage
- [ ] Employee created in backend
- [ ] Documents uploaded successfully
- [ ] Role assigned correctly
- [ ] Success message displayed
- [ ] Redirect works correctly

---

**Ready to test!** 🎯


# 🔧 Frontend Fixes Required
## Complete List of Frontend Fixes Based on Backend API Analysis

**Document Version:** 1.0  
**Last Updated:** 2025-01-27  
**Total Fixes:** 3

---

## 📊 Summary

| # | Fix | Priority | File | Status |
|---|-----|----------|------|--------|
| 1 | ESI Number Validation (15 digits) | 🔴 HIGH | `step3/page.tsx` | ❌ Not Fixed |
| 2 | Document Upload 404 Error Handling | 🔴 HIGH | `onboarding-api.ts`, `step4/page.tsx` | ❌ Not Fixed |
| 3 | Registration Error Display | 🟡 MEDIUM | `step5/page.tsx` | ⚠️ Partial |

**Total Fixes:** 3  
**High Priority:** 2  
**Medium Priority:** 1

---

## 🔴 Fix #1: ESI Number Validation (15 Digits)

### Issue
Backend requires ESI number to be exactly **15 digits** (numeric). Current frontend has no validation, causing 400 Bad Request errors.

**Backend Error:**
```json
{
  "success": false,
  "error": "CompensationProfile validation failed: esiNo: ESI number must be 15 digits",
  "message": "Validation failed"
}
```

### Location
**File:** `packages/hrms-mfe/app/employees/onboarding/step3/page.tsx`  
**Line:** ~240-250

### Current Code
```typescript
<Input
  id="esi_number"
  value={formData.esi_number}
  onChange={(e) => handleInputChange('esi_number', e.target.value)}
  placeholder="Enter ESI Number"
/>
```

### Required Fix

**1. Add ESI Validation Function:**
```typescript
const formatESI = (value: string): string => {
  // Remove all non-numeric characters
  const numbers = value.replace(/\D/g, '')
  // Limit to 15 digits
  return numbers.slice(0, 15)
}

const validateESI = (value: string): string | null => {
  if (!value || value.trim() === '') {
    return null // ESI is optional
  }
  const numbers = value.replace(/\D/g, '')
  if (numbers.length !== 15) {
    return 'ESI number must be exactly 15 digits'
  }
  return null
}
```

**2. Update Input Handler:**
```typescript
<Input
  id="esi_number"
  value={formData.esi_number}
  onChange={(e) => handleInputChange('esi_number', formatESI(e.target.value))}
  placeholder="Enter 15-digit ESI Number"
  maxLength={15}
/>
```

**3. Add Validation in Form Validation:**
```typescript
const validateForm = () => {
  const newErrors: { [key: string]: string } = {}
  
  // ... existing validations ...
  
  // ESI validation (if provided)
  if (formData.esi_number && formData.esi_number.trim() !== '') {
    const esiError = validateESI(formData.esi_number)
    if (esiError) {
      newErrors.esi_number = esiError
    }
  }
  
  setErrors(newErrors)
  return Object.keys(newErrors).length === 0
}
```

**4. Add Error Display:**
```typescript
{errors.esi_number && (
  <p className="text-sm text-[#EF4444]">{errors.esi_number}</p>
)}
```

**5. Update Helper Text:**
```typescript
<p className="text-xs text-[#6B7280] flex items-center gap-1">
  <Info className="w-3 h-3" />
  ESI is required if salary is below ₹21,000. Must be exactly 15 digits.
</p>
```

### Impact
- ✅ Prevents 400 Bad Request errors
- ✅ Better user experience with real-time validation
- ✅ Clear error messages

---

## 🔴 Fix #2: Document Upload 404 Error Handling

### Issue
Backend endpoint `POST /api/documents/upload` returns **404 Not Found**. Frontend should handle this gracefully and show user-friendly error message.

**Backend Error:**
```json
{
  "success": false,
  "message": "Route not found: POST /api/documents/upload",
  "error": "ROUTE_NOT_FOUND",
  "service": "auth-service"
}
```

### Location
**Files:**
1. `packages/hrms-mfe/lib/services/onboarding-api.ts` (Line ~643)
2. `packages/hrms-mfe/app/employees/onboarding/step4/page.tsx` (Line ~132)
3. `packages/hrms-mfe/app/employees/onboarding/step5/page.tsx` (Line ~467)

### Current Code

**File:** `onboarding-api.ts`
```typescript
export async function uploadDocument(
  employeeId: string,
  documentData: {
    document_type: string
    file: File
    category: string
    compliance_required: boolean
  }
): Promise<ApiResponse> {
  const url = '/api/documents/upload'
  // ... upload logic ...
}
```

### Required Fix

**1. Update `onboarding-api.ts` - Add 404 Handling:**
```typescript
export async function uploadDocument(
  employeeId: string,
  documentData: {
    document_type: string
    file: File
    category: string
    compliance_required: boolean
  }
): Promise<ApiResponse> {
  const url = '/api/documents/upload'
  
  try {
    const result = await safeFetch(url, {
      method: 'POST',
      body: formData
    })
    
    // Handle 404 specifically
    if (result.error && result.message?.includes('Route not found') || result.error === 'ROUTE_NOT_FOUND') {
      return {
        success: false,
        error: 'ENDPOINT_NOT_FOUND',
        message: 'Document upload service is not available. Please contact administrator or skip document upload for now.',
        data: null
      }
    }
    
    return result
  } catch (error: any) {
    // Handle network errors
    if (error.message?.includes('404') || error.message?.includes('not found')) {
      return {
        success: false,
        error: 'ENDPOINT_NOT_FOUND',
        message: 'Document upload service is not available. Please contact administrator or skip document upload for now.',
        data: null
      }
    }
    
    return {
      success: false,
      error: error.message || 'Document upload failed',
      message: `Document upload failed: ${error.message || 'Unknown error'}`,
      data: null
    }
  }
}
```

**2. Update `step4/page.tsx` - Show User-Friendly Error:**
```typescript
const handleUpload = async (documentId: string, fileOverride?: File) => {
  // ... existing code ...
  
  try {
    const result = await uploadDocument(employeeId, documentData)
    
    if (result.success) {
      // ... success handling ...
    } else {
      // Handle 404 specifically
      if (result.error === 'ENDPOINT_NOT_FOUND') {
        alert('⚠️ Document upload service is currently unavailable. You can skip document upload and continue with onboarding. Please contact administrator if you need to upload documents.')
        // Mark document as skipped instead of failed
        setDocuments(prev => prev.map(doc => 
          doc.id === documentId 
            ? { ...doc, status: 'optional', fileName: fileToUpload.name }
            : doc
        ))
      } else {
        alert(`Document upload failed: ${result.message || result.error || 'Unknown error'}`)
      }
    }
  } catch (error: any) {
    // ... error handling ...
  }
}
```

**3. Update `step5/page.tsx` - Handle 404 in Complete Flow:**
```typescript
// Step 4: Upload documents (OPTIONAL - backend won't fail if documents not uploaded)
if (onboardingData.documents && Array.isArray(onboardingData.documents)) {
  const documentsToUpload = onboardingData.documents.filter((doc: any) => doc.status === 'uploaded' || doc.file)
  
  if (documentsToUpload.length > 0) {
    for (const doc of documentsToUpload) {
      try {
        const uploadResult = await uploadDocument(actualEmployeeId, doc)
        
        if (!uploadResult.success) {
          // Handle 404 - don't block onboarding
          if (uploadResult.error === 'ENDPOINT_NOT_FOUND') {
            console.warn(`⚠️ Document upload service unavailable (optional): ${doc.document_type}`)
            // Continue with onboarding
          } else {
            console.warn(`⚠️ Document upload failed (optional): ${doc.document_type}`, {
              error: uploadResult.error,
              message: uploadResult.message
            })
          }
        }
      } catch (error: any) {
        // ... error handling ...
      }
    }
  }
}
```

### Impact
- ✅ Prevents confusing 404 errors
- ✅ User-friendly error messages
- ✅ Onboarding can continue even if document upload fails
- ✅ Clear indication that document upload is optional

---

## 🟡 Fix #3: Registration Error Display Enhancement

### Issue
When registration fails with 500 error, frontend should show more detailed error message and allow user to retry or contact support.

### Location
**File:** `packages/hrms-mfe/app/employees/onboarding/step5/page.tsx`  
**Line:** ~148-400

### Current Code
```typescript
if (!registerResult.success) {
  const errorMsg = `Registration failed: ${registerResult.error || registerResult.message || 'Unknown error'}`
  errors.push(errorMsg)
  console.error('❌ Registration failed:', registerResult)
}
```

### Required Fix

**1. Enhanced Error Handling:**
```typescript
if (!registerResult.success) {
  let errorMsg = `Registration failed: ${registerResult.error || registerResult.message || 'Unknown error'}`
  
  // Provide more specific error messages
  if (registerResult.error === 'Backend service unavailable' || registerResult.message?.includes('500')) {
    errorMsg = 'Registration service is temporarily unavailable. Please try again in a few moments or contact support if the issue persists.'
  } else if (registerResult.message?.includes('Invalid role')) {
    errorMsg = 'Invalid role specified. Please contact administrator to verify role configuration.'
  } else if (registerResult.message?.includes('already exists')) {
    errorMsg = 'An employee with this email or employee ID already exists. Please use a different email or employee ID.'
  }
  
  errors.push(errorMsg)
  console.error('❌ Registration failed:', {
    error: registerResult.error,
    message: registerResult.message,
    fullResponse: registerResult
  })
  
  // Show user-friendly alert
  alert(`❌ Registration Failed\n\n${errorMsg}\n\nPlease check the information and try again, or contact support if the issue persists.`)
}
```

**2. Add Retry Button:**
```typescript
{errors.length > 0 && (
  <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
    <h4 className="font-semibold text-red-800 mb-2">Errors:</h4>
    <ul className="list-disc list-inside text-red-700 space-y-1">
      {errors.map((error, index) => (
        <li key={index}>{error}</li>
      ))}
    </ul>
    <Button
      onClick={handleCompleteOnboarding}
      className="mt-4"
      variant="outline"
    >
      Retry Registration
    </Button>
  </div>
)}
```

### Impact
- ✅ Better error messages for users
- ✅ Clearer guidance on what to do next
- ✅ Retry functionality

---

## 📋 Implementation Checklist

### Fix #1: ESI Validation
- [ ] Add `formatESI()` function
- [ ] Add `validateESI()` function
- [ ] Update input handler to use `formatESI()`
- [ ] Add validation in `validateForm()`
- [ ] Add error display in JSX
- [ ] Update helper text
- [ ] Test with valid ESI (15 digits)
- [ ] Test with invalid ESI (not 15 digits)
- [ ] Test with empty ESI (optional)

### Fix #2: Document Upload 404 Handling
- [ ] Update `uploadDocument()` in `onboarding-api.ts`
- [ ] Add 404 detection logic
- [ ] Return user-friendly error message
- [ ] Update `step4/page.tsx` to handle 404
- [ ] Update `step5/page.tsx` to handle 404
- [ ] Test with 404 response
- [ ] Verify onboarding continues even if upload fails
- [ ] Test error message display

### Fix #3: Registration Error Display
- [ ] Add enhanced error messages
- [ ] Add specific error handling for 500 errors
- [ ] Add retry button in error display
- [ ] Test error display
- [ ] Test retry functionality

---

## 🎯 Priority Order

1. **Fix #1 (ESI Validation)** - 🔴 HIGH
   - Blocks statutory info update
   - Easy to implement
   - Immediate impact

2. **Fix #2 (Document Upload 404)** - 🔴 HIGH
   - Blocks document upload
   - User experience issue
   - Prevents onboarding completion confusion

3. **Fix #3 (Registration Error)** - 🟡 MEDIUM
   - Improves error handling
   - Better user experience
   - Can be done after Fix #1 and #2

---

## 📊 Estimated Time

- **Fix #1:** 30 minutes
- **Fix #2:** 45 minutes
- **Fix #3:** 30 minutes

**Total:** ~1.5 hours

---

## ✅ Testing Requirements

### Fix #1 Testing
- ✅ Enter valid 15-digit ESI → Should accept
- ✅ Enter 14-digit ESI → Should show error
- ✅ Enter 16-digit ESI → Should limit to 15 digits
- ✅ Enter non-numeric → Should filter to numbers only
- ✅ Leave empty → Should be optional (no error)

### Fix #2 Testing
- ✅ Upload document when endpoint exists → Should work
- ✅ Upload document when endpoint 404 → Should show friendly error
- ✅ Continue onboarding after 404 → Should allow continuation
- ✅ Verify error message is user-friendly

### Fix #3 Testing
- ✅ Registration with 500 error → Should show friendly message
- ✅ Registration with role error → Should show specific message
- ✅ Registration with duplicate email → Should show specific message
- ✅ Retry button → Should retry registration

---

## 📝 Notes

1. **ESI Validation:** Backend requires exactly 15 digits. Frontend should validate before sending to prevent 400 errors.

2. **Document Upload:** Endpoint doesn't exist yet. Frontend should handle gracefully and allow onboarding to continue.

3. **Registration Errors:** Backend returns 500 errors. Frontend should provide clear guidance to users.

---

**End of Document**


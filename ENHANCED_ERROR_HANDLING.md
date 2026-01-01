# Enhanced Error Handling for Employee Onboarding

## Overview
Comprehensive error handling and debugging has been added to the employee onboarding flow to help identify exactly what issues are occurring during the onboarding process.

---

## What Was Added

### 1. **Step 5 Page (`step5/page.tsx`)**

#### Enhanced `handleCompleteOnboarding` Function:
- ✅ **Detailed Step-by-Step Logging**: Each step logs its start, request data, and response
- ✅ **Debug Info Object**: Tracks all steps with timestamps, success/failure status, and error details
- ✅ **Error Categorization**: Separates critical errors from warnings
- ✅ **LocalStorage Debug Logs**: Saves last 10 onboarding attempts for troubleshooting
- ✅ **Enhanced Error Messages**: Shows specific error details in alerts

#### Features:
```typescript
// Debug info structure
{
  timestamp: ISO timestamp,
  employeeId: string,
  actualEmployeeId: string (if backend returns different ID),
  steps: {
    registration: { success, error, message, data, timestamp },
    employeeCreation: { success, error, message, data, requestData, timestamp },
    statutoryUpdate: { success, error, message, data, employeeId, timestamp },
    documentUpload: { totalDocuments, documentsToUpload, results: [...] },
    roleAssignment: { success, error, message, data, employeeId, role, timestamp },
    statusUpdate: { success, error, message, data, employeeId, status, timestamp }
  },
  fatalError: { message, stack, name, cause, timestamp } (if fatal error occurs)
}
```

#### Console Logging:
- 🚀 Process start with data summary
- 📝 Each step logs request details
- ✅ Success confirmations
- ❌ Detailed error information
- 📊 Complete debug info at end

---

### 2. **Onboarding API Service (`onboarding-api.ts`)**

#### Enhanced Functions:
All API functions now include:

1. **`registerEmployee`**:
   - Logs request body (password hidden)
   - Logs response details
   - Catches and logs exceptions

2. **`createEmployee`**:
   - Logs transformed request data
   - Logs full request body
   - Logs response with data keys
   - Detailed error logging

3. **`updateStatutoryInfo`**:
   - Logs employee ID and request data
   - Logs response details
   - Exception handling with full context

4. **`assignRole`**:
   - Logs employee ID and role name
   - Response logging
   - Exception handling

5. **`updateEmployeeStatus`**:
   - Logs employee ID and status
   - Response logging
   - Exception handling

#### Log Format:
```
[FunctionName] Request: { url, method, key data }
[FunctionName] Response: { success, error, message, hasData }
[FunctionName] Success/Failed: { detailed info }
```

---

### 3. **API Utils (`api-utils.ts`)**

#### Enhanced `safeFetch` Function:
- ✅ **Request ID Tracking**: Each request gets unique ID for tracking
- ✅ **Request Logging**: Logs URL, method, auth status, body preview
- ✅ **Response Logging**: Logs status, headers, duration, URL
- ✅ **Error Categorization**: 
  - 401: Authentication errors with token details
  - 503: Service unavailable with backend URL
  - 500: Internal server errors
  - Timeout: Request timeout with duration
  - Network: Network errors with full details
- ✅ **Duration Tracking**: Tracks request duration for performance monitoring
- ✅ **Debug Info**: Includes request ID and error details in error responses

#### Log Format:
```
🌐 [safeFetch:req_1234567890_abc123] Request: { url, method, hasAuth, ... }
🌐 [safeFetch:req_1234567890_abc123] Response: { status, statusText, duration, headers }
✅/❌ [safeFetch:req_1234567890_abc123] Success/Error: { details }
```

---

## How to Use for Debugging

### 1. **Browser Console**
Open browser console (F12) and look for:
- 🚀 Process start logs
- 📝 Step-by-step logs
- ✅ Success confirmations
- ❌ Error details
- 📊 Complete debug info

### 2. **LocalStorage Debug Logs**
```javascript
// In browser console:
const logs = JSON.parse(localStorage.getItem('onboarding-debug-logs') || '[]')
console.log('Last onboarding attempt:', logs[logs.length - 1])
console.log('All logs:', logs)
```

### 3. **Network Tab**
Check Network tab in DevTools:
- Request URLs
- Request headers (including Authorization)
- Request payloads
- Response status codes
- Response bodies

### 4. **Error Messages**
Enhanced error messages now show:
- Specific step that failed
- Error message from backend
- Request details
- Response details

---

## Error Information Captured

### For Each Step:
1. **Request Details**:
   - URL
   - Method
   - Headers (auth token preview)
   - Request body (sensitive data hidden)

2. **Response Details**:
   - Status code
   - Status text
   - Response headers
   - Response body
   - Duration

3. **Error Details**:
   - Error message
   - Error stack trace
   - Error name
   - Error cause
   - Full response object

4. **Context**:
   - Employee ID
   - Timestamp
   - Step number
   - Previous step results

---

## Example Debug Output

### Console Output:
```
🚀 Starting onboarding completion process... { employeeId: "EMP-2025-123", ... }
📝 Step 1: Registering employee... { email: "test@example.com", ... }
🔐 [registerEmployee] Request: { url: "/api/auth/register", ... }
🔐 [registerEmployee] Response: { success: false, error: "...", ... }
❌ Registration failed: { error: "...", message: "...", ... }
👤 Step 2: Creating employee record... { name: "Test Employee", ... }
👤 [createEmployee] Request: { url: "/api/hr/employees", ... }
👤 [createEmployee] Response: { success: false, error: "...", ... }
❌ Employee creation failed: { error: "...", ... }
📊 Complete Onboarding Debug Info: { ... }
```

### Alert Message:
```
⚠️ Onboarding completed with some warnings:

Registration failed: Backend service unavailable
Employee creation failed: An internal server error occurred
Statutory info update failed: Employee not found in backend
Status update failed: An internal server error occurred

Employee record has been created, but some steps may need manual review.

💡 Debug info saved to console and localStorage. Check browser console for detailed logs.
```

---

## Benefits

1. **Quick Issue Identification**: 
   - Know exactly which step failed
   - See the exact error message
   - Understand request/response details

2. **Backend Debugging**:
   - See what data was sent to backend
   - See what backend returned
   - Identify field name mismatches
   - Identify missing required fields

3. **Network Debugging**:
   - See request URLs
   - See authentication status
   - See response status codes
   - Track request duration

4. **Historical Tracking**:
   - Last 10 onboarding attempts saved
   - Can compare different attempts
   - Identify patterns in failures

---

## Next Steps for Debugging

1. **Open Browser Console** (F12)
2. **Complete Onboarding** through UI
3. **Check Console Logs** for detailed step-by-step information
4. **Check Network Tab** for actual HTTP requests/responses
5. **Check LocalStorage** for saved debug logs
6. **Share Debug Info** with backend team if needed

---

## Files Modified

1. `packages/hrms-mfe/app/employees/onboarding/step5/page.tsx`
   - Enhanced `handleCompleteOnboarding` function
   - Added debug info tracking
   - Enhanced error messages

2. `packages/hrms-mfe/lib/services/onboarding-api.ts`
   - Enhanced all API functions with logging
   - Added exception handling
   - Added request/response logging

3. `packages/hrms-mfe/lib/api-utils.ts`
   - Enhanced `safeFetch` with detailed logging
   - Added request ID tracking
   - Added duration tracking
   - Enhanced error categorization

---

## Testing

To test the enhanced error handling:

1. Start onboarding process
2. Fill all required fields
3. Complete onboarding
4. Check browser console for detailed logs
5. Check alert message for error summary
6. Check localStorage for debug logs

All errors will now be clearly visible with full context for debugging!


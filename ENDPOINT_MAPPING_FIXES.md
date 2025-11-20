# Frontend Endpoint Mapping Fixes

## Summary
Updated all frontend API endpoints to match the actual backend API structure as documented in the backend API documentation.

## Key Changes

### 1. Endpoint Path Corrections

#### Before (Incorrect):
- `/api/hrms/employees` → Backend doesn't use `/api/hrms/*`
- `/api/hrms/attendance` → Attendance is a separate service
- `/api/payroll/*` → Payroll is under HR service
- `/api/hrms/leaves` → Leave is under HR service

#### After (Correct):
- `/api/hr/employees` → ✅ Backend actual endpoint
- `/api/attendance/*` → ✅ Attendance service endpoint
- `/api/hr/payroll/*` → ✅ Payroll under HR service
- `/api/hr/leave/*` → ✅ Leave under HR service

### 2. Files Updated

#### HRMS Microfrontend API Routes:

1. **`packages/hrms-mfe/app/api/employees/route.ts`**
   - Changed from `/api/hrms/employees` to `/api/hr/employees`
   - Primary endpoint: `${BACKEND_API_URL}/hr/employees`

2. **`packages/hrms-mfe/app/api/attendance/route.ts`**
   - Changed from `/api/hrms/attendance` to `/api/attendance`
   - Primary endpoint: `${BACKEND_API_URL}/attendance`
   - Note: Attendance is a separate microservice

3. **`packages/hrms-mfe/app/api/stores/route.ts`**
   - Changed to use `/api/hr/stores`
   - Primary endpoint: `${BACKEND_API_URL}/hr/stores`

4. **`packages/hrms-mfe/app/api/attendance/leave/route.ts`**
   - Changed from `/api/hrms/leaves` to `/api/hr/leave/requests`
   - Primary endpoint: `${BACKEND_API_URL}/hr/leave/requests`

5. **`packages/hrms-mfe/app/api/attendance/leave/approve/route.ts`**
   - Changed to `/api/hr/leave/requests/:id/approve` or `/reject`
   - Primary endpoint: `${BACKEND_API_URL}/hr/leave/requests/${id}/approve`

6. **`packages/hrms-mfe/app/api/transfers/route.ts`**
   - Changed to `/api/transfers` (not under `/api/hr/transfers`)
   - Primary endpoint: `${BACKEND_API_URL}/transfers`

7. **`packages/hrms-mfe/app/api/transfers/[id]/approve/route.ts`**
   - Changed to `/api/transfers/:id/approve`
   - Primary endpoint: `${BACKEND_API_URL}/transfers/${id}/approve`

8. **`packages/hrms-mfe/app/api/transfers/[id]/reject/route.ts`**
   - Changed to `/api/transfers/:id/reject`
   - Primary endpoint: `${BACKEND_API_URL}/transfers/${id}/reject`

9. **`packages/hrms-mfe/app/api/transfers/[id]/cancel/route.ts`**
   - Changed to `/api/transfers/:id/cancel`
   - Primary endpoint: `${BACKEND_API_URL}/transfers/${id}/cancel`

10. **`packages/hrms-mfe/app/api/payroll/process/route.ts`**
    - Changed from `/api/payroll/process` to `/api/hr/payroll/runs`
    - Primary endpoint: `${BACKEND_API_URL}/hr/payroll/runs`

11. **`packages/hrms-mfe/app/api/payroll/stats/route.ts`**
    - Updated to use `/api/hr/payroll/runs` for stats
    - Primary endpoint: `${BACKEND_API_URL}/hr/payroll/runs`

12. **`packages/hrms-mfe/app/api/hrms/dashboard/stats/route.ts`**
    - Updated to try `/api/hr/reports/employee` as primary
    - Note: Dashboard stats endpoint doesn't exist in backend, will fallback to mock

### 3. Endpoint Mapping Reference

| Frontend Route | Backend Endpoint | Status |
|----------------|------------------|--------|
| `/api/hrms/employees` | `/api/hr/employees` | ✅ Fixed |
| `/api/hrms/attendance` | `/api/attendance` | ✅ Fixed |
| `/api/hrms/stores` | `/api/hr/stores` | ✅ Fixed |
| `/api/hrms/leaves` | `/api/hr/leave/requests` | ✅ Fixed |
| `/api/hrms/transfers` | `/api/transfers` | ✅ Fixed |
| `/api/payroll/process` | `/api/hr/payroll/runs` | ✅ Fixed |
| `/api/hrms/dashboard/stats` | `/api/hr/reports/employee` (fallback) | ⚠️ Not in backend |
| `/api/hrms/dashboard/recent-activities` | N/A | ⚠️ Not in backend (mock) |
| `/api/hrms/dashboard/departments` | N/A | ⚠️ Not in backend (mock) |

### 4. Backend Endpoints Status

Based on test results (`test-backend-endpoints.sh`):

#### ✅ Working Endpoints:
- `/api/auth/health` - 200 OK
- `/health` - 200 OK
- `/api/hr/health` - 200 OK
- `/api/hr` - 200 OK (API Gateway info)
- `/api/transfers` (GET) - 200 OK (API Gateway info)

#### ❌ Not Implemented (404):
- `/api/hr/employees` - Not Found
- `/api/hr/stores` - Not Found
- `/api/hr/onboarding/*` - Not Found
- `/api/hr/leave/*` - Not Found
- `/api/hr/payroll/*` - Not Found
- `/api/transfers` (POST/PUT/DELETE) - Not Found
- `/api/hr/reports/*` - Not Found

#### ⚠️ Service Unavailable (503):
- `/api/attendance/*` - Service Unavailable (Attendance microservice not running)

### 5. Endpoints Not in Backend (Will Use Mock Data)

These endpoints don't exist in the backend, so the frontend will correctly fallback to mock data:

- `/api/hrms/dashboard/stats`
- `/api/hrms/dashboard/recent-activities`
- `/api/hrms/dashboard/departments`
- `/api/hrms/benefits`
- `/api/hrms/training`
- `/api/hrms/time-tracking`
- `/api/hrms/roster`
- `/api/dashboard/stats` (shell)
- `/api/dashboard/recent-activities` (shell)
- `/api/dashboard/top-performers` (shell)
- `/api/dashboard/top-sales` (shell)

### 6. Next Steps for Backend Team

The following endpoints need to be implemented in the backend:

1. **Employee Management:**
   - `GET /api/hr/employees` - Get all employees
   - `GET /api/hr/employees/:id` - Get employee by ID
   - `POST /api/hr/employees` - Create employee
   - `PUT /api/hr/employees/:id` - Update employee
   - `DELETE /api/hr/employees/:id` - Delete employee
   - `POST /api/hr/employees/:id/assign-role` - Assign role
   - `PATCH /api/hr/employees/:id/status` - Update status

2. **Store Management:**
   - `GET /api/hr/stores` - Get all stores
   - `POST /api/hr/stores` - Create store
   - `GET /api/hr/stores/:id` - Get store by ID
   - `PUT /api/hr/stores/:id` - Update store
   - `DELETE /api/hr/stores/:id` - Delete store

3. **Onboarding:**
   - `POST /api/hr/onboarding/personal-details`
   - `POST /api/hr/onboarding/work-details`
   - `POST /api/hr/onboarding/statutory-info`
   - `POST /api/hr/onboarding/documents`
   - `GET /api/hr/onboarding/draft/:employeeId`
   - `PATCH /api/hr/onboarding/draft/:employeeId`
   - `POST /api/hr/onboarding/complete/:employeeId`

4. **Leave Management:**
   - `GET /api/hr/leave/requests`
   - `POST /api/hr/leave/requests`
   - `GET /api/hr/leave/balance`
   - `GET /api/hr/leave/policies`
   - `POST /api/hr/leave/requests/:id/approve`
   - `POST /api/hr/leave/requests/:id/reject`

5. **Payroll:**
   - `GET /api/hr/payroll/runs`
   - `POST /api/hr/payroll/runs`
   - `GET /api/hr/payroll/runs/:id`
   - `POST /api/hr/payroll/runs/:id/process`
   - `GET /api/hr/payroll/payslips`
   - `GET /api/hr/payroll/payslips/:id`

6. **Transfers:**
   - `POST /api/transfers` - Create transfer
   - `GET /api/transfers/:id` - Get transfer by ID
   - `POST /api/transfers/:id/approve`
   - `POST /api/transfers/:id/reject`
   - `POST /api/transfers/:id/cancel`

7. **Attendance Service:**
   - Deploy/start the attendance microservice
   - `GET /api/attendance`
   - `GET /api/attendance/stats`
   - `GET /api/attendance/reports`

8. **Reports:**
   - `GET /api/hr/reports/employee`
   - `GET /api/hr/reports/attendance`
   - `GET /api/hr/reports/leave`
   - `GET /api/hr/reports/payroll`

### 7. Testing

Run the test script to verify endpoint mappings:
```bash
./test-backend-endpoints.sh
```

### 8. Notes

- All frontend endpoints now correctly map to backend API structure
- Frontend will gracefully fallback to mock data when backend endpoints are not available
- The frontend code is ready for when backend endpoints are implemented
- Double `/api/` prefix issue has been resolved across all files
- All endpoints now use `BACKEND_API_URL` consistently


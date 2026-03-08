# Frontend–Backend Alignment (vs Frontend Developer Complete Guide v3.0)

**Date:** March 8, 2026  
**Reference:** Frontend Developer Complete Guide v3.0 (March 8, 2026)

This document lists what is already aligned, what is missing, and what to implement so the HRMS frontend matches the backend API guide.

---

## ✅ Already Aligned

### 1. Authentication & Headers
- **Shared `apiClient`** (`packages/shared/src/lib/api-client.ts`) adds:
  - `Authorization: Bearer ${token}` from Zustand store / localStorage
  - `X-Tenant-Id` from `user.tenantId` or JWT payload via `resolveTenantSafe` for all non-exempt endpoints
  - Fails fast with `TENANT_REQUIRED` if tenant is missing on protected routes
- **Next.js API routes** use `createFetchOptions` in `api-route-helpers.ts` to forward `Authorization` and `X-Tenant-Id` to the backend; tenant is derived from header or JWT when missing.
- **Base URL**: App uses `NEXT_PUBLIC_API_BASE_URL` / `API_BASE_URL` (guide mentions `REACT_APP_API_URL`; we use Next.js env names).

### 2. Department APIs
- **List**: `GET /api/hr/departments` – implemented via `app/api/hr/departments/route.ts`, used by departments list, step2, filters, dashboard.
- **By ID**: `GET /api/hr/departments/[id]` – implemented; backend supports both ObjectId and **code** (e.g. `SALES`). Frontend uses `id` in URLs; using code in links is optional.
- **Create/Update/Delete**: POST/PUT/DELETE proxied with tenant and auth. Delete error when department has employees is handled by backend message.

### 3. Store APIs
- **List**: `GET /api/hr/stores` with params (page, limit, status, search) – used in settings, filters.
- **By ID, Create, Update, Delete**: Proxied; guide says backend supports ObjectId and **code** (e.g. `MUM-001`).

### 4. Employee APIs
- **List**: `GET /api/hr/employees` with page, limit, status, store, department, search – used in employees list, letters, compliance.
- **By ID / Update**: `GET` and `PUT /api/hr/employees/[id]` – proxy forwards body as-is; guide says backend **auto-transforms** frontend fields (`designation` → `jobTitle`, `esi_number` → `esiNo`, `pan_number` → `panNumber`, `bank_account` → `bankAccount`). No frontend change needed.
- **Create**: POST with storeId, department, etc. – implemented.

### 5. Attendance APIs
- **List**: `GET /api/attendance` with date, startDate, endDate, employeeId, status, storeId, departmentId – implemented in `app/api/attendance/route.ts`.
- **By ID**: `GET /api/attendance/[id]` – implemented.
- **Clock-in / Clock-out**: POST `/api/attendance/check-in` and `/api/attendance/check-out` proxy to backend `clock-in` / `clock-out`.
- **Today**: `GET /api/attendance/today` – implemented.
- **Summary**: Guide mentions `GET /api/attendance/summary?startDate&endDate`; if used, ensure a proxy exists or add one.

### 6. Leave Management
- **Apply**: `POST /api/attendance/leave` (and `/api/hr/leaves`) – body mapped to backend `leave_type`, `from_date`, `to_date`, `reason`, `half_day`, `half_day_type`; **employee_id is optional** (backend sets from token). Frontend does not send `employee_id` for self-service – aligned.
- **List**: `GET /api/attendance/leave` and `/api/hr/leaves` proxy to backend `GET /api/hr/leave-requests` with query params.
- **Approve/Reject**: `POST /api/attendance/leave/approve` and reject – proxy to backend `leave-requests/:id/approve` and `reject`.
- **Leave balance**: `GET /api/leaves/balance` and `GET /api/attendance/leave/balances` (expiring) – implemented.

### 7. Error Handling
- **getErrorMessage** in `lib/api-utils.ts` reads `error.response.data.message` and `error.response.data.error` (Axios). It does **not** map guide error codes (e.g. `VALIDATION_ERROR`, `NOT_FOUND`, `UNAUTHORIZED`) to user-friendly strings. Optional improvement below.

---

## ❌ Gaps and Required Implementations

### 1. **PUT /api/attendance/:id (Edit Attendance) – CRITICAL**

**Guide:**  
- **PUT /api/attendance/:id** (HR/Admin/Manager only)  
- Body: `notes`, `status` (`present` | `absent` | `on_leave` | `holiday` | `half_day`), `check_in_time`, `check_out_time` (ISO strings).  
- Response: updated record with `total_hours` auto-calculated.

**Current state:**
- `app/api/attendance/[id]/route.ts` has **GET** and **DELETE** only; no **PUT**.
- Attendance edit page `app/attendance/[id]/edit/page.tsx` uses `fetchHRMSApi(HRMS_ENDPOINTS.attendanceRecord(id), { method: 'PUT', body: attendance })`, which:
  - Builds URL from `HRMS_API_URL` (e.g. `NEXT_PUBLIC_API_BASE_URL + '/api/hr/attendance/' + id`), so it may call backend **directly** (CORS/tenant headers can be an issue when MFE is on different origin).
  - Sends the whole UI state (employee, date, checkIn, checkOut, totalHours, etc.), while the backend expects only `notes`, `status`, `check_in_time`, `check_out_time`.

**To implement:**
1. **Add PUT handler** in `app/api/attendance/[id]/route.ts` that:
   - Reads body: `notes`, `status`, `check_in_time`, `check_out_time` (and optionally maps from camelCase).
   - Proxies to backend `PUT /api/attendance/:id` with auth and `X-Tenant-Id`.
   - Returns backend response in standard `{ success, data, message }` form.
2. **Change attendance edit page** to:
   - Use **relative** URL: `apiClient.put(\`/api/attendance/${id}\`, body)` so the request goes through the Next.js proxy (same origin, tenant and auth handled).
   - Build request body to match the guide: `{ notes, status, check_in_time, check_out_time }` (e.g. map from current form state to ISO times and allowed status values).

---

### 2. **Leave policy (balance) endpoint – OPTIONAL**

**Guide:**  
- **GET /api/hr/leave-requests/policies/leave**  
- Response: `{ CL: { maxDays, available }, SL: { ... }, EL: { ... } }` for leave balance policy.

**Current state:**
- We have `GET /api/hr/policies/leave` (general leave policy config) and `GET /api/leaves/balance` / `GET /api/attendance/leave/balances`.
- No proxy for **GET /api/hr/leave-requests/policies/leave** specifically.

**To implement (if product needs it):**
- Add a Next.js route (e.g. `app/api/hr/leave-requests/policies/leave/route.ts`) that proxies to backend `GET /api/hr/leave-requests/policies/leave` with auth and tenant.
- Use it on the leave apply screen if you want to show “available” days per type from this endpoint.

---

### 3. **Error handling – OPTIONAL**

**Guide:** Standard error body: `success: false`, `error` (code), `message`, `timestamp`, `path`. Codes include `VALIDATION_ERROR`, `NOT_FOUND`, `UNAUTHORIZED`, `ACCESS_DENIED`, etc.

**Current state:**  
`getErrorMessage(error)` only reads `message` / `error` from response; it does not map `error` codes to specific UI strings (e.g. “Session expired” for `UNAUTHORIZED`).

**To implement:**
- Add a small helper (e.g. `handleApiError` or extend `getErrorMessage`) that:
  - Reads `error.response?.data?.error` and `error.response?.data?.message`.
  - Maps `UNAUTHORIZED` → “Session expired. Please login again.”, `VALIDATION_ERROR` → show `message`, `NOT_FOUND` → “Not found”, etc., as in the guide.
- Use this in catch blocks (or in a global axios interceptor) so all API errors show guide-consistent messages.

---

### 4. **Attendance edit: use proxy and correct body shape**

- Switch edit page from `fetchHRMSApi(HRMS_ENDPOINTS.attendanceRecord(id), { method: 'PUT', ... })` to `apiClient.put(\`/api/attendance/${id}\`, body)`.
- In the edit page, map form state to:
  - `check_in_time`: ISO string (e.g. from date + checkIn time).
  - `check_out_time`: ISO string (or null if not set).
  - `status`: one of `present`, `absent`, `on_leave`, `holiday`, `half_day`.
  - `notes`: string (e.g. hrComments or notes field).
- Only send these four fields in the PUT body so the backend can compute `total_hours` and return the updated record.

---

### 5. **Pagination and date format**

- **Pagination**: Guide says default limit 10, max 1000. Frontend already uses `page` and `limit` in list APIs; ensure no request sends a limit &gt; 1000 if the backend enforces that.
- **Dates**: Guide expects **YYYY-MM-DD** or **ISO 8601**. Ensure all leave and attendance payloads use these formats (you already use `fromDate`/`toDate` and backend expects `from_date`/`to_date`; API routes map them).

---

### 6. **Department / Store by code**

- Backend supports **id or code** for GET/PUT/DELETE (e.g. `/api/hr/departments/SALES`, `/api/hr/stores/MUM-001`). Frontend currently uses `id` in routes (e.g. `/hr/departments/${dept.id}`). No change required unless you want to use codes in URLs for readability or deep links.

---

## Summary checklist

| Item | Status | Action |
|------|--------|--------|
| Auth + X-Tenant-Id on client | ✅ | None |
| Department CRUD + tenant | ✅ | None |
| Store CRUD + tenant | ✅ | None |
| Employee CRUD + field mapping | ✅ | None (backend transforms) |
| Attendance list/get/clock-in/out/today | ✅ | None |
| **PUT /api/attendance/:id** | ❌ | Add PUT in `app/api/attendance/[id]/route.ts` |
| **Attendance edit page** | ❌ | Use apiClient + proxy; send only notes, status, check_in_time, check_out_time |
| Leave apply (employee_id optional) | ✅ | None |
| Leave list/approve/reject/balance | ✅ | None |
| GET leave-requests/policies/leave | ⚠️ | Optional: add proxy if needed for balance UI |
| Error code mapping (UNAUTHORIZED, etc.) | ⚠️ | Optional: extend getErrorMessage / handleApiError |
| Pagination / date format | ✅ | Verify limits and ISO dates where needed |

Implementing **PUT /api/attendance/[id]** and **attendance edit page alignment** is the only critical set of changes; the rest are optional or already aligned.

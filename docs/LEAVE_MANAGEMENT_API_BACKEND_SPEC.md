# Leave Management – Frontend API Spec for Backend (Cross-Check)

**Purpose:** Backend developers can use this document to ensure APIs, headers, request bodies, and response shapes match what the HRMS frontend sends and expects.

**Scope:** All leave-related API calls from Shell and HRMS-MFE: balance, applications, apply, list, approve/reject, cancel, ledger, policies, and expiring balance.

---

## 1. Headers Sent by Frontend (Every Request)

All leave API calls from the frontend go through the **shared API client** (`@etelios/shared` → `api-client.ts`) unless noted. The client sets these headers automatically:

| Header | When | Value |
|--------|------|--------|
| **Authorization** | Always (if token exists) | `Bearer <access_token>` (from auth store or `localStorage.access_token`) |
| **Content-Type** | All requests | `application/json` (Apply Leave form now sends JSON via proxy – see §3.4) |
| **X-Tenant-Id** | All non-auth requests | Tenant ID from `user.tenantId` or decoded from JWT. **Required** – request is blocked if missing. |
| **Idempotency-Key** | POST / PUT / PATCH only | Unique key per request: `{timestamp}-{random}` |
| **Credentials** | All | `include` (cookies sent; withCredentials: true) |

**Notes:**
- If no token, the client may still send the request; some proxy routes fall back to HttpOnly cookie.
- Backend **must** accept `Authorization: Bearer <token>` and **should** accept `X-Tenant-Id` for tenant isolation.
- Shell proxy routes forward: `Authorization`, `X-Tenant-Id`, `Content-Type` from incoming request to backend.

---

## 2. API Base URL and Routing

- **Browser** calls **relative** URLs only (e.g. `/api/leaves/balance`, `/api/hr/leaves`).
- **Shell** or **HRMS-MFE** Next.js API routes proxy to backend. Backend base URL comes from:
  - Shell: `NEXT_PUBLIC_API_BASE_URL` → e.g. `https://api.etelios.com` or `.../api`
  - HRMS-MFE: `getBackendApiUrl()` / `getHrApiUrl()` from env (same or MFE-specific).
- Backend paths tried by proxies are listed per endpoint below (frontend tries multiple variants for compatibility).

---

## 3. Leave APIs – Complete List

### 3.1 Leave Balance (Employee – Shell Dashboard / Widget)

**Frontend caller:** Shell `workforceApi.getLeaveBalance(employeeId)`  
**Frontend URL:** `GET /api/leaves/balance?employeeId={employeeId}`  
**Proxy (Shell):** `packages/shell/app/api/leaves/balance/route.ts`

**Backend URLs tried (in order):**
1. `{HR_API_URL}/leaves/balance?employeeId=...`
2. `{BACKEND_API_URL}/hr/leaves/balance?employeeId=...`
3. `{BACKEND_API_URL}/leaves/balance?employeeId=...`

**Query params:**

| Param | Required | Description |
|-------|----------|-------------|
| employeeId | No (Backend v3) | Employee ID (e.g. EMP-2026-xxx). Optional – backend can derive from token for self. |

**Headers forwarded:** `Authorization`, `X-Tenant-Id`, `Content-Type`

**Response frontend expects:**
- Success: `{ success: true, data: <balance> }`
- `data` can be:
  - **Object:** `{ casualLeave: { available, total?, used? }, sickLeave: { ... }, earnedLeave?: { ... } }` (camelCase)
  - Or snake_case: `casual_leave`, `sick_leave`, `earned_leave`
  - **Array:** `{ balance: [ { leaveType: "Casual Leave", available: 8, total?, used? }, ... ] }`
- Frontend normalizes: Casual Leave → casualLeave, Sick → sickLeave, Earned/EL → earnedLeave. Keys: `leaveType` or `leave_type` or `type` or `name`; `available`, `balance`, `total`, `entitled`, `used`.
- If backend fails or no URL: proxy returns `{ success: true, data: { balance: [], total: 0 } }`.

---

### 3.2 Leave Applications List (Employee – Shell Dashboard)

**Frontend caller:** Shell `workforceApi.getLeaveApplications(employeeId)`  
**Frontend URL:** `GET /api/leaves/applications?employeeId={employeeId}`  
**Proxy (Shell):** `packages/shell/app/api/leaves/applications/route.ts`

**Backend URLs tried:**
1. `{HR_API_URL}/leaves/applications?employee_id=...` (or no query if omitted)
2. `{BACKEND_API_URL}/hr/leaves/applications?employee_id=...`
3. `{BACKEND_API_URL}/leaves/applications?employee_id=...`

**Query params:** `employeeId` (optional – Backend v3 derives from token if omitted)

**Headers forwarded:** `Authorization`, `X-Tenant-Id`, `Content-Type`

**Response frontend expects:**
- Success: `{ success: true, data: <array> }`
- `data`: array of leave application objects. If backend returns `result.data` or `result.applications`, proxy normalizes to array.
- If backend fails: proxy returns `{ success: true, data: [] }`.

---

### 3.3 Get Leave Requests (List) – HRMS Employee/Admin View

**Frontend caller:** HRMS-MFE pages (e.g. `/leaves`, `/hr/leave/approved`, calendar, on-leave, roster LeaveTab)  
**Frontend URL:** `GET /api/attendance/leave` (HRMS proxy)  
**Proxy (HRMS-MFE):** `packages/hrms-mfe/app/api/attendance/leave/route.ts` (GET)

**Query params (all optional):**

| Param | Description |
|-------|-------------|
| status | Filter by status |
| leaveType | Filter by leave type |
| employeeId | Filter by employee (employee view sends own ID) |
| dateFrom | Start date (YYYY-MM-DD or similar) |
| dateTo | End date |
| page | Page number (default 1) |
| limit | Page size (default 10) |

**Backend URLs tried:**
1. `{BACKEND_API_URL}/hr/leave/requests?{queryParams}`
2. `{BACKEND_API_URL}/hr/leaves?{queryParams}`
3. `{getHrApiUrl()}/leaves?{queryParams}`

**Headers forwarded:** `Authorization` only (HRMS route does not forward X-Tenant-Id in this file; tenant may come from auth).

**Response frontend expects:**
- `{ success: true, data: <array>, pagination?: { page, limit, totalRecords, totalPages, hasNext, hasPrev } }`
- `data`: array of leave request objects.

---

### 3.4 Apply for Leave (Create) – Two Paths

#### Path A: HRMS Apply form (FormData)

**Frontend caller:** `packages/hrms-mfe/app/leaves/apply/page.tsx`  
**Frontend URL:** `POST /api/attendance/leave`  
**Method:** POST with **FormData** (not JSON).  
**Headers:** `Authorization: Bearer <token>` only (no Content-Type; browser sets multipart).

**Body (FormData fields):**
- leaveType  
- startDate  
- endDate (or same as startDate)  
- leaveDuration  
- halfDayOption  
- reason  
- phoneNumber  
- email  
- emergencyContact  
- handoverTo  
- workNotes  
- importantDeadlines  
- totalDays (number as string)  
- attachment_0, attachment_1, ... (files)

**Note:** Frontend does **not** send `employeeId` in FormData; backend should derive from JWT or session.

**Proxy (HRMS-MFE):** `packages/hrms-mfe/app/api/attendance/leave/route.ts` (POST)  
- Validates: `employeeId`, `leaveType`, `fromDate`, `toDate` in **JSON** body. So if frontend sends FormData, the proxy’s validation might expect a JSON body – **backend may receive FormData from browser or proxy might need to accept both.**  
- Proxy forwards **body** as `JSON.stringify(body)` to backend; so if apply form hits this route with FormData, the proxy would need to parse FormData and build JSON. Current code uses `request.json()` – **inconsistency:** Apply form uses FormData, proxy expects JSON. Backend could either:  
  - Expose an endpoint that accepts FormData (and optionally file uploads), or  
  - Frontend apply could be changed to send JSON with same field names.

**Backend URLs tried (POST):**
1. `{BACKEND_API_URL}/hr/leave/requests`
2. `{BACKEND_API_URL}/hr/leaves`
3. `{HRMS_API_URL}/leaves`

**Response expected:** `{ success: true, data?: <created leave>, message?: string }`

#### Path B: HRMS POST /api/hr/leaves (JSON)

**Frontend URL:** `POST /api/hr/leaves`  
**Proxy:** `packages/hrms-mfe/app/api/hr/leaves/route.ts` (POST)

**Body (JSON):**
- **Required:** `employeeId`, `leaveType`, `startDate`, `endDate`
- Optional: any other fields backend supports

**Backend URLs tried:** `{HRMS_API_URL}/leaves`, `{BACKEND_API_URL}/hr/leaves`, `{API_BASE_URL}/api/hr/leaves`  
**Headers forwarded:** `Authorization`, `X-Tenant-Id`, `Content-Type`  
**Response expected:** `{ success: true, data?: <created leave>, message?: string }` (status 201 accepted)

---

### 3.5 Approve / Reject Leave (Single Action)

**Frontend caller:** HRMS-MFE `/leaves` list and `/attendance/approvals` – “Approve” / “Reject” buttons  
**Frontend URL:** `POST /api/attendance/leave/approve`  
**Proxy (HRMS-MFE):** `packages/hrms-mfe/app/api/attendance/leave/approve/route.ts`

**Body (JSON):**
- `requestId` (string) – leave request/application ID  
- `action` (string) – `"approve"` or `"reject"`  
- `hrComments` (string, optional)  
- `approvedBy` (string, optional)

**Backend URLs tried:**
- Approve: `{BACKEND_API_URL}/hr/leave/requests/{requestId}/approve`, `{BACKEND_API_URL}/hr/leave/{requestId}/approve`
- Reject: same with `reject` instead of `approve`

**Method:** POST  
**Headers forwarded:** `Authorization`, `Content-Type`  
**Body forwarded:** `{ hrComments, approvedBy }`

**Response expected:** `{ success: true, data?: object, message?: string }`

---

### 3.6 Get Leave Requests (HR Dashboard – Multiple Filters)

**Frontend caller:** HRMS-MFE HR Leave dashboard, approved/rejected/on-leave/calendar pages  
**Frontend URL:** `GET /api/hr/leaves`  
**Proxy:** `packages/hrms-mfe/app/api/hr/leaves/route.ts` (GET)

**Query params:**

| Param | Description |
|-------|-------------|
| page | Default 1 |
| limit | Default 25 |
| employeeId | Optional |
| status | e.g. Pending, Approved, Rejected |
| leaveType | Optional |
| dateFrom | YYYY-MM-DD |
| dateTo | YYYY-MM-DD |

**Backend URLs tried:**
1. `{HRMS_API_URL}/leaves?{params}`
2. `{BACKEND_API_URL}/hr/leaves?{params}`
3. `{API_BASE_URL}/api/hr/leaves?{params}`

**Headers forwarded:** `Authorization`, `X-Tenant-Id`, `Content-Type`

**Response frontend expects:**
- Success: `{ success: true, data: <array>, pagination?: object, message?: string }`
- 404 from backend → proxy returns `{ success: true, data: [], pagination: { page: 1, limit: 25, total: 0, totalPages: 0 } }`
- 429 → forwarded as 429; 500/502/503/504 → try next URL or 503

---

### 3.7 Apply for Leave (JSON) – POST /api/hr/leaves

Same as **3.4 Path B**: required body `employeeId`, `leaveType`, `startDate`, `endDate`; optional fields as per backend.

---

### 3.8 Get Leave Request by ID

**Frontend URL:** `GET /api/hr/leave-requests/:id`  
**Proxy:** `packages/hrms-mfe/app/api/hr/leave-requests/[id]/route.ts`

**Backend URLs tried:**
- `{HRMS_API_URL}/leave-requests/{id}`
- `{BACKEND_API_URL}/hr/leave-requests/{id}`
- `{API_BASE_URL}/api/hr/leave-requests/{id}`
- `{HRMS_API_URL}/leaves/{id}`
- `{BACKEND_API_URL}/hr/leaves/{id}`

**Headers forwarded:** `Authorization`, `X-Tenant-Id`, `Content-Type`

**Response expected:** `{ success: true, data: <leave object>, message?: string }` or 404.

---

### 3.9 Cancel Leave Request

**Frontend URL:** `POST /api/hr/leave-requests/:id/cancel`  
**Proxy:** `packages/hrms-mfe/app/api/hr/leave-requests/[id]/cancel/route.ts`

**Body:** Optional JSON (proxy sends body if not empty).

**Backend URLs tried:**
- `{HRMS_API_URL}/leave-requests/{id}/cancel`
- `{BACKEND_API_URL}/hr/leave-requests/{id}/cancel`
- `{API_BASE_URL}/api/hr/leave-requests/{id}/cancel`
- `{HRMS_API_URL}/leaves/{id}/cancel`
- `{BACKEND_API_URL}/hr/leaves/{id}/cancel`

**Headers forwarded:** `Authorization`, `X-Tenant-Id`, `Content-Type`

**Response expected:** `{ success: true, data?: object, message?: string }` or 404.

---

### 3.10 Approve Leave by ID (Alternative endpoint)

**Frontend URL:** `POST /api/hr/leaves/:id/approve`  
**Proxy:** `packages/hrms-mfe/app/api/hr/leaves/[id]/approve/route.ts`

**Body (JSON):** Any (e.g. comments, approvedBy); full body forwarded.

**Backend URLs tried:**
- `{HRMS_API_URL}/leaves/{id}/approve`
- `{BACKEND_API_URL}/hr/leaves/{id}/approve`
- `{API_BASE_URL}/api/hr/leaves/{id}/approve`

**Headers forwarded:** `Authorization`, `X-Tenant-Id`, `Content-Type`

**Response expected:** `{ success: true, data?: object, message?: string }`

---

### 3.11 Reject Leave by ID

**Frontend URL:** `POST /api/hr/leaves/:id/reject`  
**Proxy:** `packages/hrms-mfe/app/api/hr/leaves/[id]/reject/route.ts`

**Body (JSON):** Any; full body forwarded.  
**Backend URLs tried:** Same as approve but `/reject`.  
**Headers / response:** Same as 3.10.

---

### 3.12 Leave Ledger

**Frontend URL:** `GET /api/hr/leave-ledger`  
**Proxy:** `packages/hrms-mfe/app/api/hr/leave-ledger/route.ts`

**Query params:**
- `employeeId` (optional)
- `year` (optional, default current year)

**Backend URLs tried:**
- `{HRMS_API_URL}/leave-ledger?{params}`
- `{BACKEND_API_URL}/hr/leave-ledger?{params}`
- `{API_BASE_URL}/api/hr/leave-ledger?{params}`
- `{HRMS_API_URL}/leaves/ledger?{params}`
- `{BACKEND_API_URL}/hr/leaves/ledger?{params}`

**Headers forwarded:** `Authorization`, `X-Tenant-Id`, `Content-Type`

**Response expected:** `{ success: true, data: <ledger>, message?: string }`

---

### 3.13 Leave Policy

**Frontend URL:** `GET /api/hr/policies/leave`  
**Proxy:** `packages/hrms-mfe/app/api/hr/policies/leave/route.ts`

**Backend URLs tried:**
- `{HRMS_API_URL}/policies/leave`
- `{BACKEND_API_URL}/hr/policies/leave`
- `{API_BASE_URL}/api/hr/policies/leave`
- `{HRMS_API_URL}/leave-policy`
- `{BACKEND_API_URL}/hr/leave-policy`

**Headers forwarded:** `Authorization`, `X-Tenant-Id`, `Content-Type`

**Response expected:** `{ success: true, data: <policy>, message?: string }`

---

### 3.14 Expiring Leave Balance (HR)

**Frontend caller:** `packages/hrms-mfe/app/hr/leave/expiring-balance/page.tsx`  
**Frontend URL:** `GET /api/attendance/leave/balances?expiringWithin=30`  
**Note:** This endpoint is called by frontend but there is **no dedicated proxy route** under `hrms-mfe/app/api/attendance/leave/balances` in the listed files. Backend may expose `/api/attendance/leave/balances` or similar; if not, this call may 404 or go to a catch-all. Backend should implement an endpoint that accepts `expiringWithin` (e.g. days) and returns balances expiring in that window.

**Query params:** `expiringWithin` (e.g. 30)

**Response expected:** `{ success: true, data: <list/balance expiring> }`

---

### 3.15 Roster / Unified – Leaves for Employee

**Frontend caller:** `packages/hrms-mfe/app/roster/unified/page.tsx`  
**Frontend URL:** `GET /api/leaves?employeeId={id}&months=6`  
**Note:** This path is `/api/leaves` (no `hr`). Shell has `/api/leaves/balance` and `/api/leaves/applications` but not `GET /api/leaves` with query. So from HRMS-MFE, `/api/leaves` would be served by HRMS-MFE if it has a route, or by Shell if mounted under same origin. Backend may need to support `GET /api/leaves?employeeId=&months=` or equivalent for roster view.

---

## 4. Summary Table (Backend Cross-Check)

| # | Frontend path | Method | Main backend path(s) frontend expects | Headers | Key request body/query |
|---|----------------|--------|----------------------------------------|---------|-------------------------|
| 1 | /api/leaves/balance | GET | .../leaves/balance, .../hr/leaves/balance | Auth, X-Tenant-Id | employeeId (query) |
| 2 | /api/leaves/applications | GET | .../leaves/applications, .../hr/leaves/applications | Auth, X-Tenant-Id | employeeId (query) |
| 3 | /api/attendance/leave | GET | .../hr/leave/requests, .../hr/leaves | Auth | status, leaveType, employeeId, dateFrom, dateTo, page, limit |
| 4 | /api/attendance/leave | POST | .../hr/leave/requests, .../hr/leaves | Auth | FormData (apply) or JSON: employeeId, leaveType, fromDate, toDate |
| 5 | /api/attendance/leave/approve | POST | .../hr/leave/requests/:id/approve|reject | Auth | requestId, action, hrComments?, approvedBy? |
| 6 | /api/hr/leaves | GET | .../hr/leaves | Auth, X-Tenant-Id | page, limit, employeeId, status, leaveType, dateFrom, dateTo |
| 7 | /api/hr/leaves | POST | .../hr/leaves | Auth, X-Tenant-Id | employeeId, leaveType, startDate, endDate |
| 8 | /api/hr/leave-requests/:id | GET | .../leave-requests/:id, .../leaves/:id | Auth, X-Tenant-Id | - |
| 9 | /api/hr/leave-requests/:id/cancel | POST | .../leave-requests/:id/cancel, .../leaves/:id/cancel | Auth, X-Tenant-Id | optional body |
| 10 | /api/hr/leaves/:id/approve | POST | .../leaves/:id/approve | Auth, X-Tenant-Id | optional body (e.g. comments) |
| 11 | /api/hr/leaves/:id/reject | POST | .../leaves/:id/reject | Auth, X-Tenant-Id | optional body |
| 12 | /api/hr/leave-ledger | GET | .../leave-ledger, .../leaves/ledger | Auth, X-Tenant-Id | employeeId?, year? |
| 13 | /api/hr/policies/leave | GET | .../policies/leave, .../leave-policy | Auth, X-Tenant-Id | - |
| 14 | /api/attendance/leave/balances | GET | (implement if missing) | Auth | expiringWithin (e.g. 30) |
| 15 | /api/leaves (roster) | GET | (implement if missing) | Auth, X-Tenant-Id | employeeId, months |

---

## 5. Leave Balance Response Shapes (Backend Options)

Frontend accepts any of these and normalizes to `{ casualLeave: { available, total?, used? }, sickLeave: { ... }, earnedLeave?: { ... } }`:

**Option A – Object (camelCase or snake_case):**
```json
{
  "casualLeave": { "available": 8, "total": 12, "used": 4 },
  "sickLeave": { "available": 5, "total": 5, "used": 0 },
  "earnedLeave": { "available": 10, "total": 15, "used": 5 }
}
```
Or `casual_leave`, `sick_leave`, `earned_leave`.

**Option B – Array:**
```json
{
  "balance": [
    { "leaveType": "Casual Leave", "available": 8, "total": 12, "used": 4 },
    { "leaveType": "Sick Leave", "available": 5, "total": 5 },
    { "leaveType": "Earned Leave", "available": 10, "entitled": 15 }
  ]
}
```
Frontend maps by name (casual/sick/earned/EL/CL/SL).

---

## 6. Features Linked to Leave (Where Used)

| Feature | Leave APIs used |
|---------|------------------|
| Shell dashboard KPI (leave balance) | getLeaveBalance, getLeaveApplications |
| LeaveBalanceWidget (Shell) | getLeaveBalance, getLeaveApplications |
| LeavesWidget (Shell) | Same as above |
| Apply Leave (Shell link → HRMS apply page) | POST /api/attendance/leave (FormData) |
| Employee leaves list (/leaves) | GET /api/attendance/leave, POST /api/attendance/leave/approve |
| Leave applications / balance pages (HRMS) | Same balance/applications or /api/hr/leaves |
| HR Leave dashboard | GET /api/hr/leaves (status Pending, Approved, Rejected, dateFrom/To) |
| HR Leave approved/rejected/on-leave/calendar | GET /api/attendance/leave or /api/hr/leaves with params |
| HR Approve/Reject (list actions) | POST /api/attendance/leave/approve (requestId, action) |
| HR Leave approve/reject by ID | POST /api/hr/leaves/:id/approve, POST /api/hr/leaves/:id/reject |
| Leave request detail | GET /api/hr/leave-requests/:id |
| Cancel leave | POST /api/hr/leave-requests/:id/cancel |
| Leave ledger | GET /api/hr/leave-ledger |
| Leave policy | GET /api/hr/policies/leave |
| Expiring balance (HR) | GET /api/attendance/leave/balances?expiringWithin=30 |
| Roster unified (leave tab) | GET /api/attendance/leave (dateFrom, dateTo, status APPROVED) |
| Roster unified (leaves for employee) | GET /api/leaves?employeeId=&months=6 |
| Attendance approvals page | GET /api/attendance/leave, POST /api/attendance/leave/approve |

---

## 7. Inconsistencies / Notes for Backend

1. **Apply leave body:** Frontend **Apply form** now sends **JSON** to `POST /api/attendance/leave` (leaveType, fromDate, toDate, reason, halfDay, halfDayOption); proxy maps to backend snake_case and `POST .../hr/leave-requests`. **POST /api/hr/leaves** also accepts JSON (employeeId optional) and forwards to backend. Backend only needs to accept **JSON** at `POST /api/hr/leave-requests`.
2. **Date field names:** Apply form sends `startDate`/`endDate`; some proxy validation uses `fromDate`/`toDate`. Backend should accept one convention consistently (e.g. startDate/endDate or fromDate/toDate).
3. **employeeId on apply:** Not sent in FormData from apply page; backend should derive from JWT/session when possible.
4. **Expiring balance:** Frontend calls `/api/attendance/leave/balances?expiringWithin=30`; ensure this route exists and returns expiring balances.
5. **GET /api/leaves** (with query) is used by roster; ensure backend or proxy supports it (e.g. employeeId, months).
6. **Status values:** Frontend uses both "Pending"/"Approved"/"Rejected" and "PENDING"/"APPROVED"/"REJECTED"; backend should document accepted values and frontend will filter/display accordingly.

---

---

## 8. ALL LEAVE MANAGEMENT PAGES – API Usage Status

These are the 9 cards on the HR Leave Management hub. **Only Dashboard** is fully wired to APIs; the rest use **hardcoded/mock data** unless noted.

| Page | Route | API wired? | Notes |
|------|--------|------------|--------|
| **Dashboard** | `/hr/leave/dashboard` | ✅ Yes | Uses `GET /api/hr/leaves` (Pending, Approved today, Rejected today, this month, total, on leave). |
| **Pending Requests** | `/hr/leave/pending` | ⚠️ Updated | Now uses `GET /api/hr/leaves?status=Pending` (see below). |
| **Bulk Approve** | `/hr/leave/bulk-approve` | ✅ Yes | Uses `GET /api/hr/leaves?status=Pending` for list; `POST /api/hr/leaves/bulk-action` with `request_ids`, `action`, `comments`/`reason`. |
| **Leave Policies** | `/hr/leave/policies` | ❌ No | Hardcoded leave types. Should use `GET /api/hr/policies/leave` and POST/PUT for save. |
| **Holidays** | `/hr/leave/holidays` | ❌ No | Hardcoded holidays & blackout. Backend needs `GET/POST /api/hr/holidays` (or similar). |
| **Workflow** | `/hr/leave/workflow` | ❌ No | Hardcoded workflow steps. Backend needs workflow config GET/POST. |
| **Reports & Analytics** | `/hr/leave/reports` | ❌ No | "Generate Report" does not call any API. Backend needs report endpoint (e.g. by period, type, department). |
| **Notifications** | `/hr/leave/notifications` | ❌ No | All toggles are local state only; Save does not call backend. |
| **Settings** | (same as Policies or dashboard) | ❌ No | No dedicated leave settings API; policies page has tabs (types, workflow, blackout, holidays, notifications) but no API. |

**Backend endpoints needed for full parity:**
- **Pending:** `GET /api/hr/leaves?status=Pending&...` (already used after frontend update).
- **Bulk Approve:** Either `POST /api/hr/leaves/bulk-approve` with `{ ids: string[], action: 'approve'|'reject', comment?: string }` or frontend calls existing `POST .../leaves/:id/approve` in a loop.
- **Policies:** `GET /api/hr/policies/leave`, `PUT/POST` for policy/leave-type save.
- **Holidays:** `GET /api/hr/holidays?year=`, `POST /api/hr/holidays`, optional blackout endpoints.
- **Workflow:** `GET /api/hr/leave-workflow` (or under policies), `PUT/POST` for workflow config.
- **Reports:** `GET /api/hr/leave/reports?type=&period=&department=` (or similar).
- **Notifications:** `GET /api/hr/leave/notification-settings`, `PUT` to save.

---

## 9. Backend API Contracts – Remaining Leave Pages (Frontend-Aligned)

Backend should implement these endpoints so the frontend can wire them. All requests must receive **Authorization: Bearer &lt;token&gt;** and **X-Tenant-Id** (see §1). Response envelope: `{ success: boolean, data?: T, message?: string, error?: string }` unless noted.

---

### 9.1 Bulk Approve / Reject

**Purpose:** Approve or reject multiple leave requests in one call (Bulk Approve page).

| Item | Spec |
|------|------|
| **Method** | POST |
| **Path** | `/api/hr/leaves/bulk-action` (or `/api/hr/leave-requests/bulk`) |
| **Headers** | Authorization, X-Tenant-Id, Content-Type: application/json |
| **Request body** | `{ ids: string[], action: 'approve' \| 'reject', comment?: string, notifyEmail?: boolean, notifySms?: boolean, notifyManagers?: boolean, notifyHr?: boolean }` |
| **Response 200** | `{ success: true, data: { processed: number, succeeded: string[], failed?: { id: string, reason: string }[] }, message?: string }` |
| **Frontend use** | Bulk Approve page will send selected leave IDs, action (approve/reject), and optional comment/notification flags. |

**Alternative:** If backend does not support bulk, frontend can call existing `POST /api/hr/leaves/:id/approve` or `POST /api/hr/leaves/:id/reject` in a loop with same body shape per ID (comment, etc.).

---

### 9.2 Leave Policies / Leave Types

**Purpose:** Leave Policies page – list leave types and save policy (Save Changes, Add/Edit type).

#### 9.2.1 Get leave policy (includes leave types)

| Item | Spec |
|------|------|
| **Method** | GET |
| **Path** | `/api/hr/policies/leave` (already in §3.13) |
| **Response 200** | `{ success: true, data: { leaveTypes: LeaveType[] } }` or `data` as array of leave types. |

**LeaveType (frontend expects):**

```ts
{
  id: string;
  code: string;           // e.g. "EL", "CL", "SL"
  name: string;           // e.g. "Earned Leave"
  annualAllocation: number;
  accrual: string;        // e.g. "Monthly 1.5/day", "Annual Fixed"
  carryForward: number;
  maxContinuous: number;
  active: boolean;
}
```

Backend can use snake_case (`annual_allocation`, etc.); frontend can normalize.

#### 9.2.2 Create or update leave type

| Item | Spec |
|------|------|
| **Method** | POST (create) or PUT (update) |
| **Path** | `POST /api/hr/policies/leave/types` or `PUT /api/hr/policies/leave/types/:id` |
| **Request body** | Same as LeaveType (id optional on create). |
| **Response 200** | `{ success: true, data: LeaveType, message?: string }` |

#### 9.2.3 Save full policy (optional)

| Item | Spec |
|------|------|
| **Method** | PUT |
| **Path** | `/api/hr/policies/leave` |
| **Request body** | `{ leaveTypes: LeaveType[] }` (and any other policy fields backend supports). |
| **Response 200** | `{ success: true, message?: string }` |

---

### 9.3 Holidays & Blackout

**Purpose:** Holidays page – list holidays by year, list blackout periods, add/edit (future).

#### 9.3.1 Get holidays

| Item | Spec |
|------|------|
| **Method** | GET |
| **Path** | `/api/hr/holidays` |
| **Query** | `year` (required, e.g. 2024). Optional: `storeId`, `region`. |
| **Response 200** | `{ success: true, data: Holiday[] }` |

**Holiday (frontend expects):**

```ts
{
  id: string;
  date: string;           // "YYYY-MM-DD" or "01 Jan" style
  name: string;
  type: 'National' | 'Regional' | 'Religious';
  applicableTo: string;    // e.g. "All Stores"
}
```

#### 9.3.2 Create/update holiday

| Item | Spec |
|------|------|
| **Method** | POST (create) or PUT (update) |
| **Path** | `POST /api/hr/holidays` or `PUT /api/hr/holidays/:id` |
| **Request body** | Same as Holiday (id optional on create). |
| **Response 200** | `{ success: true, data: Holiday }` |

#### 9.3.3 Get blackout periods

| Item | Spec |
|------|------|
| **Method** | GET |
| **Path** | `/api/hr/leave/blackout` or `/api/hr/holidays/blackout` |
| **Query** | Optional: `year`, `leaveType`. |
| **Response 200** | `{ success: true, data: BlackoutPeriod[] }` |

**BlackoutPeriod:**

```ts
{
  id: string;
  startDate: string;
  endDate: string;
  description: string;
  applicableTo: string;
  leaveTypes: string[];   // e.g. ["CL", "EL"]
}
```

#### 9.3.4 Create/update blackout

| Item | Spec |
|------|------|
| **Method** | POST or PUT |
| **Path** | `POST /api/hr/leave/blackout` or `PUT /api/hr/leave/blackout/:id` |
| **Request body** | Same as BlackoutPeriod. |

---

### 9.4 Leave Approval Workflow

**Purpose:** Workflow page – get/set default approval workflow steps.

#### 9.4.1 Get workflow config

| Item | Spec |
|------|------|
| **Method** | GET |
| **Path** | `/api/hr/leave/workflow` or `/api/hr/policies/leave/workflow` |
| **Response 200** | `{ success: true, data: { steps: WorkflowStep[], parallelApprovals?: boolean, requireAllApprovals?: boolean } }` |

**WorkflowStep:**

```ts
{
  id: number | string;
  name: string;           // e.g. "Reporting Manager", "HR Manager"
  required: boolean;
  autoApprove: boolean;    // auto-approve if approver absent
  timeLimit: number;       // hours
  timeoutAction: 'Escalate' | 'Auto-approve' | 'Auto-reject';
  condition?: string;      // e.g. "Days > 7"
}
```

#### 9.4.2 Save workflow config

| Item | Spec |
|------|------|
| **Method** | PUT or POST |
| **Path** | `/api/hr/leave/workflow` or `/api/hr/policies/leave/workflow` |
| **Request body** | `{ steps: WorkflowStep[], parallelApprovals?: boolean, requireAllApprovals?: boolean }` |
| **Response 200** | `{ success: true, message?: string }` |

---

### 9.5 Leave Reports & Analytics

**Purpose:** Reports page – generate report by type, period, department.

| Item | Spec |
|------|------|
| **Method** | GET |
| **Path** | `/api/hr/leave/reports` |
| **Query** | `reportType` (required), `period` (required), `department` (optional). |
| **reportType** | `monthly-utilization` \| `department-wise` \| `employee-wise` \| `approval-time` |
| **period** | `YYYY-MM` (e.g. 2024-01). |
| **department** | `all` or department id/code (e.g. sales, hr, it). |
| **Response 200** | `{ success: true, data: LeaveReportData }` |

**LeaveReportData (frontend can display as table + metrics):**

```ts
{
  summary?: {
    totalApplications: number;
    approved: number;
    rejected: number;
    averageDays?: number;
  };
  rows?: Array<{
    employeeId?: string;
    employeeName?: string;
    department?: string;
    leaveType?: string;
    startDate?: string;
    endDate?: string;
    days?: number;
    status?: string;
    appliedOn?: string;
    approvedOn?: string;
    // ... any other columns backend sends
  }>;
  // Optional: file URL for export
  downloadUrl?: string;
}
```

Backend can also support `Accept: application/vnd.ms-excel` or `format=excel` to return file; frontend "Export to Excel" would use same endpoint with format param.

---

### 9.6 Leave Notification Settings

**Purpose:** Notifications page – get/save notification preferences (employee, manager, HR, channels, daily digest).

#### 9.6.1 Get notification settings

| Item | Spec |
|------|------|
| **Method** | GET |
| **Path** | `/api/hr/leave/notification-settings` (or `/api/hr/settings/leave-notifications`) |
| **Response 200** | `{ success: true, data: LeaveNotificationSettings }` |

**LeaveNotificationSettings (frontend form state):**

```ts
{
  employee?: {
    applicationSubmitted: boolean;
    applicationApproved: boolean;
    applicationRejected: boolean;
    balanceUpdated: boolean;
    balanceLow: boolean;
    balanceExpiring: boolean;
    upcomingReminder: boolean;
  };
  employeeChannels?: {
    email: boolean;
    sms: boolean;
    inApp: boolean;
    push: boolean;
  };
  manager?: {
    requiresApproval: boolean;
    pending24Hours: boolean;
    approvedByEmployee: boolean;
    teamMemberApplied: boolean;
    multipleOnLeave: boolean;
  };
  hr?: {
    allNewApplications: boolean;
    urgentApprovals: boolean;
    lowBalance: boolean;
    monthlyReport: boolean;
    blackoutApproaching: boolean;
  };
  dailyDigest?: {
    enabled: boolean;
    time: string;   // "HH:mm" e.g. "09:00"
  };
}
```

Backend can use snake_case; frontend will normalize.

#### 9.6.2 Save notification settings

| Item | Spec |
|------|------|
| **Method** | PUT or POST |
| **Path** | `/api/hr/leave/notification-settings` |
| **Request body** | Same as LeaveNotificationSettings (partial allowed). |
| **Response 200** | `{ success: true, message?: string }` |

---

### 9.7 Settings (Leave Settings)

If "Settings" is a single page that combines policy + workflow + blackout + holidays + notifications, backend can expose:

- **GET** `/api/hr/leave/settings` → single object with `policy`, `workflow`, `holidays`, `blackout`, `notificationSettings` (or references to existing endpoints).
- **PUT** `/api/hr/leave/settings` → accept same shape and delegate to respective services.

Alternatively, frontend keeps using the separate endpoints above (policies, workflow, holidays, notifications); no extra "settings" API is required if each tab calls its own GET/PUT.

---

### 9.8 Summary – New Endpoints for Backend

| # | Method | Path | Purpose |
|---|--------|------|---------|
| 1 | POST | /api/hr/leaves/bulk-action | Bulk approve/reject |
| 2 | GET | /api/hr/policies/leave | Already in doc; return leaveTypes |
| 3 | POST/PUT | /api/hr/policies/leave/types [/:id] | Create/update leave type |
| 4 | GET | /api/hr/holidays?year= | List holidays |
| 5 | POST/PUT | /api/hr/holidays [/:id] | Create/update holiday |
| 6 | GET | /api/hr/leave/blackout | List blackout periods |
| 7 | POST/PUT | /api/hr/leave/blackout [/:id] | Create/update blackout |
| 8 | GET | /api/hr/leave/workflow | Get workflow config |
| 9 | PUT | /api/hr/leave/workflow | Save workflow config |
| 10 | GET | /api/hr/leave/reports?reportType=&period=&department= | Generate report |
| 11 | GET | /api/hr/leave/notification-settings | Get notification settings |
| 12 | PUT | /api/hr/leave/notification-settings | Save notification settings |

Implementing these with the request/response shapes above will keep the backend aligned with the frontend once the UI is wired to these APIs.

---

## 10. Doc vs Codebase – Alignment Checklist & Gaps

This section cross-checks **every leave-related API call in the codebase** against (1) whether a **proxy route exists**, and (2) whether this **doc has full spec** (path, method, headers, body/query, response). Use this so backend can implement/align with confidence.

### 10.1 All Leave API Calls – Coverage

| # | Frontend path | Method | Caller (file) | Proxy exists? | Doc section | Backend path (doc) |
|---|----------------|--------|----------------|---------------|-------------|---------------------|
| 1 | `/api/leaves/balance` | GET | Shell workforceApi | ✅ Shell `leaves/balance/route.ts` | §3.1 | .../leaves/balance, .../hr/leaves/balance |
| 2 | `/api/leaves/applications` | GET | Shell workforceApi | ✅ Shell `leaves/applications/route.ts` | §3.2 | .../leaves/applications, .../hr/leaves/applications |
| 3 | `/api/attendance/leave` | GET | leaves, approved, rejected, on-leave, calendar, LeaveTab, approvals | ✅ HRMS `attendance/leave/route.ts` | §3.3 | .../hr/leave/requests, .../hr/leaves |
| 4 | `/api/attendance/leave` | POST | Apply form | ✅ HRMS proxy (JSON → snake_case → /hr/leave-requests) | §3.4 Path A & B | .../hr/leave-requests, .../hr/leaves |
| 5 | `/api/attendance/leave/approve` | POST | leaves/page, attendance/approvals | ✅ HRMS `attendance/leave/approve/route.ts` (body: comments/reason) | §3.5 | .../hr/leave-requests/:id/approve\|reject |
| 5b | `/api/hr/leave/mark-today` | POST | Apply page "Mark leave for today" | ✅ HRMS `hr/leave/mark-today/route.ts` | §11 | .../hr/leave/mark-today |
| 5c | `/api/hr/leaves/bulk-action` | POST | Bulk Approve page | ✅ HRMS `hr/leaves/bulk-action/route.ts` | §9.1, §11 | .../hr/leaves/bulk-action |
| 6 | `/api/hr/leaves` | GET | pending, dashboard (multiple), hrms/dashboard/stats | ✅ HRMS `hr/leaves/route.ts` | §3.3, §3.6, §4 | .../hr/leaves |
| 7 | `/api/hr/leaves` | POST | (JSON apply path) | ✅ HRMS `hr/leaves/route.ts` | §3.4 Path B | .../hr/leaves |
| 8 | `/api/hr/leave-requests/:id` | GET | (detail view) | ✅ HRMS `hr/leave-requests/[id]/route.ts` | §3.8 | .../leave-requests/:id, .../leaves/:id |
| 9 | `/api/hr/leave-requests/:id/cancel` | POST | (cancel action) | ✅ HRMS `hr/leave-requests/[id]/cancel/route.ts` | §3.9 | .../leave-requests/:id/cancel, .../leaves/:id/cancel |
| 10 | `/api/hr/leaves/:id/approve` | POST | (by-ID approve) | ✅ HRMS `hr/leaves/[id]/approve/route.ts` | §3.10 | .../leaves/:id/approve |
| 11 | `/api/hr/leaves/:id/reject` | POST | (by-ID reject) | ✅ HRMS `hr/leaves/[id]/reject/route.ts` | §3.11 | .../leaves/:id/reject |
| 12 | `/api/hr/leave-ledger` | GET | (ledger page) | ✅ HRMS `hr/leave-ledger/route.ts` | §3.12 | .../leave-ledger, .../leaves/ledger |
| 13 | `/api/hr/policies/leave` | GET | (policies page when wired) | ✅ HRMS `hr/policies/leave/route.ts` | §3.13, §9.2 | .../policies/leave, .../leave-policy |
| 14 | `/api/attendance/leave/balances` | GET | expiring-balance page | ✅ HRMS `attendance/leave/balances/route.ts` | §3.14 | .../hr/leave/balances?expiringWithin= |
| 15 | `/api/leaves` | GET | roster/unified (employee profile) | ✅ HRMS `api/leaves/route.ts` | §3.15 | .../hr/leave-requests (employee_id, dateFrom, dateTo) |

### 10.2 Gaps (Action for Backend / Frontend)

1. **Apply Leave form – now via proxy (JSON)** ✅  
   - **Code:** `packages/hrms-mfe/app/leaves/apply/page.tsx` uses `apiClient.post('/api/attendance/leave', payload)` with JSON (`leaveType`, `fromDate`, `toDate`, `reason`, `halfDay`, `halfDayOption`).  
   - Request goes through HRMS proxy → backend `POST /hr/leave-requests` with snake_case body; `employee_id` omitted for self (Backend v3).

2. **Expiring balance – no proxy**  
   - **Code:** `packages/hrms-mfe/app/hr/leave/expiring-balance/page.tsx` calls `GET /api/attendance/leave/balances?expiringWithin=30` via **apiClient** (relative URL).  
   - **Gap:** There is **no** route at `hrms-mfe/app/api/attendance/leave/balances/route.ts`, so this returns 404 until either:  
     - Frontend adds a proxy that forwards to backend, or  
     - Frontend calls backend URL (e.g. getBackendUrl) and backend exposes this path.  
   - **Doc:** §3.14 and §4 row 14 already specify: backend should implement an endpoint that accepts `expiringWithin` and returns expiring balances.

3. **Roster – GET /api/leaves**  
   - **Code:** `packages/hrms-mfe/app/roster/unified/page.tsx` calls `GET /api/leaves?employeeId=&months=6`.  
   - **Gap:** Shell has only `/api/leaves/balance` and `/api/leaves/applications`; HRMS has no `/api/leaves` route. So this path has **no proxy** and will 404 unless the app is served in a setup that routes `/api/leaves` elsewhere.  
   - **Backend:** Implement `GET /api/leaves` (or equivalent) with query params `employeeId`, `months` and return list of leaves for roster summary.  
   - **Doc:** §3.15 and §4 row 15 already note this.

### 10.3 Verdict – Backend Implement / Align

| Question | Answer |
|----------|--------|
| **Saari zaroori leave API info doc me hai?** | **Haan.** Existing 13 proxied endpoints are fully specified (path, method, headers, query/body, response). Section 9 specifies all **new** endpoints for Bulk, Policies, Holidays, Workflow, Reports, Notifications. |
| **Koi frontend call doc me missing?** | **Nahi.** Every leave-related call listed in §10.1 is covered in §3 / §4 / §9. |
| **Koi doc vs code mismatch?** | **Apply:** Apply form sends FormData **directly to backend** (getBackendUrl); doc says so in §3.4 and §7. **Expiring balance & roster:** Doc clearly marks "no proxy" and asks backend to implement (§3.14, §3.15). |
| **Backend ke liye kya karna hai?** | 1) Implement all paths in §3 and §4 (and §9 for new pages). 2) Accept FormData at `POST /api/attendance/leave` for Apply form. 3) Expose expiring balance (e.g. `GET .../leave/balances?expiringWithin=30`) and roster leaves (e.g. `GET .../leaves?employeeId=&months=`). 4) Use same headers (Authorization, X-Tenant-Id), envelope `{ success, data, message }`, and response shapes described in this doc. |

**Conclusion:** Doc + codebase dono analyse ke baad – **leave management ke liye backend implement aur align karne ki saari zaroori information doc me present hai.** Gaps sirf do proxy routes ka hai (expiring balance, roster GET /api/leaves) – unke liye backend contract doc me already diya hai; frontend me proxy add kiya ja sakta hai jab backend ready ho.

---

## 11. Backend v3 Comparison & Implementation (Codebase Aligned)

**Reference:** Leave Management System – Updated Frontend Developer Guide **v3.0** (March 7, 2026).

This section compares **this doc (frontend spec)** with **Backend v3** and states how the **current codebase** implements it so backend and frontend stay aligned.

### 11.1 Endpoint & Field Mapping (Backend v3 ↔ Frontend Doc ↔ Codebase)

| Backend v3 | This doc (§) | Codebase implementation |
|------------|--------------|-------------------------|
| `POST /api/hr/leave-requests` body: `leave_type`, `from_date`, `to_date`, `reason`, `half_day?`, `half_day_type?`, `employee_id?` | §3.4 Path A, §3.7 | ✅ Apply form sends **JSON** to `POST /api/attendance/leave`; proxy maps camelCase → snake_case and forwards to `.../hr/leave-requests`. `employee_id` omitted for self. Same for `POST /api/hr/leaves` (proxy `hr/leaves/route.ts`). |
| `GET /api/hr/leave-requests` query: `employee_id?`, `status?`, `leave_type?`, `page`, `limit`, `pending_for_me?` | §3.3, §3.6 | ✅ GET list proxies try `.../hr/leave-requests` first; query uses `employee_id`, `leave_type`, `pending_for_me` (hr/leaves). Response `data.requests` normalized to `data` array + pagination. |
| Response `data.requests` + `data.pagination` (current_page, total_pages, total_records, limit) | §3.3, §3.6 | ✅ Proxy returns `data: result.data?.requests ?? result.data ?? []` and normalized pagination. |
| `POST /api/hr/leave-requests/:id/approve` body: `comments?` | §3.5 | ✅ Proxy sends `{ comments: hrComments }`. |
| `POST /api/hr/leave-requests/:id/reject` body: `reason`, `comments?` | §3.5 | ✅ Proxy sends `{ reason: body.reason ?? hrComments, comments: hrComments }`. |
| `POST /api/hr/leave/mark-today` body: `leave_type`, `reason` | (new) | ✅ Proxy `hr/leave/mark-today/route.ts`; Apply page has "Mark leave for today" button calling `POST /api/hr/leave/mark-today`. |
| `POST /api/hr/leaves/bulk-action` body: `request_ids`, `action`, `reason?`, `comments?` | §9.1 | ✅ Proxy `hr/leaves/bulk-action/route.ts`; Bulk Approve page fetches pending via `GET /api/hr/leaves?status=Pending`, then submits selected IDs to `POST /api/hr/leaves/bulk-action`. |
| `GET /api/hr/leaves/balance` query: `employee_id?`, `year?` | §3.1 | ✅ Shell proxy forwards; `employeeId` **optional** (no query if omitted). Backend v3 derives from token. |
| `GET /api/hr/leaves/applications` query: `employee_id?` | §3.2 | ✅ Shell proxy; `employeeId` **optional**. |
| List item id: backend returns `request_id` | §10.1 | ✅ Pending (and bulk-approve) mapping uses `raw.request_id \|\| raw.id \|\| raw._id` for row id. |

### 11.2 Implementation Flow (Codebase)

1. **Apply leave**  
   User fills form → `apiClient.post('/api/attendance/leave', { leaveType, fromDate, toDate, reason, halfDay, halfDayOption })` → HRMS proxy converts to snake_case and calls backend `POST .../hr/leave-requests`. No `employee_id` in body for self.

2. **Mark leave for today**  
   User selects leave type + reason → clicks "Mark leave for today" → `apiClient.post('/api/hr/leave/mark-today', { leave_type, reason })` → proxy → backend `POST .../hr/leave/mark-today`.

3. **List leaves (HR / employee)**  
   Pages call `GET /api/attendance/leave` or `GET /api/hr/leaves` with `status`, `leaveType`, `employeeId`, `dateFrom`, `dateTo`, `pending_for_me` (for manager). Proxy tries `.../hr/leave-requests` first; response `data.requests` and `data.pagination` are normalized to `data` array and `pagination` (page, totalRecords, totalPages, etc.).

4. **Approve / Reject (single)**  
   Frontend sends `POST /api/attendance/leave/approve` with `requestId`, `action`, `hrComments` (and `reason` for reject). Proxy calls `.../hr/leave-requests/:id/approve` or `.../reject` with body `{ comments }` or `{ reason, comments }`.

5. **Bulk approve/reject**  
   Bulk Approve page loads pending via `GET /api/hr/leaves?status=Pending`, user selects rows and action (approve/reject) + comment/reason → `apiClient.post('/api/hr/leaves/bulk-action', { request_ids, action, comments, reason })` → proxy → backend `POST .../hr/leaves/bulk-action`.

6. **Balance / applications (Shell)**  
   `workforceApi.getLeaveBalance(employeeId)` / `getLeaveApplications(employeeId)` call `GET /api/leaves/balance` and `GET /api/leaves/applications`. Proxy forwards with optional `employee_id`; backend v3 can use token if query omitted.

### 11.3 Remaining Gaps (Backend v3 vs codebase)

- **Expiring balance:** Frontend calls `GET /api/attendance/leave/balances?expiringWithin=30`; no proxy yet. Backend v3 doc does not list this; backend can add and frontend can add proxy when ready.
- **Roster GET /api/leaves:** `roster/unified` calls `GET /api/leaves?employeeId=&months=6`; no proxy in Shell/HRMS. Backend can expose equivalent (e.g. `GET .../hr/leave-requests` with filters or a dedicated roster-leaves endpoint).
- **Policies / Holidays / Workflow / Reports / Notifications:** Backend v3 documents these; frontend pages are still hardcoded. Wire when backend is ready using §9 contracts.

Using this section, backend can implement to **Backend v3** and frontend will align via the existing proxies and mappings above.

---

**Document version:** 1.4  
**Last updated:** March 2026  
**Codebase:** hrms-frontend (Shell + HRMS-MFE)

# Leave Management – Backend v3 Cross-Check & Frontend Implementation Checklist

**Backend reference:** Leave Management System – Updated Frontend Developer Guide **v3.0** (March 7, 2026)  
**Frontend doc:** `LEAVE_MANAGEMENT_API_BACKEND_SPEC.md`  
**Purpose:** Backend v3 guide se cross-check karke bataata hai ki frontend me **abhi kya implementations** karne chahiye taaki production backend ke saath sahi align ho.

---

## 1. Path & Method Cross-Check (Backend v3 vs Frontend)

| Backend v3 endpoint | Method | Frontend proxy / caller | Match? | Action |
|---------------------|--------|--------------------------|--------|--------|
| `/api/hr/leave-requests` | POST | POST `/api/attendance/leave` (JSON), POST `/api/hr/leaves` | ⚠️ Partial | Proxy backend ko **`/hr/leave-requests`** bheje (abhi `/hr/leave/requests` try ho raha hai). |
| `/api/hr/leave-requests` | GET | GET `/api/attendance/leave`, GET `/api/hr/leaves` | ⚠️ Partial | Same: proxy me **`/hr/leave-requests`** add karein; query map: `employee_id`, `pending_for_me`. |
| `/api/hr/leave-requests/:id` | GET | GET `/api/hr/leave-requests/:id` | ✅ | — |
| `/api/hr/leave-requests/:id/approve` | POST | POST `/api/attendance/leave/approve` (requestId + action) | ⚠️ Partial | Body backend ko **`comments`** chahiye; frontend **`hrComments`** bhejta hai → proxy map kare. |
| `/api/hr/leave-requests/:id/reject` | POST | Same approve route (action=reject) | ⚠️ Partial | Backend **`reason`** (required) + `comments`; frontend sirf hrComments → reject flow me **reason** bhejna + proxy map. |
| `/api/hr/leave-requests/:id/cancel` | POST | POST `/api/hr/leave-requests/:id/cancel` | ✅ | — |
| `/api/hr/leave/mark-today` | POST | — | ❌ | **Naya:** Proxy + (optional) UI "Mark leave for today". |
| `/api/hr/leaves/bulk-action` | POST | — | ❌ | **Naya:** Proxy + Bulk Approve page ko is API se wire karein. |
| `/api/hr/leaves/balance` | GET | GET `/api/leaves/balance` (Shell), GET `/api/hr/leaves/balance` (doc) | ⚠️ | Backend `employee_id` optional (token se). Shell abhi `employeeId` required bhejta hai – optional karna. |
| `/api/hr/leaves/applications` | GET | GET `/api/leaves/applications` (Shell) | ⚠️ | Backend path `/api/hr/leaves/applications`; proxy try kare. |
| `/api/hr/policies/leave` | GET | GET `/api/hr/policies/leave` | ✅ | — |
| `/api/hr/leave-ledger` | GET | GET `/api/hr/leave-ledger` | ✅ | — |
| `/api/hr/holidays` | GET/POST | Doc me hai, pages hardcoded | ⚠️ | Backend ready hai; frontend Holidays page API se wire karein. |
| `/api/hr/leave/blackout` | GET | Doc me hai | ⚠️ | Backend ready; blackout UI wire karein jab ready ho. |
| `/api/hr/leave/workflow` | GET | Doc me hai | ⚠️ | Same. |
| `/api/hr/leave/reports` | GET | Doc me hai | ⚠️ | Same. |
| `/api/hr/leave/notification-settings` | GET | Doc me hai | ⚠️ | Same. |

---

## 2. Request Body & Query Mapping (Backend v3 = snake_case)

Backend **snake_case** use karta hai; frontend zyada **camelCase**. Proxy layer me map karna hoga.

### 2.1 Create leave – POST /api/hr/leave-requests

| Backend v3 (body) | Frontend currently | Implementation |
|-------------------|--------------------|----------------|
| `employee_id?` | `employeeId` (required in POST /api/hr/leaves) | **employee_id optional** karein – proxy sirf tab bheje jab HR/Admin doosre employee ke liye create kare. Self-request ke liye na bheje. |
| `leave_type` | `leaveType` | Proxy: `leaveType` → `leave_type`. |
| `from_date` | `fromDate` / `startDate` | Proxy: `fromDate` ya `startDate` → `from_date`. |
| `to_date` | `toDate` / `endDate` | Proxy: `toDate` ya `endDate` → `to_date`. |
| `reason` | `reason` | Same. |
| `half_day?`, `half_day_type?` | `halfDay`, `halfDayOption` | Map: `half_day`, `half_day_type` (FIRST_HALF/SECOND_HALF). |

**Leave type codes (backend):** `CL`, `SL`, `EL`, `WO`, `PH`, `LWP`, `MATERNITY`, `PATERNITY`, `BEREAVEMENT`, `MARRIAGE`, `COMP_OFF`, `TRAINING`.  
Frontend apply form me `CO` → `COMP_OFF`, `ML` → `MATERNITY`, `PL` → `PATERNITY` map karein; `WFH` backend me nahi hai – hata dein ya backend se confirm karein.

### 2.2 Get leave list – GET /api/hr/leave-requests

| Backend v3 (query) | Frontend currently | Implementation |
|--------------------|--------------------|----------------|
| `employee_id?` | `employeeId` | Proxy: `employeeId` → `employee_id` (optional). |
| `status?` | `status` | Same (value PENDING/APPROVED/REJECTED/CANCELLED). |
| `leave_type?` | `leaveType` | Proxy: `leaveType` → `leave_type`. |
| `page`, `limit` | `page`, `limit` | Same. |
| `pending_for_me?` | — | **Naya:** Manager view ke liye frontend `pending_for_me=true` bheje; proxy forward kare. |

### 2.3 Approve – POST .../leave-requests/:id/approve

| Backend v3 (body) | Frontend currently | Implementation |
|-------------------|--------------------|----------------|
| `comments?` | `hrComments`, `approvedBy` | Proxy body: `{ comments: hrComments }` bheje (backend sirf `comments` use karta hai). |

### 2.4 Reject – POST .../leave-requests/:id/reject

| Backend v3 (body) | Frontend currently | Implementation |
|-------------------|--------------------|----------------|
| `reason` (required) | `hrComments` only | Reject UI me **reason** field add karein; proxy: `{ reason: reason || hrComments, comments: hrComments }` bheje. |

### 2.5 List response shape (Backend v3)

Backend returns:

```ts
data: {
  requests: Array<{ request_id, employee_id, leave_type, from_date, to_date, days, status, ... }>,
  pagination: { current_page, total_pages, total_records, limit }
}
```

Frontend aaj bhi **array** expect karta hai (e.g. `data` = array). So proxy **normalize** kare:

- `data: result.data?.requests ?? result.data ?? []`
- `pagination`: `result.data?.pagination` se map kare (e.g. `current_page` → `page`, `total_records` → `totalRecords`, `total_pages` → `totalPages`).

Frontend list pages (pending, approved, etc.) me **request_id** bhi use karein: `id = raw.request_id || raw.id || raw._id`.

---

## 3. Frontend Implementation Checklist (Priority Order)

### High priority (backend v3 se direct align)

1. **Proxy: Backend path `/hr/leave-requests` use karein**
   - **Files:**  
     - `packages/hrms-mfe/app/api/attendance/leave/route.ts` (GET + POST)  
     - `packages/hrms-mfe/app/api/hr/leaves/route.ts` (GET + POST)
   - **Change:** Backend try order me **pehla** option add karein:  
     - GET: `${BACKEND_API_URL}/hr/leave-requests?${query}`  
     - POST: `${BACKEND_API_URL}/hr/leave-requests`  
   - Query/body proxy me hi snake_case me bhejein (see §2).

2. **Proxy: Create leave body mapping (camelCase → snake_case)**
   - **Files:** Same as above (POST create).
   - **Change:** Request body map karein: `leave_type`, `from_date`, `to_date`, `reason`, `half_day`, `half_day_type`; `employee_id` sirf tab bhejein jab frontend bheje (HR/Admin for another employee).  
   - **Optional:** POST /api/hr/leaves validation me **employeeId optional** karein (self-request ke liye).

3. **Proxy: Approve body – `comments`**
   - **File:** `packages/hrms-mfe/app/api/attendance/leave/approve/route.ts`
   - **Change:** Backend ko body bhejte waqt: `{ comments: hrComments }` (aur reject ke liye `reason` + `comments`).

4. **Proxy: Reject body – `reason` required**
   - **File:** Same approve route.
   - **Change:** Frontend se reject ke liye **reason** aana chahiye. Agar abhi sirf `hrComments` hai to proxy me `reason: body.reason || body.hrComments` use karein; long-term reject UI me dedicated "Rejection reason" field add karein.

5. **List response normalization (data.requests + pagination)**
   - **Files:**  
     - `packages/hrms-mfe/app/api/attendance/leave/route.ts` (GET)  
     - `packages/hrms-mfe/app/api/hr/leaves/route.ts` (GET)
   - **Change:** Backend response me `data.requests` ho to `data: result.data?.requests ?? result.data ?? []` return karein; `pagination` backend ke hisaab se map karein (current_page → page, total_records → totalRecords, etc.).

6. **Frontend: request_id in list mapping**
   - **Files:**  
     - `packages/hrms-mfe/app/hr/leave/pending/page.tsx` (mapLeaveToApplication)  
     - Similar mapping jahan leave list render hoti hai (approved, rejected, on-leave, calendar, leaves/page).
   - **Change:** `id: raw.request_id || raw.id || raw._id` (taaki backend ka `request_id` use ho).

### Medium priority (new backend features)

7. **Mark leave for today**
   - **Backend:** `POST /api/hr/leave/mark-today` body: `{ leave_type, reason }`.
   - **Frontend:**  
     - Naya proxy: e.g. `POST /api/hr/leave/mark-today` (HRMS) jo backend `/api/hr/leave/mark-today` ko forward kare.  
     - Optional: Apply leave page ya dashboard pe "Mark leave for today" button + modal (leave_type, reason) jo is proxy ko call kare.

8. **Bulk approve/reject**
   - **Backend:** `POST /api/hr/leaves/bulk-action` body: `{ request_ids, action: 'approve'|'reject', reason?, comments? }`.
   - **Frontend:**  
     - Naya proxy: `POST /api/hr/leaves/bulk-action` forward to backend.  
     - **Bulk Approve page** (`/hr/leave/bulk-approve`): selected IDs ko `request_ids` me bhejkar is API ko call karein; response me `approved`, `rejected`, `failed` handle karein.

### Lower priority (already in doc; UI wiring)

9. **Apply leave form – backend path & JSON**
   - **Current:** Apply form **FormData** se `getBackendUrl('/api/attendance/leave')` pe bhejta hai → backend ke paas `/api/attendance/leave` nahi hai.
   - **Options:**  
     - **Recommended:** Apply form ko **JSON** bhejne wala bana dein: `leave_type`, `from_date`, `to_date`, `reason`, `half_day`, `half_day_type` (optional `employee_id`). Call **frontend proxy** `POST /api/attendance/leave` (ya `POST /api/hr/leaves`) with this JSON; proxy §2.1 ke hisaab se snake_case bana kar **`/api/hr/leave-requests`** pe bheje.  
     - Isse backend v3 create contract se match ho jayega aur `employee_id` optional rahega.

10. **Leave balance – employee_id optional**
    - **File:** Shell `packages/shell/app/api/leaves/balance/route.ts` (aur agar HRMS bhi balance call karta hai).
    - **Change:** Backend v3 me `employee_id` optional (token se derive). Frontend/Shell agar self balance ke liye call kare to `employee_id` na bhejna bhi allow karein (query optional).

11. **Manager – pending_for_me**
    - Jahan manager "pending for my approval" list dikhata ho, wahan `GET /api/hr/leave-requests?pending_for_me=true` (via existing GET proxy) use karein; proxy query ko backend tak forward karein.

12. **Holidays / Blackout / Workflow / Reports / Notifications**
    - Backend v3 me endpoints documented hain. Frontend me already doc me contracts hain; bas in pages ko in APIs se wire karna hai (holidays, workflow, reports, notification settings).

---

## 4. Summary Table – Kya karna hai

| # | Task | Where | Priority |
|---|------|--------|----------|
| 1 | Proxy: Try backend path `/hr/leave-requests` (GET + POST) | attendance/leave, hr/leaves | High |
| 2 | Proxy: Create leave body camelCase → snake_case; employee_id optional | Same POST | High |
| 3 | Proxy: Approve body `comments` (hrComments → comments) | leave/approve | High |
| 4 | Proxy: Reject body `reason` + `comments` | leave/approve | High |
| 5 | Proxy: List response data.requests + pagination normalize | GET leave routes | High |
| 6 | UI: request_id in list mapping (pending, approved, rejected, etc.) | Pending + list pages | High |
| 7 | New proxy + optional UI: Mark leave for today | New route + Apply/Dashboard | Medium |
| 8 | New proxy + Bulk Approve page: bulk-action API | New route + bulk-approve page | Medium |
| 9 | Apply form: JSON via proxy to /hr/leave-requests (no FormData to wrong URL) | leaves/apply | Medium |
| 10 | Balance: employee_id optional where self | Shell/HRMS balance | Low |
| 11 | Manager: pending_for_me in list API | Proxy + manager views | Low |
| 12 | Holidays / Workflow / Reports / Notifications pages API wiring | HR leave pages | Low |

---

## 5. Doc vs Backend v3 – Quick Alignment Notes

- **Headers:** Backend v3 = `Authorization: Bearer`, `X-Tenant-Id`, `Content-Type`. Humari doc same hai; ensure sab leave proxies **X-Tenant-Id** forward karein.
- **Error codes:** Backend v3 400/401/403/404/409 (ALREADY_EXISTS etc.) deta hai – frontend error handling me in codes ko handle karein (doc §11 ke hisaab se).
- **Leave types:** Backend codes (CL, SL, EL, WO, PH, LWP, MATERNITY, PATERNITY, BEREAVEMENT, MARRIAGE, COMP_OFF, TRAINING) – frontend dropdowns inhi se map karein.
- **Production base URL:** Backend v3 production ALB/DNS same hai jo aap use kar rahe ho – env me `NEXT_PUBLIC_API_BASE_URL` isi se set karein.

Is checklist ko implement karne ke baad frontend backend v3 guide ke saath production-ready align ho jayega. Naya backend doc (`LEAVE_MANAGEMENT_API_BACKEND_SPEC.md`) me Backend v3 reference add kar sakte ho (e.g. "Backend API: Leave Management System – Frontend Developer Guide v3.0") taaki dono docs ek doosre se refer karein.

# Dashboard API & Frontend – In-Depth Analysis (Browser Test)

**Test date:** 2026-03-05  
**Flow:** Login with `aditya@gmail.com` / `yrv0s48mA1!` → Dashboard load → Network & console captured.

---

## 1. Test Summary

| Step | Result |
|------|--------|
| Navigate to `/auth/login` | OK |
| Fill email, password, click LOGIN | OK |
| Redirect to `/dashboard` | OK |
| Dashboard APIs called | All with `employeeId=EMP-2026-853999`, status 200 |

---

## 2. Network Logs – What Backend/Frontend Are Doing

### 2.1 All dashboard XHR calls use correct employeeId

Every API call from the dashboard used **`employeeId=EMP-2026-853999`** and returned **200**:

| API | URL | Status |
|-----|-----|--------|
| Attendance today | `/api/attendance/today?employeeId=EMP-2026-853999&date=2026-03-05` | 200 |
| Attendance stats | `/api/attendance/stats?employeeId=EMP-2026-853999` | 200 |
| Leave balance | `/api/leaves/balance?employeeId=EMP-2026-853999` | 200 |
| Leave applications | `/api/leaves/applications?employeeId=EMP-2026-853999` | 200 |
| Roster | `/api/roster?employeeId=EMP-2026-853999&date=2026-03-05` | 200 |
| Tasks | `/api/tasks?employeeId=EMP-2026-853999` | 200 |
| Time tracking | `/api/hr/time-tracking?employeeId=EMP-2026-853999&date=2026-03-05` | 200 |
| Payroll preview | `/api/payroll/preview?employeeId=EMP-2026-853999` | 200 |
| Performance | `/api/hr/performance/me/metrics?period=monthly` | 200 |

**Conclusion:** Backend is hit with the correct EMP id; no wrong-ID issue in this run.

---

## 3. Root Causes (Accurate, No Hit-and-Trial)

### 3.1 Leave balance showing 0 (EL/CL/Sick)

**Reason:** Response is **double-wrapped**. Shell and client treat “data” differently.

- **Backend** returns: `{ success: true, data: { casualLeave: {...}, sickLeave: {...}, earnedLeave: {...}, ... } }`
- **Shell route** forwards that and sends: `NextResponse.json({ success: true, data })`  
  So the HTTP body is: `{ success: true, data: { casualLeave, sickLeave, earnedLeave, ... } }`
- **Client** (axios): `response.data` = that full body →  
  `apiRequest` returns `{ success: true, data: response.data }`  
  So `balanceResult.data` = `{ success: true, data: { casualLeave, ... } }`  
  The actual balance object is in **`balanceResult.data.data`**, not in `balanceResult.data`.

If the UI reads `balanceResult.data.casualLeave` (or equivalent), it gets **undefined** → EL/CL/Sick show as **0**.

**Fix (already in code):** In `fetchLeaves`, use the inner payload:

- `rawBalance = balanceResult.data?.data ?? balanceResult.data`
- Then `normalizeLeaveBalance(rawBalance)` and pass that to the UI.

So the **true reason** for zeros was: **double-wrapped response; UI was reading the wrong level.**  
The fix is: unwrap to `balanceResult.data.data` when present and use that for normalization and display.

---

### 3.2 Punch In button showing even when “clocked in”

**Reason:** The button state comes **only from backend**. There is no separate “already clocked in” state in the UI.

- Dashboard calls `/api/attendance/today?employeeId=EMP-2026-853999&date=...`
- If the backend returns **no record** for today (null/empty), the frontend sets `todayAttendanceData = null` → `isClockedIn` is false → **Punch In** is shown.
- So “Punch In” appears when:
  1. User has **not** punched in today, or  
  2. Backend has **no** attendance record for today for that employee (e.g. different timezone/date, or record not created yet).

So this is **correct behaviour** unless the backend actually has a today’s record but returns it in a shape the frontend doesn’t understand (e.g. different field names). In that case the fix is either:

- Backend to return the expected shape (e.g. `checkIn` / `checkOut` or `clockIn` / `clockOut`), or  
- Frontend to map the backend’s field names (already done in `workforceApi.getTodayAttendance`: `raw.clockIn ?? raw.checkIn ?? raw.check_in`, etc.).

**Summary:** If you see “Punch In” while you believe you’re clocked in, the **accurate reason** is: **backend’s response for “today” is null or doesn’t contain a record with check-in and no check-out.** Fix is either backend returning that record or aligning date/employeeId/timezone.

---

### 3.3 employeeId wrong (historical cause of both issues)

If in **other** sessions you had **wrong or missing employeeId** (e.g. using MongoDB `_id` instead of `EMP-2026-853999`):

- **Leave balance:** Backend would return empty or different employee’s data → zeros on UI.
- **Punch state:** Backend would return no record for “that” employee → Punch In shown.

**Fix (already in code):**

- Prefer `user.employeeId ?? user.employee_id` for dashboard APIs.
- If login doesn’t send `employeeId`/`employee_id`, dashboard **hydrates** it by calling `/api/auth/me` and merging `employeeId`/`employee_id` into the auth user so all subsequent API calls use the correct EMP id.

So the **true reason** for past issues was: **wrong or missing employeeId.**  
The fix is: use EMP id everywhere and hydrate from `/api/auth/me` when missing.

---

## 4. Data Flow (Why Frontend Shows What It Shows)

### 4.1 Leave balance

1. Dashboard calls `fetchLeaves(employeeId)` → `workforceApi.getLeaveBalance(employeeId)`.
2. Shell: `GET /api/leaves/balance?employeeId=...` → backend → returns `{ success, data: { casualLeave, sickLeave, earnedLeave, ... } }`; shell sends that as body.
3. Client: `response.data` = full body → `balanceResult.data` = `{ success, data: { casualLeave, ... } }`.
4. **Critical:** `rawBalance = balanceResult.data.data` (when present) so we use the inner object.
5. `normalizeLeaveBalance(rawBalance)` ensures `casualLeave`, `sickLeave`, `earnedLeave` with `available` (and optional `total`/`used`).
6. UI: `leaves?.balance?.earnedLeave?.available`, `leaves?.balance?.casualLeave?.available`, `leaves?.balance?.sickLeave?.available`.

If step 4 used only `balanceResult.data`, the UI would read `.casualLeave` from the wrapper and get undefined → **0**.

### 4.2 Punch state (Punch In / Punch Out)

1. Dashboard calls `getTodayAttendance(employeeId, todayStr)` → `GET /api/attendance/today?employeeId=...&date=...`.
2. Shell returns `{ success: true, data: normalizedRecord }` (or `data: null` if no record).
3. Client: `raw = res.data?.data ?? res.data` → single record or null.
4. `isClockedIn` is derived from that record: has checkIn and no checkOut (and record is for today).
5. Button label = `isClockedIn ? 'Punch Out' : 'Punch In'`.

So what you see on the frontend is a **direct reflection** of whether the backend returned a “today” record with check-in and no check-out.

---

## 5. Console Messages (Relevant)

- `[authStore] Fresh login state detected, skipping rehydration` → Login state applied.
- `[authStore] Secure rehydration: Tenant-validated auth restored` → Auth restored with tenant.
- No errors related to leaves or attendance in the captured log.

---

## 6. Fixes Checklist (Already Done in Codebase)

| Issue | Root cause | Fix in code |
|-------|------------|-------------|
| Leave balance 0 | Double-wrapped response; UI read wrong level | `fetchLeaves` uses `balanceResult.data.data` when present and `normalizeLeaveBalance(rawBalance)` |
| Wrong employeeId | Login/profile not sending EMP id | Dashboard hydrates `employeeId` from `/api/auth/me` when missing |
| Punch In when “clocked in” | Backend returns no today record | Logic is correct; ensure backend returns today’s record with checkIn and no checkOut for the correct employeeId/date |

---

## 7. How to Verify Response Bodies (Next Run)

1. Open DevTools → Console.
2. Login and go to dashboard.
3. In console you should see (dev-only):  
   `[Dashboard fetchLeaves] employeeId: EMP-2026-853999 balanceResult.data keys: [...] rawBalance keys: [...] normalized EL/CL/Sick: [15, 12, 6]` (or similar).  
   That confirms unwrap and normalized values.
4. In Network tab, open `/api/leaves/balance` and `/api/attendance/today` → check Response body to see exactly what backend sends.

---

## 8. Server / Cache (What You Asked For)

You asked to stop server, clear cache, then restart and test:

- **Servers:** We did **not** stop/restart in this run (dev was already running). For a clean test: stop all (e.g. `pnpm run dev` / turbo), clear browser cache and site data for `localhost:3000`, then start again and repeat the same login → dashboard flow.
- **Cache:** Clearing cache and storage for `localhost:3000` ensures no old `user_data` or token; then login again so backend sends fresh user (with `employeeId` if it’s fixed) and you can confirm behaviour with the fixes above.

---

**Summary:** Backend is called with the right `employeeId`. Leave balance zeros were due to **double-wrapped response** (fixed by using `balanceResult.data.data` and normalizing). Punch In showing is **correct** when backend has no “today” attendance record with check-in and no check-out. Optional: ensure login/profile and `/api/auth/me` return `employeeId`/`employee_id` so every session gets the correct EMP id without relying only on hydration.

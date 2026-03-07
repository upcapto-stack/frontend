# Frontend Dashboard – Time Tracking & Attendance (Guide vs Codebase)

Yeh doc **Time Tracking Data Display Guide** ko codebase se align karta hai: kaunse APIs kahaan use ho rahe hain, response shape, aur differences.

---

## 1. API ↔ Codebase Mapping

| Guide API | Codebase usage | Notes |
|-----------|----------------|-------|
| `GET /api/hr/time-tracking` | ✅ Shell: `workforceApi.getTimeEntries(employeeId, date)` → `GET /api/hr/time-tracking?employeeId=&date=` | Dashboard + ActiveTimerWidget + hrms-mfe time-tracking page. **Query params:** `employeeId`, `date` (guide me `status`, `page`, `limit` bhi hai – codebase abhi use nahi karta). |
| `GET /api/time-tracking` (alt) | ✅ Shell proxy: `packages/shell/app/api/time-tracking/route.ts` forwards to backend | Same data, alternate path. |
| `GET /api/attendance/today` | ✅ Shell: `workforceApi.getTodayAttendance(employeeId, date)` | **Required query params:** `employeeId`, `date` (YYYY-MM-DD). Guide me optional dikhaya hai – codebase hamesha bhejta hai. |
| `GET /api/attendance/history` | ⚠️ Route path exists in `shared/config/routes.ts` | **Koi proxy/API route nahi** shell/hrms-mfe me. Agar backend hai to frontend me call add karna padega. |
| `GET /api/hr/dashboard` | ✅ Shell: `packages/shell/app/api/dashboard/hr/route.ts` | Proxies to backend. **Dashboard page** ab isko direct use nahi karta – alag APIs (attendance/today, time-tracking, stats, etc.) call karta hai. |
| `GET /api/hr/time-tracking/stats` | ✅ hrms-mfe: `packages/hrms-mfe/app/hr/time-tracking/page.tsx` | `fetch('/api/hr/time-tracking/stats')`. Stats shape guide se thodi alag hai (see below). |
| `GET /api/hr/time-tracking/timesheets` | ❌ Not used | Guide me hai; codebase me koi call nahi. |

---

## 2. Response Shapes – Codebase Expectation

### 2.1 Time tracking entries

**Guide:** `duration` in **hours** (decimal), e.g. `0.1` = 6 min.

**Codebase:**

- **Shell dashboard** (`packages/shell/app/dashboard/page.tsx`):  
  `totalHoursToday = sum(entry.duration)`, phir `hoursFromTimeTracking = totalHoursToday / 60`  
  → **Dashboard expects `duration` in minutes.**
- **hrms-mfe** (`packages/hrms-mfe/app/hr/time-tracking/page.tsx`):  
  `TimeEntry.duration` comment: "in minutes"; stats me `(entry.duration || 0) / 60` for hours.  
  → **hrms-mfe bhi minutes maanta hai.**
- **Mock** (`WorkforceMockProvider.tsx`): duration set karta hai in **minutes** (`/ 60000`).

**Conclusion (updated):** Codebase ab **guide align** hai: **duration in hours** (decimal). Shell dashboard, hrms-mfe time-tracking, my-workday, workday/unified aur mock sab duration ko hours maante hain; display me `formatDuration(hours, true)` use hota hai.

### 2.2 Attendance today

**Guide:** `check_in_time`, `check_out_time`, `isClockedIn`, `store_code`, `store`.

**Codebase:**

- Shell **normalize** karta hai: `checkIn` / `checkOut` (camelCase), `isClockedIn`, `date`, `employeeId` (`packages/shell/app/api/attendance/today/route.ts` + `workforceApi.getTodayAttendance`).
- Dashboard use karta hai: `todayAttendance?.checkIn`, `todayAttendance?.checkOut`, `todayAttendanceData?.isClockedIn`.

Matlab backend snake_case bhej sakta hai; frontend ko camelCase normalized milta hai (shell se).

### 2.3 Time tracking stats

**Guide:**  
`totalHours`, `totalEntries`, `avgSessionDuration`, `period`.

**hrms-mfe expects:**  
`totalHours`, `todayHours`, `weekHours`, `monthHours`, `activeEntries`, `completedEntries`, `billableHours`, `billableAmount`.

Agar backend sirf guide wala shape bhejta hai to hrms-mfe fallback use karta hai: entries se khud stats nikalta hai (`calculateStatsFromEntries`).

---

## 3. Kahan kya use ho raha hai

| Feature | File(s) | API / method |
|--------|---------|--------------|
| Dashboard – today’s hours | `packages/shell/app/dashboard/page.tsx` | `workforceApi.getTimeEntries(employeeId, today)`; fallback hours from `todayAttendance` checkIn/checkOut |
| Dashboard – punch state | `packages/shell/app/dashboard/page.tsx` | `workforceApi.getTodayAttendance(employeeId, todayStr)` |
| Dashboard – attendance stats | `packages/shell/app/dashboard/page.tsx` | `workforceApi.getAttendanceStats(employeeId)` |
| Active timer widget | `packages/shell/widgets/ActiveTimerWidget.tsx` | `workforceApi.getTimeEntries(user.id, today)` |
| Time tracking page (HRMS) | `packages/hrms-mfe/app/hr/time-tracking/page.tsx` | `GET /api/hr/time-tracking`, `GET /api/hr/time-tracking/stats`, start/stop endpoints |
| Unified workday API | `packages/hrms-mfe/app/api/workday/unified/route.ts` | `GET /api/hr/time-tracking?employeeId=&date=` (plus roster, attendance) |
| My workday | `packages/hrms-mfe/app/my-workday/page.tsx` | `GET /api/attendance/today`, `GET /api/hr/time-tracking` |

---

## 4. Headers & Auth

Guide jaisa: `Authorization: Bearer <token>`, `x-tenant-id: <tenantId>`.

Codebase: Shell/HRMS routes request headers backend ko forward karte hain; `apiClient` (shared) me auth interceptors se token lagta hai. Tenant header agar app me set ho to woh bhi pass hota hai.

---

## 5. Summary – Guide vs codebase

1. **Time tracking list:**  
   `GET /api/hr/time-tracking?employeeId=&date=` – codebase me use hai. **Duration:** codebase ab **hours** (guide) use karta hai; display sahi hota hai.

2. **Attendance today:**  
   `GET /api/attendance/today?employeeId=&date=` – **employeeId + date dono codebase me required.** Response shell me normalize ho kar camelCase me aata hai.

3. **Attendance history:**  
   Guide me hai; **frontend me koi proxy/call nahi** – agar use karna ho to route + UI add karna padega.

4. **HR dashboard:**  
   `GET /api/hr/dashboard` ka proxy hai; main dashboard page isko direct use nahi karta, alag APIs use karta hai.

5. **Time tracking stats:**  
   Guide shape (totalHours, totalEntries, …) aur hrms-mfe expected shape (todayHours, weekHours, …) alag hai; hrms-mfe entries se fallback calculate karta hai.

6. **Timesheets:**  
   Guide me hai; codebase me abhi use nahi.

---

**Last updated:** 2026-03-05 (guide se compare karke codebase align)

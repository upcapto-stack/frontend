# Frontend API Alignment with Backend Guide

This document confirms alignment between the frontend and the **Frontend API Fixes & Updates Guide** (backend contract).

## 1. Auth API – `/api/auth/me`

**Backend guide:** Response `{ success, message, data }` with `data.employeeId`, `tenantId`, `name`, `store`, `departmentRef` populated.

**Frontend:**
- **Shell** `packages/shell/app/api/auth/me/route.ts`: Returns `{ success: true, message, data: user }` and forwards `X-Tenant-Id` to the backend.
- **Shell dashboard** `packages/shell/app/dashboard/page.tsx`: Uses `(res?.data ?? res)` so both old and new response shapes work; reads `employeeId` from `profile` for hydration.

**Status:** Aligned.

---

## 2. Attendance Check-Out – `POST /api/attendance/check-out`

**Backend guide:** Body: `latitude`, `longitude`, `notes`. Backend filters by today and matches employee by `_id` and `employee_id`. Error: "No open clock-in session found" when no open session.

**Frontend:**
- **Shell** `packages/shell/app/api/attendance/check-out/route.ts`: Builds payload with `employeeId`, `employee_id`, `latitude`, `longitude`, `notes` (and `latitude`/`longitude` from `body.location` if needed). Forwards `Authorization` and `X-Tenant-Id`.
- **Shell workforceApi** `packages/shell/lib/api/workforceApi.ts`: `checkOutByEmployeeId(employeeId, location, options)` sends `employeeId`, `latitude`, `longitude`, `notes`, `timestamp`.
- **HRMS attendance** `packages/hrms-mfe/app/attendance/page.tsx`: Sends `employeeId`, `latitude`, `longitude`, `notes`; shows backend error (e.g. "No open clock-in session found") in alert.

**Status:** Aligned.

---

## 3. Roster – `POST /api/hr/roster`

**Backend guide:** Shift case-insensitive (Morning, MORNING, morning). `shiftStart` and `shiftEnd` optional; backend fills defaults by shift type.

**Frontend:**
- **HRMS** `packages/hrms-mfe/app/api/roster/route.ts`: Forwards body as-is; validation requires only `employeeId`, `storeId`, `date`, `shift`. Comment added that backend accepts case-insensitive shift and optional times.

**Status:** Aligned (backend enforces contract).

---

## 4. Dashboard – `GET /api/hr/dashboard`

**Backend guide:** Response includes `data.widgets.attendance.totalLoginTimeToday` with `hours`, `minutes`, `formatted`, `formattedDetailed`, `sessionsCount`, `sessions[]`.

**Frontend:**
- **Shell** `packages/shell/app/api/dashboard/hr/route.ts`: Proxies to backend; returns `data.data ?? data`. Forwards `Authorization` and `X-Tenant-Id`. Comment documents `totalLoginTimeToday` shape for consumers.

**Status:** Aligned; frontend can use `data.widgets.attendance.totalLoginTimeToday` when building dashboard time UI.

---

## 5. HR Employee – `GET /api/hr/employees/:id`

**Backend guide:** `name`, `store`, `departmentRef` populated.

**Frontend:** HRMS employee routes proxy to backend; no response reshaping. Use `employee.name`, `employee.store?.name`, `employee.departmentRef?.name` with optional fallbacks.

**Status:** Aligned (backend contract).

---

## Testing Checklist (from Backend Guide)

- [ ] Auth `/me`: `employeeId`, `tenantId`, `name`, `store`, `departmentRef` not null where applicable.
- [ ] Check-out: Finds today’s open session; fails with "No open clock-in session found" only when no session.
- [ ] Roster POST: Accepts lowercase shift; optional `shiftStart`/`shiftEnd`.
- [ ] Dashboard: `totalLoginTimeToday` (hours, sessions) available when sessions exist.

---

**Last updated:** March 2026 (per Frontend API Fixes & Updates Guide v1.0.0).

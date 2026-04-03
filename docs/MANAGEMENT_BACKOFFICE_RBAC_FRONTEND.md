# Management / backoffice — RBAC & attendance labels (frontend)

**Last updated:** 2026-04-03  

## Role vs attendance

- **JWT `role`** (employee, manager, hr, admin, …) controls **which APIs** the shell and HRMS call.
- **`workMode` / `attendancePolicy`** on the employee profile control **how attendance** (geofence, roster, store binding) behaves — do not infer from department name alone.

## Enum labels

Human-readable strings live on `@etelios/shared/utils`:

- `WORK_MODE_LABELS`, `ATTENDANCE_POLICY_LABELS`
- Helpers: `resolveAttendanceDefaultsFromStoreId`, `isNonStoreBoundProfile`, `attendanceClockInUxHint`

## FLEXI_SHIFT note

`FLEXI_SHIFT` is valid in HR/onboarding but **does not** by itself imply a non–store-bound path in attendance logic. For relaxed HQ-style attendance, prefer **`BACKOFFICE` or `ROAMING`** with **`NO_GEOFENCE`** (see attendance service `isNonStoreBound` rules).

## Post-onboarding corrections

HR can update **`workMode`** and **`attendancePolicy`** via **employee edit** (`PUT /api/hr/employees/[id]`) in this app.

## Full onboarding ↔ roster doc

See [ONBOARDING_ROSTER_ATTENDANCE_FRONTEND.md](./ONBOARDING_ROSTER_ATTENDANCE_FRONTEND.md).

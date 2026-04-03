# Onboarding & roster management — frontend

**Last updated:** 2026-04-03  

This repo implements HR **work mode** and **attendance policy** on onboarding step 2, employee create (`POST /api/hr/employees`), employee edit, and HR proxy routes for the dedicated HR paths below.

## API surface (HRMS MFE)

| Purpose | Method | App route | Backend (via `getHrApiUrl()`) |
|--------|--------|-----------|----------------------------------|
| Employee create (includes `workMode`, `attendancePolicy`) | POST | `/api/hr/employees` | `{HR}/employees` |
| Work details (Joi `workDetailsSchema`) | POST | `/api/hr/onboarding/work-details` | `{HR}/onboarding/work-details` |
| Work details alias | POST | `/api/hr/work-details` | `{HR}/work-details` |

Use `postHrOnboardingWorkDetails()` in `@/lib/services/onboarding-api` when you must hit the onboarding path explicitly.

## Enums (shared)

Defined in `@etelios/shared/utils` (`attendance-work-profile.ts`):

- **workMode:** `STORE_BOUND` | `BACKOFFICE` | `ROAMING`
- **attendancePolicy:** `STRICT_GEOFENCE` | `NO_GEOFENCE` | `FLEXI_SHIFT`

**Defaults when store is `backoffice` or `office` (case-insensitive):** `BACKOFFICE` + `NO_GEOFENCE` (see `resolveAttendanceDefaultsFromStoreId`).  
**Otherwise:** `STORE_BOUND` + `STRICT_GEOFENCE`.

**UX copy:** `attendanceClockInUxHint` / `isNonStoreBoundProfile` for employee vs store-bound messaging (admin mark-attendance screen uses this).

## Related

- [MANAGEMENT_BACKOFFICE_RBAC_FRONTEND.md](./MANAGEMENT_BACKOFFICE_RBAC_FRONTEND.md) — labels and RBAC notes.

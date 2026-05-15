# Onboarding, roster, and attendance (frontend)

Domain work is concentrated in **`packages/hrms-mfe`** (roster, attendance, workday, related `src/app/api` segments).

## Machine-backed references

| Artifact | Purpose |
|----------|---------|
| `docs/generated/PART_07_hrms_mfe_routes_api_core.md` | Segment histogram for `src/app/api/*` (e.g. `attendance`, `roster`, `hr`, `payroll`) |
| `docs/generated/PART_07b_hrms_attendance_payroll_api_verbs.md` | HTTP verbs for attendance + payroll route handlers |
| `docs/generated/MANIFEST_hrms_pages.txt` | Discover UI entry routes |

## Flow-level narrative

After code changes, refresh **`docs/generated/FLOW_LEVEL_SYSTEM_BEHAVIOR_CODE_TRUTH.md`** (HRMS attendance section) via a focused audit if you need prose tied to specific components.

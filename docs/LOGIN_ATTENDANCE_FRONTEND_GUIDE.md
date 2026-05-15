# Login, attendance, and shell handoff (frontend)

Cross-cutting concerns: **shell** authentication flows and **HRMS** attendance APIs.

## Where to read in generated docs

| Topic | Generated part |
|-------|----------------|
| Shell login, redirects, native vs HRMS pages | `PART_06_shell_mfe_routes_api_core.md`, `PART_06b_shell_pages_redirect_vs_native.md` |
| HRMS `src/app/api` surface | `PART_07_hrms_mfe_routes_api_core.md` |
| Attendance + payroll route **verbs** | `PART_07b_hrms_attendance_payroll_api_verbs.md` |

## Repo scripts (e2e / seeds)

- `pnpm run e2e:setup` — see root `package.json` and `scripts/e2e-setup-login-and-punch.js`.

This file is a **bridge**; keep deep behavior notes next to the code or in `docs/generated/FLOW_LEVEL_SYSTEM_BEHAVIOR_CODE_TRUTH.md` after re-auditing flows.

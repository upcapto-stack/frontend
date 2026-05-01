# QA: Auth routing & permissions — E2E checklist

Use this to confirm shell auth contract and routing after backend/auth-service changes.

## Preconditions

- Shell runs locally (`packages/shell`, port 3000) or staging URL set via `BASE_URL`.
- Test user credentials available as env vars (do not commit secrets).

## Automated (Playwright)

From `packages/shell`:

```bash
export LOGIN_EMAIL="your-test@example.com"
export LOGIN_PASSWORD="***"
npx playwright test e2e/auth-login-contract-qa.spec.ts --config=playwright.config.run.ts
```

**Full HRMS shell E2E** (excludes legacy `critical-flows.spec.ts` — wrong routes for this app):

```bash
cd packages/shell
npx playwright test -c playwright.config.hrms.ts
```

Expect **4 passed**, **2 skipped** in a typical local run: `punch-in-out-browser.spec.ts` skips without `LOGIN_PASSWORD`; `employee-create-full-onboarding.spec.ts` skips if HRMS redirects to `/auth/login` (MFE session not ready). Override `LOGIN_EMAIL` / `LOGIN_PASSWORD` for tenant-specific flows.

**Confirms**

- `POST /api/auth/login` returns HTTP 200 with non-empty `defaultLandingPath` and `redirectPath`.
- For each `permission_denials` entry whose `code` starts with `route:`, that exact code is **not** present in `permissions`.

**Skip** (CI without secrets): `SKIP_LOGIN_E2E=1` — spec is skipped.

Related: `e2e/login-and-hr-dashboard.spec.ts` — smoke after login to HR dashboard.

## Manual smoke

1. **Login** — After successful login, browser lands on URL consistent with `redirectPath` / role (e.g. tenant admin → `/tenant-admin` or configured default).
2. **Direct URL** — Open a route the user must not access; expect redirect or forbidden UX, not a broken shell.
3. **Sidebar** — Menu breadth matches effective permissions (no full admin nav for a narrow role).
4. **Permission Management** (`/admin/permissions` as super-admin) — `route:*` rows show shell hint; search works.

## API spot-check (optional)

- `POST` shell ` /api/auth/login` with test body — inspect JSON for `defaultLandingPath`, `redirectPath`, `permissions`, `permission_denials`.
- If backend exposes effective permissions elsewhere, compare deny list vs granted routes for the same user.

---

*Last aligned with: PAYROLL / auth handoff themes — login BFF contract and deny filtering.*

# QA — auth, routing, E2E checklist

## Automated checks in this repo

| Command | Purpose |
|---------|---------|
| `pnpm run verify` | Typecheck + lint + production build (see root `package.json`) |
| `pnpm run check:permissions` | Shell permission configuration |
| `pnpm run e2e:setup` | Scripted login / punch setup (see `scripts/e2e-setup-login-and-punch.js`) |

## Documentation cross-links

- **Shell vs HRMS page classification:** `docs/generated/PART_06b_shell_pages_redirect_vs_native.md`
- **Auth entry / API surface:** `PART_06_shell_mfe_routes_api_core.md` (shell), `PART_07_*` (HRMS)
- **Cypress:** root `package.json` `devDependencies` / `cypress` — add project-specific specs under `e2e/` as your suite grows.

Use this checklist as a living QA index; link new Cypress specs here when added.

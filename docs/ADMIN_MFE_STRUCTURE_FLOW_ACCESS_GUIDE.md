# Admin MFE — structure, flow, access (guide)

**Package:** `packages/admin-mfe` — platform / super-admin style UI with stricter middleware gate.

## Machine-backed references (refresh with `pnpm run docs:generated`)

| Artifact | Purpose |
|----------|---------|
| `docs/generated/PART_12_admin_mfe_routes_api_core.md` | Middleware (`userMayAccessAdminMfe`), `app/api` histogram, `lib/services`, pages |
| `docs/generated/MANIFEST_admin_mfe_pages.txt` | Page inventory |
| `docs/generated/MANIFEST_admin_mfe_api_relative_paths.txt` | API tails |

## Practical entry points

- **Gate:** `middleware.ts` + shared permission codes from `@etelios/shared` (see Part 12).
- **Server services:** `lib/services/*.service.ts` consumed from `app/api/**`.

Use Part **12** for exact route counts; extend this guide for operational runbooks.

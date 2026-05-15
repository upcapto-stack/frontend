# Shell MFE — structure, flow, access (guide)

**Package:** `packages/shell` — host app, login, federation wiring, and broad same-origin `/api/*` BFF surface.

## Machine-backed references (refresh with `pnpm run docs:generated`)

| Artifact | Purpose |
|----------|---------|
| `docs/generated/PART_06_shell_mfe_routes_api_core.md` | Layout/page counts, `next.config`, `core/api`, API route overview |
| `docs/generated/PART_06b_shell_pages_redirect_vs_native.md` | Every `app/**/page.tsx` bucketed (HRMS redirect vs cross-origin vs native shell) |
| `docs/generated/MANIFEST_shell_pages.txt` | Full `page.tsx` inventory |
| `docs/generated/MANIFEST_shell_api_relative_paths.txt` | All `app/api/**/route.ts` tails |

## Practical entry points

- **Auth / session:** `middleware.ts`, `app/login`, providers under `app/providers/`.
- **MF navigation:** remote entries and bridge routes — see `next.config.js` and Part **06** for filesystem truth.
- **Queries:** `core/api/*`, `constants/queryDefaults.ts`, `app/providers/QueryProvider.tsx`.

Expand this file with screenshots and onboarding flows when needed; until then **Part 06 / 06b** stay the source of truth for route lists.

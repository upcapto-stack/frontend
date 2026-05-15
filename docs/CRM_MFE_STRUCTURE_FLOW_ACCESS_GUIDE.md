# CRM MFE — structure, flow, access (guide)

**Package:** `packages/crm-mfe` — Next app with mock-heavy same-origin handlers for demos and local dev.

## Machine-backed references (refresh with `pnpm run docs:generated`)

| Artifact | Purpose |
|----------|---------|
| `docs/generated/PART_11_crm_mfe_routes_api_core.md` | Middleware, `app/api` list + histogram, `core/api`, page inventory |
| `docs/generated/MANIFEST_crm_mfe_pages.txt` | All `app/**/page.tsx` paths |
| `docs/generated/MANIFEST_crm_mfe_api_relative_paths.txt` | `app/api/**/route.ts` tails |

## Practical entry points

- **Middleware:** `middleware.ts` — same JWT / shell-login redirect family as other MFes.
- **Handlers:** `app/api/**` — verify each `route.ts` for mock vs proxy (Part 11 summarizes patterns).

Expand with UX walkthroughs as the product stabilizes; **Part 11** tracks filesystem truth.

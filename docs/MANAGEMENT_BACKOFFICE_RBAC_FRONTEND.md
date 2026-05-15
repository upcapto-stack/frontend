# Management / back-office RBAC (frontend)

RBAC spans **`@etelios/shared`** (permission helpers, identity codes) and each app’s **`PermissionProvider`** / route gates.

## Machine-backed references

| Artifact | Notes |
|----------|--------|
| `docs/generated/PART_02_PACKAGE_SHARED_FILE_INVENTORY.md` | Shared library surface consumed for auth/RBAC |
| `docs/generated/PART_06_shell_mfe_routes_api_core.md` | Shell permissions + admin API callouts |
| `docs/generated/PART_12_admin_mfe_routes_api_core.md` | Super-admin / platform identity gate |

## Verification

- `pnpm run check:permissions` — shell permission config check (see root `package.json`).

Extend this document with matrix tables (role × route) once product definitions stabilize.

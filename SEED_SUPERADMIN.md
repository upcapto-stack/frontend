# Seeding a Super-Admin

This repository intentionally disallows creating platform-level `super-admin` accounts from the UI or normal API calls.

To create a super-admin (for initial setup), use the provided seed script or set the environment flag `ALLOW_SEED_SUPERADMIN=true` on the server.

Using the seed script:

1. Ensure `NEXT_PUBLIC_API_BASE_URL` or `API_BASE_URL` is set (for example: `https://localhost:3000`).
2. Optionally set an `AUTH_TOKEN` env var with an admin token if backend requires it.
3. Run:

```bash
node scripts/seed-superadmin.js --email admin@yourdomain.com --password YourPass123 --name "Platform Super Admin"
```

The script will POST to `/api/admin/users` with header `x-seed-creation: true` which is required by the server-side guard to allow creation.

Alternative: set `ALLOW_SEED_SUPERADMIN=true` in the server environment to permit creation without the header (not recommended for production).

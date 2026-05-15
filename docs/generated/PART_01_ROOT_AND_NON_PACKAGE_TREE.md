# Part 01 — Repository root and non-`packages/` trees

## 1. Root-level files (verified `find . -maxdepth 1 -type f`)

| Path | Class | Runtime role |
|------|-------|----------------|
| `package.json` | ✅ CONFIG | pnpm workspace root, scripts (`turbo`, `dev:*`, `build`, `lint`, `type-check:packages`, …) |
| `pnpm-workspace.yaml` | ✅ CONFIG | declares `packages/*` |
| `pnpm-lock.yaml` | ✅ CONFIG | lockfile |
| `turbo.json` | ✅ CONFIG | Turbo pipeline tasks (`build`, `dev`, `lint`, `clean`) |
| `tsconfig.json` | ✅ CONFIG | root TS project references / base |
| `eslint.config.mjs` | ✅ CONFIG | lint |
| `postcss.config.js` / `postcss.config.mjs` | ✅ CONFIG | CSS pipeline |
| `tailwind.config.js` | ✅ CONFIG | Tailwind root |
| `docker-compose.yml` / `docker-compose.*.yml` | ✅ CONFIG | container orchestration |
| `azure-pipelines.yml` / `buildspec.yml` | ✅ CONFIG | CI |
| `.dockerignore` / `.gitignore` | ✅ CONFIG | ignore rules |
| `.env.example` / `env.example.frontend-build*` | ✅ CONFIG | env templates |
| `.env.local` | ✅ CONFIG | local secrets (not committed in clean repos — **present in workspace**) |
| `start-servers.sh` | ✅ CONFIG / script | shell helper |
| `coderabbit-scan-results.txt` | ⚠️ ARTIFACT | third-party scan output — **not runtime** |
| `.mfe-*.log` / `.mfe-pids` | ⚠️ ARTIFACT | dev session logs — **not source** |
| `turbo` / `etelios-erp-monorepo@1.0.0` / `financial-mfe@1.0.0` | ⚠️ ARTIFACT | zero-byte or stub files at root — **non-functional** |

---

## 2. Top-level directories (non-package)

### `scripts/` — automation

**Class:** ✅ tooling (executed by `package.json` scripts and CI).  
**Truth:** contains Node/shell utilities (`seed-superadmin.js`, `e2e-setup-login-and-punch.js`, `check-shell-permissions.mjs`, `fix-types-symlinks.js`, tunnel scripts, etc.). **Per-file inventory:** use `find scripts -type f` (not expanded here).

### `e2e/` — end-to-end tests

**Class:** ⚠️ TEST / tooling. **Not** production runtime of MFes.

### `infra/` — infrastructure definitions

**Class:** ✅ CONFIG (IaC / deployment support). **Per-file:** `find infra -type f`.

### `public/` — static assets at monorepo root

**Class:** ⚠️ static hosting (may or may not be consumed depending on which app serves root). **Per-file:** `find public -type f`.

### `certs/` — TLS material

**Class:** ✅ CONFIG / secrets for local HTTPS. **Not** application logic.

### `tools/` — auxiliary tooling

**Class:** ✅ tooling. **Per-file:** `find tools -type f`.

### `docs/` — documentation tree

**Class:** ⚠️ excluded from *behavioral truth* per your rules; **this generated set** lives under `docs/generated/` as **explicitly generated** artifacts.

### `node_modules/` — dependencies

**Class:** ✅ runtime dependency tree (installed). **Not** hand-documented file-by-file.

### `.git/`, `.turbo/`, package-local `.next/`

**Class:** ⚠️ cache / VCS — **not** application source.

---

## 3. `apps/` and `shared/` at repo root

- **`apps/`:** **absent** — applications live under `packages/*` only.
- **`shared/` at root:** **absent** — shared library is `packages/shared` (`@etelios/shared`).

---

*Next: `PART_02_PACKAGE_SHARED_FILE_INVENTORY.md`.*

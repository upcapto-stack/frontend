# Part 02 — `packages/shared` (`@etelios/shared`) file inventory

**Manifest source:** `MANIFEST_packages_shared.txt` — **131** lines (one per `packages/shared/**/*.ts` and `*.tsx` path; config-only files like `package.json` are **not** in this manifest).

**Export contract:** `packages/shared/package.json` field **`exports`** maps subpath imports (`@etelios/shared/lib/...`) to concrete files — those mapped paths are **✅ ENTRY (library export)** for consumers.

---

## 1. Classification applied to this package

| Mark | Rule used here |
|------|------------------|
| ✅ | `package.json`, `tsconfig.json`, `vitest.config.ts`, `tailwind.config.base.js`, `src/index.ts`, any file **reachable** from `src/index.ts` export chain *or* explicitly listed in `package.json` `exports`. |
| ⚠️ | `*.test.ts` — **test runner only**. Sub-barrels (`**/index.ts`) — **LIBRARY** but dead re-exports possible without Knip. |
| ❌ | **No file in this package marked ❌** in this pass (no repo-wide unused proof per file). |

---

## 2. Config / tooling files

| File | Mark | Role |
|------|------|------|
| `packages/shared/package.json` | ✅ | Workspace package metadata + **`exports` map** |
| `packages/shared/tsconfig.json` | ✅ | TS compile for library |
| `packages/shared/vitest.config.ts` | ✅ | Vitest runner config (also listed in `MANIFEST_packages_shared.txt` as `*.ts`) |
| `packages/shared/tailwind.config.base.js` | ✅ | Shared Tailwind preset for consumers |

---

## 3. Library entry

| File | Mark | Role |
|------|------|------|
| `packages/shared/src/index.ts` | ✅ | **Primary barrel** — re-exports components, hooks, services, types, utils, themes, design, stores, lib subsets, PermissionProvider, RBAC helpers, tenant helpers, navigation helpers, etc. (see file contents). |

---

## 4. Complete `src/**` file list (one row per path)

**Columns:** `Path` | `Mark` | `Kind` | `Notes`

*Kinds:* `component` | `hook` | `lib` | `service` | `store` | `theme` | `type` | `util` | `provider` | `middleware` | `config` | `test`

*(Derived from path + suffix; “imports/dependents” omitted per row — use IDE “Find references” or run `pnpm why` / `knip` for exact graph.)*

| Path | Mark | Kind | Notes |
|------|------|------|-------|
| `src/components/AIChatbot.tsx` | ✅ | component | UI |
| `src/components/ErrorBoundary.tsx` | ✅ | component | UI |
| `src/components/GlobalThemeToggle.tsx` | ✅ | component | UI |
| `src/components/HiddenAdminAccess.tsx` | ✅ | component | Dev/admin gate |
| `src/components/OptimizedImage.tsx` | ✅ | component | UI |
| `src/components/auth/PermissionWrapper.tsx` | ✅ | component | AuthZ UI |
| `src/components/auth/ProtectedByPermissions.tsx` | ✅ | component | AuthZ UI |
| `src/components/forms/form-field.tsx` | ✅ | component | Form primitive |
| `src/components/forms/index.ts` | ✅ | config | Barrel |
| `src/components/index.ts` | ✅ | config | Barrel |
| `src/components/jts/escalation-badge.tsx` | ✅ | component | JTS UI |
| `src/components/jts/index.ts` | ✅ | config | Barrel |
| `src/components/jts/sla-indicator.tsx` | ✅ | component | JTS UI |
| `src/components/jts/status-badge.tsx` | ✅ | component | JTS UI |
| `src/components/jts/task-table.tsx` | ✅ | component | JTS UI |
| `src/components/layout/UnifiedLayout.tsx` | ✅ | component | Layout |
| `src/components/layout/index.ts` | ✅ | config | Barrel |
| `src/components/navigation/CrossModuleLink.tsx` | ✅ | component | Navigation |
| `src/components/navigation/UnifiedSidebar.tsx` | ✅ | component | Navigation |
| `src/components/navigation/index.ts` | ✅ | config | Barrel |
| `src/components/ui/Button.tsx` | ✅ | component | UI kit |
| `src/components/ui/DatePicker.tsx` | ✅ | component | UI kit |
| `src/components/ui/DateTimePicker.tsx` | ✅ | component | UI kit |
| `src/components/ui/Modal.tsx` | ✅ | component | UI kit |
| `src/components/ui/Table.tsx` | ✅ | component | UI kit |
| `src/components/ui/TimePicker.tsx` | ✅ | component | UI kit |
| `src/components/ui/badge.tsx` | ✅ | component | UI kit |
| `src/components/ui/button-variants.ts` | ✅ | lib | CVA variants |
| `src/components/ui/card.tsx` | ✅ | component | UI kit |
| `src/components/ui/checkbox.tsx` | ✅ | component | UI kit |
| `src/components/ui/index.ts` | ✅ | config | Barrel |
| `src/components/ui/input.tsx` | ✅ | component | UI kit |
| `src/components/ui/label.tsx` | ✅ | component | UI kit |
| `src/components/ui/page-transition.tsx` | ✅ | component | UI kit |
| `src/components/ui/select.tsx` | ✅ | component | UI kit |
| `src/components/ui/tabs.tsx` | ✅ | component | UI kit |
| `src/config/cache-config.ts` | ✅ | config | Cache tuning |
| `src/config/rate-limit-config.ts` | ✅ | config | Rate limit |
| `src/config/routes.ts` | ✅ | config | Route metadata |
| `src/contexts/TenantContext.tsx` | ✅ | provider | Tenant React context |
| `src/design/index.ts` | ✅ | config | Barrel |
| `src/design/tokens.ts` | ✅ | lib | Design tokens |
| `src/hooks/index.ts` | ✅ | config | Barrel |
| `src/hooks/useAuth.ts` | ✅ | hook | Auth |
| `src/hooks/useAuthClient.ts` | ✅ | hook | Auth |
| `src/hooks/useAuthReady.ts` | ✅ | hook | Auth |
| `src/hooks/useAuthReadyClient.ts` | ✅ | hook | Auth |
| `src/hooks/useGlobalTheme.ts` | ✅ | hook | Theme |
| `src/hooks/useLazyLoad.ts` | ✅ | hook | Perf |
| `src/hooks/useOptimizedFetch.ts` | ✅ | hook | Data |
| `src/hooks/usePermissions.ts` | ✅ | hook | AuthZ |
| `src/lib/api-cache.ts` | ✅ | lib | HTTP caching |
| `src/lib/api-client.ts` | ✅ | lib | HTTP client surface |
| `src/lib/api-error-classifier.test.ts` | ⚠️ | test | Vitest |
| `src/lib/api-error-classifier.ts` | ✅ | lib | Errors |
| `src/lib/api-error-handler.ts` | ✅ | lib | Errors |
| `src/lib/api-response-handler.ts` | ✅ | lib | HTTP |
| `src/lib/attendance-request-sanitize.ts` | ✅ | lib | Attendance DTO sanitize |
| `src/lib/auth-redirect.ts` | ✅ | lib | Shell login URL / JWT validate imports |
| `src/lib/auth/hrmsAppBasePath.ts` | ✅ | lib | HRMS base path |
| `src/lib/auth/refreshManager.ts` | ✅ | lib | Token refresh |
| `src/lib/auth/tokenManager.ts` | ✅ | lib | Token storage |
| `src/lib/backend-token-exchange.ts` | ✅ | lib | OAuth-ish helpers |
| `src/lib/browser-api-headers.ts` | ✅ | lib | Headers |
| `src/lib/cache-manager.ts` | ✅ | lib | Cache |
| `src/lib/circuit-breaker.ts` | ✅ | lib | Resilience |
| `src/lib/cross-module-navigation.ts` | ✅ | lib | Inter-MFE URLs |
| `src/lib/fetch-with-browser-auth.ts` | ✅ | lib | **Primary authenticated fetch** |
| `src/lib/format-attendance.ts` | ✅ | lib | Display helpers |
| `src/lib/hrms-nav-access.ts` | ✅ | lib | HRMS nav |
| `src/lib/index.ts` | ✅ | config | Barrel |
| `src/lib/jts/build-task-list-query.ts` | ✅ | lib | JTS query builder |
| `src/lib/jts/domain-contract.ts` | ✅ | lib | JTS types/constants |
| `src/lib/jts/index.ts` | ✅ | config | Barrel |
| `src/lib/jts/permission-matrix.ts` | ✅ | lib | JTS matrix |
| `src/lib/jts/resolve-jts-base-url.ts` | ✅ | lib | JTS URL |
| `src/lib/jts/transition-guards.ts` | ✅ | lib | JTS guards |
| `src/lib/migration-helpers.ts` | ✅ | lib | Legacy auth helpers |
| `src/lib/navigation-sdk.ts` | ✅ | lib | Shell navigation SDK |
| `src/lib/performance-monitor.ts` | ✅ | lib | Perf |
| `src/lib/permission-sync.ts` | ✅ | lib | Permission refresh |
| `src/lib/permissions.test.ts` | ⚠️ | test | |
| `src/lib/permissions.ts` | ✅ | lib | Permission codes |
| `src/lib/rate-limiter.ts` | ✅ | lib | Rate limit |
| `src/lib/rbac.test.ts` | ⚠️ | test | |
| `src/lib/rbac.ts` | ✅ | lib | RBAC |
| `src/lib/redis-client.ts` | ✅ | lib | Redis (likely server-side) |
| `src/lib/report-hub-catalog.ts` | ✅ | lib | Report hub metadata |
| `src/lib/request-queue.ts` | ✅ | lib | Request queue |
| `src/lib/secure-token-transfer.ts` | ✅ | lib | Token URL/code |
| `src/lib/sentry-config.ts` | ✅ | lib | Sentry |
| `src/lib/service-worker.ts` | ✅ | lib | SW registration helpers |
| `src/lib/shell-referrer-from-permissions.ts` | ✅ | lib | Post-login routing |
| `src/lib/tenant-resolver.test.ts` | ⚠️ | test | |
| `src/lib/tenant-resolver.ts` | ✅ | lib | Tenant id normalization |
| `src/lib/token-transfer.ts` | ✅ | lib | BroadcastChannel token |
| `src/middleware/cache-middleware.ts` | ✅ | middleware | Caching |
| `src/middleware/rate-limit-middleware.ts` | ✅ | middleware | Rate limit |
| `src/providers/PermissionProvider.tsx` | ✅ | provider | Permission React context |
| `src/services/dashboard/index.ts` | ✅ | config | Barrel |
| `src/services/dashboard/widget-registry.ts` | ✅ | service | Widget registry |
| `src/services/index.ts` | ✅ | config | Barrel |
| `src/services/organization/cache.service.ts` | ✅ | service | Org |
| `src/services/organization/department.service.ts` | ✅ | service | Org |
| `src/services/organization/employee.service.ts` | ✅ | service | Org |
| `src/services/organization/hierarchy.service.ts` | ✅ | service | Org |
| `src/services/organization/index.ts` | ✅ | config | Barrel |
| `src/services/organization/types.ts` | ✅ | type | Org types |
| `src/services/organization/validation.service.ts` | ✅ | service | Org |
| `src/stores/authStore.ts` | ✅ | store | Zustand auth |
| `src/stores/index.ts` | ✅ | config | Barrel |
| `src/stores/timer-store.ts` | ✅ | store | Timer |
| `src/themes/ThemeProvider.tsx` | ✅ | component | Theme |
| `src/themes/defaultTheme.ts` | ✅ | lib | Theme |
| `src/themes/index.ts` | ✅ | config | Barrel |
| `src/themes/themeService.ts` | ✅ | service | Theme |
| `src/themes/types.ts` | ✅ | type | Theme |
| `src/types/index.ts` | ✅ | config | Barrel |
| `src/types/module.ts` | ✅ | type | Module typing |
| `src/utils/attendance-work-profile.ts` | ✅ | util | Attendance |
| `src/utils/cn.ts` | ✅ | util | classnames |
| `src/utils/cssVariables.ts` | ✅ | util | CSS vars |
| `src/utils/exportCsv.ts` | ✅ | util | CSV |
| `src/utils/field-transformer.ts` | ✅ | util | Data |
| `src/utils/index.ts` | ✅ | config | Barrel |
| `src/utils/phone-utils.ts` | ✅ | util | Phone |
| `src/utils/react-optimization.ts` | ✅ | util | React |

**Row count:** matches manifest lines minus 4 config files already listed in section 2 — **intentionally consolidated**; line-for-line manifest remains authoritative if any path diverges.

---

## 5. Dependents (package-level, code-truth)

**Consumers:** all workspace Next apps import `@etelios/shared` (grep across `packages/*` confirms widespread usage — exact count is volatile).

**Coupling type:** compile-time + bundler **static** imports; MFes remain **separate deployable** units.

---

*Next: `PART_03_NEXT_API_ROUTE_INDEX.md`.*

# Etelios Frontend — Tier 1 Deep Audit (Option B Hybrid)

Generated 2026-05-11. Each entry was either:
- **SCRIPT-GENERATED** (metadata-only, regex-extracted exports/types/imports/API endpoints/mock signals) — for utility/type/config files where prose UI/interactions are not applicable.
- **MANUAL DEEP READ** (file read line-by-line) — for components, services, contexts, stores, hooks, middleware, and any file with business logic.

Companion files:
- `etelios_frontend_index.csv` — all 2,241 files with extracted metadata
- `etelios_frontend_priority.txt` — full priority file list (1,463 files)
- `etelios_frontend_master_reports.md` — 12 cross-cutting reports (generated after all deep audits)

---

# PHASE 1: packages/shared

## Script-generated entries (utility / type / config / theme / design / index)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/config/cache-config.ts
MFE: shared
TYPE: Config
LINES: 236
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Cache Configuration for Different Data Types @module CacheConfig @author HRMS Team @version 2.0.0

EXPORTS: CACHE_CONFIG, CACHE_INVALIDATION_RULES, getCacheConfig, getCacheInvalidationTags

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/config/rate-limit-config.ts
MFE: shared
TYPE: Config
LINES: 216
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Rate Limit Configuration for Different Endpoints @module RateLimitConfig @author HRMS Team @version 2.0.0

EXPORTS: RATE_LIMIT_CONFIG, ROLE_MULTIPLIERS, applyRoleMultiplier, getRateLimitConfig

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/config/routes.ts
MFE: shared
TYPE: Config
LINES: 449
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Unified Route Configuration Centralized route definitions for all modules

EXPORTS: RouteConfig, ROUTE_CONFIG, getRoutesForRole, hasRouteAccess, getRouteByPath

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/design/index.ts
MFE: shared
TYPE: Theme
LINES: 3
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Design tokens / theme definitions.

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/design/tokens.ts
MFE: shared
TYPE: Theme
LINES: 98
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Design Tokens for Etelios Design System Central source of truth for colors, typography, spacing, and other design values

EXPORTS: tokens, statusColorMap, slaColorMap, performanceColorMap

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/index.ts
MFE: shared
TYPE: Index
LINES: 115
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Shared Library Exports

EXPORTS: useGlobalTheme, useLazyLoad, useOptimizedFetch, useAuthReady, useAuthReadyClient, usePermissions, useAuth, AuthState, useAuthClient, GlobalThemeToggle, SimpleGlobalThemeToggle, getModuleUrl, buildModuleUrl, buildModuleAbsoluteUrl, navigateToModule, getModuleReferrer, navigateBackToReferrer, REPORT_HUB_CATALOG, reportHubShellPath, type ReportHubCatalogEntry, type ReportHubPresentation, ModuleType, resolveShellReferrerUrl, resolveShellReferrerUrlFromBrowserStorage, hydrateUserPermissionsFromBrowserStorage, isShellMfeRedirectGatewayPath, type BrowserStoredUser, refreshEffectivePermissionsFromBackend, ensureEffectivePermissionsLoaded, PermissionProvider, PermissionWrapper, ProtectedByPermissions, type ProtectedByPermissionsProps, apiClient, apiUtils, checkAPIHealth, classifyError, isNetworkError, isRetryableError, getTokenBroadcastChannel, receiveTokenFromMFE, transferTokenToMFE, getShellLoginUrl, redirectToShellLogin, validateJWTToken, isTokenFormatValid, storeTokenWithCode, exchangeCodeForToken, removeCodeFromUrl, hasCodeInUrl, getCodeFromUrl, ClassifiedError, getAuthToken, getUser, getRefreshToken, isAuthenticated, waitForAuthReady, resolveTenantFromToken, resolveTenantSafe, normalizeTenantIdForUpstream, normalizeTenantIdValue, extractTenantIdFromClaims, TenantResolverError, TenantResolutionError, TenantInfo, TenantProvider, useTenantContext, useTenantId, useTenantIdSafe, toDisplayTime, toDisplayLocation, safeAttendanceDisplay, stripEmptyStringGpsFields

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/api-cache.ts
MFE: shared
TYPE: Util
LINES: 142
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: API Response Caching with TTL Uses memory cache with configurable TTL

EXPORTS: apiCache, cachedFetch

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/api-error-handler.ts
MFE: shared
TYPE: Util
LINES: 158
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Centralized API Error Handling Utility Ensures consistent 404/503 error handling across all API routes

EXPORTS: ErrorHandlerOptions, handleApiError, processApiResponse

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/api-response-handler.ts
MFE: shared
TYPE: Util
LINES: 134
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Centralized API Response Handler Handles 404, 429, 500, 503 errors consistently across all API routes

EXPORTS: ResponseHandlerOptions, handleApiResponse, processSuccessResponse

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/attendance-request-sanitize.ts
MFE: shared
TYPE: Util
LINES: 16
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Strip empty-string GPS fields before proxying to attendance-service. Backend middleware strips "" before Joi; clients should omit or strip to avoid false validation failures when policy allows relaxed clock-in.

EXPORTS: stripEmptyStringGpsFields

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/format-attendance.ts
MFE: shared
TYPE: Util
LINES: 58
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Safe display helpers for attendance fields. Backend may return checkIn/checkOut as objects e.g. { time, location, selfie }. React cannot render objects as children; use these to get a string for display.

EXPORTS: toDisplayTime, toDisplayLocation, safeAttendanceDisplay

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/index.ts
MFE: shared
TYPE: Util
LINES: 21
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Export all lib utilities

EXPORTS: apiClient, apiUtils, checkAPIHealth

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/migration-helpers.ts
MFE: shared
TYPE: Util
LINES: 73
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Migration Helpers Utilities to help migrate from localStorage to Zustand store

EXPORTS: getAuthToken, getUser, getRefreshToken, isAuthenticated, waitForAuthReady

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/performance-monitor.ts
MFE: shared
TYPE: Util
LINES: 206
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Performance Monitoring and Metrics Tracks Core Web Vitals and custom metrics

EXPORTS: performanceMonitor, PerformanceMetrics

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/permission-sync.ts
MFE: shared
TYPE: Util
LINES: 135
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Hydrate user.permissions from JWT and/or GET /api/permission/user/:id (backend source of truth).

EXPORTS: refreshEffectivePermissionsFromBackend, ensureEffectivePermissionsLoaded

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/sentry-config.ts
MFE: shared
TYPE: Util
LINES: 56
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Sentry Configuration Initialize Sentry for error tracking and performance monitoring

EXPORTS: initSentry

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/service-worker.ts
MFE: shared
TYPE: Util
LINES: 234
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Service Worker for Offline Support and Caching Provides offline functionality and asset caching

EXPORTS: registerServiceWorker, unregisterServiceWorker

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/themes/ThemeProvider.tsx
MFE: shared
TYPE: Theme
LINES: 204
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Hook to access theme context

EXPORTS: ThemeProvider, useTheme, useThemeColors, useThemeBranding

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/themes/defaultTheme.ts
MFE: shared
TYPE: Theme
LINES: 178
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Preset themes for quick selection

EXPORTS: defaultTheme, themePresets

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/themes/index.ts
MFE: shared
TYPE: Theme
LINES: 10
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Export all theme-related modules

EXPORTS: cssVariableManager

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/themes/themeService.ts
MFE: shared
TYPE: Theme
LINES: 201
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Theme Service Handles API calls for tenant theme management

EXPORTS: ThemeService, themeService

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/themes/types.ts
MFE: shared
TYPE: Theme
LINES: 96
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Theme Type Definitions for Multi-Tenant System

EXPORTS: TenantTheme, ThemeColors, ThemeBranding, ThemeTypography, ThemeContextValue, ThemePreset

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/types/index.ts
MFE: shared
TYPE: Types
LINES: 5
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Export all types

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/types/module.ts
MFE: shared
TYPE: Types
LINES: 8
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Module Types Shared type definitions to avoid circular dependencies

EXPORTS: ModuleType

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/utils/attendance-work-profile.ts
MFE: shared
TYPE: Util
LINES: 75
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Work mode & attendance policy enums — aligned with HR onboarding + attendance services. See docs: ONBOARDING_ROSTER_ATTENDANCE_FRONTEND.md

EXPORTS: WORK_MODES, WorkMode, ATTENDANCE_POLICIES, AttendancePolicy, WORK_MODE_LABELS, ATTENDANCE_POLICY_LABELS, resolveAttendanceDefaultsFromStoreId, isNonStoreBoundProfile, attendanceClockInUxHint, parseWorkMode, parseAttendancePolicy

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/utils/cn.ts
MFE: shared
TYPE: Util
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Utility module (cn).

EXPORTS: cn

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/utils/cssVariables.ts
MFE: shared
TYPE: Util
LINES: 235
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: CSS Variable Manager Manages dynamic CSS variables for multi-tenant theming

EXPORTS: CSSVariableManager, cssVariableManager

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/utils/exportCsv.ts
MFE: shared
TYPE: Util
LINES: 34
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Download a CSV export from an API that honours `export=csv` (same pattern as report BFFs).

EXPORTS: downloadCSV

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/utils/field-transformer.ts
MFE: shared
TYPE: Util
LINES: 112
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Field Transformer Utility Transforms frontend field names to backend API field names According to backend documentation: - designation → jobTitle - esi_number → esiNo - pan_number → panNumber - bank_account → bankAccount (camelCase)

EXPORTS: transformOnboardingData, transformWorkDetails, transformStatutoryInfo, transformBankAccount

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/utils/index.ts
MFE: shared
TYPE: Util
LINES: 8
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Export all utility functions

EXPORTS: cn, downloadCSV

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/utils/phone-utils.ts
MFE: shared
TYPE: Util
LINES: 131
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: Phone number utilities for Indian mobile numbers Handles formatting and validation of Indian mobile numbers

EXPORTS: formatPhoneNumber, validatePhoneNumber, getPhoneDigits, isInternationalFormat, toInternationalFormat, PHONE_CONSTANTS

→ STATUS: COMPLETE (metadata-only entry)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/utils/react-optimization.ts
MFE: shared
TYPE: Util
LINES: 80
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE: React Optimization Utilities Helpers for memoization and performance optimization

EXPORTS: memoizeComponent, useExpensiveComputation, useStableCallback, useDebounce, useThrottle

→ STATUS: COMPLETE (metadata-only entry)


## Manual deep-read entries (api / hooks / components / services / stores / contexts / providers / middleware / lib)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/api/customers.ts
MFE: shared
TYPE: API
LINES: 195
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Single source of truth for the customers domain.

EXPORTS:
- CustomerType
- Gender
- CustomerActivityStatus
- CustomerInput
- Customer
- fetchCustomers
- fetchCustomerById
- createCustomer
- deleteCustomer

PROPS / TYPES:
interface CustomerInput {
  fullName: string
  phone: string
  email?: string
  customerType: CustomerType
  streetAddress?: string
  city: string
  state: string
  pinCode: string
  gstin?: string
  preferredStore?: string
  dob?: string
  gender?: Gender
}
interface Customer {
  id: string
  customerId?: string
  company?: string
  status?: CustomerActivityStatus
  location?: string
  lastOrder?: string
  avatar?: string
  totalOrders?: number
  lifetimeValue?: number
  loyaltyPoints?: number
  avgOrderValue?: number
  totalSpent?: number
  returnsCount?: number
  lastPurchaseAmount?: number
  preferences?: {
  communication?: string[]
  language?: string
  timezone?: string
  }
  tags?: string[]
  source?: string
  notes?: string
  lastVisit?: string
  walletBalance?: number
  createdAt?: string
}
type CustomerType = 'Individual' | 'Corporate'
type Gender = 'Male' | 'Female' | 'Other'
type CustomerActivityStatus = 'active' | 'inactive' | 'vip' | 'new'
type WriteMethod = 'POST' | 'PUT' | 'PATCH'
type ReadMethod = 'GET' | 'DELETE'
type HttpMethod = WriteMethod | ReadMethod

INTERNAL IMPORTS:
- ../lib/fetch-with-browser-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/api/journalEntry.ts
MFE: shared
TYPE: API
LINES: 171
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Single source of truth for the journal-entries domain.

EXPORTS:
- JournalEntryType
- JournalEntryStatus
- JournalLine
- JournalEntry
- fetchJournalEntries
- fetchJournalEntryById

PROPS / TYPES:
interface JournalLine {
  id: string
  account: string
  description: string
  debit: number
  credit: number
}
interface JournalEntry {
  id: string
  entryNumber: string
  date: string
  description: string
  status: JournalEntryStatus
  type?: JournalEntryType
  amount?: number
  department?: string
  requester?: string
  approver?: string
  reference?: string
  lines?: JournalLine[]
  totalDebit?: number
  totalCredit?: number
  difference?: number
  approvalRequired?: boolean
  createdAt?: string
  updatedAt?: string
}
type JournalEntryType = | 'MANUAL'
type JournalEntryStatus = | 'DRAFT'
type WriteMethod = 'POST' | 'PUT' | 'PATCH'
type ReadMethod = 'GET' | 'DELETE'
type HttpMethod = WriteMethod | ReadMethod

INTERNAL IMPORTS:
- ../lib/fetch-with-browser-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/api/products.ts
MFE: shared
TYPE: API
LINES: 126
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Single source of truth for the products domain.

EXPORTS:
- ProductStatus
- Product
- fetchProducts
- fetchProductById

PROPS / TYPES:
interface Product {
  id: string
  name: string
  sku?: string
  category?: string
  brand?: string
  price?: number
  stock?: number
  status?: ProductStatus
  image?: string
  description?: string
  barcode?: string
  createdAt?: string
  updatedAt?: string
}
type ProductStatus = 'in_stock' | 'low_stock' | 'out_of_stock'
type WriteMethod = 'POST' | 'PUT' | 'PATCH'
type ReadMethod = 'GET' | 'DELETE'
type HttpMethod = WriteMethod | ReadMethod

INTERNAL IMPORTS:
- ../lib/fetch-with-browser-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/AIChatbot.tsx
MFE: shared
TYPE: Component
LINES: 661
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: AIChatbot

EXPORTS:
- default: AIChatbot
- Message

PROPS / TYPES:
interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  sources?: Array<{
  filename: string
  chunk_index: number
  relevance_score: number
  text_preview?: string
  }>
  dataFlow?: {
  query_embedded?: boolean
  vector_search_performed?: boolean
  context_retrieved?: boolean
  answer_generated?: boolean
  chunks_retrieved?: number
  model?: string
  tokens_used?: number
  }
}
interface AIChatbotProps {
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'
  initialMessages?: Message[]
  apiEndpoint?: string
  placeholder?: string
  title?: string
  showHeader?: boolean
}

STATE:
- useState isOpen: inferred = false
- useState messages: Message[] = initialMessages
- useState input: inferred = ''
- useState isLoading: inferred = false
- useState mounted: inferred = false
- useState currentStep: string = ''
- useState showDataFlow: inferred = false
- useState isRecording: inferred = false
- React hooks: useState, useRef, useEffect

UI SECTIONS:
▸ Cards: 1
▸ Buttons: 5
▸ Inputs: 2

USER INTERACTIONS:
- handleClose
- handleFileChange

INTERNAL IMPORTS:
- ./ui/Button
- ./ui/input
- ./ui/card

FEATURE STATUS:
□ console.log: 2 calls
□ alert(): 2 calls
→ STATUS: PARTIAL

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/ErrorBoundary.tsx
MFE: shared
TYPE: Component
LINES: 85
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: ErrorBoundary

EXPORTS:
- ErrorBoundary

PROPS / TYPES:
interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}
interface State {
  hasError: boolean;
  error: Error | null;
}

UI SECTIONS:
▸ Section headings: Something went wrong

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/GlobalThemeToggle.tsx
MFE: shared
TYPE: Component
LINES: 80
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Simple toggle button for quick theme switching

EXPORTS:
- GlobalThemeToggle
- SimpleGlobalThemeToggle

PROPS / TYPES:
interface GlobalThemeToggleProps {
  className?: string
  showLabel?: boolean
  size?: 'sm' | 'md' | 'lg'
}

STATE:
- Custom hooks called: useGlobalTheme

UI SECTIONS:
▸ Buttons: 2

USER INTERACTIONS:
- toggleTheme

INTERNAL IMPORTS:
- ./ui/Button
- ../hooks/useGlobalTheme

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/HiddenAdminAccess.tsx
MFE: shared
TYPE: Component
LINES: 285
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: HiddenAdminAccess

EXPORTS:
- HiddenAdminAccess

STATE:
- useState showPasskeyDialog: inferred = false
- useState passkey: inferred = ''
- useState error: inferred = ''
- useState holdProgress: inferred = 0
- React hooks: useState, useRef, useEffect

UI SECTIONS:
▸ Section headings: 🔐 Admin Access
▸ Forms: 1
▸ Inputs: 1

USER INTERACTIONS:
- handleClose
- handlePasskeySubmit

INTERNAL IMPORTS:
- ../lib/cross-module-navigation
- ../lib/auth/tokenManager

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/OptimizedImage.tsx
MFE: shared
TYPE: Component
LINES: 175
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Optimized Image Component Wraps next/image with additional optimizations

EXPORTS:
- OptimizedImage
- AvatarImage
- HeroImage

PROPS / TYPES:
interface OptimizedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  quality?: number;
  fill?: boolean;
  sizes?: string;
  objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
  onLoad?: () => void;
  onError?: () => void;
}

STATE:
- useState isLoading: inferred = true
- useState hasError: inferred = false
- React hooks: useState

INTERNAL IMPORTS:
- ../utils/cn

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/auth/PermissionWrapper.tsx
MFE: shared
TYPE: Component
LINES: 50
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Renders children when effective permissions match `codes` (backend-driven).

EXPORTS:
- PermissionWrapper
- PermissionWrapperProps

PROPS / TYPES:
type PermissionWrapperProps = {

STATE:
- Custom hooks called: useAuthStore

INTERNAL IMPORTS:
- ../../stores/authStore
- ../../lib/permissions

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/auth/ProtectedByPermissions.tsx
MFE: shared
TYPE: Component
LINES: 111
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Canonical permission gate: **auth store** effective codes + optional `extraPermissionStrings`. Use inside apps wrapped with **PermissionProvider** (or any app that syncs `@etelios/shared` auth store).

EXPORTS:
- ProtectedByPermissionsProps
- ProtectedByPermissions

PROPS / TYPES:
type ProtectedByPermissionsProps = {

STATE:
- React hooks: useMemo
- Custom hooks called: useAuthStore

UI SECTIONS:
▸ Section headings: Access denied

INTERNAL IMPORTS:
- ../../stores/authStore
- ../../lib/permissions

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/forms/form-field.tsx
MFE: shared
TYPE: Component
LINES: 112
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
TextField component with React Hook Form integration

EXPORTS:
- TextFieldProps
- TextareaFieldProps
- TextField
- TextareaField

UI SECTIONS:
▸ Inputs: 1

INTERNAL IMPORTS:
- ../../utils/cn

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/forms/index.ts
MFE: shared
TYPE: Component
LINES: 3
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: index

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: SKELETON

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/index.ts
MFE: shared
TYPE: Component
LINES: 9
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Export all components

EXPORTS:
- ErrorBoundary
- GlobalThemeToggle
- SimpleGlobalThemeToggle
- OptimizedImage
- AvatarImage
- HeroImage
- HiddenAdminAccess

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/jts/escalation-badge.tsx
MFE: shared
TYPE: Component
LINES: 62
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: escalation-badge

EXPORTS:
- EscalationLevel
- EscalationBadgeProps
- EscalationBadge

PROPS / TYPES:
interface EscalationBadgeProps {
  level: EscalationLevel
  size?: 'sm' | 'md'
}
type EscalationLevel = 'PRE_SLA' | 'SLA_BREACH' | 'EXTRA_DELAY'

INTERNAL IMPORTS:
- ../../utils/cn

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/jts/index.ts
MFE: shared
TYPE: Component
LINES: 6
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: index

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/jts/sla-indicator.tsx
MFE: shared
TYPE: Component
LINES: 176
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Computes SLA state based on due date and SLA minutes

EXPORTS:
- SLAStatus
- SLAIndicatorProps
- SLAChipProps
- SLAIndicator
- SLAChip

PROPS / TYPES:
interface SLAIndicatorProps {
  dueAt: Date
  slaMinutes: number
  now?: Date
}
interface SLAChipProps {
  status: SLAStatus
  size?: 'sm' | 'md'
}
type SLAStatus = 'OK' | 'PRE_SLA' | 'BREACH' | 'EXTRA_DELAY'

INTERNAL IMPORTS:
- ../../utils/cn
- ../../design/tokens

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/jts/status-badge.tsx
MFE: shared
TYPE: Component
LINES: 71
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: status-badge

EXPORTS:
- TaskStatus
- StatusBadgeProps
- StatusBadge

PROPS / TYPES:
interface StatusBadgeProps {
  status: TaskStatus
  size?: 'sm' | 'md'
}
type TaskStatus = | 'DRAFT'

INTERNAL IMPORTS:
- ../../utils/cn
- ../../design/tokens

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/jts/task-table.tsx
MFE: shared
TYPE: Component
LINES: 296
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Priority Badge component

EXPORTS:
- TaskRow
- TaskTableProps
- TaskTable

PROPS / TYPES:
interface TaskRow {
  id: string
  title: string
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'
  status: TaskStatus
  dueAt: string
  slaStatus: SLAStatus
  /** When API sends display code */
  taskCode?: string
  isBlocked?: boolean
  escalationLevel?: number
  /** Optional: show with `showAssigneeReviewer` on review-queue / oversight */
  assigneeLabel?: string
  reviewerLabel?: string
}
interface TaskTableProps {
  data: TaskRow[]
  isLoading?: boolean
  onRowClick?: (id: string) => void
  /** Extra columns: who owns the work vs who must review (JTS review queue) */
  showAssigneeReviewer?: boolean
}

STATE:
- React hooks: useMemo
- Custom hooks called: useReactTable

UI SECTIONS:
▸ Tables: 2

USER INTERACTIONS:
- router.push(/tasks/${id})

INTERNAL IMPORTS:
- ../../utils/cn
- ./status-badge
- ../ui/badge
- ./sla-indicator

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/layout/UnifiedLayout.tsx
MFE: shared
TYPE: Component
LINES: 83
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Unified Layout Component Consistent layout wrapper for all modules

EXPORTS:
- UnifiedLayout

PROPS / TYPES:
interface UnifiedLayoutProps {
  children: React.ReactNode
  module?: ModuleType
  title?: string
  className?: string
  showSidebar?: boolean
}

STATE:
- useState isSidebarOpen: inferred = false
- React hooks: useState

INTERNAL IMPORTS:
- ../navigation/UnifiedSidebar
- ../../lib/cross-module-navigation
- ../../utils/cn

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/layout/index.ts
MFE: shared
TYPE: Component
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Layout Components

EXPORTS:
- UnifiedLayout

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: SKELETON

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/navigation/CrossModuleLink.tsx
MFE: shared
TYPE: Component
LINES: 46
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Cross-Module Link Component Link component for navigating between micro-frontends

EXPORTS:
- CrossModuleLink

PROPS / TYPES:
interface CrossModuleLinkProps {
  module: ModuleType
  href: string
  children: React.ReactNode
  className?: string
  onClick?: (e: React.MouseEvent) => void
}

USER INTERACTIONS:
- handleClick

INTERNAL IMPORTS:
- ../../lib/cross-module-navigation

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/navigation/UnifiedSidebar.tsx
MFE: shared
TYPE: Component
LINES: 252
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Unified Sidebar Component Single sidebar component for all modules using route configuration

EXPORTS:
- UnifiedSidebar

PROPS / TYPES:
interface UnifiedSidebarProps {
  isOpen: boolean
  onClose: () => void
  module?: ModuleType // Current module context
  className?: string
}

STATE:
- useState expandedSections: string[] = []
- React hooks: useState, useMemo, useEffect
- Custom hooks called: usePathname, useAuthStore

UI SECTIONS:
▸ Section headings: Navigation

USER INTERACTIONS:
- onClose

INTERNAL IMPORTS:
- ../../config/routes
- ../../stores/authStore
- ../../lib/cross-module-navigation

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/navigation/index.ts
MFE: shared
TYPE: Component
LINES: 8
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Navigation Components

EXPORTS:
- CrossModuleLink
- UnifiedSidebar

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/ui/Button.tsx
MFE: shared
TYPE: Component
LINES: 77
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: Button

EXPORTS:
- ButtonProps
- Button

PROPS / TYPES:
interface ButtonProps {
  asChild?: boolean
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

INTERNAL IMPORTS:
- ../../utils/cn
- ./button-variants

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/ui/DatePicker.tsx
MFE: shared
TYPE: Component
LINES: 96
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Unified Date Picker Component Consistent date picker across all modules

EXPORTS:
- DatePickerProps
- DatePicker

PROPS / TYPES:
interface DatePickerProps {
  value?: string
  onChange?: (value: string) => void
  label?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
  min?: string
  max?: string
  className?: string
  error?: string
}

STATE:
- React hooks: useRef

UI SECTIONS:
▸ Inputs: 1

USER INTERACTIONS:
- handleCalendarClick
- handleChange

INTERNAL IMPORTS:
- ./input
- ./label
- ../../utils/cn

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/ui/DateTimePicker.tsx
MFE: shared
TYPE: Component
LINES: 85
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Unified DateTime Picker Component Combines date and time pickers

EXPORTS:
- DateTimePickerProps
- DateTimePicker

PROPS / TYPES:
interface DateTimePickerProps {
  dateValue?: string
  timeValue?: string
  onDateChange?: (value: string) => void
  onTimeChange?: (value: string) => void
  label?: string
  required?: boolean
  disabled?: boolean
  dateMin?: string
  dateMax?: string
  timeMin?: string
  timeMax?: string
  className?: string
  error?: string
  dateError?: string
  timeError?: string
}

USER INTERACTIONS:
- onDateChange
- onTimeChange

INTERNAL IMPORTS:
- ./DatePicker
- ./TimePicker
- ../../utils/cn

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/ui/Modal.tsx
MFE: shared
TYPE: Component
LINES: 115
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: Modal

EXPORTS:
- ModalProps
- Modal

PROPS / TYPES:
interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  showCloseButton?: boolean
  closeOnOverlayClick?: boolean
  footer?: React.ReactNode
}

STATE:
- React hooks: useEffect

USER INTERACTIONS:
- onClose

INTERNAL IMPORTS:
- ./Button

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/ui/Table.tsx
MFE: shared
TYPE: Component
LINES: 137
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: Table

EXPORTS:
- Column
- TableProps
- Table

STATE:
- useState sortConfig: {
    key: string
    direction: 'asc' | 'desc'
  } | null = null
- React hooks: useState, useMemo

UI SECTIONS:
▸ Tables: 1

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/ui/TimePicker.tsx
MFE: shared
TYPE: Component
LINES: 77
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Unified Time Picker Component Consistent time picker across all modules

EXPORTS:
- TimePickerProps
- TimePicker

PROPS / TYPES:
interface TimePickerProps {
  value?: string
  onChange?: (value: string) => void
  label?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
  min?: string
  max?: string
  className?: string
  error?: string
}

UI SECTIONS:
▸ Inputs: 1

USER INTERACTIONS:
- handleChange

INTERNAL IMPORTS:
- ./input
- ./label
- ../../utils/cn

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/ui/badge.tsx
MFE: shared
TYPE: Component
LINES: 35
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: badge

EXPORTS:
- BadgeProps
- Badge

PROPS / TYPES:
interface BadgeProps {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline'
  children: React.ReactNode
}

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/ui/button-variants.ts
MFE: shared
TYPE: Component
LINES: 39
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: button-variants

EXPORTS:
- buttonVariants

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/ui/card.tsx
MFE: shared
TYPE: Component
LINES: 70
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: card

EXPORTS:
- CardProps
- Card
- CardHeader
- CardTitle
- CardDescription
- CardContent
- CardFooter

PROPS / TYPES:
interface CardProps {
  variant?: 'default' | 'interactive'
}

INTERNAL IMPORTS:
- ../../utils/cn

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/ui/checkbox.tsx
MFE: shared
TYPE: Component
LINES: 31
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: checkbox

EXPORTS:
- Checkbox

INTERNAL IMPORTS:
- ../../utils/cn

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/ui/index.ts
MFE: shared
TYPE: Component
LINES: 28
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Export all UI components

EXPORTS:
- Button
- buttonVariants
- ButtonProps
- Input
- Label
- Card
- CardHeader
- CardFooter
- CardTitle
- CardDescription
- CardContent
- CardProps
- Badge
- Checkbox
- Select
- Tabs
- TabsContent
- TabsList
- TabsTrigger
- Table
- Modal
- DatePicker
- TimePicker
- DateTimePicker
- PageTransition
- PageTransitionProps
- Column
- TableProps
- ModalProps
- DatePickerProps
- TimePickerProps
- DateTimePickerProps

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/ui/input.tsx
MFE: shared
TYPE: Component
LINES: 53
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: input

EXPORTS:
- InputProps
- Input

PROPS / TYPES:
interface InputProps {
  label?: string
  error?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  fullWidth?: boolean
}

UI SECTIONS:
▸ Inputs: 1

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/ui/label.tsx
MFE: shared
TYPE: Component
LINES: 24
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: label

EXPORTS:
- Label

INTERNAL IMPORTS:
- ../../utils/cn

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/ui/page-transition.tsx
MFE: shared
TYPE: Component
LINES: 54
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
PageTransition component for smooth page transitions Uses CSS transitions for better performance than Framer Motion in most cases Can be replaced with Framer Motion if needed

EXPORTS:
- PageTransitionProps
- PageTransition

PROPS / TYPES:
interface PageTransitionProps {
  children: React.ReactNode
  className?: string
}

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/ui/select.tsx
MFE: shared
TYPE: Component
LINES: 192
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: select

EXPORTS:
- Select
- SelectGroup
- SelectValue
- SelectTrigger
- SelectContent
- SelectLabel
- SelectItem
- SelectSeparator
- SelectScrollUpButton
- SelectScrollDownButton

INTERNAL IMPORTS:
- ../../utils/cn

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/components/ui/tabs.tsx
MFE: shared
TYPE: Component
LINES: 56
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: tabs

EXPORTS:
- Tabs
- TabsList
- TabsTrigger
- TabsContent

INTERNAL IMPORTS:
- ../../utils/cn

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/contexts/TenantContext.tsx
MFE: shared
TYPE: Context
LINES: 463
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
TENANT CONTEXT PROVIDER (SECURITY-CRITICAL) App-level guard that enforces tenant isolation. GUARANTEES: - App only renders with valid tenant context - Tenant is derived from JWT token only - Multi-tab tenant changes trigger reload - Token changes are detected and validated - Accessing context outside provider crashes app USAGE: - Shell: <TenantProvider allowSuperAdminWithoutTenant={true}> - MFEs: <TenantProvider allowSuperAdminWithoutTenant={false}>

EXPORTS:
- TenantProvider
- useTenantContext
- useTenantId
- useTenantIdSafe

PROPS / TYPES:
interface TenantContextValue {
  tenantInfo: TenantInfo | null
  isLoading: boolean
  error: TenantResolverError | null
  refetchTenant: () => void
}
interface TenantProviderProps {
  children: React.ReactNode
  allowSuperAdminWithoutTenant?: boolean
}

STATE:
- useState tenantInfo: TenantInfo | null = null
- useState isLoading: inferred = true
- useState error: TenantResolverError | null = null
- useState shouldRedirectToLogin: inferred = false
- useState hasMounted: inferred = false
- React hooks: useState, useRef, useLayoutEffect, useCallback, useEffect, useMemo, useContext
- Custom hooks called: useTenantContext, useTenantId, useTenantIdSafe

UI SECTIONS:
▸ Section headings: Tenant Context Error

INTERNAL IMPORTS:
- ../lib/tenant-resolver
- ../lib/auth-redirect
- ../lib/auth/tokenManager
- ../lib/auth/refreshManager

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/hooks/index.ts
MFE: shared
TYPE: Hook
LINES: 8
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Export all hooks

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/hooks/useAuth.ts
MFE: shared
TYPE: Hook
LINES: 54
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Unified Auth Hook Uses Zustand store as single source of truth Replaces all direct localStorage reads

EXPORTS:
- AuthState
- useAuth

PROPS / TYPES:
interface AuthState {
  user: User | null
  token: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isReady: boolean  // NEW: Indicates store hydration is complete
  loading: boolean
  setUser: (user: User) => void
  setAuth: (user: User, token: string, refreshToken: string) => void
  logout: () => void
}

STATE:
- Custom hooks called: useAuth, useAuthStore

INTERNAL IMPORTS:
- ../stores/authStore

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/hooks/useAuthClient.ts
MFE: shared
TYPE: Hook
LINES: 39
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Client-Safe Auth Hook Wrapper Ensures useAuth is only called on client-side Prevents SSG/SSR evaluation errors

EXPORTS:
- useAuthClient
- AuthState

STATE:
- Custom hooks called: useAuthClient, useAuthBase

INTERNAL IMPORTS:
- ./useAuth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/hooks/useAuthReady.ts
MFE: shared
TYPE: Hook
LINES: 60
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Auth Readiness Hook Waits for auth state to be ready (hydrated from localStorage) Prevents race conditions where APIs fire before auth is loaded

EXPORTS:
- useAuthReady

STATE:
- useState isReady: inferred = (
- React hooks: useState, useEffect
- Custom hooks called: useAuthReady, useAuthStore

INTERNAL IMPORTS:
- ../stores/authStore

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/hooks/useAuthReadyClient.ts
MFE: shared
TYPE: Hook
LINES: 21
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Client-Safe Auth Readiness Hook Wrapper for useAuthReady - MUST call the same hooks every render (Rules of Hooks). Never conditionally call useAuthReadyBase - that causes "Rendered fewer hooks than expected".

EXPORTS:
- useAuthReadyClient

STATE:
- Custom hooks called: useAuthReadyClient, useAuthReadyBase

INTERNAL IMPORTS:
- ./useAuthReady

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/hooks/useCustomers.ts
MFE: shared
TYPE: Hook
LINES: 70
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
React Query hooks for the customers domain. Thin wrappers over

EXPORTS:
- customersQueryKeys
- useCustomers
- useCustomer
- useCreateCustomer
- useDeleteCustomer
- Customer
- CustomerInput

STATE:
- useMutation calls: 2
- Custom hooks called: useCustomers, useCustomer, useCreateCustomer, useDeleteCustomer

INTERNAL IMPORTS:
- ../api/customers

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/hooks/useGlobalTheme.ts
MFE: shared
TYPE: Hook
LINES: 149
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useGlobalTheme

EXPORTS:
- useGlobalTheme

PROPS / TYPES:
interface GlobalThemeData {
  type: 'THEME_CHANGE'
  theme: Theme
  resolvedTheme: 'light' | 'dark'
}
type Theme = 'light' | 'dark' | 'system'

STATE:
- useState theme: Theme = 'system'
- useState resolvedTheme: 'light' | 'dark' = 'light'
- useState isMounted: inferred = false
- React hooks: useState, useEffect
- Custom hooks called: useGlobalTheme

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/hooks/useLazyLoad.ts
MFE: shared
TYPE: Hook
LINES: 37
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Lazy load component with Suspense wrapper

EXPORTS:
- useLazyLoad
- preloadComponent

STATE:
- Custom hooks called: useLazyLoad

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/hooks/useOptimizedFetch.ts
MFE: shared
TYPE: Hook
LINES: 104
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useOptimizedFetch

EXPORTS:
- useOptimizedFetch

PROPS / TYPES:
interface UseOptimizedFetchOptions {
  enabled?: boolean;
  ttl?: number; // Cache TTL in milliseconds
  refetchInterval?: number; // Auto refetch interval
  onSuccess?: (data: any) => void;
  onError?: (error: Error) => void;
}

STATE:
- useState data: T | null = null
- useState loading: inferred = false
- useState error: Error | null = null
- React hooks: useState, useRef, useCallback, useEffect
- Custom hooks called: useOptimizedFetch

INTERNAL IMPORTS:
- ../lib/api-cache
- ../lib/performance-monitor

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/hooks/usePermissions.ts
MFE: shared
TYPE: Hook
LINES: 47
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: usePermissions

EXPORTS:
- usePermissions

STATE:
- React hooks: useRef, useEffect, useMemo, useCallback
- Custom hooks called: usePermissions, useAuthStore

INTERNAL IMPORTS:
- ../stores/authStore
- ../lib/permissions
- ../lib/permission-sync

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/hooks/useProducts.ts
MFE: shared
TYPE: Hook
LINES: 42
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
React Query hooks for the products domain.

EXPORTS:
- productsQueryKeys
- useProducts
- useProduct
- Product

STATE:
- Custom hooks called: useProducts, useProduct

INTERNAL IMPORTS:
- ../api/products

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/api-client.ts
MFE: shared
TYPE: Util
LINES: 563
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Unified API Client Centralized API communication with JWT authentication Used across all micro-frontends

EXPORTS:
- default: apiClient
- apiUtils
- checkAPIHealth
- apiClient

PROPS / TYPES:
type JwtIdentity = { userId?: string

INTERNAL IMPORTS:
- ../stores/authStore
- ./tenant-resolver
- ./auth/tokenManager
- ./auth/hrmsAppBasePath
- ./auth/refreshManager
- ./auth-redirect

FEATURE STATUS:
□ console.log: 1 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/api-error-classifier.test.ts
MFE: shared
TYPE: Util
LINES: 32
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Util module: api-error-classifier.test

INTERNAL IMPORTS:
- ./api-error-classifier

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/api-error-classifier.ts
MFE: shared
TYPE: Util
LINES: 193
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Error Classifier Properly classifies errors to prevent false 503 errors Distinguishes between network errors, backend errors, and client errors

EXPORTS:
- ClassifiedError
- classifyError
- isNetworkError
- isRetryableError

PROPS / TYPES:
interface ClassifiedError {
  type: 'network' | 'backend' | 'auth' | 'client' | 'unknown'
  status: number
  message: string
  retryable: boolean
  originalError?: any
}

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/auth/hrmsAppBasePath.ts
MFE: shared
TYPE: Util
LINES: 21
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Same-origin base path for HRMS MFE: `/api/*`, `/api/auth/refresh`, etc. Must match NavigationContextHandler `window.__BASE_PATH__` and refresh flows.

EXPORTS:
- getHrmsAppBasePath

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/auth/refreshManager.ts
MFE: shared
TYPE: Util
LINES: 207
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Single-flight refresh: one /api/auth/refresh at a time; concurrent callers await the same promise. Controlled logout: only treat refresh 400/401 as invalid session.

EXPORTS:
- RefreshFailureReason
- RefreshResult
- extractAccessTokenFromRefreshPayload
- extractRefreshTokenFromRefreshPayload
- refreshAccessTokenSingleFlight
- logoutTriggered

PROPS / TYPES:
type RefreshFailureReason = | 'no_refresh_token'
type RefreshResult = | { ok: true

INTERNAL IMPORTS:
- ./tokenManager
- ./hrmsAppBasePath
- ../../stores/authStore

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/auth/tokenManager.ts
MFE: shared
TYPE: Util
LINES: 185
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Single source of truth for auth token storage keys (browser). All API layers should read/write tokens through this module to avoid Shell/MFE drift.

EXPORTS:
- ACCESS_TOKEN_STORAGE_KEYS
- getAccessToken
- getAccessTokenForCrossOriginHandoff
- setAccessToken
- getRefreshToken
- setRefreshToken
- readUserDataJson
- setUserDataJson
- clearTokenKeysOnly
- clearTokens

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/auth-redirect.ts
MFE: shared
TYPE: Util
LINES: 306
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Shared utility for redirecting to Shell login page Used across all microservices when token validation fails or 401 errors occur PRODUCTION-SAFE: Edge Runtime compatible, never throws, always returns valid URLs

EXPORTS:
- getShellLoginUrl
- redirectToShellLogin
- isTokenFormatValid
- validateJWTToken

INTERNAL IMPORTS:
- ../stores/authStore

FEATURE STATUS:
□ console.log: 1 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/backend-token-exchange.ts
MFE: shared
TYPE: Util
LINES: 122
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
@file Backend Token Exchange - Secure Token Transfer @purpose MFE-side client for secure token exchange API FORENSIC ANALYSIS FIX: Section 6 - Token Transfer & Security ADVANTAGES over URL params: - NO tokens in URLs - NO tokens in browser history - NO tokens in server logs - One-time use codes - Server-side validation - Automatic cleanup

EXPORTS:
- exchangeCodeForTokens
- hasExchangeCode
- getExchangeCode
- removeExchangeCodeFromUrl

API CALLS:
┌─ METHOD: POST
│  ENDPOINT: ${apiUrl}/api/auth/exchange-code
└─ STATUS: REAL

FEATURE STATUS:
□ console.log: 2 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/browser-api-headers.ts
MFE: shared
TYPE: Util
LINES: 51
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Browser-only: Authorization + X-Tenant-Id for same-origin /api/* (gateway contract). Used by HRMS MFE, shell, and any MFE calling Next API routes directly via fetch.

EXPORTS:
- getBrowserApiHeaders

INTERNAL IMPORTS:
- ./auth/tokenManager
- ../stores/authStore
- ./tenant-resolver

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/cache-manager.ts
MFE: shared
TYPE: Util
LINES: 558
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Cache Manager Implementation Supports: Redis, Memory, and Multi-tier caching strategies @module CacheManager @author HRMS Team @version 2.0.0

EXPORTS:
- CacheOptions
- CacheStats
- RedisCache
- MemoryCache
- MultiTierCache
- CACHE_TTL
- CACHE_PREFIX

PROPS / TYPES:
interface CacheOptions {
  ttl?: number // Time to live in seconds
  prefix?: string // Key prefix
  tags?: string[] // Cache tags for group invalidation
  serialize?: (value: any) => string
  deserialize?: (value: string) => any
}
interface CacheStats {
  hits: number
  misses: number
  sets: number
  deletes: number
  hitRate: number
  size?: number
}

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/circuit-breaker.ts
MFE: shared
TYPE: Util
LINES: 320
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Circuit Breaker Pattern Implementation Prevents cascading failures and provides graceful degradation States: CLOSED -> OPEN -> HALF_OPEN -> CLOSED @module CircuitBreaker @author HRMS Team @version 2.0.0

EXPORTS:
- default: CircuitBreaker
- CircuitState
- CircuitBreakerConfig
- CircuitBreakerStats
- CircuitBreakerError
- CircuitBreaker
- CIRCUIT_BREAKER_PRESETS

PROPS / TYPES:
interface CircuitBreakerConfig {
  failureThreshold: number // Number of failures before opening circuit
  successThreshold: number // Number of successes to close circuit from half-open
  timeout: number // Time in ms to wait before attempting recovery
  resetTimeout?: number // Time in ms before resetting failure count
  onStateChange?: (from: CircuitState, to: CircuitState) => void
  onFailure?: (error: Error) => void
  onSuccess?: () => void
}
interface CircuitBreakerStats {
  state: CircuitState
  failures: number
  successes: number
  totalRequests: number
  lastFailureTime?: number
  lastSuccessTime?: number
  nextAttemptTime?: number
}

FEATURE STATUS:
□ console.log: 4 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/cross-module-navigation.ts
MFE: shared
TYPE: Util
LINES: 270
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Cross-Module Navigation Utilities Helper functions for navigating between micro-frontends Production-ready: Uses environment variables for module URLs Each module should be deployed on separate app services with their own URLs

EXPORTS:
- getModuleUrl
- buildModuleUrl
- buildModuleAbsoluteUrl
- navigateToModule
- getModuleReferrer
- navigateBackToReferrer
- ModuleType

INTERNAL IMPORTS:
- ../types/module

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/fetch-with-browser-auth.ts
MFE: shared
TYPE: Util
LINES: 37
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Browser fetch with credentials + Authorization + X-Tenant-Id (same-origin /api and cross-origin API URLs). On the server, delegates to plain fetch with the same init (no auth headers).

EXPORTS:
- fetchWithBrowserAuth

INTERNAL IMPORTS:
- ./browser-api-headers

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/hrms-nav-access.ts
MFE: shared
TYPE: Util
LINES: 120
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
HRMS / Shell navigation tier hints. Tier is permission-driven for user objects (effective permission codes from backend/JWT). Legacy {@link getNavTierFromRole} remains for callers that map free-text role strings explicitly.

EXPORTS:
- NavTier
- NavUserLike
- getNavTierFromRole
- getNavTier
- getNavTierForUser
- canSeeNavItem

PROPS / TYPES:
type NavTier = 'employee' | 'manager' | 'hr' | 'admin'
type NavUserLike = { role?: string | null

INTERNAL IMPORTS:
- ./permissions

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/jts/build-task-list-query.ts
MFE: shared
TYPE: Util
LINES: 58
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Canonical JTS task list query params for browser + proxies. Maps legacy frontend keys to backend-friendly names.

EXPORTS:
- TaskListFilterInput
- appendTaskListFilters

PROPS / TYPES:
type TaskListFilterInput = {

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/jts/domain-contract.ts
MFE: shared
TYPE: Util
LINES: 349
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Canonical JTS domain contract — enums, DTO sketches, event/notification keys. Use with HRMS `task.types.ts` / backend OpenAPI; extend Task via intersection where needed. @module @etelios/shared/lib/jts/domain-contract

EXPORTS:
- JTS_TASK_STATUSES
- JtsTaskStatus
- JTS_TASK_PRIORITIES
- JtsTaskPriority
- JTS_TASK_SOURCES
- JtsTaskSource
- JTS_APPROVAL_TYPES
- JtsApprovalType
- JTS_APPROVAL_DECISION_STATUSES
- JtsApprovalDecisionStatus
- JTS_BLOCKER_TYPES
- JtsBlockerType
- JtsTaskDependencyEdge
- JtsTaskBlocker
- JtsSubtask
- JTS_RECURRENCE_FREQUENCIES
- JtsRecurrenceFrequency
- JtsRecurrenceRule
- JtsExtensionRequest
- JTS_TIMELINE_EVENT_TYPES
- JtsTimelineEventType
- JtsTimelineEvent
- JTS_NOTIFICATION_EVENTS
- JtsNotificationEvent
- JtsNotificationChannel
- JTS_ESCALATION_LEVELS
- JtsEscalationLevel
- JTS_ESCALATION_ROUTING_LABELS
- JtsEscalationRoutingLabel
- JtsIdentityMap
- JtsApiErrorBody
- JTS_TASK_LIST_FILTER_KEYS
- JtsTaskListFilterKey
- JtsQualityCriterion
- JtsQualityScorecard
- JtsGoalLink
- JtsShiftHandover
- JtsTaskTypePolicy
- JTS_RBAC_ROLES
- JtsRbacRole
- JTS_TASK_ACTIONS
- JtsTaskAction
- JtsPermissionMatrix

PROPS / TYPES:
interface JtsTaskDependencyEdge {
  taskId: string
  dependsOnTaskId: string
  /** If true, this task cannot complete until depends-on is COMPLETED (or waived). */
  hard: boolean
}
interface JtsTaskBlocker {
  id: string
  taskId: string
  blockerType: JtsBlockerType
  dependencyTaskIds: string[]
  blockedReason?: string
  blockedAt: string
  unblockedAt?: string
  unblockedByEmployeeId?: string
}
interface JtsSubtask {
  id: string
  taskId: string
  title: string
  order: number
  completed: boolean
  completedAt?: string
  completedByEmployeeId?: string
  requiredForParentCompletion?: boolean
}
interface JtsRecurrenceRule {
  id: string
  tenantId: string
  frequency: JtsRecurrenceFrequency
  /** Cron when frequency === CRON */
  cronExpression?: string
  timezone: string
  /** ISO weekdays 1–7 or bitmask — backend defines */
  byWeekday?: number[]
  byMonthDay?: number
  endsAt?: string
  templateTaskId?: string
}
interface JtsExtensionRequest {
  id: string
  taskId: string
  requestedByEmployeeId: string
  previousDueAt: string
  requestedDueAt: string
  reason: string
  status: JtsApprovalDecisionStatus
  decidedByEmployeeId?: string
  decidedAt?: string
  extensionCountForTask: number
}
interface JtsTimelineEvent {
  id: string
  taskId: string
  type: JtsTimelineEventType
  at: string
  actorEmployeeId?: string
  actorRole?: string
  payload?: Record<string, unknown>
  immutable: true
}
interface JtsIdentityMap {
  /** Auth subject from token */
  userId: string
  /** HR / workforce employee document id used in task.assignee */
  employeeId: string
  /** Optional display employee code */
  employeeCode?: string
}
interface JtsApiErrorBody {
  success: false
  code: string
  message: string
  details?: Record<string, unknown>
  traceId?: string
}
interface JtsQualityCriterion {
  id: string
  label: string
  weight: number
  maxScore: number
}
interface JtsQualityScorecard {
  taskId: string
  criteria: JtsQualityCriterion[]
  scores: Record<string, number>
  reviewerEmployeeId: string
  comments?: string
  submittedAt: string
}
interface JtsGoalLink {
  goalId: string
  kraId?: string
  weightTowardGoal?: number
}
interface JtsShiftHandover {
  fromShiftId: string
  toShiftId: string
  taskIds: string[]
  notes?: string
  at: string
}
interface JtsTaskTypePolicy {
  taskTypeId: string
  whoCanCreate: string[]
  whoCanAssign: string[]
  defaultPriority: JtsTaskPriority
  defaultSlaMinutes: number
  requiresApprovalToCreate: boolean
  requiresEvidenceOnComplete: boolean
  requiresTimer: boolean
  autoEscalationPath: JtsEscalationRoutingLabel[]
  completionReviewRequired: boolean
  allowedApprovalTypes: JtsApprovalType[]
}
type JtsTaskStatus = (typeof JTS_TASK_STATUSES)[number]
type JtsTaskPriority = (typeof JTS_TASK_PRIORITIES)[number]
type JtsTaskSource = (typeof JTS_TASK_SOURCES)[number]
type JtsApprovalType = (typeof JTS_APPROVAL_TYPES)[number]
type JtsApprovalDecisionStatus = (typeof JTS_APPROVAL_DECISION_STATUSES)[number]
type JtsBlockerType = (typeof JTS_BLOCKER_TYPES)[number]
type JtsRecurrenceFrequency = (typeof JTS_RECURRENCE_FREQUENCIES)[number]
type JtsTimelineEventType = (typeof JTS_TIMELINE_EVENT_TYPES)[number]
type JtsNotificationEvent = (typeof JTS_NOTIFICATION_EVENTS)[number]
type JtsNotificationChannel = 'IN_APP' | 'EMAIL' | 'SMS' | 'WHATSAPP' | 'PUSH'
type JtsEscalationLevel = (typeof JTS_ESCALATION_LEVELS)[number]
type JtsEscalationRoutingLabel = (typeof JTS_ESCALATION_ROUTING_LABELS)[number]
type JtsTaskListFilterKey = (typeof JTS_TASK_LIST_FILTER_KEYS)[number]
type JtsRbacRole = (typeof JTS_RBAC_ROLES)[number]
type JtsTaskAction = (typeof JTS_TASK_ACTIONS)[number]
type JtsPermissionMatrix = Record<JtsRbacRole, Partial<Record<JtsTaskAction, boolean>>>

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/jts/index.ts
MFE: shared
TYPE: Util
LINES: 18
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Util module: index

EXPORTS:
- resolveJtsBaseUrl
- appendTaskListFilters
- type TaskListFilterInput
- JTS_DEFAULT_TRANSITION_MATRIX
- findTransitionRules
- canTransition
- allowedRolesForTransition
- getAllowedNextStatuses
- type JtsTransitionRule
- type CanTransitionContext
- JTS_DEFAULT_PERMISSION_MATRIX
- isActionAllowed
- mergePermissionMatrix

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/jts/permission-matrix.ts
MFE: shared
TYPE: Util
LINES: 125
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Default JTS permission matrix (illustrative). Tenant/backend may override. true = allowed; false/undefined = deny.

EXPORTS:
- JTS_DEFAULT_PERMISSION_MATRIX
- isActionAllowed
- mergePermissionMatrix

INTERNAL IMPORTS:
- ./domain-contract

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/jts/resolve-jts-base-url.ts
MFE: shared
TYPE: Util
LINES: 23
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Normalize NEXT_PUBLIC_JTS_API_URL so jtsClient paths like `/jts/tasks` compose once. * Rules: - Strip trailing slashes. - If base already ends with `/jts`, do not append `/jts` again in callers (callers use `/tasks` only) — this helper returns base WITHOUT a trailing `/jts` for the common pattern base + `/jts/...`. - If base ends with `/api`, result is `.../api` → full URL `.../api/jts/tasks` ✅ - If base is origin only `https://host`, result `https://host` → `https://host/jts/tasks` ✅

EXPORTS:
- resolveJtsBaseUrl

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/jts/transition-guards.ts
MFE: shared
TYPE: Util
LINES: 96
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
One allowed transition row (product + API should match).

EXPORTS:
- JtsTransitionRule
- JTS_DEFAULT_TRANSITION_MATRIX
- CanTransitionContext
- findTransitionRules
- canTransition
- allowedRolesForTransition
- getAllowedNextStatuses

PROPS / TYPES:
interface JtsTransitionRule {
  from: JtsTaskStatus
  to: JtsTaskStatus
  /** Who may trigger; empty = system/automatic only */
  actorRoles: JtsRbacRole[]
  /** Requires approval step before landing in `to` */
  requiresApproval: boolean
  /** System-generated (scheduler, SLA engine, recurrence) */
  automatic: boolean
  notes?: string
}
interface CanTransitionContext {
  actorRole: JtsRbacRole
  /** If true, skip role check (system job) */
  system?: boolean
}

INTERNAL IMPORTS:
- ./domain-contract

FEATURE STATUS:
□ Hardcoded array (likely mock data)
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/navigation-sdk.ts
MFE: shared
TYPE: Util
LINES: 581
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
@file Navigation SDK - Shell-Owned Navigation Coordination @architecture Industry-standard MFE navigation with explicit intent system PROBLEM SOLVED (from forensic analysis): - Section 1: Split-brain navigation ownership - Section 3: Distributed navigation decisions - Section 4: MFEs calling router.back() blindly - Section 9: No centralized navigation contract DESIGN PRINCIPLES: 1. Shell is the SINGLE navigation authority 2. MFEs emit navigation INTENTS, Shell executes 3. All cross-app navigatio

EXPORTS:
- NavigationIntent
- MFEModule
- NavigationContext
- NavigationEvent
- NAV_PARAMS
- NavigationContextManager
- MFENavigator
- ShellNavigationCoordinator
- createMFENavigator
- isShellEnvironment
- getCurrentModule

PROPS / TYPES:
interface NavigationContext {
  sourceUrl: string              // Full URL of the page that navigated to MFE
  sourceModule: MFEModule         // Which module initiated navigation
  timestamp: number               // When navigation occurred
  userId?: string                 // User context
  userRole?: string               // User role for routing decisions
  metadata?: Record<string, any>  // Additional context
}
interface NavigationEvent {
  intent: NavigationIntent
  from: {
  module: MFEModule
  path: string
  timestamp: number
  }
}
type NavigationIntent = | { type: 'BACK_TO_SOURCE'
type MFEModule = | 'shell'

INTERNAL IMPORTS:
- ../types/module
- ./cross-module-navigation
- ./auth/tokenManager

FEATURE STATUS:
□ console.log: 8 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/permissions.test.ts
MFE: shared
TYPE: Util
LINES: 139
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Util module: permissions.test

INTERNAL IMPORTS:
- ./permissions

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/permissions.ts
MFE: shared
TYPE: Util
LINES: 452
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Backend-driven effective permissions only. No role→permission matrix. Codes come from JWT claims and/or GET /api/permission/user/:id (authoritative replace, not role matrix).

EXPORTS:
- parseEffectiveCodesFromPermissionPayload
- parsePermRevFromPermissionPayload
- parseEffectiveCodesFromJwtToken
- mergePermissionsFromJwtPayload
- effectivePermissionSet
- hasWildcard
- hasPermission
- hasAnyPermission
- legacyResourceActionPermissionAliases
- userCanAccessResourceAction
- coalesceEffectivePermissionStrings
- moduleResourceActionPermissionAliases
- normalizeRoutePathForRbac
- routePermissionAliasesForPath
- userCanAccessRouteByPermissions
- canAccessRouteWithUserPermissions
- TENANT_ADMIN_AREA_PERMISSION_CODES
- PLATFORM_SUPER_ADMIN_PERMISSION_CODES
- PLATFORM_SUPER_ADMIN_IDENTITY_CODES
- parseDefaultLandingPath
- explicitShellPathFromRole
- canAccessTenantAdminArea
- resolvePostLoginShellPath
- STORE_DASHBOARD_ROUTE_PERMISSION_CODES
- canAccessStoreDashboard

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/rate-limiter.ts
MFE: shared
TYPE: Util
LINES: 338
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Rate Limiter Implementation Supports: Redis-based, Memory-based, and Sliding Window algorithms @module RateLimiter @author HRMS Team @version 2.0.0

EXPORTS:
- RateLimitConfig
- RateLimitResult
- RedisRateLimiter
- MemoryRateLimiter
- MultiTierRateLimiter
- getRateLimitIdentifier
- getRateLimitIdentifierByUser
- getRateLimitIdentifierByApiKey
- RATE_LIMIT_PRESETS

PROPS / TYPES:
interface RateLimitConfig {
  windowMs: number // Time window in milliseconds
  maxRequests: number // Max requests per window
  keyPrefix?: string // Redis key prefix
  skipSuccessfulRequests?: boolean // Don't count successful requests
  skipFailedRequests?: boolean // Don't count failed requests
  message?: string // Error message when rate limited
  statusCode?: number // HTTP status code (default: 429)
}
interface RateLimitResult {
  allowed: boolean
  remaining: number
  resetTime: number
  retryAfter?: number
}

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/rbac.test.ts
MFE: shared
TYPE: Util
LINES: 14
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Util module: rbac.test

INTERNAL IMPORTS:
- ./rbac

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/rbac.ts
MFE: shared
TYPE: Util
LINES: 57
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
RBAC types and legacy resource/action gates. Effective permission codes live in user.permissions (JWT + GET /api/permission/user/:id).

EXPORTS:
- PermissionAction
- PermissionResource
- Permission
- UserRole
- getPermissionsForRole
- canAccess

PROPS / TYPES:
interface Permission {
  resource: PermissionResource
  action: PermissionAction
}
type PermissionAction = 'read' | 'write' | 'delete' | 'admin'
type PermissionResource = | 'attendance'
type UserRole = | 'super-admin'

INTERNAL IMPORTS:
- ./permissions

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/redis-client.ts
MFE: shared
TYPE: Util
LINES: 131
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Redis Client Configuration Shared Redis client for all services @module RedisClient @author HRMS Team @version 2.0.0

EXPORTS:
- getRedisClient
- isRedisConnected
- closeRedis
- testRedisConnection

FEATURE STATUS:
□ console.log: 8 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/report-hub-catalog.ts
MFE: shared
TYPE: Util
LINES: 133
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
How the Shell "Reports" area should open this entry. - `shell-iframe`: stay on Shell under `/reports/*` and embed the Financial MFE (legacy consolidated UI). - `native-module`: open the owning MFE route (same-origin relative or full URL via `buildModuleUrl`).

EXPORTS:
- ReportHubPresentation
- ReportHubCatalogEntry
- REPORT_HUB_CATALOG
- reportHubShellPath

PROPS / TYPES:
type ReportHubPresentation = 'shell-iframe' | 'native-module'
type ReportHubCatalogEntry = {

INTERNAL IMPORTS:
- ../types/module

FEATURE STATUS:
□ Hardcoded array (likely mock data)
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/request-queue.ts
MFE: shared
TYPE: Util
LINES: 297
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Request Queue Manager Manages concurrent API requests with priority support @module RequestQueue @author HRMS Team @version 2.0.0

EXPORTS:
- default: RequestQueue
- RequestPriority
- QueuedRequest
- QueueStats
- RequestQueue
- getGlobalQueue
- enqueueRequest

PROPS / TYPES:
interface QueueStats {
  pending: number
  running: number
  completed: number
  failed: number
  totalProcessed: number
  averageWaitTime: number
  averageProcessTime: number
}

FEATURE STATUS:
□ console.log: 1 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/secure-token-transfer.ts
MFE: shared
TYPE: Util
LINES: 205
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Secure Token Transfer Utilities SECURITY: Prevents token exposure in URLs by using one-time codes Strategy: 1. Generate a short-lived one-time code 2. Store token in sessionStorage with that code 3. Pass only the code in URL (not the actual token) 4. Exchange code for token immediately 5. Remove code from URL

EXPORTS:
- storeTokenWithCode
- exchangeCodeForToken
- removeCodeFromUrl
- hasCodeInUrl
- getCodeFromUrl

FEATURE STATUS:
□ console.log: 4 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/shell-referrer-from-permissions.ts
MFE: shared
TYPE: Util
LINES: 109
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Shell back-home / iframe referrer URLs from effective permission codes (aligned with post-login routing).

EXPORTS:
- BrowserStoredUser
- hydrateUserPermissionsFromBrowserStorage
- resolveShellReferrerUrl
- isShellMfeRedirectGatewayPath
- resolveShellReferrerUrlFromBrowserStorage

PROPS / TYPES:
type BrowserStoredUser = { permissions?: unknown

INTERNAL IMPORTS:
- ./permissions

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/tenant-resolver.test.ts
MFE: shared
TYPE: Util
LINES: 21
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Util module: tenant-resolver.test

INTERNAL IMPORTS:
- ./tenant-resolver

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/tenant-resolver.ts
MFE: shared
TYPE: Util
LINES: 257
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
TENANT RESOLVER (SECURITY-CRITICAL) Single source of truth for tenant identification. Derives tenant ONLY from decoded JWT token. FORBIDDEN: - Email-based tenant inference - localStorage-based tenant lookup - URL/subdomain-based tenant - Last-used tenant fallback FAIL-FAST: - Throws on missing token - Throws on invalid token - Throws on missing tenantId (non-super-admin) - Throws on expired token

EXPORTS:
- TenantInfo
- TenantResolutionError
- TenantResolverError
- normalizeTenantIdValue
- extractTenantIdFromClaims
- resolveTenantFromToken
- resolveTenantSafe
- normalizeTenantIdForUpstream

PROPS / TYPES:
interface TenantInfo {
  tenantId: string
  isSuperAdmin: boolean
  userId: string
  userEmail: string
}

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/token-transfer.ts
MFE: shared
TYPE: Util
LINES: 216
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Token Transfer Utilities Handles secure token transfer across micro-frontends Strategy: 1. URL params (for redirects) - already implemented 2. BroadcastChannel (for cross-tab/origin communication) 3. localStorage (for persistence) - already implemented

EXPORTS:
- getTokenBroadcastChannel
- transferTokenToMFE
- receiveTokenFromMFE

INTERNAL IMPORTS:
- ./auth/tokenManager

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/middleware/cache-middleware.ts
MFE: shared
TYPE: Middleware
LINES: 254
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Cache Middleware for Next.js API Routes Adds HTTP cache headers and response caching @module CacheMiddleware @author HRMS Team @version 2.0.0

EXPORTS:
- default: createCacheMiddleware
- CacheControl
- CacheMiddlewareOptions
- createCacheMiddleware
- cacheStrategies
- setCacheHeaders

PROPS / TYPES:
interface CacheControl {
  public?: boolean
  private?: boolean
  maxAge?: number // seconds
  sMaxAge?: number // seconds (for shared caches)
  staleWhileRevalidate?: number // seconds
  staleIfError?: number // seconds
  mustRevalidate?: boolean
  noCache?: boolean
  noStore?: boolean
  immutable?: boolean
}
interface CacheMiddlewareOptions {
  cacheControl?: CacheControl
  etag?: boolean
  vary?: string[]
  skip?: (req: NextRequest) => boolean
}

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/middleware/rate-limit-middleware.ts
MFE: shared
TYPE: Middleware
LINES: 136
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Rate Limiting Middleware for Next.js API Routes @module RateLimitMiddleware @author HRMS Team @version 2.0.0

EXPORTS:
- default: createRateLimitMiddleware
- RateLimitMiddlewareOptions
- createRateLimitMiddleware
- rateLimitStrategies

PROPS / TYPES:
interface RateLimitMiddlewareOptions {
  identifier?: (req: NextRequest) => string | Promise<string>
  onRateLimited?: (req: NextRequest, result: RateLimitResult) => NextResponse
  skip?: (req: NextRequest) => boolean | Promise<boolean>
  keyGenerator?: (req: NextRequest) => string
}

INTERNAL IMPORTS:
- ../lib/rate-limiter

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/providers/PermissionProvider.tsx
MFE: shared
TYPE: Provider
LINES: 41
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
1) Re-hydrates auth from `user_data` + token if the store bootstrapped too early. 2) Loads effective permissions: JWT merge + optional GET /api/permission/user/:id. * Wrap the root of **shell**, **HRMS**, and every MFE that uses `@etelios/shared` auth or `ProtectedByPermissions`.

EXPORTS:
- PermissionProvider

STATE:
- React hooks: useRef, useEffect
- Custom hooks called: useAuthStore

INTERNAL IMPORTS:
- ../stores/authStore
- ../lib/permission-sync

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/services/dashboard/index.ts
MFE: shared
TYPE: Service
LINES: 9
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Dashboard Service - Main Export

EXPORTS:
- WidgetRegistry
- initializeDefaultWidgets
- DashboardWidget

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/services/dashboard/widget-registry.ts
MFE: shared
TYPE: Service
LINES: 190
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Dashboard Widget Registry Central system for managing and filtering dashboard widgets based on permissions

EXPORTS:
- DashboardWidget
- WidgetRegistry
- initializeDefaultWidgets

PROPS / TYPES:
interface DashboardWidget {
  id: string
  title: string
  description?: string
  component: string // Component name/path
  alwaysVisible?: boolean // Basic features - always show
  permission?: {
  module: string
  resource: string
  action: string
  }
  order?: number // Display order
  category?: 'basic' | 'module' | 'analytics' | 'reports' | 'admin'
  icon?: string
  color?: string
  size?: 'small' | 'medium' | 'large' | 'full'
}
type User = any

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/services/index.ts
MFE: shared
TYPE: Service
LINES: 4
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Export all services

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/services/organization/cache.service.ts
MFE: shared
TYPE: Service
LINES: 234
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Organization Cache Service Manages caching for organization data with automatic invalidation

EXPORTS:
- CacheEntry
- OrganizationCacheService

INTERNAL IMPORTS:
- ./types
- ./hierarchy.service

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/services/organization/department.service.ts
MFE: shared
TYPE: Service
LINES: 356
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Department Service Handles Department CRUD operations and relationships

EXPORTS:
- DepartmentService

INTERNAL IMPORTS:
- ./types
- ./validation.service

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/services/organization/employee.service.ts
MFE: shared
TYPE: Service
LINES: 460
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Employee Service Handles Employee CRUD operations and relationships

EXPORTS:
- EmployeeService

INTERNAL IMPORTS:
- ./types
- ./validation.service
- ./department.service

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/services/organization/hierarchy.service.ts
MFE: shared
TYPE: Service
LINES: 480
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hierarchy Service Builds and manages organization hierarchy (Department + Employee)

EXPORTS:
- HierarchyService

INTERNAL IMPORTS:
- ./types
- ./department.service
- ./employee.service

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/services/organization/index.ts
MFE: shared
TYPE: Service
LINES: 27
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Organization Service - Main Export Unified service layer for Department, Employee, and Hierarchy management

EXPORTS:
- DepartmentService
- EmployeeService
- HierarchyService
- OrganizationValidationService
- OrganizationCacheService
- Department
- Employee
- OrgNode
- OrgHierarchy
- ValidationResult
- DepartmentCreateData
- EmployeeCreateData

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/services/organization/types.ts
MFE: shared
TYPE: Service
LINES: 133
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Organization Service Types Core data models for Department, Employee, and Hierarchy

EXPORTS:
- Department
- Employee
- OrgNode
- OrgHierarchy
- ValidationResult
- DepartmentCreateData
- EmployeeCreateData

PROPS / TYPES:
interface Department {
  id: string
  name: string
  code: string
  managerId?: string          // Employee ID (not name)
  manager?: Employee          // Populated from managerId
  parentDepartmentId?: string // For nested departments
  parentDepartment?: Department
  location?: string
  phone?: string
  email?: string
  established?: string
  description?: string
  budget?: number
  status: 'Active' | 'Inactive'
  employeeCount?: number      // Computed
  createdAt: string
  updatedAt: string
}
interface Employee {
  id: string
  employeeId: string
  name: string
  fullName?: string
  firstName?: string
  lastName?: string
  email: string
  phone?: string
  departmentId: string        // Required - FK to Department
  department?: Department     // Populated
  reportingManagerId?: string // Employee ID (not name)
  reportingManager?: Employee // Populated
  reportingManagerName?: string // For backward compatibility
  role: string
  designation: string
  permissions?: any[]
  customPermissions?: any[]
  joiningDate?: string
  doj?: string
  status: 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE' | 'TERMINATED'
  workLocation?: {
  storeId?: string
  storeName?: string
  city?: string
  state?: string
}
interface OrgNode {
  id: string
  name: string
  type: 'department' | 'employee'
  department?: Department
  employee?: Employee
  children: OrgNode[]
  level: number
  directReports?: number
  totalTeamSize?: number
}
interface OrgHierarchy {
  departments: Department[]
  employees: Employee[]
  tree: OrgNode[]
  departmentTree: OrgNode[]
  employeeTree: OrgNode[]
  combinedTree: OrgNode[]
}
interface ValidationResult {
  valid: boolean
  errors: string[]
  warnings: string[]
}
interface DepartmentCreateData {
  name: string
  code: string
  managerId?: string
  parentDepartmentId?: string
  location?: string
  phone?: string
  email?: string
  established?: string
  description?: string
  budget?: number
  status?: 'Active' | 'Inactive'
}
interface EmployeeCreateData {
  employeeId: string
  name: string
  email: string
  phone?: string
  departmentId: string
  reportingManagerId?: string
  role: string
  designation: string
  joiningDate?: string
  status?: 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE' | 'TERMINATED'
  workLocation?: {
  storeId?: string
  city?: string
  state?: string
  }
}

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/services/organization/validation.service.ts
MFE: shared
TYPE: Service
LINES: 338
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Organization Validation Service Validates Department, Employee, and Hierarchy relationships

EXPORTS:
- OrganizationValidationService

INTERNAL IMPORTS:
- ./types

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/stores/authStore.ts
MFE: shared
TYPE: Store
LINES: 465
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
SECURITY-HARDENED AUTH STORE Multi-tenant authentication state management with STRICT tenant isolation. SECURITY GUARANTEES: - TenantId ALWAYS derived from JWT token (never localStorage/email) - User cannot exist without tenantId (except super-admin) - Token is single source of truth - Rehydration validates tenant consistency - Mock tokens are rejected

EXPORTS:
- User
- useAuthStore
- syncAuthFromBrowserStorageIfNeeded
- useAuth

PROPS / TYPES:
interface User {
  id: string
  email: string
  name: string
  role: string
  permissions: string[]
  tenantId: string  // ✅ REQUIRED (not optional)
  avatar?: string
  lastLogin?: string
  /** HR employee id (for attendance/clock-in); may differ from auth id */
  employeeId?: string
  /** Snake_case alias from some APIs */
  employee_id?: string
  /** Store id (for daily sales entry); from backend profile */
  storeId?: string
  storeName?: string
  companyId?: string
  companyName?: string
  /** Enabled module ids for shell navigation / access checks */
  modules?: Array<string | { id?: string }>
  /** Backend permission revision (JWT or GET /api/permission/user/:id) */
  permRev?: number
}
interface AuthState {
  user: User | null
  token: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  loading: boolean
  isReady: boolean
  setUser: (user: User) => void
  setToken: (token: string) => void
  setRefreshToken: (token: string) => void
  setAuth: (user: User, token: string, refreshToken: string) => void
  logout: () => void
  setLoading: (loading: boolean) => void
  waitForAuth: () => Promise<void>
  normalizeRole: (role: string | undefined) => string | null
}

STATE:
- Custom hooks called: useAuth, useAuthStore

INTERNAL IMPORTS:
- ../lib/tenant-resolver
- ../lib/auth/tokenManager
- ../lib/permissions

FEATURE STATUS:
□ console.log: 2 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/stores/index.ts
MFE: shared
TYPE: Store
LINES: 14
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Unified Stores Export all Zustand stores

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/stores/timer-store.ts
MFE: shared
TYPE: Store
LINES: 25
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Global timer store for managing active timer state across the application This allows the timer widget to persist across page navigation

EXPORTS:
- ActiveTimerState
- useTimerStore

PROPS / TYPES:
interface ActiveTimerState {
  taskId: string
  taskTitle: string
  startedAt: string // ISO string
}
interface TimerStore {
  activeTimer?: ActiveTimerState
  setActiveTimer: (timer: ActiveTimerState) => void
  clearTimer: () => void
}

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE


--- SHARED DEEP AUDIT COMPLETE: 133 files (32 script + 101 enhanced) ---


# PHASE 2: packages/shell


## Tier 1 entries (middleware, lib/, app/api/, layout, page, stores, contexts, providers, configs)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/admin/activities/route.ts
MFE: shell
TYPE: API
LINES: 10
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/admin/analytics/route.ts
MFE: shell
TYPE: API
LINES: 10
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/admin/audit/permissions/route.ts
MFE: shell
TYPE: API
LINES: 117
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/admin/audit/permissions - Get permission audit logs

EXPORTS:
- GET

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockLogs
□ console.log: 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/admin/audit/route.ts
MFE: shell
TYPE: API
LINES: 10
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/admin/backup/route.ts
MFE: shell
TYPE: API
LINES: 10
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/admin/companies/route.ts
MFE: shell
TYPE: API
LINES: 10
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/admin/modules/assign/route.ts
MFE: shell
TYPE: API
LINES: 165
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
POST /api/admin/modules/assign - Assign module to tenant

EXPORTS:
- POST
- DELETE

FEATURE STATUS:
□ console.log: 4 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/admin/modules/route.ts
MFE: shell
TYPE: API
LINES: 10
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/admin/permissions/assign/route.ts
MFE: shell
TYPE: API
LINES: 197
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
POST /api/admin/permissions/assign - Assign permissions to user or role

EXPORTS:
- POST
- PUT

FEATURE STATUS:
□ console.log: 4 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/admin/permissions/delegate/route.ts
MFE: shell
TYPE: API
LINES: 105
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
POST /api/admin/permissions/delegate - Delegate permissions from one user to another

EXPORTS:
- POST

FEATURE STATUS:
□ console.log: 2 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/admin/permissions/route.ts
MFE: shell
TYPE: API
LINES: 10
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/admin/settings/route.ts
MFE: shell
TYPE: API
LINES: 36
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET
- PUT

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/admin/tenants/route.ts
MFE: shell
TYPE: API
LINES: 241
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
POST /api/admin/tenants - Create new tenant

EXPORTS:
- POST
- GET

FEATURE STATUS:
□ console.log: 2 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/admin/users/[id]/modules/route.ts
MFE: shell
TYPE: API
LINES: 173
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
POST /api/admin/users/[id]/modules - Assign modules to user

EXPORTS:
- POST
- PUT

FEATURE STATUS:
□ console.log: 4 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/admin/users/[id]/route.ts
MFE: shell
TYPE: API
LINES: 89
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET
- PUT
- DELETE

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/admin/users/route.ts
MFE: shell
TYPE: API
LINES: 84
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET
- POST

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/analytics/route.ts
MFE: shell
TYPE: API
LINES: 10
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/attendance/[id]/route.ts
MFE: shell
TYPE: API
LINES: 101
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
PATCH /api/attendance/:id Update attendance record (e.g. set checkOut). Used by dashboard Check Out button.

EXPORTS:
- PATCH

INTERNAL IMPORTS:
- @/lib/backend-api-config

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/attendance/check-in/route.ts
MFE: shell
TYPE: API
LINES: 245
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
POST /api/attendance/check-in Proxies to attendance-service; empty-string GPS fields are stripped so backend can apply policy.

EXPORTS:
- dynamic
- POST

API CALLS:
┌─ METHOD: POST
│  ENDPOINT: ${HRMS_URL}/api/attendance/check-in
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared
- @/lib/backend-api-config

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/attendance/check-out/route.ts
MFE: shell
TYPE: API
LINES: 186
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
POST /api/attendance/check-out Shell proxy for clock out. Forwards to backend; tries multiple path variants.

EXPORTS:
- dynamic
- POST

INTERNAL IMPORTS:
- @/lib/backend-api-config

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/attendance/clock-in/route.ts
MFE: shell
TYPE: API
LINES: 328
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Optional: point clock-in to a different backend (e.g. attendance service)

EXPORTS:
- dynamic
- POST

INTERNAL IMPORTS:
- @/lib/backend-api-config

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/attendance/history/route.ts
MFE: shell
TYPE: API
LINES: 78
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/attendance/history — same contract as HRMS proxy

EXPORTS:
- dynamic
- GET

INTERNAL IMPORTS:
- @/lib/backend-api-config
- @/lib/shell-upstream-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/attendance/leave/route.ts
MFE: shell
TYPE: API
LINES: 70
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Proxy GET/POST /api/attendance/leave from Shell to HRMS MFE. Leaves page calls this when app is loaded in Shell (e.g. localhost:3000). Without this route, Shell would 404 and leaves list would fail.

EXPORTS:
- GET
- POST

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/attendance/route.ts
MFE: shell
TYPE: API
LINES: 334
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/attendance - Get attendance data

EXPORTS:
- dynamic
- GET
- POST

INTERNAL IMPORTS:
- @/lib/backend-api-config

FEATURE STATUS:
□ console.log: 6 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/attendance/stats/route.ts
MFE: shell
TYPE: API
LINES: 74
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/attendance/stats - Get attendance stats for employee (Shell dashboard) Proxies to backend. Returns empty stats when backend unavailable or 403.

EXPORTS:
- dynamic
- GET

INTERNAL IMPORTS:
- @/lib/backend-api-config

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/attendance/summary/route.ts
MFE: shell
TYPE: API
LINES: 109
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/attendance/summary — requires startDate & endDate (ISO), same as HRMS

EXPORTS:
- dynamic
- GET

INTERNAL IMPORTS:
- @/lib/backend-api-config
- @/lib/shell-upstream-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/attendance/today/route.ts
MFE: shell
TYPE: API
LINES: 202
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Check if a record has check-in and no check-out (open session). Supports guide shape: check_in_time, check_out_time.

EXPORTS:
- dynamic
- GET

INTERNAL IMPORTS:
- @/lib/backend-api-config
- @/lib/shell-upstream-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/attendance/track-location/route.ts
MFE: shell
TYPE: API
LINES: 173
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
POST /api/attendance/track-location PURPOSE: Check if employee is within geofence, handle grace period FRONTEND CALLS THIS: Every 30 seconds when employee is clocked in REQUEST BODY: { latitude: number, longitude: number } EXPECTED BACKEND RESPONSE: { success: true, data: { action: 'none' | 'warning' | 'logout', withinGeofence: boolean, gracePeriodRemaining?: number, // minutes distance?: number, // meters message?: string } }

EXPORTS:
- dynamic
- POST

INTERNAL IMPORTS:
- @/lib/backend-api-config

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/audit/route.ts
MFE: shell
TYPE: API
LINES: 10
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/auth/activity/route.ts
MFE: shell
TYPE: API
LINES: 10
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/auth/change-password/route.ts
MFE: shell
TYPE: API
LINES: 203
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration

EXPORTS:
- POST

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ console.log: 2 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/auth/exchange-code/route.ts
MFE: shell
TYPE: API
LINES: 59
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
@file Token Exchange API - Backend Token Transfer

EXPORTS:
- POST
- GET

INTERNAL IMPORTS:
- @/lib/token-exchange-store

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/auth/forgot-password/route.ts
MFE: shell
TYPE: API
LINES: 100
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration

EXPORTS:
- POST

FEATURE STATUS:
□ console.log: 2 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/auth/login/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- POST

INTERNAL IMPORTS:
- @/lib/shell-auth-login-proxy

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/auth/logout/route.ts
MFE: shell
TYPE: API
LINES: 84
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration

EXPORTS:
- POST

FEATURE STATUS:
□ console.log: 2 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/auth/me/route.ts
MFE: shell
TYPE: API
LINES: 14
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/auth/me — token: prefer Authorization Bearer (Zustand / in-memory), then access_token cookie.

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-auth-me-proxy

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/auth/profile/route.ts
MFE: shell
TYPE: API
LINES: 158
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration

EXPORTS:
- GET
- PUT

FEATURE STATUS:
□ console.log: 4 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/auth/refresh/route.ts
MFE: shell
TYPE: API
LINES: 135
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration

EXPORTS:
- POST

FEATURE STATUS:
□ console.log: 2 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/auth/register/route.ts
MFE: shell
TYPE: API
LINES: 104
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration

EXPORTS:
- POST

FEATURE STATUS:
□ console.log: 2 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/auth/reset-password/route.ts
MFE: shell
TYPE: API
LINES: 107
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration

EXPORTS:
- POST

FEATURE STATUS:
□ console.log: 2 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/auth/roles/route.ts
MFE: shell
TYPE: API
LINES: 10
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/auth/security/route.ts
MFE: shell
TYPE: API
LINES: 10
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/auth/users/route.ts
MFE: shell
TYPE: API
LINES: 10
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/chat/route.ts
MFE: shell
TYPE: API
LINES: 144
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
AI Assistant Bot API Integration यह API route आपके custom AI model के साथ integrate करता है Data Flow: 1. User message → Query Embedding 2. Vector Search → Azure AI Search 3. Context Retrieval → Top relevant chunks 4. Prompt Augmentation → System prompt + context + query 5. Answer Generation → Azure OpenAI GPT-4o 6. Response → Frontend

EXPORTS:
- POST

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/admin/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/employee/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/executive/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/finance/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/finance-head/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/finance-manager/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/finance-staff/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/hr/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/hr-head/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/hr-manager/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/hr-staff/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/inventory-head/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/manager/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/recent-activities/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/sales-manager/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/sales-staff/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/stats/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-dashboard-stats-proxy

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/store-manager/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/store-staff/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/superadmin/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/top-performers/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-dashboard-top-performers-proxy

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/dashboard/top-sales/route.ts
MFE: shell
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/health/route.ts
MFE: shell
TYPE: API
LINES: 36
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Health check API endpoint

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/backend-api-config

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/hr/[[...path]]/route.ts
MFE: shell
TYPE: API
LINES: 30
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- dynamic
- GET
- POST
- PUT
- PATCH
- DELETE

INTERNAL IMPORTS:
- @/lib/shell-bff-hr-catchall-proxy

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/hrms/[[...path]]/route.ts
MFE: shell
TYPE: API
LINES: 87
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Proxy /api/hrms/* from Shell to HRMS MFE. When the app is loaded in Shell context (e.g. ALB/), dashboard calls /api/hrms/dashboard/stats which would hit Shell; without this route Shell returns 404 and dashboard stats stay empty. Employee list works because /api/hr/* is already proxied to backend. This forwards /api/hrms/* to the HRMS MFE so stats (and other hrms APIs) work.

EXPORTS:
- GET
- POST
- PUT
- PATCH
- DELETE

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/leaves/applications/route.ts
MFE: shell
TYPE: API
LINES: 53
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/leaves/applications - Get leave applications for employee (Shell dashboard)

EXPORTS:
- GET

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/leaves/balance/route.ts
MFE: shell
TYPE: API
LINES: 54
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/leaves/balance - Get leave balance for employee (Shell dashboard)

EXPORTS:
- GET

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/payroll/preview/route.ts
MFE: shell
TYPE: API
LINES: 55
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/payroll/preview - Get payroll preview for employee (Shell dashboard)

EXPORTS:
- GET

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/performance/employee/[employeeId]/route.ts
MFE: shell
TYPE: API
LINES: 56
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/performance/employee/[employeeId] - Get performance for employee (Shell dashboard)

EXPORTS:
- GET

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/permission/[[...path]]/route.ts
MFE: shell
TYPE: API
LINES: 154
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Shell proxy: /api/permission/* → gateway permission service (Bearer + X-Tenant-Id + If-Match). Mirrors HRMS MFE behaviour for apps hosted on shell origin.

EXPORTS:
- runtime
- GET
- POST
- PUT
- PATCH
- DELETE

PROPS / TYPES:
type Ctx = { params: Promise<{ path?: string[] }> }

INTERNAL IMPORTS:
- @/lib/backend-api-config
- @/lib/shell-upstream-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/real-users/[[...path]]/route.ts
MFE: shell
TYPE: API
LINES: 78
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- dynamic
- GET
- POST
- PUT
- PATCH
- DELETE

INTERNAL IMPORTS:
- @etelios/shared
- @/lib/backend-api-config

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/reports/route.ts
MFE: shell
TYPE: API
LINES: 10
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/roster/route.ts
MFE: shell
TYPE: API
LINES: 93
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/roster - Get roster for employee + date (Shell dashboard) Proxies to backend. Returns empty array when backend unavailable so dashboard does not 404.

EXPORTS:
- GET

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/sales/[[...path]]/route.ts
MFE: shell
TYPE: API
LINES: 83
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Proxy all /api/sales/* to backend /api/sales/* Used for: daily-entry, employee/today, employee/end-day

EXPORTS:
- dynamic
- GET
- POST
- PUT
- PATCH
- DELETE

INTERNAL IMPORTS:
- @/lib/backend-api-config

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tasks/[id]/accept/route.ts
MFE: shell
TYPE: API
LINES: 71
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
POST /api/tasks/:id/accept — proxy to JTS accept (Shell workforceApi)

EXPORTS:
- POST

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tasks/route.ts
MFE: shell
TYPE: API
LINES: 104
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/tasks — Shell dashboard / JTS Proxies to backend. Distinguishes empty list vs upstream failure.

EXPORTS:
- GET

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/analytics/route.ts
MFE: shell
TYPE: API
LINES: 69
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/tenant/analytics - Get tenant analytics

EXPORTS:
- GET

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/backup/route.ts
MFE: shell
TYPE: API
LINES: 135
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/tenant/backup - Get tenant backups

EXPORTS:
- GET
- POST

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/billing/route.ts
MFE: shell
TYPE: API
LINES: 69
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/tenant/billing - Get tenant billing data

EXPORTS:
- GET

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/branches/[id]/route.ts
MFE: shell
TYPE: API
LINES: 189
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/tenant/branches/[id] - Get tenant branch by ID

EXPORTS:
- GET
- PUT
- DELETE

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/branches/route.ts
MFE: shell
TYPE: API
LINES: 135
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/tenant/branches - Get all tenant branches

EXPORTS:
- GET
- POST

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/branding/route.ts
MFE: shell
TYPE: API
LINES: 135
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/tenant/branding - Get tenant branding settings

EXPORTS:
- GET
- PUT

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/company/route.ts
MFE: shell
TYPE: API
LINES: 91
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET
- PUT

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/compliance/route.ts
MFE: shell
TYPE: API
LINES: 69
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/tenant/compliance - Get tenant compliance data

EXPORTS:
- GET

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/isolation/route.ts
MFE: shell
TYPE: API
LINES: 89
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET
- PUT

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/migration/route.ts
MFE: shell
TYPE: API
LINES: 48
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- POST

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/onboarding/route.ts
MFE: shell
TYPE: API
LINES: 46
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/organizations/route.ts
MFE: shell
TYPE: API
LINES: 89
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET
- POST

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/restore/route.ts
MFE: shell
TYPE: API
LINES: 78
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
POST /api/tenant/restore - Restore tenant from backup

EXPORTS:
- POST

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/roles/[id]/route.ts
MFE: shell
TYPE: API
LINES: 189
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/tenant/roles/[id] - Get tenant role by ID

EXPORTS:
- GET
- PUT
- DELETE

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/roles/route.ts
MFE: shell
TYPE: API
LINES: 128
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/tenant/roles - Get all tenant roles

EXPORTS:
- GET
- POST

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/scaling/route.ts
MFE: shell
TYPE: API
LINES: 46
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/security/route.ts
MFE: shell
TYPE: API
LINES: 135
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/tenant/security - Get tenant security settings

EXPORTS:
- GET
- PUT

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/usage/route.ts
MFE: shell
TYPE: API
LINES: 69
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/tenant/usage - Get tenant usage data

EXPORTS:
- GET

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/users/[id]/route.ts
MFE: shell
TYPE: API
LINES: 189
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/tenant/users/[id] - Get tenant user by ID

EXPORTS:
- GET
- PUT
- DELETE

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/users/[id]/suspend/route.ts
MFE: shell
TYPE: API
LINES: 68
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
POST /api/tenant/users/[id]/suspend - Suspend tenant user

EXPORTS:
- POST

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenant/users/route.ts
MFE: shell
TYPE: API
LINES: 154
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/tenant/users - Get all tenant users Tenant-operational: Only accessible by tenant admins

EXPORTS:
- GET
- POST

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/tenants/company/route.ts
MFE: shell
TYPE: API
LINES: 86
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/tenants/company - Get current company (per API guide; plural "tenants") Proxies to backend /api/tenants/company

EXPORTS:
- GET
- PUT

INTERNAL IMPORTS:
- @/lib/backend-api-config

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/time-tracking/[id]/stop/route.ts
MFE: shell
TYPE: API
LINES: 60
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
POST /api/time-tracking/[id]/stop - Stop time tracking timer

EXPORTS:
- POST

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/time-tracking/route.ts
MFE: shell
TYPE: API
LINES: 81
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/time-tracking - Get time tracking entries for employee + date Proxies to backend (HR service). Shell dashboard calls this.

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/backend-api-config

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/time-tracking/start/route.ts
MFE: shell
TYPE: API
LINES: 60
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
POST /api/time-tracking/start - Start time tracking timer

EXPORTS:
- POST

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/user/permissions/route.ts
MFE: shell
TYPE: API
LINES: 23
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/shell-bff-json-relay
- @/lib/shell-upstream-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/v1/notifications/[[...path]]/route.ts
MFE: shell
TYPE: API
LINES: 135
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Shell proxy: /api/v1/notifications/* → gateway (same contract as HRMS MFE).

EXPORTS:
- runtime
- GET
- POST
- PUT
- PATCH
- DELETE

PROPS / TYPES:
type Ctx = { params: Promise<{ path?: string[] }> }

INTERNAL IMPORTS:
- @/lib/backend-api-config
- @/lib/shell-upstream-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/layout.tsx
MFE: shell
TYPE: Layout
LINES: 82
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Shell is an authenticated app; pages and API routes depend on request cookies/headers.

EXPORTS:
- default: RootLayout
- dynamic
- metadata
- viewport

INTERNAL IMPORTS:
- ./globals.css
- @/contexts/ThemeContext
- @etelios/shared/components/ErrorBoundary
- ./components/ServiceWorkerRegistration
- @/context/NotificationContext
- ./providers/QueryProvider
- @etelios/shared/components/HiddenAdminAccess
- @etelios/shared/contexts/TenantContext
- @/components/ShellProviders

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/page.tsx
MFE: shell
TYPE: Page
LINES: 841
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: Home
- dynamic

STATE:
- useState isCheckingAuth: inferred = true
- useState showDashboard: inferred = false
- useState mounted: inferred = false
- React hooks: useState, useEffect
- Custom hooks called: useTheme, useAuth, useRouter

UI SECTIONS:
▸ Section headings: Your Business Arsenal
▸ Cards: 12
▸ Buttons: 11

USER INTERACTIONS:
- router.push(resolvePostLoginShellPath(u)
- router.push(/settings)
- router.push(/notifications)
- router.push(/crm)
- router.push(/finance)
- router.push(/inventory)
- router.push(/sales)
- router.push(/analytics/dashboard)
- router.push(/orders)
- router.push(/admin)
- router.push(/)
- router.push(/auth/login)
- router.push(resolvePostLoginShellPath(user as { permissions?: string[] })
- router.push(resolvePostLoginShellPath(user as any)
- router.push(/dashboard)

INTERNAL IMPORTS:
- @/contexts/ThemeContext
- @etelios/shared
- @etelios/shared/lib/hrms-nav-access
- @/components/layout/Layout
- @/components/ui/card
- @/components/ui/button
- @/lib/microservice-urls

FEATURE STATUS:
□ Hardcoded array (likely mock data)
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/providers/QueryProvider.tsx
MFE: shell
TYPE: Provider
LINES: 29
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Provider module: QueryProvider

EXPORTS:
- QueryProvider

STATE:
- React hooks: useState

INTERNAL IMPORTS:
- @/constants/queryDefaults

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/stores/[...path]/page.tsx
MFE: shell
TYPE: Store
LINES: 6
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Store module: page

EXPORTS:
- default: StoresCatchAllPage

INTERNAL IMPORTS:
- @/components/mfe-redirects/HrmsSegmentCatchAll

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/stores/page.tsx
MFE: shell
TYPE: Store
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Store module: page

EXPORTS:
- default: StoresRedirect

INTERNAL IMPORTS:
- @/lib/hrms-redirect

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/context/NotificationContext.tsx
MFE: shell
TYPE: Context
LINES: 125
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Global Notification Provider Manages WebSocket connection and real-time notifications CRITICAL: Only connects when user is authenticated

EXPORTS:
- NotificationProvider
- useNotificationContext

PROPS / TYPES:
interface NotificationContextType {
  notifications: Notification[]
  unreadCount: number
  isConnected: boolean
  isConnecting: boolean
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  deleteNotification: (id: string) => void
  clearAll: () => void
  reconnect: () => void
}
interface NotificationProviderProps {
  children: ReactNode
  enabled?: boolean
}

STATE:
- React hooks: useEffect, useContext
- Custom hooks called: useAuth, useSocket, useNotifications, useNotificationContext

INTERNAL IMPORTS:
- @/hooks/useSocket
- @/hooks/useNotifications
- @etelios/shared

FEATURE STATUS:
□ console.log: 1 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/contexts/ThemeContext.tsx
MFE: shell
TYPE: Context
LINES: 151
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Context module: ThemeContext

EXPORTS:
- ThemeProvider
- useTheme

PROPS / TYPES:
interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  resolvedTheme: 'light' | 'dark'
  isDarkMode: boolean
}
type Theme = 'light' | 'dark' | 'system'

STATE:
- useState theme: Theme = 'system'
- useState resolvedTheme: 'light' | 'dark' = 'light'
- useState isMounted: inferred = false
- React hooks: useState, useEffect, useContext
- Custom hooks called: useTheme

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/contexts/ThemeManagerContext.tsx
MFE: shell
TYPE: Context
LINES: 213
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook for getting theme-aware styles

EXPORTS:
- ThemeManagerProvider
- useThemeManager
- useThemeStyles
- ThemedElement

PROPS / TYPES:
interface ThemeSettings {
  primaryColor: string
  secondaryColor: string
  accentColor: string
  backgroundColor: string
  textColor: string
  logo: string
  favicon: string
  fontFamily: string
  fontSize: string
  borderRadius: string
  shadow: string
  customCSS: string
  theme: 'light' | 'dark' | 'auto'
}
interface ThemeManagerContextType {
  currentTheme: ThemeSettings
  setTheme: (theme: Partial<ThemeSettings>) => void
  resetTheme: () => void
  applyTheme: (theme: ThemeSettings) => void
  isCustomized: boolean
}
interface ThemeManagerProviderProps {
  children: ReactNode
  tenantId?: string
}
interface ThemedElementProps {
  children: ReactNode
  className?: string
  style?: React.CSSProperties
}

STATE:
- useState currentTheme: ThemeSettings = defaultTheme
- useState isCustomized: inferred = false
- React hooks: useState, useEffect, useContext
- Custom hooks called: useThemeManager, useThemeStyles

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/accessibility.ts
MFE: shell
TYPE: Util
LINES: 305
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Accessibility (A11y) Utilities ARIA labels, keyboard navigation, screen reader support

EXPORTS:
- FocusTrap
- KeyboardShortcuts
- AriaAnnouncer
- addSkipToContent
- aria
- checkColorContrast
- srOnly
- focusVisible
- handleArrowNavigation
- announce

INTERNAL IMPORTS:
- ./responsive

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/api/workforceApi.ts
MFE: shell
TYPE: API
LINES: 384
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Workforce API Wrapper Typed API client for workforce-related endpoints Uses mock provider if NEXT_PUBLIC_WORKFORCE_MOCK=true Backend Contracts: See api-contract-workforce.json

EXPORTS:
- workforceApi

INTERNAL IMPORTS:
- @etelios/shared
- @/types/daily-sales

FEATURE STATUS:
□ Mock vars: mockProvider
□ console.log: 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/api-client.ts
MFE: shell
TYPE: Util
LINES: 381
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Production-Ready API Client Centralized API communication with JWT authentication

EXPORTS:
- default: apiClient
- apiUtils
- checkAPIHealth
- offlineUtils

INTERNAL IMPORTS:
- ./auth-service
- ./microservice-registry

FEATURE STATUS:
□ console.log: 1 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/api-health-checker.ts
MFE: shell
TYPE: Util
LINES: 301
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Health Check System Comprehensive testing of all backend APIs

EXPORTS:
- apiHealthChecker
- checkAllAPIs
- checkBackendAPIs
- runHealthCheck

PROPS / TYPES:
interface APIStatus {
  service: string
  url: string
  status: 'healthy' | 'unhealthy' | 'unknown'
  responseTime?: number
  error?: string
  lastChecked: string
}
interface HealthCheckResult {
  overall: 'healthy' | 'unhealthy' | 'partial'
  services: APIStatus[]
  summary: {
  total: number
  healthy: number
  unhealthy: number
  unknown: number
  }
}

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: ${service.url}${service.healthEndpoint}
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared
- ./microservice-urls
- ./microservice-config

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/api-utils.ts
MFE: shell
TYPE: Util
LINES: 70
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Safe API utility functions Re-exported from HRMS or created for Shell

EXPORTS:
- ApiResponse
- safeFetch
- getErrorMessage

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/append-shell-auth-cross-origin.ts
MFE: shell
TYPE: Util
LINES: 37
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
When Shell redirects to another origin (e.g. Financial MFE on :3004), cookies are not sent. Append one-time `token` / `refreshToken` / `user` query params so the target app middleware + NavigationContextHandler can establish a session.

EXPORTS:
- appendShellAuthToCrossOriginUrl

INTERNAL IMPORTS:
- @etelios/shared/lib/auth/tokenManager

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/auth-service.ts
MFE: shell
TYPE: Util
LINES: 583
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Production-Ready Authentication Service Handles JWT authentication with backend API

EXPORTS:
- User
- AuthResponse
- LoginCredentials
- authService

PROPS / TYPES:
interface User {
  id: string
  email: string
  name: string
  role: string
  permissions: string[]
  tenantId?: string
  avatar?: string
  lastLogin?: string
}
interface AuthResponse {
  user: User
  accessToken: string
  refreshToken: string
  expiresIn: number
}
interface LoginCredentials {
  emailOrEmployeeId: string  // Changed from 'email' to support both email and employee ID
  password: string
  rememberMe?: boolean
}

FEATURE STATUS:
□ console.log: 6 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/backend-api-config.ts
MFE: shell
TYPE: Util
LINES: 208
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Single source of truth for Shell BFF → real API (not the app origin or same logical origin). Behind ALB+ECS + split DNS: Host may be internal; client-facing name is in X-Forwarded-Host / Forwarded.

EXPORTS:
- BackendConfigError
- hostHeaderToHostname
- getBackendApiBaseUrl
- assertValidBackendBaseUrl
- getBackendApiBaseForBffRequest
- getBackendApiUrl
- getDefaultBackendAlbUrlForLegacy
- DEFAULT_BACKEND_ALB_URL
- API_BASE_URL

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/dept-utils.ts
MFE: shell
TYPE: Util
LINES: 82
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Normalize department to string for display. Prevents "Objects are not valid as a React child" when API returns { id, _id, name, code }.

EXPORTS:
- toDeptValue
- pickDepartmentFromProfile
- displayDepartmentForUser

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/hrms-external-return-url.ts
MFE: shell
TYPE: Util
LINES: 22
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
When Shell redirects the browser to HRMS on another origin (e.g. localhost:3000 → :3002), sessionStorage for `hrms_referrer` set on Shell is NOT visible on HRMS. Pass the return URL as a query param once; HRMS strips it and stores `hrms_referrer` on the HRMS origin.

EXPORTS:
- HRMS_SHELL_RETURN_QUERY
- appendHrmsShellReturnQueryParam

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/hrms-redirect.tsx
MFE: shell
TYPE: Util
LINES: 145
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Generic HRMS Redirect Component Use this for all HRMS routes that need to redirect to HRMS microservice

EXPORTS:
- default: HRMSRedirect

PROPS / TYPES:
interface HRMSRedirectProps {
  route?: string // Optional specific route, otherwise uses current pathname
}

STATE:
- useState error: string | null = null
- useState hasRedirected: inferred = false
- React hooks: useState, useEffect
- Custom hooks called: useRouter, usePathname

UI SECTIONS:
▸ Section headings: Configuration Error

INTERNAL IMPORTS:
- @/lib/microservice-urls
- @/lib/hrms-external-return-url
- @/lib/append-shell-auth-cross-origin
- @etelios/shared/lib/shell-referrer-from-permissions

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/mfe-loader.tsx
MFE: shell
TYPE: Util
LINES: 349
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Micro-Frontend Dynamic Loader Loads remote micro-frontends at runtime with error boundaries and loading states

EXPORTS:
- loadMicroFrontend
- withMFE
- checkMFEAvailability
- preloadMFE
- CRMModule
- HRMSModule
- InventoryModule
- FinancialModule
- SalesModule
- AdminModule

API CALLS:
┌─ METHOD: HEAD
│  ENDPOINT: ${url}/_next/static/chunks/remoteEntry.js
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: Failed to Load Module | Module Federation Not Available
▸ Cards: 4
▸ Buttons: 3

INTERNAL IMPORTS:
- ../components/ui/card
- ../components/ui/button

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/microservice-config.ts
MFE: shell
TYPE: Util
LINES: 130
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Microservice Configuration Central configuration for all microservice names and default URLs IMPORTANT: These are display names and default values only. Actual URLs come from environment variables at runtime.

EXPORTS:
- MicroserviceConfig
- MICROSERVICE_CONFIG
- getMicroserviceConfig
- getAllMicroserviceConfigs
- getMicroserviceDisplayName
- getMicroserviceDefaultPort
- EXPECTED_PRODUCTION_URLS
- DEVELOPMENT_URLS

PROPS / TYPES:
interface MicroserviceConfig {
  name: string
  displayName: string
  defaultPort: number
  envVarName: string
  description: string
}

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/microservice-registry.ts
MFE: shell
TYPE: Util
LINES: 496
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Centralized Microservice Registry Single source of truth for all microservice URLs Automatically handles service discovery and URL resolution

EXPORTS:
- MicroserviceConfig
- ServiceRegistry
- MicroserviceRegistry
- serviceRegistry
- getServiceUrl
- getEndpointUrl
- getWebSocketUrl
- initializeRegistry

PROPS / TYPES:
interface MicroserviceConfig {
  name: string
  basePath: string
  url: string
  port: number
  status: 'online' | 'offline' | 'unknown'
  isWebSocket: boolean
  fallbackUrl?: string
}
interface ServiceRegistry {
  gateway: string
  services: Record<string, MicroserviceConfig>
}

FEATURE STATUS:
□ console.log: 2 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/microservice-urls-with-token.ts
MFE: shell
TYPE: Util
LINES: 185
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Microservice URL Builder with Token Transfer Automatically adds token and navigation context to HRMS URLs when user is authenticated so "Back to Dashboard" on HRMS returns to the exact shell page (e.g. /dashboard).

EXPORTS:
- buildMicroserviceUrlWithToken
- buildHRMSUrlWithToken

INTERNAL IMPORTS:
- @etelios/shared/lib/auth/tokenManager
- @etelios/shared/lib/secure-token-transfer
- @etelios/shared/stores
- ./microservice-urls

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/microservice-urls.ts
MFE: shell
TYPE: Util
LINES: 343
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Helper functions to get microservice URLs Handles both build-time and runtime environment variables

EXPORTS:
- getMicroserviceUrl
- getMicroserviceUrlForServer
- getHRMSUrl
- getCRMUrl
- getInventoryUrl
- getFinancialUrl
- getSalesUrl
- getAdminUrl
- getConfiguredAdminMfeBaseUrl
- getShellUrl
- buildMicroserviceUrl

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/performance.ts
MFE: shell
TYPE: Util
LINES: 210
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Performance Optimization Utilities Code splitting, lazy loading, and performance monitoring

EXPORTS:
- lazyWithRetry
- preloadComponent
- getOptimizedImageUrl
- debounce
- throttle
- PerformanceMonitor
- CacheWithTTL
- createIntersectionObserver
- prefetchRoute
- preconnect
- logWebVitals
- analyzeBundleSize

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ console.log: 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/permission-redirect.ts
MFE: shell
TYPE: Util
LINES: 106
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Shell “home” URL for MFE iframe referrers from effective permissions (+ JWT merge). Platform super → Admin MFE `/super-admin` only when that URL is explicitly configured; otherwise `/tenant-admin`.

EXPORTS:
- resolveShellReferrerForUser
- resolveShellReferrerForBrowserStorage
- getShellDashboardUrlForStoredUser

INTERNAL IMPORTS:
- @etelios/shared/lib/shell-referrer-from-permissions
- @etelios/shared
- ./microservice-urls

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/post-auth-redirect.ts
MFE: shell
TYPE: Util
LINES: 36
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Minimal user shape for shell post-auth routing (permissions-first; `role` optional legacy).

EXPORTS:
- UserLike
- resolveModuleEmbedShellPath
- parseUserLikeFromBrowserStorage
- defaultShellEmbedReferrerUrl
- resolvePostLoginShellPath

PROPS / TYPES:
type UserLike = { role?: string | null

INTERNAL IMPORTS:
- @etelios/shared
- @etelios/shared/lib/shell-referrer-from-permissions
- ./permission-redirect

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/procurement-api.ts
MFE: shell
TYPE: Util
LINES: 237
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Procurement API Service Handles all procurement and purchase order related API calls

EXPORTS:
- PurchaseOrder
- PurchaseOrderItem
- PurchaseOrderStats
- PurchaseOrderFilters
- PurchaseOrderResponse
- procurementApi

PROPS / TYPES:
interface PurchaseOrder {
  id: string
  orderNumber: string
  supplierId: string
  supplierName?: string
  buyerId?: string
  orderDate: string
  expectedDate?: string
  receivedDate?: string
  status: 'Draft' | 'Pending' | 'Approved' | 'Ordered' | 'Received' | 'Cancelled'
  subtotal?: number
  discountAmount?: number
  taxAmount?: number
  shippingAmount?: number
  totalAmount: number
  currency?: string
  paymentTerms?: number
  reference?: string
  notes?: string
  priority?: 'Low' | 'Medium' | 'High' | 'Critical'
  createdAt?: string
  updatedAt?: string
  items?: PurchaseOrderItem[]
  itemsCount?: number
}
interface PurchaseOrderItem {
  id: string
  orderId: string
  productId: string
  productName?: string
  productCode?: string
  quantity: number
  unitPrice: number
  discountPercent?: number
  taxRate: number
  lineTotal: number
}
interface PurchaseOrderStats {
  totalPOs: number
  pendingApproval: number
  approved: number
  received: number
  totalValue: number
  avgPOValue: number
  onTimeDelivery: number
}
interface PurchaseOrderFilters {
  page?: number
  limit?: number
  search?: string
  status?: string
  priority?: string
  supplierId?: string
  dateFrom?: string
  dateTo?: string
}
interface PurchaseOrderResponse {
  data: PurchaseOrder[]
  pagination: {
  page: number
  limit: number
  total: number
  totalPages: number
  }
}

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/punch-media.ts
MFE: shell
TYPE: Util
LINES: 81
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Shared punch-in photo + GPS helpers for employee dashboard / CheckIn widget. Tuned for low-end phones: lower resolution, bounded frame rate, fast GPS first.

EXPORTS:
- GeoAccuracyMode
- getGeoOptions
- geolocationErrorMessage
- getPunchVideoConstraints
- waitForVideoElement

PROPS / TYPES:
type GeoAccuracyMode = 'fast' | 'accurate'

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/rbac.ts
MFE: shell
TYPE: Util
LINES: 381
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Shell RBAC types & services. Permission checks use effective codes on user (JWT / API), not static role matrices.

EXPORTS:
- default: RBACService
- User
- UserRole
- Permission
- CustomPermission
- ApprovalLimit
- PermissionCondition
- Module
- Action
- ROLE_LEVELS
- DEFAULT_APPROVAL_LIMITS
- RBACService
- NavigationItem

PROPS / TYPES:
interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  tenantId?: string;
  employeeId?: string;
  employee_id?: string;
  department?: string;
  managerId?: string;
  companyId?: string;
  companyName?: string;
  storeName?: string;
  /** Effective codes (string[]) and/or structured rows from backend */
  permissions: Permission[] | string[];
  customPermissions?: CustomPermission[];
  approvalLimits?: ApprovalLimit[];
}
interface Permission {
  module: Module;
  resource: string;
  actions: Action[];
  conditions?: PermissionCondition[];
}
interface CustomPermission {
  id: string;
  userId: string;
  module: Module;
  resource: string;
  actions: Action[];
  grantedBy: string;
  grantedAt: string;
  expiresAt?: string;
}
interface ApprovalLimit {
  type: 'leave' | 'expense' | 'purchase_order' | 'budget';
  maxAmount?: number;
  maxDays?: number;
  currency?: string;
}
interface PermissionCondition {
  field: string;
  operator: 'equals' | 'not_equals' | 'in' | 'not_in' | 'greater_than' | 'less_than';
  value: any;
}
interface NavigationItem {
  label: string;
  path: string;
  icon?: string;
  children?: NavigationItem[];
  permission?: {
  module: Module;
  resource: string;
  action: Action;
  };
}
type UserRole = | 'super-admin'      // Level 7 - God Mode
type Module = | 'dashboard'
type Action = | 'create'

INTERNAL IMPORTS:
- @etelios/shared
- ../utils/routeAccess
- ./microservice-urls

FEATURE STATUS:
□ Hardcoded array (likely mock data)
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/responsive.ts
MFE: shell
TYPE: Util
LINES: 203
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Responsive Design Utilities Breakpoints, device detection, and responsive helpers

EXPORTS:
- BREAKPOINTS
- Breakpoint
- getCurrentBreakpoint
- isMobile
- isTablet
- isDesktop
- getDeviceType
- isTouchDevice
- getOrientation
- getResponsiveValue
- useMediaQuery
- getViewportSize
- getSafeAreaInsets
- responsiveClasses
- getContainerMaxWidth
- getGridCols

PROPS / TYPES:
type Breakpoint = keyof typeof BREAKPOINTS

STATE:
- Custom hooks called: useMediaQuery

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/shell-auth-login-proxy.ts
MFE: shell
TYPE: Util
LINES: 586
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Auth payloads sometimes include `permission_denials` but still list denied codes in `permissions` — shell nav uses the merged list, so strip denials here.

EXPORTS:
- proxyShellAuthLoginPost

INTERNAL IMPORTS:
- @etelios/shared
- @/lib/backend-api-config
- @/lib/microservice-urls

FEATURE STATUS:
□ console.log: 12 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/shell-auth-me-proxy.ts
MFE: shell
TYPE: Util
LINES: 102
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Proxies GET /api/auth/me to configured backend profile endpoints (first success wins).

EXPORTS:
- resolveShellAuthApiBaseUrls
- resolveAccessTokenFromRequest
- isMockAccessToken
- resolveAuthMeCandidateUrls
- resolveTenantIdForUpstream
- proxyShellAuthMeGet

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/shell-bff-dashboard-stats-proxy.ts
MFE: shell
TYPE: Util
LINES: 245
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Util module: shell-bff-dashboard-stats-proxy

EXPORTS:
- proxyShellDashboardStatsGet

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: ${apiBase}/hr/employees?limit=1&page=1
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${apiBase}/hr/departments
└─ STATUS: REAL

INTERNAL IMPORTS:
- @/lib/backend-api-config
- @/lib/shell-upstream-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/shell-bff-dashboard-top-performers-proxy.ts
MFE: shell
TYPE: Util
LINES: 195
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Util module: shell-bff-dashboard-top-performers-proxy

EXPORTS:
- proxyShellDashboardTopPerformersGet

INTERNAL IMPORTS:
- @/lib/shell-upstream-auth

FEATURE STATUS:
□ console.log: 1 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/shell-bff-hr-catchall-proxy.ts
MFE: shell
TYPE: Util
LINES: 67
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Proxy all `/api/hr/*` to backend `/api/hr/*`.

EXPORTS:
- proxyShellHrCatchall

INTERNAL IMPORTS:
- @/lib/backend-api-config

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/shell-bff-json-relay.ts
MFE: shell
TYPE: Util
LINES: 272
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
`${BACKEND_API_URL}/${path}` and `${API_BASE_URL}/api/${path}` — `path` must not start with `/`.

EXPORTS:
- shellBffBackendUrlPair
- ShellBffGetJsonRelayMessages
- ShellBffJsonUnwrap
- ShellBffRelayJsonOptions
- shellBffRelayGetJsonSequential
- shellBffRelayGetJsonTwoCandidates
- shellBffDashboardRoleUrls
- shellBffRelayGetDashboardRole
- shellBffRelayGetDashboardHr
- shellBffDashboardRecentActivitiesUrls
- shellBffRelayDashboardRecentActivitiesGet
- shellBffDashboardTopSalesUrls
- shellBffRelayDashboardTopSalesGet
- shellBffUserPermissionsProbeUrls
- shellBffRelayWriteJsonSequential

PROPS / TYPES:
type ShellBffGetJsonRelayMessages = {
type ShellBffJsonUnwrap = 'data-or-self' | 'data-nullish' | 'array-or-data'
type ShellBffRelayJsonOptions = {

INTERNAL IMPORTS:
- @/lib/shell-upstream-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/shell-referrer-from-permissions.ts
MFE: shell
TYPE: Util
LINES: 52
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Util module: shell-referrer-from-permissions

EXPORTS:
- getShellReferrerForStoredSession

INTERNAL IMPORTS:
- @etelios/shared
- @/lib/microservice-urls

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/shell-upstream-auth.ts
MFE: shell
TYPE: Util
LINES: 74
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Shell API routes → backend: normalize Bearer + X-Tenant-Id (header or JWT).

EXPORTS:
- getTenantFromJwt
- buildShellUpstreamAuth
- shellJsonUpstreamHeaders

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/theme-config.ts
MFE: shell
TYPE: Util
LINES: 225
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Comprehensive Theme Configuration for Day and Night Modes This file ensures all components work properly with both themes

EXPORTS:
- default: themeConfig
- themeConfig

PROPS / TYPES:
type ThemeComponentKey = 'sidebar' | 'navbar' | 'table' | 'select' | 'form' | 'button' | 'card'

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/token-exchange-store.ts
MFE: shell
TYPE: Util
LINES: 50
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
In-memory store for one-time token exchange codes (POST /api/auth/exchange-code). Route handlers must only export HTTP methods — helpers live here.

EXPORTS:
- getExchangeCodeStore
- storeTokenForExchange

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/lib/utils.ts
MFE: shell
TYPE: Util
LINES: 6
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Util module: utils

EXPORTS:
- cn

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/middleware.ts
MFE: shell
TYPE: Middleware
LINES: 482
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Shell middleware — authentication only (no permission / role route ACL). Route and feature access is enforced client-side via hasPermission() + backend APIs.

EXPORTS:
- middleware
- config

FEATURE STATUS:
□ console.log: 1 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/next.config.js
MFE: shell
TYPE: Util
LINES: 286
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
@type {import('next').NextConfig}

FEATURE STATUS:
□ Hardcoded array (likely mock data)
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/providers/WorkforceMockProvider.tsx
MFE: shell
TYPE: Provider
LINES: 460
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Workforce Mock Provider In-memory API + WebSocket emulator for local development Enable with NEXT_PUBLIC_WORKFORCE_MOCK=true Features: - Simulates all workforce API endpoints - Emulates WebSocket events - Feature flags to simulate different scenarios

EXPORTS:
- workforceMockProvider
- WorkforceMockProvider

PROPS / TYPES:
interface MockData {
  attendance: Map<string, any>
  timeEntries: Map<string, any[]>
  tasks: Map<string, any[]>
  leaveBalance: Map<string, any>
  payroll: Map<string, any>
}

FEATURE STATUS:
□ Hardcoded array (likely mock data)
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/tailwind.config.js
MFE: shell
TYPE: Util
LINES: 171
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
@type {import('tailwindcss').Config}

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE


--- SHELL DEEP AUDIT COMPLETE: 153 files ---


# PHASE: packages/crm-mfe


## Tier 1 entries (api≥3 OR mock≥2 OR stores/contexts/services/forms/hooks/main-page)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/crm-mfe/app/api/customers/[id]/route.ts
MFE: crm-mfe
TYPE: API
LINES: 270
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/customers/[id] - Get customer by ID

EXPORTS:
- GET
- PUT
- DELETE

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ console.log: 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/crm-mfe/app/api/leads/[id]/convert/route.ts
MFE: crm-mfe
TYPE: API
LINES: 234
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
POST /api/leads/[id]/convert - Convert lead to customer

EXPORTS:
- POST
- GET

FEATURE STATUS:
□ Mock vars: mockLead
□ console.log: 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/crm-mfe/app/api/leads/[id]/route.ts
MFE: crm-mfe
TYPE: API
LINES: 281
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/leads/[id] - Get lead by ID

EXPORTS:
- GET
- PUT
- DELETE

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ console.log: 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/crm-mfe/app/api/leads/route.ts
MFE: crm-mfe
TYPE: API
LINES: 409
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/leads - Get all leads

EXPORTS:
- GET
- POST
- PUT
- DELETE

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ console.log: 3 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/crm-mfe/app/customers/all/page.tsx
MFE: crm-mfe
TYPE: Page
LINES: 517
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
CRM-extended customer view. Shares the canonical fields and adds CRM-specific extras: nested address, alternative `revenue`/`orders` naming, and a `lastContact` timestamp.

EXPORTS:
- default: AllCustomers

PROPS / TYPES:
interface CrmCustomer {
  address?: {
  city?: string
  state?: string
  country?: string
  }
  revenue?: number
  lastContact?: string
  orders?: number
}

STATE:
- useState darkMode: inferred = false
- useState mounted: inferred = false
- useState searchTerm: inferred = ''
- useState statusFilter: inferred = 'all'
- useState segmentFilter: inferred = 'all'
- useState customers: CrmCustomer[] = []
- useState loading: inferred = true
- useState error: string | null = null
- useState page: inferred = 1
- useState totalPages: inferred = 1
- useState total: inferred = 0
- React hooks: useState, useEffect
- Custom hooks called: useRouter

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: ${CRM_ENDPOINTS.customers}?${params.toString(
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: All Customers
▸ Tables: 1
▸ Cards: 3
▸ Buttons: 11
▸ Inputs: 1
▸ Selects: 2

USER INTERACTIONS:
- handleRefresh
- toggleDarkMode
- handleSearch
- router.push(/customers/new)
- router.push(/customers/${customer.id})
- router.push(/customers/${customer.id}/edit)

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/ui/card
- @/components/ui/badge
- @/components/ui/input
- @/components/ui/select
- @/lib/api-config
- @etelios/shared/lib/fetch-with-browser-auth
- @etelios/shared/api/customers

FEATURE STATUS:
□ TODO/FIXME quotes:
   "/* TODO: Implement export"
□ alert(): 1 calls
→ STATUS: PARTIAL

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/crm-mfe/app/customers/new/page.tsx
MFE: crm-mfe
TYPE: Page
LINES: 528
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: NewCustomerPage

STATE:
- useState isLoading: inferred = true
- useState isSaving: inferred = false
- useState formData: inferred = {
    // Basic Information
    firstName: '',
    lastName: 
- React hooks: useState, useEffect
- Custom hooks called: useRouter

API CALLS:
┌─ METHOD: POST
│  ENDPOINT: /api/customers
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: Create New Customer
▸ Cards: 4
▸ Buttons: 3
▸ Inputs: 10
▸ Selects: 5

USER INTERACTIONS:
- handleCancel
- handleSaveCustomer
- router.push(/crm/customers)

INTERNAL IMPORTS:
- @/components/layout/AdminLayout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label

FEATURE STATUS:
□ TODO/FIXME quotes:
   "// TODO: Replace with actual API call"
□ Fake API delay via setTimeout present
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/crm-mfe/app/customers/segments/page.tsx
MFE: crm-mfe
TYPE: Page
LINES: 113
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: CustomerSegments

STATE:
- useState darkMode: inferred = false
- useState newSegment: inferred = {
    name: '',
    description: '',
    rules: ''
  }
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: 📊 Customer Segments | Total Segments
▸ Cards: 1
▸ Buttons: 2

USER INTERACTIONS:
- toggleDarkMode

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/ui/card

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/crm-mfe/app/page.tsx
MFE: crm-mfe
TYPE: Page
LINES: 1030
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Helper function to get shell URL with proper fallback

EXPORTS:
- default: CRMDashboard

STATE:
- useState darkMode: inferred = false
- useState sidebarOpen: inferred = false
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: CRM Microservice | 👥 Customer Management | 🎯 Leads & Opportunities | 📅 Appointments & Meetings | 📢 Campaigns & Marketing | ⭐ Loyalty & Rewards | 💬 Communication | 📊 Reports & Analytics | ⚙️ Settings | CRM Dashboard
▸ Buttons: 2

USER INTERACTIONS:
- toggleSidebar
- toggleDarkMode
- router.push(path)

INTERNAL IMPORTS:
- @/components/ui/button
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/crm-mfe/app/reports/forecasting/page.tsx
MFE: crm-mfe
TYPE: Page
LINES: 122
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: SalesForecasting

STATE:
- useState forecastPeriod: inferred = '12months'
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Forecasts
▸ Buttons: 4
▸ Selects: 1

USER INTERACTIONS:
- handleRefresh

INTERNAL IMPORTS:
- @/components/ui/button

FEATURE STATUS:
□ TODO/FIXME quotes:
   "// TODO: Implement refresh functionality"
□ Hardcoded array (likely mock data)
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/crm-mfe/core/api/crmCustomersMutationsApi.ts
MFE: crm-mfe
TYPE: API
LINES: 31
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
POST `/crm/customers` (via `CRM_ENDPOINTS.customers`) — same contract as legacy client.

EXPORTS:
- postCrmCustomer
- deleteCrmCustomer

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth
- @/lib/api-config

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/crm-mfe/core/api/crmCustomersReadsApi.ts
MFE: crm-mfe
TYPE: API
LINES: 38
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET CRM customers — same request, parse, fallback, and error message as legacy `loadCustomers`.

EXPORTS:
- CrmCustomersListResult
- fetchCrmCustomersList

PROPS / TYPES:
type CrmCustomersListResult = {

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth
- @/lib/api-config

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/crm-mfe/core/api/crmEngagementContactsApi.ts
MFE: crm-mfe
TYPE: API
LINES: 77
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Same base as legacy `app/contacts/page.tsx` (not `CRM_ENDPOINTS`).

EXPORTS:
- getEngagementContactsApiBase
- ENGAGEMENT_CONTACTS_DEFAULT_STATS
- fetchEngagementContactStats
- fetchEngagementContactsList
- EngagementContactCreateBody
- postEngagementContact

PROPS / TYPES:
type EngagementContactCreateBody = {

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: ${base}/api/engagement/contacts/stats
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${base}/api/engagement/contacts
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${base}/api/engagement/contacts
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/crm-mfe/core/api/queryKeys.ts
MFE: crm-mfe
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: queryKeys

EXPORTS:
- crmQueryKeys

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/crm-mfe/hooks/useCrmCustomerMutations.ts
MFE: crm-mfe
TYPE: Hook
LINES: 26
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useCrmCustomerMutations

EXPORTS:
- useCreateCrmCustomer
- useDeleteCrmCustomer

STATE:
- useMutation calls: 2
- Custom hooks called: useCreateCrmCustomer, useDeleteCrmCustomer

INTERNAL IMPORTS:
- @/core/api/crmCustomersMutationsApi
- @/core/api/queryKeys

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/crm-mfe/hooks/useCrmCustomersList.ts
MFE: crm-mfe
TYPE: Hook
LINES: 22
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useCrmCustomersList

EXPORTS:
- useCrmCustomersList

STATE:
- Custom hooks called: useCrmCustomersList

INTERNAL IMPORTS:
- @/core/api/crmCustomersReadsApi
- @/core/api/queryKeys

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/crm-mfe/hooks/useEngagementContactsQueries.ts
MFE: crm-mfe
TYPE: Hook
LINES: 43
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useEngagementContactsQueries

EXPORTS:
- useEngagementContactStats
- useEngagementContactsList
- useCreateEngagementContact
- ENGAGEMENT_CONTACTS_DEFAULT_STATS

STATE:
- useMutation calls: 1
- Custom hooks called: useEngagementContactStats, useEngagementContactsList, useCreateEngagementContact

INTERNAL IMPORTS:
- @/core/api/crmEngagementContactsApi
- @/core/api/queryKeys

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/crm-mfe/lib/api-config.ts
MFE: crm-mfe
TYPE: Util
LINES: 89
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration with Environment Variables Set these in your .env.local file or environment

EXPORTS:
- API_BASE_URL
- CRM_API_URL
- API_TIMEOUT
- USE_MOCK_API
- CRM_ENDPOINTS
- getApiUrl

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE


--- CRM-MFE DEEP AUDIT COMPLETE: 17 files ---


# PHASE: packages/sales-mfe


## Tier 1 entries (api≥3 OR mock≥2 OR stores/contexts/services/forms/hooks/main-page)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/api/payments/route.ts
MFE: sales-mfe
TYPE: API
LINES: 350
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration

EXPORTS:
- GET
- POST

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockPayments
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/orders/[id]/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 336
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: OrderDetailView

STATE:
- useState order: any = null
- useState isLoading: inferred = true
- React hooks: useState, useEffect
- Custom hooks called: useRouter, useParams

UI SECTIONS:
▸ Buttons: 1

USER INTERACTIONS:
- router.push(/sales/returns)
- router.push(/sales/analytics)
- router.push(/sales/orders)

INTERNAL IMPORTS:
- @/components/layout/AdminLayout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockOrder
□ alert(): 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 25
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: SalesRootRedirect

STATE:
- React hooks: useEffect
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Loading Sales Dashboard...

USER INTERACTIONS:
- router.push(/sales)

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/pos/billing/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 680
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: POSBillingPage

PROPS / TYPES:
interface Product {
  id: string
  name: string
  sku: string
  price: number
  stock: number
  image?: string
  category: string
}
interface CartItem {
  qty: number
  discount: number
}

STATE:
- useState searchQuery: inferred = ''
- useState selectedCategory: inferred = 'All'
- useState customer: any = null
- useState cart: CartItem[] = []
- useState isCustomerModalOpen: inferred = false
- useState isAddCustomerModalOpen: inferred = false
- useState isPrescriptionModalOpen: inferred = false
- useState prescription: any = null
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: 👤 Customer | Order Summary | Applied Offers | Prescription
▸ Cards: 7
▸ Buttons: 18
▸ Inputs: 1

USER INTERACTIONS:
- handleHoldCart
- handleClearCart
- handleProcessPayment
- handleSelectCustomer
- handleAddCustomer
- router.push(/pos/payment)
- router.push(/pos/dashboard)

INTERNAL IMPORTS:
- @/components/layout/Layout
- @/components/ui/button
- @/components/ui/input
- @/components/ui/badge
- @/components/ui/card
- @/components/pos/CustomerSearchModal
- @/components/pos/AddCustomerForm
- @/components/pos/PrescriptionForm

FEATURE STATUS:
□ TODO/FIXME quotes:
   "// TODO: Get from store context/API"
□ Hardcoded array (likely mock data)
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/pos/customers/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 454
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: POSCustomersPage

STATE:
- useState searchQuery: inferred = ''
- useState customers: Customer[] = []
- useState filter: 'all' | 'active' | 'inactive' = 'all'
- useState loading: inferred = true
- React hooks: useState, useEffect
- Custom hooks called: useRouter

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: ${CRM_URL}/api/customers
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: Customer Management
▸ Cards: 7
▸ Buttons: 9
▸ Inputs: 1

USER INTERACTIONS:
- handleAddCustomer
- router.push(/pos/billing?customerId=${customer.id})
- router.push(/pos/dashboard)

INTERNAL IMPORTS:
- @/components/layout/Layout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/badge
- @etelios/shared/api/customers

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockCustomers
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/pos/dashboard/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 410
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: POSDashboardPage

STATE:
- useState registerStatus: 'OPEN' | 'CLOSED' = 'OPEN'
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Tables: 1
▸ Cards: 7
▸ Buttons: 4

USER INTERACTIONS:
- router.push(action.route)
- router.push(/pos/billing)
- router.push(/pos/register)
- router.push(POS_ROUTES.optical.orders)
- router.push(/pos/transactions)
- router.push(/pos/invoice/${txn.id})

INTERNAL IMPORTS:
- @/components/layout/Layout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/lib/pos-routes

FEATURE STATUS:
□ TODO/FIXME quotes:
   "// TODO: Get from store context/API"
□ Hardcoded array (likely mock data)
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/pos/gst-invoices/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 367
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: GSTCompliancePage

PROPS / TYPES:
interface Invoice {
  id: string
  invoiceNumber: string
  date: string
  amount: number
  irnStatus: 'generated' | 'pending' | 'failed'
  irn?: string
  error?: string
}

STATE:
- useState activeFilter: 'all' | 'pending' | 'generated' | 'failed' = 'all'
- useState selectedInvoice: Invoice | null = null
- useState showGenerateModal: inferred = false
- useState showIRNModal: inferred = false
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: GST Compliance | Invoice Details | Items Breakdown | Tax Summary | E-Invoice Generated
▸ Tables: 1
▸ Cards: 3
▸ Buttons: 17

USER INTERACTIONS:
- handleGenerate

INTERNAL IMPORTS:
- @/components/layout/AdminLayout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockIRN
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/pos/lab-jobs/[id]/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 458
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: LabJobDetailsPage

PROPS / TYPES:
interface StatusStep {
  label: string
  status: 'completed' | 'current' | 'pending'
  icon: React.ReactElement
}

STATE:
- useState nextStatus: inferred = ''
- useState qcNotes: inferred = ''
- React hooks: useState
- Custom hooks called: useRouter, useParams

UI SECTIONS:
▸ Cards: 8
▸ Buttons: 7
▸ Selects: 1

USER INTERACTIONS:
- handleUpdateStatus

INTERNAL IMPORTS:
- @/components/layout/AdminLayout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/textarea
- @/components/ui/badge

FEATURE STATUS:
□ TODO/FIXME quotes:
   "// TODO: Make API call"
□ Hardcoded array (likely mock data)
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/pos/payment/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 513
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: PaymentProcessingPage

STATE:
- useState orderData: any = null
- useState paymentMethod: 'cash' | 'card' | 'upi' | 'wallet' | null = null
- useState amountReceived: inferred = ''
- useState changeAmount: inferred = 0
- useState isProcessing: inferred = false
- React hooks: useState, useEffect
- Custom hooks called: useRouter

UI SECTIONS:
▸ Cards: 15
▸ Buttons: 11
▸ Inputs: 3

USER INTERACTIONS:
- handleSplitPayment
- handleHoldOrder
- router.push(/pos/billing)
- router.push(/pos/receipt)

INTERNAL IMPORTS:
- @/components/layout/Layout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/badge

FEATURE STATUS:
□ TODO/FIXME quotes:
   "// TODO: Implement split payment"
□ Fake API delay via setTimeout present
□ alert(): 3 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/pos/receipt/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 401
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ReceiptPage

STATE:
- useState isPrinting: inferred = false
- React hooks: useState, useEffect
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Payment Successful! | Store Name
▸ Cards: 2
▸ Buttons: 9

USER INTERACTIONS:
- handleNewSale
- handlePrint
- handleEmail
- handleDownload
- router.push(/pos/billing)

INTERNAL IMPORTS:
- @/components/layout/Layout
- @/components/ui/card
- @/components/ui/button

FEATURE STATUS:
□ TODO/FIXME quotes:
   "// TODO: Implement email functionality"
   "// TODO: Implement PDF download"
□ alert(): 3 calls
→ STATUS: PARTIAL

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/pos/register/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 318
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: RegisterManagementPage

STATE:
- useState actualCash: inferred = '20000'
- useState notes: inferred = ''
- useState managerName: inferred = ''
- useState managerPassword: inferred = ''
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Register Management | Payment Breakdown | Returns
▸ Cards: 4
▸ Buttons: 5
▸ Inputs: 3

USER INTERACTIONS:
- handleCloseRegister

INTERNAL IMPORTS:
- @/components/layout/AdminLayout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/textarea

FEATURE STATUS:
□ TODO/FIXME quotes:
   "// TODO: Make API call"
□ alert(): 2 calls
→ STATUS: PARTIAL

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/pos/returns/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 601
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ReturnsExchangesPage

PROPS / TYPES:
interface OriginalItem {
  id: string
  name: string
  sku: string
  qty: number
  price: number
}
interface ReturnItem {
  id: string
  name: string
  sku: string
  originalQty: number
  returnQty: number
  reason: string
  notes: string
}

STATE:
- useState invoiceSearch: inferred = ''
- useState originalInvoice: any = null
- useState originalItems: OriginalItem[] = []
- useState returnItems: ReturnItem[] = []
- useState refundMethod: 'cash' | 'original' | 'credit' = 'cash'
- useState restockItems: inferred = true
- useState overallReason: inferred = ''
- useState additionalNotes: inferred = ''
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Process Return
▸ Cards: 7
▸ Buttons: 9
▸ Inputs: 7
▸ Selects: 2

USER INTERACTIONS:
- handleSearchInvoice
- handleProcessReturn

INTERNAL IMPORTS:
- @/components/layout/AdminLayout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/badge

FEATURE STATUS:
□ TODO/FIXME quotes:
   "// TODO: Make API call"
□ Mock vars: mockInvoice
□ alert(): 5 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/products/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 309
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: SalesProducts

STATE:
- useState products: any[] = []
- useState searchQuery: inferred = ''
- useState selectedCategory: inferred = 'all'
- useState selectedBrand: inferred = 'all'
- useState selectedStatus: inferred = 'all'
- useState isLoading: inferred = false
- React hooks: useState, useEffect
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: 📦 Sales Products
▸ Cards: 1
▸ Buttons: 3

USER INTERACTIONS:
- router.push(/sales/products/${id})
- router.push(/sales/products/${id}/edit)
- router.push(/sales)

INTERNAL IMPORTS:
- @/components/layout/AdminLayout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/badge

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockProducts
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/retail/service/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 193
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: CustomerServicePage

STATE:
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Customer Service | Sample Entry 1 | Sample Entry 2
▸ Cards: 5
▸ Buttons: 8

USER INTERACTIONS:
- handleBack
- handleAdd

INTERNAL IMPORTS:
- @/components/layout/Layout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/retail/stores/page.tsx
MFE: sales-mfe
TYPE: Store
LINES: 193
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Store module: page

EXPORTS:
- default: StoreManagementPage

STATE:
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Store Management | Sample Entry 1 | Sample Entry 2
▸ Cards: 5
▸ Buttons: 8

USER INTERACTIONS:
- handleBack
- handleAdd

INTERNAL IMPORTS:
- @/components/layout/Layout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/returns/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 377
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ReturnManagement

STATE:
- useState returns: any[] = []
- useState selectedReturns: string[] = []
- useState isCreatingReturn: inferred = false
- useState newReturn: inferred = {
    orderNumber: '',
    reason: '',
    items: [],
    re
- React hooks: useState, useEffect
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: 🔄 Return Management
▸ Cards: 1
▸ Buttons: 3

USER INTERACTIONS:
- router.push(/sales)

INTERNAL IMPORTS:
- @/components/layout/AdminLayout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/badge

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockReturns
□ alert(): 3 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/sales/invoices/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 1257
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: InvoicesPage

PROPS / TYPES:
interface Product {
  id: string
  name: string
  price: number
  gstRate: number // GST rate for this product (0-100)
  hsnCode?: string
  hasGST: boolean // Whether product has GST or not
}
interface InvoiceItem {
  productId?: string
  description: string
  quantity: number
  rate: number
  gstRate: number
  hasGST: boolean
  amount: number
  taxAmount: number
  hsnCode?: string
}
interface Invoice {
  id: string
  invoiceNumber: string
  customerName: string
  customerEmail: string
  customerPhone: string
  date: string
  dueDate: string
  amount: number
  tax: number
  total: number
  status: 'Draft' | 'Sent' | 'Paid' | 'Overdue' | 'Cancelled'
  items: InvoiceItem[]
  notes?: string
  includeGST: boolean // Global GST setting
}

STATE:
- useState invoices: Invoice[] = [
    {
      id: '1',
      invoiceNumber: 'INV-001',
     
- useState showAddModal: inferred = false
- useState showViewModal: inferred = false
- useState showEditModal: inferred = false
- useState showPrintView: inferred = false
- useState selectedInvoice: Invoice | null = null
- useState searchTerm: inferred = ''
- useState statusFilter: string = 'All'
- useState currentPage: inferred = 1
- useState productSearch: { [key: number]: string } = {}
- useState showProductDropdown: { [key: number]: boolean } = {}
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Invoices | Customer Information | Invoice Dates | Invoice Items | Invoice Details | Items | Notes | INVOICE | Bill From: | Bill To:
▸ Tables: 3
▸ Modals/Dialogs: 2
▸ Cards: 6
▸ Buttons: 20
▸ Inputs: 12
▸ Selects: 1

USER INTERACTIONS:
- handleAddInvoice
- addInvoiceItem
- handleSaveInvoice

INTERNAL IMPORTS:
- @/components/layout/Layout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/input
- @/components/ui/label
- @/components/ui/modal
- @/components/ui/textarea

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockProducts
□ alert(): 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/sales/opportunities/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 647
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: OpportunitiesPage

PROPS / TYPES:
interface Opportunity {
  id: string
  title: string
  company: string
  contactName: string
  contactEmail: string
  contactPhone: string
  value: number
  stage: 'Qualification' | 'Proposal' | 'Negotiation' | 'Closed Won' | 'Closed Lost'
  probability: number
  expectedCloseDate: string
  description: string
  source: string
  status: 'Active' | 'Pending' | 'Won' | 'Lost'
  createdAt: string
}

STATE:
- useState opportunities: Opportunity[] = [
    {
      id: '1',
      title: 'Enterprise Software Lic
- useState showAddModal: inferred = false
- useState showViewModal: inferred = false
- useState showEditModal: inferred = false
- useState selectedOpportunity: Opportunity | null = null
- useState searchTerm: inferred = ''
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Opportunities
▸ Modals/Dialogs: 2
▸ Cards: 5
▸ Buttons: 9
▸ Inputs: 10
▸ Selects: 2

USER INTERACTIONS:
- handleBack
- handleAddOpportunity
- handleSaveOpportunity
- router.push(/sales)

INTERNAL IMPORTS:
- @/components/layout/Layout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/input
- @/components/ui/label
- @/components/ui/modal
- @/components/ui/textarea

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/sales/orders/[id]/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 590
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: SalesOrderDetailsPage

PROPS / TYPES:
interface OrderItem {
  id: string
  name: string
  quantity: number
  price: number
  discount: number
  total: number
  variant?: string
}
interface TimelineEvent {
  date: string
  time: string
  action: string
  status: 'completed' | 'pending'
}

STATE:
- React hooks: useState
- Custom hooks called: useRouter, useParams

UI SECTIONS:
▸ Section headings: SALES ORDER | Order Details | Customer Information | Payment Information
▸ Tables: 2
▸ Cards: 6
▸ Buttons: 6

USER INTERACTIONS:
- handlePrintOrder
- router.push(/sales/orders/${orderId}/edit)
- router.push(/sales/customers/${orderId})
- router.push(/sales/customers/${orderId}/orders)

INTERNAL IMPORTS:
- ../../../../components/layout/AdminLayout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/sales/orders/create/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 845
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: CreateSalesOrderPage

PROPS / TYPES:
interface Product {
  id: string
  name: string
  price: number
  quantity: number
  sku?: string
}

STATE:
- useState customerSearch: inferred = ''
- useState selectedCustomer: Customer | null = null
- useState productSearch: inferred = ''
- useState orderItems: Product[] = []
- useState couponCode: inferred = ''
- useState appliedCoupon: string | null = null
- useState paymentMethod: inferred = 'Cash'
- useState deliveryMethod: inferred = 'Pickup'
- useState notes: inferred = ''
- useState showNotesDialog: inferred = false
- useState isLoading: inferred = false
- useState isSavingDraft: inferred = false
- useState products: Product[] = []
- useState isLoadingProducts: inferred = false
- React hooks: useState, useDeferredValue, useCallback, useEffect
- Custom hooks called: useRouter, useCustomers

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/products?search=${encodeURIComponent(searchTerm
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: /api/orders
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: /api/orders
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: New Sales Order
▸ Modals/Dialogs: 1
▸ Cards: 5
▸ Buttons: 18
▸ Inputs: 9
▸ Selects: 1

USER INTERACTIONS:
- handleSaveDraft
- handleApplyCoupon
- handleRemoveCoupon
- handleCreateOrder
- router.push(/sales/orders)
- router.push(/sales/customers/new)
- router.push(/products)
- router.push(/sales/prescriptions/new)

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth
- @etelios/shared/hooks/useCustomers
- @etelios/shared/api/customers
- ../../../../components/layout/AdminLayout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/badge
- @/components/ui/modal
- @/components/ui/textarea

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockProducts
□ alert(): 16 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/sales/payments/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 1267
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: PaymentsPage

PROPS / TYPES:
interface Payment {
  id: string
  paymentNumber: string
  customerId: string
  customerName: string
  customerEmail: string
  customerPhone: string
  invoiceNumber: string
  invoiceId: string
  paymentDate: string
  amount: number
  method: string
  status: 'completed' | 'pending' | 'failed' | 'refunded'
  transactionId: string
  reference: string
  notes: string
  createdAt: string
  updatedAt: string
}
interface PaymentStats {
  totalPayments: number
  completedPayments: number
  pendingPayments: number
  failedPayments: number
  totalAmount: number
}

STATE:
- useState loading: inferred = true
- useState payments: Payment[] = []
- useState stats: PaymentStats = {
    totalPayments: 0,
    completedPayments: 0,
    pendin
- useState searchTerm: inferred = ''
- useState filterStatus: inferred = 'all'
- useState filterMethod: inferred = 'all'
- useState currentPage: inferred = 1
- useState totalPages: inferred = 1
- useState showRecordPaymentModal: inferred = false
- useState showViewDetailsModal: inferred = false
- useState showEditModal: inferred = false
- useState showReceiptModal: inferred = false
- useState selectedPayment: Payment | null = null
- useState paymentForm: inferred = {
    invoiceId: '',
    invoiceNumber: '',
    customerId: 
- React hooks: useState, useRef, useEffect

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/payments?${params}
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: /api/payments/import
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/payments/export?${params}
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: /api/payments
└─ STATUS: REAL
┌─ METHOD: PUT
│  ENDPOINT: /api/payments/${selectedPayment.id}
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: /api/payments/${payment.id}/send-receipt
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: Payment Receipt | Payments
▸ Forms: 2
▸ Modals/Dialogs: 4
▸ Cards: 6
▸ Buttons: 20
▸ Inputs: 18
▸ Selects: 6

USER INTERACTIONS:
- handleFileImport
- handleImport
- handleExport
- handleRecordPayment
- handleSubmitPayment
- handleUpdatePayment
- handlePrintReceipt
- handleDownloadReceipt

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth
- @/components/layout/AdminLayout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/input
- @/components/ui/label
- @/components/ui/textarea
- @/components/ui/modal

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 13 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/sales/products/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 607
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: SalesProductsPage

PROPS / TYPES:
interface Product {
  id: string
  name: string
  sku: string
  category?: string
  brand?: string
  price?: number
  cost?: number
  stock?: number
  status?: string
  salesCount?: number
  revenue?: number
  lastSold?: string
}

STATE:
- useState products: Product[] = []
- useState filteredProducts: Product[] = []
- useState isLoading: inferred = true
- useState searchQuery: inferred = ''
- useState selectedCategory: inferred = 'all'
- useState selectedStatus: inferred = 'all'
- useState showDeleteModal: inferred = false
- useState productToDelete: Product | null = null
- useState stats: inferred = {
    totalProducts: 0,
    activeProducts: 0,
    totalReve
- React hooks: useState, useEffect
- Custom hooks called: useRouter

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/inventory/items
└─ STATUS: REAL
┌─ METHOD: DELETE
│  ENDPOINT: /api/inventory/items/${productToDelete.id}
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: Sales Products Catalog
▸ Modals/Dialogs: 1
▸ Cards: 7
▸ Buttons: 9
▸ Inputs: 1
▸ Selects: 2

USER INTERACTIONS:
- handleBack
- fetchProducts
- handleAddProduct
- confirmDelete
- router.push(/sales)
- router.push(/inventory/products/new)
- router.push(/inventory/products/${id})
- router.push(/inventory/products/${id}/edit)

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth
- @/components/layout/Layout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/input
- @/components/ui/modal

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockProducts
□ alert(): 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/sales/quotes/[id]/edit/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 570
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Mock quote data - in real app, fetch from API based on ID

EXPORTS:
- default: EditQuotePage

PROPS / TYPES:
interface QuoteItem {
  id: string
  name: string
  price: number
  quantity: number
  total?: number
}

STATE:
- useState customerSearch: inferred = ''
- useState selectedCustomer: Customer | null = null
- useState productSearch: inferred = ''
- useState quoteItems: QuoteItem[] = []
- useState discount: inferred = 0
- useState validUntil: inferred = ''
- useState notes: inferred = ''
- useState quoteNumber: inferred = ''
- useState isLoading: inferred = true
- React hooks: useState, useEffect
- Custom hooks called: useRouter, useParams

UI SECTIONS:
▸ Section headings: Edit Quote
▸ Cards: 5
▸ Buttons: 8
▸ Inputs: 6

USER INTERACTIONS:
- handleUpdateQuote
- router.push(/sales/quotes/${quoteId})

INTERNAL IMPORTS:
- @/components/layout/Layout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/badge
- @etelios/shared/api/customers

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockQuotes, mockCustomers, mockProducts
□ alert(): 4 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/sales/quotes/[id]/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 622
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Mock quote data - in real app, fetch from API based on ID

EXPORTS:
- default: QuoteDetailPage

STATE:
- Custom hooks called: useRouter, useParams

UI SECTIONS:
▸ Section headings: QUOTE | To: | Bill To: | Notes:
▸ Tables: 2
▸ Cards: 6
▸ Buttons: 9

USER INTERACTIONS:
- handleSendEmail
- handleDownload
- handlePrint
- handleEdit
- handleDelete
- router.push(/sales/quotes/${quoteId}/edit)
- router.push(/sales/quotes)
- router.push(/sales/orders/create?quoteId=${quoteId})
- router.push(/sales/invoices/create?quoteId=${quoteId})

INTERNAL IMPORTS:
- @/components/layout/Layout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockQuotes
□ alert(): 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/sales/quotes/create/page.tsx
MFE: sales-mfe
TYPE: Page
LINES: 443
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: CreateQuotePage

PROPS / TYPES:
interface Product {
  id: string
  name: string
  price: number
  quantity: number
}

STATE:
- useState customerSearch: inferred = ''
- useState selectedCustomer: Customer | null = null
- useState productSearch: inferred = ''
- useState quoteItems: Product[] = []
- useState discount: inferred = 0
- useState validUntil: inferred = ''
- useState notes: inferred = ''
- useState isSubmitting: inferred = false
- useState validationError: string | null = null
- useState submitError: string | null = null
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Create Quote
▸ Cards: 4
▸ Buttons: 7
▸ Inputs: 5

USER INTERACTIONS:
- handleCreateQuote
- router.push(/sales/quotes)

INTERNAL IMPORTS:
- @/components/layout/Layout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/badge
- @etelios/shared/api/customers
- @etelios/shared/lib/fetch-with-browser-auth
- @/lib/sales-mfe-base-path

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockCustomers, mockProducts
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/components/pos/AddCustomerForm.tsx
MFE: sales-mfe
TYPE: Component
LINES: 122
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: AddCustomerForm

EXPORTS:
- AddCustomerForm

PROPS / TYPES:
interface AddCustomerFormProps {
  isOpen: boolean
  onClose: () => void
  onSave: (customer: { name: string; phone: string; email?: string }) => void
}

STATE:
- useState name: inferred = ''
- useState phone: inferred = ''
- useState email: inferred = ''
- React hooks: useState

UI SECTIONS:
▸ Modals/Dialogs: 1
▸ Buttons: 2
▸ Inputs: 3

USER INTERACTIONS:
- onClose
- handleSkip
- handleSave

INTERNAL IMPORTS:
- @/components/ui/modal
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/components/pos/PrescriptionForm.tsx
MFE: sales-mfe
TYPE: Component
LINES: 327
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: PrescriptionForm

EXPORTS:
- PrescriptionForm

PROPS / TYPES:
interface PrescriptionFormProps {
  isOpen: boolean
  onClose: () => void
  onSave: (prescription: any) => void
  customer?: { name: string; phone: string }
}

STATE:
- useState prescriptionDate: inferred = new Date(
- useState rightEye: inferred = {
    sph: '-2.00',
    cyl: '-0.50',
    axis: '180',
  }
- useState leftEye: inferred = {
    sph: '-2.50',
    cyl: '-0.75',
    axis: '90',
  }
- useState addPower: inferred = ''
- useState pdRight: inferred = ''
- useState pdLeft: inferred = ''
- useState segmentHeightRight: inferred = ''
- useState segmentHeightLeft: inferred = ''
- useState notes: inferred = ''
- React hooks: useState

UI SECTIONS:
▸ Section headings: RIGHT EYE (OD) | LEFT EYE (OS) | Additional Measurements
▸ Modals/Dialogs: 1
▸ Buttons: 5
▸ Inputs: 7

USER INTERACTIONS:
- onDecrease
- onIncrease
- onClose
- handleSave

INTERNAL IMPORTS:
- @/components/ui/modal
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label
- @/components/ui/textarea

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/core/api/queryKeys.ts
MFE: sales-mfe
TYPE: API
LINES: 16
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: queryKeys

EXPORTS:
- salesQueryKeys

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/core/api/reportsTypes.ts
MFE: sales-mfe
TYPE: API
LINES: 27
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Subset of financial reports types — P&amp;L sales KPI payload.

EXPORTS:
- PLData

PROPS / TYPES:
interface PLData {
  month: string
  revenue: {
  grossSales: number
  returns: number
  netSales: number
  byCategory: Array<{ category: string; amount: number }>
  }
  directCosts: { costOfGoods: number; labCharges: number; total: number }
  grossProfit: number
  grossMarginPct: number
  operatingExpenses: {
  salaries: number
  rent: number
  utilities: number
  damages: number
  complaintExpenses: number
  other: number
  total: number
  }
  operatingProfit: number
  operatingMarginPct: number
  previousMonth: { netSales: number; operatingProfit: number }
}

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/core/api/salesFinancialReportsApi.ts
MFE: sales-mfe
TYPE: API
LINES: 67
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: salesFinancialReportsApi

EXPORTS:
- fetchPLStatement

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth
- @/lib/sales-mfe-base-path
- @/core/api/reportsTypes
- @/lib/reports-route-missing-dev-mocks

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/core/api/salesOpticalOrdersApi.ts
MFE: sales-mfe
TYPE: API
LINES: 152
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: salesOpticalOrdersApi

EXPORTS:
- OpticalOrderListFilters
- fetchOpticalOrdersList
- fetchOpticalOrder
- fetchCustomerOpticalOrders
- postCreateOpticalOrder
- patchOpticalOrderStatus
- patchOpticalOrderPayment
- patchOpticalOrderCancel

PROPS / TYPES:
type OpticalOrderListFilters = {

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth
- @/lib/sales-mfe-base-path
- @/types/opticalOrder

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/core/api/salesTerritoriesMutationsApi.ts
MFE: sales-mfe
TYPE: API
LINES: 11
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: salesTerritoriesMutationsApi

EXPORTS:
- deleteSalesTerritory

API CALLS:
┌─ METHOD: DELETE
│  ENDPOINT: /api/territories/${territoryId}
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/core/api/salesTerritoriesReadsApi.ts
MFE: sales-mfe
TYPE: API
LINES: 74
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET `/api/territories` — same contract as legacy `fetchTerritories` on territories page.

EXPORTS:
- SalesTerritoriesListParams
- SalesTerritoriesStats
- SalesTerritoriesListResult
- fetchSalesTerritoriesList

PROPS / TYPES:
type SalesTerritoriesListParams = {
type SalesTerritoriesStats = {
type SalesTerritoriesListResult = {
type Row = {

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/territories?${params.toString(
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/hooks/useCreateOrder.ts
MFE: sales-mfe
TYPE: Hook
LINES: 6
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Day 5 doc hook name — implementation lives in `useOpticalOrderMutations`. Uses same-origin `/api/sales/*` + `fetchWithBrowserAuth` (not raw `NEXT_PUBLIC_API_URL`).

EXPORTS:
- useCreateOrder

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/hooks/useOpticalOrderMutations.ts
MFE: sales-mfe
TYPE: Hook
LINES: 55
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useOpticalOrderMutations

EXPORTS:
- useCreateOpticalOrder
- useUpdateOpticalOrderStatus
- useAddOpticalOrderPayment
- useCancelOpticalOrder

STATE:
- useMutation calls: 4
- Custom hooks called: useCreateOpticalOrder, useUpdateOpticalOrderStatus, useAddOpticalOrderPayment, useCancelOpticalOrder

INTERNAL IMPORTS:
- @/core/api/queryKeys
- @/core/api/salesOpticalOrdersApi
- @/types/opticalOrder

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/hooks/useOpticalOrders.ts
MFE: sales-mfe
TYPE: Hook
LINES: 51
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Doc name: `useCustomerOrders` — same as `useCustomerOpticalOrders`.

EXPORTS:
- useOpticalOrders
- useOpticalOrder
- useCustomerOpticalOrders
- useCustomerOrders

STATE:
- Custom hooks called: useOpticalOrders, useOpticalOrder, useCustomerOpticalOrders

INTERNAL IMPORTS:
- @/constants/queryDefaults
- @/core/api/queryKeys
- @/core/api/salesOpticalOrdersApi

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/hooks/useOrderMutations.ts
MFE: sales-mfe
TYPE: Hook
LINES: 9
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Day 5 doc hook names — implementations in `useOpticalOrderMutations`.

EXPORTS:
- useAddPayment
- useCancelOrder
- useUpdateOrderStatus

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/hooks/useSalesPlStatementQuery.ts
MFE: sales-mfe
TYPE: Hook
LINES: 14
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useSalesPlStatementQuery

EXPORTS:
- useSalesPlStatementQuery

STATE:
- Custom hooks called: useSalesPlStatementQuery

INTERNAL IMPORTS:
- @/core/api/queryKeys
- @/core/api/salesFinancialReportsApi

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/hooks/useSalesTerritoriesList.ts
MFE: sales-mfe
TYPE: Hook
LINES: 21
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useSalesTerritoriesList

EXPORTS:
- useSalesTerritoriesList

STATE:
- Custom hooks called: useSalesTerritoriesList

INTERNAL IMPORTS:
- @/core/api/salesTerritoriesReadsApi
- @/core/api/queryKeys

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/hooks/useSalesTerritoryMutations.ts
MFE: sales-mfe
TYPE: Hook
LINES: 15
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useSalesTerritoryMutations

EXPORTS:
- useDeleteSalesTerritory

STATE:
- useMutation calls: 1
- Custom hooks called: useDeleteSalesTerritory

INTERNAL IMPORTS:
- @/core/api/salesTerritoriesMutationsApi

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/lib/api-config.ts
MFE: sales-mfe
TYPE: Util
LINES: 104
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration with Environment Variables Set these in your .env.local file or environment

EXPORTS:
- API_BASE_URL
- SALES_API_URL
- API_TIMEOUT
- USE_MOCK_API
- SALES_ENDPOINTS
- getApiUrl

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE


--- SALES-MFE DEEP AUDIT COMPLETE: 41 files ---


# PHASE: packages/inventory-mfe


## Tier 1 entries (api≥3 OR mock≥2 OR stores/contexts/services/forms/hooks/main-page)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/analytics/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 800
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: InventoryAnalytics

STATE:
- useState activeTab: inferred = 'overview'
- useState timeRange: inferred = '30days'
- useState isLoading: inferred = true
- useState isRefreshing: inferred = false
- useState isExporting: inferred = false
- useState analyticsData: AnalyticsData | null = null
- useState isUsingMockData: inferred = false
- React hooks: useState, useEffect

UI SECTIONS:
▸ Tables: 2
▸ Cards: 14
▸ Buttons: 3
▸ Selects: 1

USER INTERACTIONS:
- fetchAnalyticsData
- handleExport

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/lib/services/analytics-service
- @/lib/config/api-config

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/api/asset-assignments/route.ts
MFE: inventory-mfe
TYPE: API
LINES: 100
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Mock data for development

EXPORTS:
- GET
- POST

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockAssignments
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/api/assets/[id]/route.ts
MFE: inventory-mfe
TYPE: API
LINES: 161
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Mock data for development

EXPORTS:
- GET
- PUT
- DELETE

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockAssets
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/api/assets/route.ts
MFE: inventory-mfe
TYPE: API
LINES: 236
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Mock data for development

EXPORTS:
- GET
- POST

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockAssets
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/api/hr/stores/route.ts
MFE: inventory-mfe
TYPE: Store
LINES: 103
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Store module: route

EXPORTS:
- GET

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/api/maintenance-records/route.ts
MFE: inventory-mfe
TYPE: API
LINES: 128
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Mock data for development

EXPORTS:
- GET
- POST

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockMaintenanceRecords
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/assets/maintenance/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 600
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: AssetMaintenance

PROPS / TYPES:
interface MaintenanceRecord {
  id: string
  assetId: string
  assetName: string
  type: string
  description: string
  scheduledDate: string
  completedDate?: string
  cost: number
  status: 'scheduled' | 'in-progress' | 'completed' | 'overdue'
  priority: 'low' | 'medium' | 'high' | 'critical'
  technician?: string
  notes?: string
}
interface Asset {
  id: string
  name: string
  category: string
  condition: string
  lastServiceDate: string
  nextServiceDate: string
  serviceInterval: number
}

STATE:
- useState maintenanceRecords: MaintenanceRecord[] = []
- useState selectedAsset: Asset | null = null
- useState showScheduleModal: inferred = false
- useState showDetailsModal: inferred = false
- useState selectedRecord: MaintenanceRecord | null = null
- useState filterStatus: inferred = 'all'
- useState filterPriority: inferred = 'all'
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Asset Maintenance | Upcoming | Overdue | Completed | Total Cost | Select Asset | Maintenance Records | Schedule New Maintenance | Basic Information | Description
▸ Tables: 1
▸ Forms: 1
▸ Inputs: 2
▸ Selects: 6

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockRecords
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/assets/mobile/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 374
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: MobileAssetsView

PROPS / TYPES:
interface Asset {
  id: string
  name: string
  category: string
  condition: string
  status: string
  assignedTo?: string
  location: string
  purchaseDate: string
  purchasePrice: number
  serialNumber: string
}

STATE:
- useState assets: Asset[] = []
- useState searchTerm: inferred = ''
- useState showFilters: inferred = false
- useState showMenu: inferred = false
- useState selectedAsset: Asset | null = null
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Assets | Available | Assigned | Maintenance | Retired | Asset Details | Basic Information | Assignment
▸ Inputs: 1

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockAssets
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/assets/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 714
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: AssetsDashboard

PROPS / TYPES:
interface Asset {
  id: string
  name: string
  category: string
  condition: string
  status: string
  assignedTo?: string
  location: string
  purchaseDate: string
  purchasePrice: number
  serialNumber: string
}

STATE:
- useState assets: Asset[] = []
- useState searchTerm: inferred = ''
- useState filterCategory: inferred = 'all'
- useState filterStatus: inferred = 'all'
- useState showAddModal: inferred = false
- useState selectedAsset: Asset | null = null
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Assets Management | Available | Assigned | Maintenance | Retired | Total Value | Assets Listing | Add New Asset | Basic Information | Classification
▸ Tables: 2
▸ Forms: 1
▸ Inputs: 10
▸ Selects: 8

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockAssets
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/assets/reports/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 411
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: AssetReports

PROPS / TYPES:
interface ReportData {
  totalAssets: number
  availableAssets: number
  assignedAssets: number
  maintenanceAssets: number
  retiredAssets: number
  totalValue: number
  averageAge: number
  utilizationRate: number
  categoryBreakdown: { category: string; count: number; value: number }[]
  locationBreakdown: { location: string; count: number; value: number }[]
  statusBreakdown: { status: string; count: number; percentage: number }[]
  monthlyTrends: { month: string; assets: number; value: number }[]
}

STATE:
- useState reportType: inferred = 'summary'
- useState reportPeriod: inferred = '30'
- useState reportFormat: inferred = 'pdf'
- useState includeCharts: inferred = true
- useState includeDetails: inferred = true
- useState includeSummary: inferred = true
- useState reportData: ReportData | null = null
- useState isGenerating: inferred = false
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Asset Reports | Report Configuration | Quick Reports
▸ Inputs: 3
▸ Selects: 3

USER INTERACTIONS:
- handleGenerateReport

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockData
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/assets/search/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 539
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: AssetSearch

PROPS / TYPES:
interface Asset {
  id: string
  name: string
  category: string
  condition: string
  status: string
  assignedTo?: string
  location: string
  purchaseDate: string
  purchasePrice: number
  serialNumber: string
  brand: string
  model: string
}
interface SearchFilters {
  category: string
  status: string
  condition: string
  location: string
  brand: string
  assignedTo: string
  dateFrom: string
  dateTo: string
  priceFrom: string
  priceTo: string
}

STATE:
- useState assets: Asset[] = []
- useState searchTerm: inferred = ''
- useState filters: SearchFilters = {
    category: 'all',
    status: 'all',
    condition: 'al
- useState sortBy: inferred = 'assetId'
- useState sortOrder: inferred = 'asc'
- useState showAdvancedFilters: inferred = false
- useState savedSearches: string[] = []
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Advanced Search & Filters | Advanced Filters | Search Results | No assets found
▸ Tables: 1
▸ Inputs: 5
▸ Selects: 8

USER INTERACTIONS:
- resetFilters
- saveSearch

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockAssets
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/dashboard/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 557
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Helper function to get shell URL with proper fallback

EXPORTS:
- default: InventoryDashboard

PROPS / TYPES:
interface InventoryStats {
  totalItems: number;
  inStock: number;
  lowStock: number;
  outOfStock: number;
  totalValue: number;
}
interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  unitPrice: number;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
}

STATE:
- useState stats: InventoryStats = {
    totalItems: 1350,
    inStock: 1250,
    lowStock: 45,
- useState inventoryItems: InventoryItem[] = [
    {
      id: '1',
      sku: 'LAP001',
      name: 'Del
- useState searchTerm: inferred = ''
- useState activeTab: inferred = 'all'
- React hooks: useState

UI SECTIONS:
▸ Section headings: Inventory Management | Low Stock Items | Out of Stock Items | Product Master | Analytics Dashboard | Categories
▸ Tables: 1
▸ Tabs: 2
▸ Cards: 6
▸ Buttons: 18
▸ Inputs: 1

USER INTERACTIONS:
- handleAddItem
- handleAnalytics
- handleFilter
- handleExport
- handleRefresh
- handlePreviousPage
- handleNextPage

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/badge
- @/components/ui/tabs

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 8 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/erp/analytics/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 425
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ERPAnalytics

PROPS / TYPES:
interface AnalyticsData {
  stockMovement: {
  fastMoving: number
  slowMoving: number
  deadStock: number
  total: number
  }
  productPerformance: {
  high: number
  medium: number
  low: number
  total: number
  }
  valueAnalysis: {
  totalValue: number
  averageValue: number
  topCategory: string
  topCategoryValue: number
  }
  locationAnalytics: {
  location: string
  products: number
  value: number
  percentage: number
  }[]
  timeBasedTrends: {
}

STATE:
- useState analyticsData: AnalyticsData | null = null
- useState selectedMetric: inferred = 'stockMovement'
- useState timeRange: inferred = '30'
- useState isLoading: inferred = false
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: ERP Analytics | Analytics Overview | Stock Movement Trends | Product Performance | Value Analysis | Location Analytics | Time-based Trends
▸ Selects: 1

USER INTERACTIONS:
- handleRefresh

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockData
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/erp/config/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 531
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ERPConfiguration

PROPS / TYPES:
interface ERPConfig {
  erpSystem: string
  version: string
  environment: string
  serverUrl: string
  port: number
  username: string
  password: string
  apiKey: string
  connectionTimeout: number
  syncFrequency: string
  batchSize: number
  retryAttempts: number
  retryInterval: number
  errorHandling: string
  notification: string
  dataValidation: boolean
  logging: boolean
}
interface StoreMapping {
  id: string
  name: string
  erpCode: string
  status: 'active' | 'warning' | 'error'
  lastSync: string
}

STATE:
- useState config: ERPConfig = {
    erpSystem: 'SAP',
    version: '4.7',
    environment:
- useState storeMappings: StoreMapping[] = []
- useState showPassword: inferred = false
- useState showApiKey: inferred = false
- useState isTesting: inferred = false
- useState isSaving: inferred = false
- useState showAddStore: inferred = false
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: ERP Configuration | ERP System Settings | Sync Configuration | Store Mapping
▸ Tables: 1
▸ Inputs: 7
▸ Selects: 10

USER INTERACTIONS:
- handleTestConnection
- handleSaveConfig
- handleAddStore
- handleResetConfig

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockStoreMappings
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/erp/logs/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 499
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ErrorLogs

PROPS / TYPES:
interface ErrorLog {
  id: string
  timestamp: string
  level: 'error' | 'warning' | 'info' | 'success'
  module: string
  operation: string
  message: string
  details: string
  status: 'resolved' | 'pending' | 'investigating'
  user: string
  system: string
}

STATE:
- useState errorLogs: ErrorLog[] = []
- useState filteredLogs: ErrorLog[] = []
- useState selectedLog: ErrorLog | null = null
- useState searchTerm: inferred = ''
- useState levelFilter: string = 'all'
- useState statusFilter: string = 'all'
- useState isRefreshing: inferred = false
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Error Logs & Troubleshooting | System Error Logs | Log Details
▸ Tables: 1
▸ Inputs: 1
▸ Selects: 2

USER INTERACTIONS:
- handleRefresh
- handleExportLogs
- handleClearLogs

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockErrorLogs
□ alert(): 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/erp/mapping/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 369
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: DataMapping

PROPS / TYPES:
interface FieldMapping {
  id: string
  inventoryField: string
  erpField: string
  dataType: string
  required: boolean
  transformation?: string
}
interface TransformationRule {
  id: string
  name: string
  sourceField: string
  targetField: string
  transformation: string
  description: string
}

STATE:
- useState fieldMappings: FieldMapping[] = []
- useState transformationRules: TransformationRule[] = []
- useState showAddMapping: inferred = false
- useState showAddRule: inferred = false
- useState isTesting: inferred = false
- useState isSaving: inferred = false
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Data Field Mapping | Field Mapping Configuration | Data Transformation Rules
▸ Tables: 2

USER INTERACTIONS:
- handleTestMapping
- handleSaveMapping
- handleAddMapping
- handleResetMapping
- handleAddRule

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockFieldMappings, mockTransformationRules
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/erp/mobile/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 464
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: MobileERP

PROPS / TYPES:
interface MobileERPCard {
  id: string
  title: string
  value: string
  change: string
  trend: 'up' | 'down' | 'neutral'
  icon: string
  color: string
}
interface QuickAction {
  id: string
  title: string
  description: string
  icon: string
  color: string
  link: string
}
interface RecentActivity {
  id: string
  title: string
  description: string
  timestamp: string
  status: 'success' | 'warning' | 'error' | 'info'
  icon: string
}

STATE:
- useState isMenuOpen: inferred = false
- useState activeTab: inferred = 'dashboard'
- useState searchTerm: inferred = ''
- useState isRefreshing: inferred = false
- useState mobileCards: MobileERPCard[] = []
- useState quickActions: QuickAction[] = []
- useState recentActivities: RecentActivity[] = []
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: ERP Mobile | ERP Navigation | Quick Actions | Recent Activities
▸ Inputs: 1

USER INTERACTIONS:
- handleRefresh

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockCards, mockQuickActions, mockActivities
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/erp/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 590
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ERPDashboard

PROPS / TYPES:
interface Store {
  id: string
  name: string
  code: string
  status: 'connected' | 'warning' | 'error' | 'disconnected'
  lastSync: string
  records: number
  errors: number
  erpSystem: string
  version: string
}
interface SyncStatus {
  totalStores: number
  connectedStores: number
  dataSyncRecords: number
  pendingRecords: number
  failedRecords: number
  totalRecords: number
  lastSync: string
  nextSync: string
  syncFrequency: string
}

STATE:
- useState selectedStore: inferred = 'Head Office'
- useState activeTab: inferred = 'aging'
- useState syncStatus: SyncStatus | null = null
- useState stores: Store[] = []
- useState isSyncing: inferred = false
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: ERP Integration Dashboard | Store Selection & Status | Connected | Data Sync | Pending | Failed | Total | Aging Analysis Summary | ERP Synchronization Status | ERP Reports
▸ Tables: 2
▸ Selects: 1

USER INTERACTIONS:
- handleSync

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockSyncStatus, mockStores
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/erp/reports/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 399
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ERPReports

PROPS / TYPES:
interface Report {
  id: string
  name: string
  type: string
  generatedDate: string
  status: 'completed' | 'generating' | 'failed'
  size: string
  format: string
  store: string
  period: string
}

STATE:
- useState reports: Report[] = []
- useState reportType: inferred = 'aging'
- useState selectedStore: inferred = 'Head Office'
- useState reportPeriod: inferred = '30'
- useState reportFormat: inferred = 'pdf'
- useState includeCharts: inferred = true
- useState includeDetails: inferred = true
- useState includeSummary: inferred = true
- useState isGenerating: inferred = false
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: ERP Reports | Generate New Report | Generated Reports | No reports generated
▸ Tables: 1
▸ Inputs: 3
▸ Selects: 4

USER INTERACTIONS:
- handleGenerateReport

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockReports
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/erp/sync/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 447
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ERPSyncStatus

PROPS / TYPES:
interface StoreSyncStatus {
  id: string
  name: string
  code: string
  status: 'active' | 'warning' | 'error' | 'paused'
  lastSync: string
  records: number
  errors: number
  erpSystem: string
  version: string
  connectionStatus: 'connected' | 'disconnected' | 'timeout'
}
interface SyncOverview {
  lastSync: string
  nextSync: string
  status: string
  erpSystem: string
  version: string
  connection: string
  syncFrequency: string
  recordsProcessed: number
  errors: number
  totalStores: number
  connectedStores: number
  errorRate: number
  successRate: number
  averageResolution: string
}

STATE:
- useState syncOverview: SyncOverview | null = null
- useState storeStatuses: StoreSyncStatus[] = []
- useState isSyncing: inferred = false
- useState selectedStores: string[] = []
- useState showLogs: inferred = false
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: ERP Synchronization Status | Sync Overview | Last Sync | Status | Connection | Store Sync Status | Sync Actions | Sync Logs
▸ Tables: 1
▸ Inputs: 2

USER INTERACTIONS:
- handleSelectAll
- handleDeselectAll
- handleSyncAll
- handleSyncSelected
- handlePauseSync
- handleResumeSync

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockSyncOverview, mockStoreStatuses
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/add/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 583
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: AddInventoryItem

PROPS / TYPES:
interface InventoryItem {
  name: string
  sku: string
  description: string
  category: string
  subcategory: string
  brand: string
  model: string
  productType: string
  variant: string
  currentStock: number
  minStock: number
  maxStock: number
  reorderLevel: number
  reorderQty: number
  unit: string
  location: string
  bin: string
  unitPrice: number
  costPrice: number
  taxRate: number
  currency: string
  supplier: string
}

STATE:
- useState formData: InventoryItem = {
    name: '',
    sku: '',
    description: '',
    catego
- useState isSaving: inferred = false
- React hooks: useState

UI SECTIONS:
▸ Section headings: Add New Inventory Item | Basic Information | Classification | Stock Management | Financial Details
▸ Inputs: 11
▸ Selects: 10

USER INTERACTIONS:
- handleSave

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/adjustments/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 953
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: StockAdjustments

PROPS / TYPES:
interface StockAdjustment {
  id: string
  adjustmentNumber: string
  type: 'physical_count' | 'damage' | 'theft' | 'expiry' | 'return' | 'transfer_error' | 'system_correction'
  reason: string
  status: 'pending' | 'approved' | 'rejected' | 'completed'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  warehouse: string
  location: string
  requestedBy: string
  approvedBy: string
  adjustmentDate: string
  approvalDate: string
  totalItems: number
  totalValue: number
  notes: string
  createdDate: string
  lastModified: string
}
interface AdjustmentItem {
  id: string
  adjustmentId: string
  itemId: string
  itemName: string
  itemCode: string
  currentStock: number
  adjustedStock: number
  variance: number
  unitCost: number
  totalValue: number
  reason: string
  status: 'pending' | 'approved' | 'rejected'
  notes: string
}
interface AdjustmentApproval {
  id: string
  adjustmentId: string
  approverId: string
  approverName: string
  level: number
  status: 'pending' | 'approved' | 'rejected'
  comments: string
  approvalDate: string
  dueDate: string
}

STATE:
- useState adjustments: StockAdjustment[] = []
- useState adjustmentItems: AdjustmentItem[] = []
- useState approvals: AdjustmentApproval[] = []
- useState searchTerm: inferred = ''
- useState statusFilter: inferred = 'all'
- useState typeFilter: inferred = 'all'
- useState selectedAdjustments: string[] = []
- useState isRefreshing: inferred = false
- useState showAddForm: inferred = false
- useState editingAdjustment: StockAdjustment | null = null
- useState viewMode: 'list' | 'grid' = 'list'
- useState showItems: inferred = false
- useState selectedAdjustmentId: string | null = null
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Stock Adjustments | Adjustment Items
▸ Tables: 1
▸ Inputs: 7
▸ Selects: 6

USER INTERACTIONS:
- handleRefresh
- handleSelectAll

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockAdjustments, mockAdjustmentItems, mockApprovals
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/analytics/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 478
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: InventoryAnalytics

PROPS / TYPES:
interface AnalyticsData {
  stockLevels: {
  inStock: number
  lowStock: number
  outOfStock: number
  total: number
  }
  categoryDistribution: Array<{
  category: string
  count: number
  percentage: number
  value: number
  }>
  movementTrends: Array<{
  month: string
  incoming: number
  outgoing: number
  net: number
  }>
  valueAnalysis: {
  totalValue: number
  averageValue: number
  topValueItems: number
  valueGrowth: number
  }
  locationAnalysis: Array<{
}

STATE:
- useState analyticsData: AnalyticsData = {
    stockLevels: {
      inStock: 1250,
      lowStock: 45
- useState activeTab: inferred = 'overview'
- useState isRefreshing: inferred = false
- useState dateRange: inferred = 'last-30-days'
- React hooks: useState

UI SECTIONS:
▸ Section headings: Inventory Analytics | Stock Level Analysis | Category Distribution | Stock Level Chart | Movement Trends | Value Analysis | Value Distribution | Location Analysis | Supplier Performance
▸ Tables: 2
▸ Selects: 1

USER INTERACTIONS:
- handleRefresh

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/assembly/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 992
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: AssemblyDisassembly

PROPS / TYPES:
interface AssemblyOrder {
  id: string
  orderNumber: string
  productId: string
  productName: string
  productCode: string
  type: 'assembly' | 'disassembly'
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  quantity: number
  completedQuantity: number
  remainingQuantity: number
  startDate: string
  dueDate: string
  completionDate: string
  estimatedHours: number
  actualHours: number
  laborCost: number
  materialCost: number
  totalCost: number
  assignedTo: string
  location: string
  notes: string
  createdBy: string
  createdDate: string
  lastModified: string
}
interface AssemblyItem {
  id: string
  assemblyId: string
  itemId: string
  itemName: string
  itemCode: string
  type: 'component' | 'product'
  quantity: number
  unitCost: number
  totalCost: number
  status: 'pending' | 'allocated' | 'used' | 'returned'
  location: string
  notes: string
}
interface AssemblyStep {
  id: string
  assemblyId: string
  stepNumber: number
  stepName: string
  description: string
  estimatedTime: number
  actualTime: number
  status: 'pending' | 'in_progress' | 'completed' | 'skipped'
  assignedTo: string
  startTime: string
  endTime: string
  notes: string
}

STATE:
- useState assemblyOrders: AssemblyOrder[] = []
- useState assemblyItems: AssemblyItem[] = []
- useState assemblySteps: AssemblyStep[] = []
- useState searchTerm: inferred = ''
- useState statusFilter: inferred = 'all'
- useState typeFilter: inferred = 'all'
- useState selectedOrders: string[] = []
- useState isRefreshing: inferred = false
- useState showAddForm: inferred = false
- useState editingOrder: AssemblyOrder | null = null
- useState viewMode: 'list' | 'grid' = 'list'
- useState showItems: inferred = false
- useState selectedOrderId: string | null = null
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Assembly & Disassembly | Assembly Orders | Assembly Items
▸ Tables: 1
▸ Inputs: 9
▸ Selects: 6

USER INTERACTIONS:
- handleRefresh
- handleSelectAll

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockAssemblyOrders, mockAssemblyItems, mockAssemblySteps
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/barcode/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 952
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: BarcodeScanning

PROPS / TYPES:
interface BarcodeItem {
  id: string
  itemId: string
  itemName: string
  itemCode: string
  barcode: string
  qrCode: string
  type: 'barcode' | 'qr' | 'both'
  status: 'active' | 'inactive' | 'expired'
  createdDate: string
  lastScanned: string
  scanCount: number
  location: string
  warehouse: string
  quantity: number
  unitPrice: number
  category: string
  supplier: string
}
interface ScanResult {
  id: string
  barcode: string
  itemName: string
  itemCode: string
  quantity: number
  location: string
  warehouse: string
  timestamp: string
  action: 'in' | 'out' | 'transfer' | 'count'
  status: 'success' | 'error' | 'warning'
  message: string
}
interface ScanSession {
  id: string
  name: string
  type: 'inventory' | 'receiving' | 'shipping' | 'cycle_count'
  startTime: string
  endTime: string
  totalScans: number
  successfulScans: number
  errorScans: number
  status: 'active' | 'completed' | 'paused'
}

STATE:
- useState items: BarcodeItem[] = []
- useState scanResults: ScanResult[] = []
- useState scanSessions: ScanSession[] = []
- useState currentSession: ScanSession | null = null
- useState isScanning: inferred = false
- useState scanMode: 'camera' | 'manual' | 'file' = 'camera'
- useState searchTerm: inferred = ''
- useState selectedItems: string[] = []
- useState isRefreshing: inferred = false
- useState showAddForm: inferred = false
- useState editingItem: BarcodeItem | null = null
- useState scannedBarcode: inferred = ''
- useState scanMessage: inferred = ''
- useState scanStatus: 'idle' | 'scanning' | 'success' | 'error' = 'idle'
- React hooks: useState, useRef, useEffect

UI SECTIONS:
▸ Section headings: Barcode Scanning | Barcode Scanner | Ready to Scan | Scan Session | No Active Session | Recent Scan Results | Barcode Items
▸ Tables: 1
▸ Inputs: 7
▸ Selects: 3

USER INTERACTIONS:
- handleRefresh
- startScanning
- stopScanning
- handleManualScan
- startNewSession
- endCurrentSession
- handleSelectAll

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockItems, mockScanResults, mockSessions
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/categories/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 701
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: CategoriesManagement

PROPS / TYPES:
interface Category {
  id: string
  name: string
  description: string
  parentId: string | null
  level: number
  path: string
  isActive: boolean
  itemCount: number
  subcategoryCount: number
  attributes: CategoryAttribute[]
  createdDate: string
  lastModified: string
  color: string
  icon: string
}
interface CategoryAttribute {
  id: string
  name: string
  type: 'text' | 'number' | 'boolean' | 'select' | 'date'
  required: boolean
  options?: string[]
  defaultValue?: any
}

STATE:
- useState categories: Category[] = []
- useState expandedCategories: string[] = []
- useState searchTerm: inferred = ''
- useState selectedCategories: string[] = []
- useState isRefreshing: inferred = false
- useState showAddForm: inferred = false
- useState editingCategory: Category | null = null
- useState viewMode: 'tree' | 'list' = 'tree'
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Categories Management | Categories
▸ Tables: 1
▸ Inputs: 5
▸ Selects: 2

USER INTERACTIONS:
- handleRefresh
- handleSelectAll

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockCategories
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/compliance/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 1093
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: InventoryCompliance

PROPS / TYPES:
interface ComplianceRecord {
  id: string
  recordNumber: string
  type: 'safety' | 'quality' | 'environmental' | 'regulatory' | 'security' | 'data_protection'
  category: 'audit' | 'inspection' | 'certification' | 'training' | 'incident' | 'remediation'
  status: 'pending' | 'in_progress' | 'completed' | 'failed' | 'overdue' | 'cancelled'
  priority: 'low' | 'medium' | 'high' | 'critical'
  title: string
  description: string
  assignedTo: string
  dueDate: string
  completionDate: string
  nextReviewDate: string
  complianceStandard: string
  regulatoryBody: string
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  findings: string[]
  correctiveActions: string[]
  evidence: string[]
  notes: string
  createdBy: string
  createdDate: string
  lastModified: string
}
interface ComplianceAudit {
  id: string
  auditNumber: string
  auditType: 'internal' | 'external' | 'regulatory' | 'third_party'
  status: 'planned' | 'in_progress' | 'completed' | 'cancelled'
  auditor: string
  auditee: string
  auditDate: string
  scope: string
  findings: number
  nonConformities: number
  observations: number
  recommendations: number
  score: number
  report: string
  followUpRequired: boolean
  nextAuditDate: string
  createdDate: string
}
interface ComplianceTraining {
  id: string
  trainingId: string
  title: string
  type: 'safety' | 'quality' | 'environmental' | 'regulatory' | 'security'
  status: 'scheduled' | 'in_progress' | 'completed' | 'overdue'
  assignedTo: string[]
  startDate: string
  endDate: string
  completionDate: string
  duration: number
  passingScore: number
  actualScore: number
  certificate: string
  expiryDate: string
  createdDate: string
}

STATE:
- useState complianceRecords: ComplianceRecord[] = []
- useState audits: ComplianceAudit[] = []
- useState trainings: ComplianceTraining[] = []
- useState searchTerm: inferred = ''
- useState statusFilter: inferred = 'all'
- useState typeFilter: inferred = 'all'
- useState selectedRecords: string[] = []
- useState isRefreshing: inferred = false
- useState showAddForm: inferred = false
- useState editingRecord: ComplianceRecord | null = null
- useState viewMode: 'list' | 'grid' = 'list'
- useState showDetails: inferred = false
- useState selectedRecordId: string | null = null
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Compliance & Audit | Compliance Records | Compliance Record Details | Basic Information | Assignment & Dates | Findings | Corrective Actions | Evidence | Notes
▸ Tables: 1
▸ Inputs: 9
▸ Selects: 8

USER INTERACTIONS:
- handleRefresh
- handleSelectAll

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockComplianceRecords, mockAudits, mockTrainings
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/cycle-count/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 951
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: CycleCounting

PROPS / TYPES:
interface CycleCount {
  id: string
  name: string
  description: string
  type: 'full' | 'partial' | 'spot' | 'abc'
  status: 'planned' | 'in_progress' | 'completed' | 'cancelled'
  warehouse: string
  location: string
  assignedTo: string
  startDate: string
  endDate: string
  dueDate: string
  totalItems: number
  countedItems: number
  varianceItems: number
  accuracy: number
  createdBy: string
  createdDate: string
  lastModified: string
  notes: string
}
interface CountItem {
  id: string
  cycleCountId: string
  itemId: string
  itemName: string
  itemCode: string
  expectedQuantity: number
  countedQuantity: number
  variance: number
  variancePercentage: number
  status: 'pending' | 'counted' | 'variance' | 'recount'
  countedBy: string
  countedDate: string
  notes: string
  location: string
  unitCost: number
  totalValue: number
  varianceValue: number
}
interface CountSession {
  id: string
  cycleCountId: string
  sessionName: string
  startTime: string
  endTime: string
  totalItems: number
  countedItems: number
  varianceItems: number
  accuracy: number
  status: 'active' | 'completed' | 'paused'
  countedBy: string
  notes: string
}
interface VarianceReport {
  id: string
  cycleCountId: string
  itemId: string
  itemName: string
  expectedQuantity: number
  countedQuantity: number
  variance: number
  variancePercentage: number
  varianceValue: number
  reason: string
  action: string
  status: 'open' | 'investigated' | 'resolved'
  assignedTo: string
  dueDate: string
  createdDate: string
}

STATE:
- useState cycleCounts: CycleCount[] = []
- useState countItems: CountItem[] = []
- useState countSessions: CountSession[] = []
- useState varianceReports: VarianceReport[] = []
- useState searchTerm: inferred = ''
- useState statusFilter: inferred = 'all'
- useState typeFilter: inferred = 'all'
- useState selectedCounts: string[] = []
- useState isRefreshing: inferred = false
- useState showAddForm: inferred = false
- useState editingCount: CycleCount | null = null
- useState activeSession: CountSession | null = null
- useState viewMode: 'list' | 'grid' = 'list'
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Cycle Counting | Active Count Session | Cycle Counts
▸ Tables: 1
▸ Inputs: 6
▸ Selects: 5

USER INTERACTIONS:
- handleRefresh
- endCountSession
- handleSelectAll

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockCycleCounts, mockCountItems, mockCountSessions, mockVarianceReports
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/forecasting/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 913
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: InventoryForecasting

PROPS / TYPES:
interface ForecastItem {
  id: string
  itemId: string
  itemName: string
  itemCode: string
  category: string
  currentStock: number
  minStock: number
  maxStock: number
  avgDemand: number
  leadTime: number
  safetyStock: number
  reorderPoint: number
  reorderQuantity: number
  forecastPeriod: number
  confidence: number
  lastUpdated: string
  status: 'active' | 'inactive' | 'review'
}
interface ForecastData {
  id: string
  itemId: string
  period: string
  actualDemand: number
  forecastedDemand: number
  variance: number
  variancePercentage: number
  accuracy: number
  trend: 'increasing' | 'decreasing' | 'stable'
  seasonality: number
  confidence: number
}
interface ForecastModel {
  id: string
  name: string
  type: 'moving_average' | 'exponential_smoothing' | 'arima' | 'seasonal' | 'trend'
  parameters: any
  accuracy: number
  isActive: boolean
  createdDate: string
  lastUsed: string
}
interface ForecastAlert {
  id: string
  itemId: string
  itemName: string
  type: 'low_stock' | 'high_demand' | 'seasonal_spike' | 'trend_change'
  severity: 'low' | 'medium' | 'high' | 'critical'
  message: string
  forecastedDate: string
  currentStock: number
  forecastedDemand: number
  recommendedAction: string
  status: 'active' | 'acknowledged' | 'resolved'
  createdDate: string
}

STATE:
- useState forecastItems: ForecastItem[] = []
- useState forecastData: ForecastData[] = []
- useState forecastModels: ForecastModel[] = []
- useState forecastAlerts: ForecastAlert[] = []
- useState searchTerm: inferred = ''
- useState categoryFilter: inferred = 'all'
- useState statusFilter: inferred = 'all'
- useState selectedItems: string[] = []
- useState isRefreshing: inferred = false
- useState showAddForm: inferred = false
- useState editingItem: ForecastItem | null = null
- useState viewMode: 'list' | 'grid' = 'list'
- useState selectedPeriod: inferred = '30'
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Inventory Forecasting | Forecast Alerts | Forecast Items
▸ Tables: 1
▸ Inputs: 9
▸ Selects: 6

USER INTERACTIONS:
- handleRefresh
- handleSelectAll

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockForecastItems, mockForecastData, mockForecastModels, mockForecastAlerts
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/low-stock/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 512
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: LowStockAlerts

PROPS / TYPES:
interface LowStockItem {
  id: string
  sku: string
  name: string
  category: string
  currentStock: number
  minStock: number
  difference: number
  priority: 'high' | 'medium' | 'low'
  lastMovement: string
  supplier: string
  unitPrice: number
  reorderQty: number
}
interface AlertSummary {
  lowStock: number
  critical: number
  outOfStock: number
  reorderRequired: number
  totalAlerts: number
}

STATE:
- useState lowStockItems: LowStockItem[] = []
- useState summary: AlertSummary = {
    lowStock: 0,
    critical: 0,
    outOfStock: 0,
    r
- useState searchTerm: inferred = ''
- useState priorityFilter: inferred = 'all'
- useState isRefreshing: inferred = false
- useState selectedItems: string[] = []
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Low Stock Alerts | Low Stock Items
▸ Tables: 1
▸ Inputs: 3
▸ Selects: 1

USER INTERACTIONS:
- handleRefresh
- handleGenerateReport
- handleSelectAll
- handleCreatePurchaseOrder
- handleNotifySuppliers

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockItems, mockSummary
□ alert(): 3 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/mobile/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 567
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: MobileInventory

PROPS / TYPES:
interface MobileInventoryCard {
  id: string
  title: string
  value: string
  change: string
  trend: 'up' | 'down' | 'neutral'
  icon: string
  color: string
}
interface QuickAction {
  id: string
  title: string
  description: string
  icon: string
  color: string
  link: string
}
interface RecentActivity {
  id: string
  title: string
  description: string
  timestamp: string
  status: 'success' | 'warning' | 'error' | 'info'
  icon: string
}
interface InventoryItem {
  id: string
  sku: string
  name: string
  category: string
  stock: number
  price: string
  status: 'in-stock' | 'low-stock' | 'out-of-stock'
  location: string
}

STATE:
- useState isMenuOpen: inferred = false
- useState activeTab: inferred = 'dashboard'
- useState searchTerm: inferred = ''
- useState isRefreshing: inferred = false
- useState mobileCards: MobileInventoryCard[] = []
- useState quickActions: QuickAction[] = []
- useState recentActivities: RecentActivity[] = []
- useState inventoryItems: InventoryItem[] = []
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Inventory Mobile | Inventory Navigation | Quick Actions | Recent Activities | Inventory Items
▸ Inputs: 1

USER INTERACTIONS:
- handleRefresh

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockCards, mockQuickActions, mockActivities, mockItems
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/purchase-orders/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 939
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: PurchaseOrderManagement

PROPS / TYPES:
interface PurchaseOrder {
  id: string
  poNumber: string
  supplierId: string
  supplierName: string
  supplierEmail: string
  supplierPhone: string
  status: 'draft' | 'sent' | 'acknowledged' | 'partial' | 'completed' | 'cancelled'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  orderDate: string
  expectedDate: string
  receivedDate: string
  totalAmount: number
  taxAmount: number
  discountAmount: number
  finalAmount: number
  currency: string
  paymentTerms: string
  shippingTerms: string
  notes: string
  createdBy: string
  approvedBy: string
  approvedDate: string
  lastModified: string
}
interface PurchaseOrderItem {
  id: string
  poId: string
  itemId: string
  itemName: string
  itemCode: string
  description: string
  quantity: number
  receivedQuantity: number
  pendingQuantity: number
  unitPrice: number
  totalPrice: number
  taxRate: number
  taxAmount: number
  discountRate: number
  discountAmount: number
  finalPrice: number
  status: 'pending' | 'partial' | 'received' | 'cancelled'
  notes: string
}
interface PurchaseOrderApproval {
  id: string
  poId: string
  approverId: string
  approverName: string
  level: number
  status: 'pending' | 'approved' | 'rejected'
  comments: string
  approvalDate: string
  dueDate: string
}

STATE:
- useState purchaseOrders: PurchaseOrder[] = []
- useState poItems: PurchaseOrderItem[] = []
- useState approvals: PurchaseOrderApproval[] = []
- useState searchTerm: inferred = ''
- useState statusFilter: inferred = 'all'
- useState priorityFilter: inferred = 'all'
- useState selectedOrders: string[] = []
- useState isRefreshing: inferred = false
- useState showAddForm: inferred = false
- useState editingOrder: PurchaseOrder | null = null
- useState viewMode: 'list' | 'grid' = 'list'
- useState showItems: inferred = false
- useState selectedPoId: string | null = null
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Purchase Orders | Purchase Order Items
▸ Tables: 1
▸ Inputs: 6
▸ Selects: 7

USER INTERACTIONS:
- handleRefresh
- handleSelectAll

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockPurchaseOrders, mockPoItems, mockApprovals
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/reports/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 658
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: InventoryReports

PROPS / TYPES:
interface Report {
  id: string
  name: string
  type: string
  description: string
  status: 'generated' | 'pending' | 'failed'
  createdDate: string
  createdBy: string
  format: 'pdf' | 'excel' | 'csv'
  size: string
  lastGenerated: string
}
interface ReportTemplate {
  id: string
  name: string
  description: string
  category: string
  frequency: string
  isActive: boolean
}

STATE:
- useState reports: Report[] = []
- useState templates: ReportTemplate[] = []
- useState selectedReport: string = ''
- useState selectedFormat: string = 'pdf'
- useState selectedPeriod: string = 'last-30-days'
- useState includeCharts: inferred = true
- useState includeDetails: inferred = true
- useState includeSummary: inferred = true
- useState isGenerating: inferred = false
- useState showPreview: inferred = false
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Inventory Reports | Generate New Report | Quick Reports | Report Preview | Stock Summary Report - January 2024 | Generated Reports
▸ Tables: 1
▸ Inputs: 3
▸ Selects: 3

USER INTERACTIONS:
- handleGenerateReport

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockReports, mockTemplates
□ alert(): 7 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/search/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 602
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: InventorySearch

PROPS / TYPES:
interface SearchResult {
  id: string
  sku: string
  name: string
  category: string
  brand: string
  currentStock: number
  minStock: number
  unitPrice: number
  status: 'in-stock' | 'low-stock' | 'out-of-stock'
  location: string
  lastUpdated: string
  supplier: string
}
interface SearchFilters {
  category: string
  brand: string
  status: string
  location: string
  priceRange: {
  min: number
  max: number
  }
  dateRange: {
  from: string
  to: string
  }
  supplier: string
}

STATE:
- useState searchTerm: inferred = ''
- useState searchResults: SearchResult[] = []
- useState filters: SearchFilters = {
    category: '',
    brand: '',
    status: '',
    locat
- useState showFilters: inferred = false
- useState isSearching: inferred = false
- useState sortBy: inferred = 'name'
- useState sortOrder: inferred = 'asc'
- useState selectedItems: string[] = []
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Advanced Search & Filters | Search Results
▸ Tables: 1
▸ Inputs: 7
▸ Selects: 7

USER INTERACTIONS:
- handleSearch
- handleResetFilters
- handleSaveSearch
- handleSelectAll

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockResults
□ alert(): 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/serial-numbers/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 998
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: SerialNumberTracking

PROPS / TYPES:
interface SerialNumber {
  id: string
  itemId: string
  itemName: string
  itemCode: string
  serialNumber: string
  batchNumber: string
  lotNumber: string
  manufacturer: string
  model: string
  warrantyStart: string
  warrantyEnd: string
  warrantyStatus: 'active' | 'expired' | 'void'
  status: 'available' | 'assigned' | 'maintenance' | 'retired' | 'lost'
  location: string
  warehouse: string
  assignedTo: string
  assignedDate: string
  purchaseDate: string
  purchasePrice: number
  currentValue: number
  depreciationRate: number
  lastMaintenance: string
  nextMaintenance: string
  maintenanceCount: number
  notes: string
}
interface SerialNumberHistory {
  id: string
  serialNumberId: string
  action: 'created' | 'assigned' | 'transferred' | 'maintenance' | 'retired' | 'lost' | 'found'
  fromLocation: string
  toLocation: string
  fromUser: string
  toUser: string
  timestamp: string
  notes: string
  performedBy: string
}
interface SerialNumberSearch {
  id: string
  searchTerm: string
  searchType: 'serial' | 'batch' | 'lot' | 'item' | 'location'
  results: number
  timestamp: string
  performedBy: string
}

STATE:
- useState serialNumbers: SerialNumber[] = []
- useState history: SerialNumberHistory[] = []
- useState searchHistory: SerialNumberSearch[] = []
- useState searchTerm: inferred = ''
- useState statusFilter: inferred = 'all'
- useState warrantyFilter: inferred = 'all'
- useState selectedItems: string[] = []
- useState isRefreshing: inferred = false
- useState showAddForm: inferred = false
- useState editingItem: SerialNumber | null = null
- useState viewMode: 'list' | 'grid' = 'list'
- useState showHistory: inferred = false
- useState selectedSerialId: string | null = null
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Serial Number Tracking | Serial Numbers | Serial Number History
▸ Tables: 1
▸ Inputs: 13
▸ Selects: 4

USER INTERACTIONS:
- handleRefresh
- handleSelectAll

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockSerialNumbers, mockHistory, mockSearchHistory
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/stock-movement/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 923
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: StockMovementTracking

PROPS / TYPES:
interface StockMovement {
  id: string
  itemId: string
  itemName: string
  itemCode: string
  type: 'in' | 'out' | 'transfer' | 'adjustment' | 'return'
  quantity: number
  fromWarehouse: string
  toWarehouse: string
  fromLocation: string
  toLocation: string
  reason: string
  reference: string
  referenceType: 'purchase' | 'sale' | 'transfer' | 'adjustment' | 'return'
  userId: string
  userName: string
  timestamp: string
  status: 'pending' | 'completed' | 'cancelled'
  notes: string
  cost: number
  unitPrice: number
  totalValue: number
}
interface MovementSummary {
  totalMovements: number
  inMovements: number
  outMovements: number
  transferMovements: number
  adjustmentMovements: number
  totalValue: number
  pendingMovements: number
}

STATE:
- useState movements: StockMovement[] = []
- useState summary: MovementSummary = {
    totalMovements: 0,
    inMovements: 0,
    outMovement
- useState searchTerm: inferred = ''
- useState typeFilter: inferred = 'all'
- useState statusFilter: inferred = 'all'
- useState dateFilter: inferred = 'all'
- useState selectedMovements: string[] = []
- useState isRefreshing: inferred = false
- useState showAddForm: inferred = false
- useState editingMovement: StockMovement | null = null
- useState viewMode: 'list' | 'timeline' = 'list'
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Stock Movement Tracking | Stock Movements
▸ Tables: 1
▸ Inputs: 6
▸ Selects: 8

USER INTERACTIONS:
- handleRefresh
- handleSelectAll

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockMovements
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/supplier-performance/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 974
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: SupplierPerformance

PROPS / TYPES:
interface SupplierPerformance {
  id: string
  supplierId: string
  supplierName: string
  supplierCode: string
  overallRating: number
  performanceScore: number
  onTimeDelivery: number
  qualityScore: number
  costEffectiveness: number
  communicationScore: number
  totalOrders: number
  completedOrders: number
  onTimeOrders: number
  lateOrders: number
  cancelledOrders: number
  totalValue: number
  averageOrderValue: number
  averageDeliveryTime: number
  defectRate: number
  returnRate: number
  paymentTerms: string
  lastOrderDate: string
  nextReviewDate: string
  status: 'active' | 'inactive' | 'suspended' | 'blacklisted'
  notes: string
}
interface PerformanceMetric {
  id: string
  supplierId: string
  metricName: string
  metricType: 'delivery' | 'quality' | 'cost' | 'communication' | 'reliability'
  currentValue: number
  targetValue: number
  unit: string
  trend: 'up' | 'down' | 'stable'
  period: 'monthly' | 'quarterly' | 'yearly'
  lastUpdated: string
}
interface PerformanceReview {
  id: string
  supplierId: string
  reviewDate: string
  reviewer: string
  rating: number
  comments: string
  improvements: string[]
  actionItems: string[]
  nextReviewDate: string
  status: 'completed' | 'pending' | 'overdue'
}

STATE:
- useState suppliers: SupplierPerformance[] = []
- useState metrics: PerformanceMetric[] = []
- useState reviews: PerformanceReview[] = []
- useState searchTerm: inferred = ''
- useState statusFilter: inferred = 'all'
- useState ratingFilter: inferred = 'all'
- useState selectedSuppliers: string[] = []
- useState isRefreshing: inferred = false
- useState showAddForm: inferred = false
- useState editingSupplier: SupplierPerformance | null = null
- useState viewMode: 'list' | 'grid' = 'list'
- useState showMetrics: inferred = false
- useState selectedSupplierId: string | null = null
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Supplier Performance | Performance Metrics
▸ Tables: 1
▸ Inputs: 9
▸ Selects: 5

USER INTERACTIONS:
- handleRefresh
- handleSelectAll

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockSuppliers, mockMetrics, mockReviews
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/suppliers/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 682
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: SuppliersManagement

PROPS / TYPES:
interface Supplier {
  id: string
  name: string
  contactPerson: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  country: string
  zipCode: string
  website: string
  rating: number
  status: 'active' | 'inactive' | 'suspended'
  category: string
  paymentTerms: string
  creditLimit: number
  totalOrders: number
  totalValue: number
  lastOrderDate: string
  createdDate: string
  notes: string
}
interface SupplierPerformance {
  supplierId: string
  supplierName: string
  onTimeDelivery: number
  qualityRating: number
  responseTime: number
  totalOrders: number
  totalValue: number
  averageOrderValue: number
  lastDelivery: string
}

STATE:
- useState suppliers: Supplier[] = []
- useState performance: SupplierPerformance[] = []
- useState searchTerm: inferred = ''
- useState statusFilter: inferred = 'all'
- useState categoryFilter: inferred = 'all'
- useState isRefreshing: inferred = false
- useState selectedSuppliers: string[] = []
- useState showAddForm: inferred = false
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Suppliers Management | Suppliers List | Add New Supplier
▸ Tables: 1
▸ Inputs: 7
▸ Selects: 4

USER INTERACTIONS:
- handleRefresh
- handleSelectAll

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockSuppliers, mockPerformance
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/transfers/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 966
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: InventoryTransfers

PROPS / TYPES:
interface InventoryTransfer {
  id: string
  transferNumber: string
  type: 'inter_warehouse' | 'branch_transfer' | 'return_transfer' | 'emergency_transfer' | 'consignment_transfer'
  status: 'pending' | 'approved' | 'in_transit' | 'delivered' | 'cancelled' | 'completed'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  fromWarehouse: string
  toWarehouse: string
  fromLocation: string
  toLocation: string
  requestedBy: string
  approvedBy: string
  assignedTo: string
  requestDate: string
  approvalDate: string
  scheduledDate: string
  deliveryDate: string
  totalItems: number
  totalValue: number
  shippingCost: number
  trackingNumber: string
  notes: string
  createdDate: string
  lastModified: string
}
interface TransferItem {
  id: string
  transferId: string
  itemId: string
  itemName: string
  itemCode: string
  quantity: number
  unitCost: number
  totalCost: number
  condition: 'new' | 'used' | 'refurbished' | 'damaged'
  status: 'pending' | 'packed' | 'shipped' | 'delivered' | 'returned'
  notes: string
}
interface TransferRoute {
  id: string
  transferId: string
  fromLocation: string
  toLocation: string
  distance: number
  estimatedTime: number
  actualTime: number
  route: string[]
  status: 'planned' | 'in_progress' | 'completed' | 'delayed'
  notes: string
}

STATE:
- useState transfers: InventoryTransfer[] = []
- useState transferItems: TransferItem[] = []
- useState transferRoutes: TransferRoute[] = []
- useState searchTerm: inferred = ''
- useState statusFilter: inferred = 'all'
- useState typeFilter: inferred = 'all'
- useState selectedTransfers: string[] = []
- useState isRefreshing: inferred = false
- useState showAddForm: inferred = false
- useState editingTransfer: InventoryTransfer | null = null
- useState viewMode: 'list' | 'grid' = 'list'
- useState showItems: inferred = false
- useState selectedTransferId: string | null = null
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Inventory Transfers | Transfer Items
▸ Tables: 1
▸ Inputs: 8
▸ Selects: 7

USER INTERACTIONS:
- handleRefresh
- handleSelectAll

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockTransfers, mockTransferItems, mockTransferRoutes
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/valuation/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 914
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: InventoryValuation

PROPS / TYPES:
interface ValuationItem {
  id: string
  itemId: string
  itemName: string
  itemCode: string
  category: string
  currentStock: number
  unitCost: number
  totalValue: number
  valuationMethod: 'fifo' | 'lifo' | 'weighted_average' | 'standard_cost'
  lastValuation: string
  valuationDate: string
  previousValue: number
  valueChange: number
  valueChangePercentage: number
  status: 'active' | 'inactive' | 'review'
  notes: string
}
interface ValuationMethod {
  id: string
  name: string
  type: 'fifo' | 'lifo' | 'weighted_average' | 'standard_cost'
  description: string
  isActive: boolean
  accuracy: number
  createdDate: string
  lastUsed: string
}
interface ValuationReport {
  id: string
  reportName: string
  reportType: 'inventory' | 'category' | 'warehouse' | 'cost_analysis'
  totalItems: number
  totalValue: number
  averageValue: number
  highestValue: number
  lowestValue: number
  generatedDate: string
  generatedBy: string
  status: 'draft' | 'final' | 'archived'
}
interface CostAnalysis {
  id: string
  itemId: string
  itemName: string
  directCost: number
  indirectCost: number
  overheadCost: number
  totalCost: number
  sellingPrice: number
  profitMargin: number
  profitPercentage: number
  analysisDate: string
}

STATE:
- useState valuationItems: ValuationItem[] = []
- useState valuationMethods: ValuationMethod[] = []
- useState valuationReports: ValuationReport[] = []
- useState costAnalysis: CostAnalysis[] = []
- useState searchTerm: inferred = ''
- useState methodFilter: inferred = 'all'
- useState statusFilter: inferred = 'all'
- useState selectedItems: string[] = []
- useState isRefreshing: inferred = false
- useState showAddForm: inferred = false
- useState editingItem: ValuationItem | null = null
- useState viewMode: 'list' | 'grid' = 'list'
- useState showReport: inferred = false
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Inventory Valuation | Valuation Methods | Valuation Items | Valuation Report | Total Inventory Value | Total Items | Top Valued Items
▸ Tables: 1
▸ Inputs: 6
▸ Selects: 5

USER INTERACTIONS:
- handleRefresh
- generateReport
- handleSelectAll

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockValuationItems, mockValuationMethods, mockValuationReports, mockCostAnalysis
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory/warehouse/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 841
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: WarehouseManagement

PROPS / TYPES:
interface Warehouse {
  id: string
  name: string
  code: string
  address: string
  city: string
  state: string
  country: string
  zipCode: string
  manager: string
  phone: string
  email: string
  capacity: number
  currentStock: number
  utilization: number
  status: 'active' | 'inactive' | 'maintenance'
  type: 'main' | 'branch' | 'storage' | 'distribution'
  isDefault: boolean
  createdDate: string
  lastModified: string
  notes: string
}
interface WarehouseLocation {
  id: string
  warehouseId: string
  name: string
  code: string
  type: 'zone' | 'aisle' | 'rack' | 'shelf' | 'bin'
  parentId: string | null
  level: number
  path: string
  capacity: number
  currentStock: number
  utilization: number
  isActive: boolean
  coordinates?: {
  x: number
  y: number
  z: number
  }
}

STATE:
- useState warehouses: Warehouse[] = []
- useState locations: WarehouseLocation[] = []
- useState searchTerm: inferred = ''
- useState statusFilter: inferred = 'all'
- useState typeFilter: inferred = 'all'
- useState selectedWarehouses: string[] = []
- useState isRefreshing: inferred = false
- useState showAddForm: inferred = false
- useState editingWarehouse: Warehouse | null = null
- useState viewMode: 'list' | 'grid' = 'list'
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Warehouse Management | Warehouses
▸ Tables: 1
▸ Inputs: 7
▸ Selects: 4

USER INTERACTIONS:
- handleRefresh
- handleSelectAll

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockWarehouses, mockLocations
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory-management/add-item/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 631
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: AddInventoryItem

STATE:
- useState formData: inferred = {
    itemName: '',
    sku: '',
    description: '',
    ca
- useState isSubmitting: inferred = false
- React hooks: useState

UI SECTIONS:
▸ Forms: 1
▸ Cards: 4
▸ Buttons: 5
▸ Inputs: 10
▸ Selects: 11

USER INTERACTIONS:
- handleSubmit

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ alert(): 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/inventory-management/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 392
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: InventoryManagementDashboard

PROPS / TYPES:
interface InventoryItem {
  id: string
  sku: string
  name: string
  category: string
  stock: number
  minStock: number
  maxStock: number
  price: number
  status: 'In Stock' | 'Low Stock' | 'Out of Stock'
  location: string
  supplier: string
  agingDays?: number
  slowMoving?: boolean
  deadStock?: boolean
}
interface Store {
  id: string
  name: string
  code: string
  address: string
}
interface TransferRecommendation {
  id: string
  fromStore: string
  toStore: string
  items: string[]
  reason: string
  priority: 'High' | 'Medium' | 'Low'
  notes: string
}

STATE:
- useState activeTab: inferred = 'aging'
- useState searchTerm: inferred = ''
- useState selectedStore: inferred = ''
- useState showTransferDialog: inferred = false
- useState inventoryItems: InventoryItem[] = []
- useState stores: Store[] = []
- useState transferRecommendations: TransferRecommendation[] = []
- useState loading: inferred = true
- useState transferOrder: inferred = {
    fromStore: '',
    toStore: '',
    items: [] as strin
- React hooks: useState, useEffect

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/tabs
- @/components/ui/dialog
- @/components/ui/input
- @/components/ui/label
- @/components/ui/select
- @/components/ui/textarea
- @/components/auth/ProtectedComponent

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockInventory, mockStores, mockRecommendations
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/logistics/service/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 96
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ServiceManagementPage

STATE:
- useState data: inferred = []
- useState loading: inferred = false
- React hooks: useState

UI SECTIONS:
▸ Section headings: Service Management | Service Management Management | No data available

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 5
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: InventoryHome

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/prescriptions/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 1215
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: PrescriptionsPage

PROPS / TYPES:
interface Prescription {
  id: string;
  customerId: string;
  storeId: string;
  optometristId: string;
  type: 'spectacle' | 'contact' | 'reading';
  visitReason: 'routine' | 'emergency' | 'follow_up' | 'new_patient';
  spectaclePrescription: {
  distanceVision: {
  rightEye: { sph: number; cyl: number; axis: number };
  leftEye: { sph: number; cyl: number; axis: number };
  };
  addPower: number;
  pd: { monoR: number; monoL: number; bin: number };
  heights: { r: number; l: number };
  prism: {
  rightEye: { h: number; v: number; base: string };
  leftEye: { h: number; v: number; base: string };
  };
  wrapAngle: number;
  pantoscopicTilt: number;
  vertexDistance: number;
  };
  lensRecommendation: {
  material: string;
  coatings: string[];
}
interface QRLead {
  id: string;
  customerId: string;
  qrCode: string;
  generatedAt: string;
  expiresAt: string;
  status: 'active' | 'used' | 'expired';
}
interface RxLink {
  id: string;
  prescriptionId: string;
  link: string;
  accessCode: string;
  createdAt: string;
  expiresAt: string;
  status: 'active' | 'expired';
}

STATE:
- useState prescriptions: Prescription[] = []
- useState qrLeads: QRLead[] = []
- useState rxLinks: RxLink[] = []
- useState showCreateDialog: inferred = false
- useState showCalculationDialog: inferred = false
- useState showQRDialog: inferred = false
- useState showRxLinkDialog: inferred = false
- useState loading: inferred = false
- useState activeTab: inferred = 'prescriptions'
- useState prescriptionForm: inferred = {
    customerId: '',
    storeId: '',
    optometristId: ''
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: PRESCRIPTION MANAGEMENT | QR Leads Management | RxLinks Management | Clinical Calculations | Create Prescription | Basic Information | Spectacle Prescription | Lens Recommendation | Clinical Notes | Customer Suggestions
▸ Inputs: 23
▸ Selects: 6

USER INTERACTIONS:
- handleCreatePrescription
- handleGenerateQRLead

INTERNAL IMPORTS:
- @/components/auth/ProtectedComponent

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockPrescriptions, mockQRLeads, mockRxLinks
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/products/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 254
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ProductsPage

PROPS / TYPES:
interface Product {
  id: string
  name: string
  sku: string
  category: string
  brand: string
  price: number
  cost: number
  stock: number
  minStock: number
  maxStock: number
  status: 'in-stock' | 'low-stock' | 'out-of-stock' | 'discontinued'
  location: string
  supplier: string
  lastUpdated: string
  image?: string
}

STATE:
- useState products: Product[] = []
- useState searchTerm: inferred = ''
- useState categoryFilter: string = 'all'
- useState statusFilter: string = 'all'
- useState isLoading: inferred = true
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Product Management

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/badge
- @/components/ui/table

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockProducts
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/app/purchase/dashboard/page.tsx
MFE: inventory-mfe
TYPE: Page
LINES: 112
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: PurchaseDashboard

PROPS / TYPES:
interface PurchaseData {
  totalSpent: number
  totalOrders: number
  averageOrderValue: number
  pendingOrders: number
  topSuppliers: Array<{
  id: string
  name: string
  orders: number
  amount: number
  }>
  recentOrders: Array<{
  id: string
  supplier: string
  amount: number
  status: 'pending' | 'received' | 'cancelled'
  date: string
  }>
}

STATE:
- useState purchaseData: PurchaseData | null = null
- useState loading: inferred = true
- useState searchTerm: inferred = ''
- useState filterStatus: inferred = 'all'
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Purchase Dashboard
▸ Buttons: 1

INTERNAL IMPORTS:
- ../../../components/layout/Layout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/input
- @/components/ui/label

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockData
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/core/api/inventoryItemsMutationsApi.ts
MFE: inventory-mfe
TYPE: API
LINES: 6
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: inventoryItemsMutationsApi

EXPORTS:
- deleteInventoryItem

INTERNAL IMPORTS:
- @/lib/config/api-config

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/core/api/inventoryItemsReadsApi.ts
MFE: inventory-mfe
TYPE: API
LINES: 59
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: inventoryItemsReadsApi

EXPORTS:
- InventoryListItemStatus
- InventoryListItem
- mapRawInventoryItem
- fetchInventoryItemsList

PROPS / TYPES:
interface InventoryListItem {
  id: string
  sku: string
  name: string
  category: string
  brand: string
  currentStock: number
  minStock: number
  maxStock: number
  unitPrice: number
  status: InventoryListItemStatus
  location: string
  lastUpdated: string
}
type InventoryListItemStatus = 'in-stock' | 'low-stock' | 'out-of-stock'

INTERNAL IMPORTS:
- @/lib/config/api-config

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/core/api/queryKeys.ts
MFE: inventory-mfe
TYPE: API
LINES: 4
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: queryKeys

EXPORTS:
- inventoryQueryKeys

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/core/api/reportStoresReadsApi.ts
MFE: inventory-mfe
TYPE: API
LINES: 50
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Stores list for report filters — same contract as `/api/hr/stores` used across MFEs.

EXPORTS:
- ReportStoreOption
- fetchReportStoresList

PROPS / TYPES:
interface ReportStoreOption {
  id: string
  name: string
}

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/stores?limit=200&page=1
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/hooks/useInventoryItemMutations.ts
MFE: inventory-mfe
TYPE: Hook
LINES: 19
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useInventoryItemMutations

EXPORTS:
- useInventoryItemMutations

STATE:
- useMutation calls: 1
- Custom hooks called: useInventoryItemMutations

INTERNAL IMPORTS:
- @/core/api/inventoryItemsMutationsApi
- @/core/api/queryKeys

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/hooks/useInventoryItemsList.ts
MFE: inventory-mfe
TYPE: Hook
LINES: 13
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useInventoryItemsList

EXPORTS:
- useInventoryItemsList

STATE:
- Custom hooks called: useInventoryItemsList

INTERNAL IMPORTS:
- @/core/api/inventoryItemsReadsApi
- @/core/api/queryKeys

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/lib/api/api-client.ts
MFE: inventory-mfe
TYPE: API
LINES: 194
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Client for Inventory Microservice

EXPORTS:
- default: api
- api
- mockApi
- useApi

INTERNAL IMPORTS:
- @etelios/shared/lib/auth-redirect

FEATURE STATUS:
□ Mock vars: mockApi
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/lib/api/assets.ts
MFE: inventory-mfe
TYPE: API
LINES: 355
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Asset Management API Service

EXPORTS:
- Asset
- AssetAssignment
- MaintenanceRecord
- AssetReport
- assetsAPI

PROPS / TYPES:
interface Asset {
  id: string
  name: string
  description?: string
  category: string
  condition: 'Excellent' | 'Good' | 'Fair' | 'Poor'
  status: 'Available' | 'Assigned' | 'Maintenance' | 'Retired'
  assignedTo?: string
  location: string
  department: string
  purchaseDate: string
  purchasePrice: number
  serialNumber: string
  warrantyUntil?: string
  supplier?: string
  brand?: string
  model?: string
  color?: string
  material?: string
  createdAt: string
  updatedAt: string
}
interface AssetAssignment {
  id: string
  assetId: string
  employeeId: string
  employeeName: string
  department: string
  assignmentDate: string
  expectedReturn?: string
  purpose: string
  notes?: string
  status: 'active' | 'returned' | 'overdue'
  returnedDate?: string
  createdAt: string
}
interface MaintenanceRecord {
  id: string
  assetId: string
  assetName: string
  type: string
  description: string
  scheduledDate: string
  completedDate?: string
  cost: number
  status: 'scheduled' | 'in-progress' | 'completed' | 'overdue'
  priority: 'low' | 'medium' | 'high' | 'critical'
  technician?: string
  notes?: string
  createdAt: string
  updatedAt: string
}
interface AssetReport {
  totalAssets: number
  availableAssets: number
  assignedAssets: number
  maintenanceAssets: number
  retiredAssets: number
  totalValue: number
  averageAge: number
  utilizationRate: number
  categoryBreakdown: Array<{
  category: string
  count: number
  value: number
  }>
  locationBreakdown: Array<{
  location: string
  count: number
  value: number
  }>
  statusBreakdown: Array<{
  status: string
  count: number
  percentage: number
  }>
  monthlyTrends: Array<{
  month: string
}

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/assets?${queryParams}
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${this.baseUrl}/assets/${id}
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${this.baseUrl}/assets
└─ STATUS: REAL
┌─ METHOD: PUT
│  ENDPOINT: ${this.baseUrl}/assets/${id}
└─ STATUS: REAL
┌─ METHOD: DELETE
│  ENDPOINT: ${this.baseUrl}/assets/${id}
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${this.baseUrl}/asset-assignments
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${this.baseUrl}/asset-assignments/${assignmentId}/return
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${this.baseUrl}/maintenance-records
└─ STATUS: REAL
┌─ METHOD: PUT
│  ENDPOINT: ${this.baseUrl}/maintenance-records/${id}
└─ STATUS: REAL
┌─ METHOD: DELETE
│  ENDPOINT: ${this.baseUrl}/maintenance-records/${id}
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/assets/reports?${queryParams}
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/assets/export?${queryParams}
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/assets/categories
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/assets/locations
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/assets/brands
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/employees
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/technicians
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/lib/api/erp.ts
MFE: inventory-mfe
TYPE: API
LINES: 459
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
ERP API Integration Service

EXPORTS:
- ERPSystem
- ERPSyncStatus
- ERPAgingData
- ERPAnalytics
- ERPConfiguration
- ERPErrorLog
- ERPApiService
- erpApiService

PROPS / TYPES:
interface ERPSystem {
  id: string
  name: string
  type: 'SAP' | 'Oracle' | 'Microsoft' | 'Custom'
  status: 'active' | 'inactive' | 'error'
  lastSync: string
  connectionString: string
  credentials: {
  username: string
  password: string
  server: string
  port: number
  }
}
interface ERPSyncStatus {
  id: string
  systemId: string
  status: 'running' | 'completed' | 'failed' | 'pending'
  progress: number
  startTime: string
  endTime?: string
  recordsProcessed: number
  recordsTotal: number
  errors: number
  warnings: number
}
interface ERPAgingData {
  id: string
  productId: string
  productName: string
  category: string
  currentStock: number
  agingDays: number
  agingCategory: 'current' | '30-60' | '60-90' | '90+'
  lastMovement: string
  storeId: string
  storeName: string
}
interface ERPAnalytics {
  totalProducts: number
  totalStores: number
  syncSuccessRate: number
  averageAgingDays: number
  topCategories: Array<{
  category: string
  count: number
  percentage: number
  }>
  storePerformance: Array<{
  storeId: string
  storeName: string
  syncStatus: string
  lastSync: string
  errorCount: number
  }>
}
interface ERPConfiguration {
  id: string
  systemName: string
  connectionSettings: {
  server: string
  port: number
  database: string
  timeout: number
  retryAttempts: number
  }
  syncSettings: {
  frequency: 'real-time' | 'hourly' | 'daily' | 'weekly'
  batchSize: number
  enableAutoSync: boolean
  syncOnStartup: boolean
  }
  fieldMappings: Array<{
  inventoryField: string
  erpField: string
  dataType: string
  required: boolean
  transformation?: string
  }>
  transformationRules: Array<{
  name: string
  sourceField: string
}
interface ERPErrorLog {
  id: string
  timestamp: string
  level: 'error' | 'warning' | 'info' | 'success'
  module: string
  operation: string
  message: string
  details: string
  status: 'resolved' | 'pending' | 'investigating'
  user: string
  system: string
}

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/systems
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/systems/${id}
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${this.baseUrl}/systems
└─ STATUS: REAL
┌─ METHOD: PUT
│  ENDPOINT: ${this.baseUrl}/systems/${id}
└─ STATUS: REAL
┌─ METHOD: DELETE
│  ENDPOINT: ${this.baseUrl}/systems/${id}
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/sync/status
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${this.baseUrl}/sync/start
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${this.baseUrl}/sync/${syncId}/stop
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/aging/summary
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/analytics
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/configuration
└─ STATUS: REAL
┌─ METHOD: PUT
│  ENDPOINT: ${this.baseUrl}/configuration
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/mapping/fields
└─ STATUS: REAL
┌─ METHOD: PUT
│  ENDPOINT: ${this.baseUrl}/mapping/fields
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${this.baseUrl}/mapping/test
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/logs?${params.toString(
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${this.baseUrl}/logs/${logId}/resolve
└─ STATUS: REAL
┌─ METHOD: DELETE
│  ENDPOINT: ${this.baseUrl}/logs/${logId}
└─ STATUS: REAL
┌─ METHOD: DELETE
│  ENDPOINT: ${this.baseUrl}/logs/clear
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/reports/sync?systemId=${systemId}&format=${format}
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/health
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/lib/api/inventory-service.ts
MFE: inventory-mfe
TYPE: API
LINES: 279
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Inventory Service for Product Master Management

EXPORTS:
- GENDER_OPTIONS
- SALES_MODES
- PRODUCT_TYPES
- ASSET_CATEGORIES
- ASSET_STATUSES
- ASSET_CONDITIONS
- TRANSFER_TYPES
- ProductMaster
- validationRules
- AssetIssue
- StockTransferLineItem
- StockTransfer
- ProductVariant
- InventoryApiService
- Asset

PROPS / TYPES:
interface ProductMaster {
  id?: string
  model_number: string
  product_type_id: string
  brand_id: string
  sub_brand_id?: string
  name: string
  description?: string
  shape_id?: string
  material_id?: string
  measurements?: {
  a_size?: number
  b_size?: number
  dia?: number
  dbl?: number
  temple_length?: number
  bridge_size?: number
  }
  gender?: 'MEN' | 'WOMEN' | 'UNISEX' | 'KIDS_MALE' | 'KIDS_FEMALE' | 'KIDS_UNISEX'
  rxable?: boolean
  purchase_price?: number
  b2b_price?: number
  mrp?: number
  mode_of_sales?: ('ONLINE' | 'OFFLINE' | 'BOTH')[]
  traits?: {
  variants_matrix?: boolean
}
interface AssetIssue {
  asset_id?: string
  employee_id?: string
  employee_name?: string
  employee_code?: string
  designation?: string
  store_department?: string
  joining_date?: string
  reporting_manager?: string
  condition_at_issue?: string
  uniform_size?: string
  id_card_number?: string
  imei_number?: string
  serial_number_custom?: string
  tool_specification?: string
}
interface StockTransferLineItem {
  product_variant_id: string
  quantity: number
  unit_cost: number
  reason: string
}
interface StockTransfer {
  transfer_type: string
  from_store_id: string
  to_store_id: string
  items: StockTransferLineItem[]
  expected_delivery_date?: string
  courier_details?: {
  courier_name?: string
  tracking_number?: string
  courier_contact?: string
  }
  notes?: string
}
interface ProductVariant {
  product_master_id?: string
  color_id?: string
  variant_name?: string
  sub_sku?: string
  sub_product_code?: string
  purchase_price?: number
  b2b_price?: number
  mrp?: number
  barcode?: string
  qr_code?: string
  primary_image_index?: number
  is_active?: boolean
}

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/inventory/product-types
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/inventory/brands
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/inventory/shapes
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/inventory/materials
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: /api/inventory/product-masters
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth
- ./assets

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/lib/api/inventory.ts
MFE: inventory-mfe
TYPE: API
LINES: 616
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Inventory API Integration Service

EXPORTS:
- InventoryItem
- InventorySummary
- LowStockItem
- ProductMaster
- ProductVariant
- InventoryAnalytics
- InventoryReport
- SearchFilters
- InventoryApiService
- inventoryApiService

PROPS / TYPES:
interface InventoryItem {
  id: string
  sku: string
  name: string
  description: string
  category: string
  subcategory: string
  brand: string
  model: string
  productType: string
  variant: string
  currentStock: number
  minStock: number
  maxStock: number
  reorderLevel: number
  reorderQty: number
  unit: string
  location: string
  bin: string
  unitPrice: number
  costPrice: number
  taxRate: number
  currency: string
  supplier: string
  status: 'active' | 'inactive' | 'discontinued'
  lastUpdated: string
}
interface InventorySummary {
  totalItems: number
  inStock: number
  lowStock: number
  outOfStock: number
  totalValue: number
  averagePrice: number
  categories: number
  suppliers: number
  locations: number
}
interface LowStockItem {
  id: string
  sku: string
  name: string
  category: string
  currentStock: number
  minStock: number
  difference: number
  priority: 'high' | 'medium' | 'low'
  lastMovement: string
  supplier: string
  unitPrice: number
  reorderQty: number
}
interface ProductMaster {
  id: string
  name: string
  type: string
  brand: string
  variants: number
  status: 'active' | 'inactive' | 'discontinued'
  category: string
  subcategory: string
  totalStock: number
  totalValue: number
  lastUpdated: string
  createdBy: string
}
interface ProductVariant {
  id: string
  productId: string
  name: string
  sku: string
  specifications: string
  price: number
  stock: number
  status: 'active' | 'inactive' | 'discontinued'
  createdDate: string
  lastUpdated: string
}
interface InventoryAnalytics {
  stockLevels: {
  inStock: number
  lowStock: number
  outOfStock: number
  total: number
  }
  categoryDistribution: Array<{
  category: string
  count: number
  percentage: number
  value: number
  }>
  movementTrends: Array<{
  month: string
  incoming: number
  outgoing: number
  net: number
  }>
  valueAnalysis: {
  totalValue: number
  averageValue: number
  topValueItems: number
  valueGrowth: number
  }
  locationAnalysis: Array<{
}
interface InventoryReport {
  id: string
  name: string
  type: string
  description: string
  status: 'generated' | 'pending' | 'failed'
  createdDate: string
  createdBy: string
  format: 'pdf' | 'excel' | 'csv'
  size: string
  lastGenerated: string
}
interface SearchFilters {
  category?: string
  brand?: string
  status?: string
  location?: string
  priceRange?: {
  min: number
  max: number
  }
  dateRange?: {
  from: string
  to: string
  }
  supplier?: string
}

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/items?${params.toString(
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/items/${id}
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${this.baseUrl}/items
└─ STATUS: REAL
┌─ METHOD: PUT
│  ENDPOINT: ${this.baseUrl}/items/${id}
└─ STATUS: REAL
┌─ METHOD: DELETE
│  ENDPOINT: ${this.baseUrl}/items/${id}
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/summary
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/low-stock
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${this.baseUrl}/purchase-order
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${this.baseUrl}/notify-suppliers
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/product-masters
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/product-masters/${id}
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${this.baseUrl}/product-masters
└─ STATUS: REAL
┌─ METHOD: PUT
│  ENDPOINT: ${this.baseUrl}/product-masters/${id}
└─ STATUS: REAL
┌─ METHOD: DELETE
│  ENDPOINT: ${this.baseUrl}/product-masters/${id}
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/product-masters/${productId}/variants
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${this.baseUrl}/product-masters/${productId}/variants
└─ STATUS: REAL
┌─ METHOD: PUT
│  ENDPOINT: ${this.baseUrl}/product-masters/${productId}/variants/${variantId}
└─ STATUS: REAL
┌─ METHOD: DELETE
│  ENDPOINT: ${this.baseUrl}/product-masters/${productId}/variants/${variantId}
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/analytics
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/reports
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${this.baseUrl}/reports/generate
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/reports/${reportId}/download
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${this.baseUrl}/reports/${reportId}/email
└─ STATUS: REAL
┌─ METHOD: DELETE
│  ENDPOINT: ${this.baseUrl}/reports/${reportId}
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/search?${params.toString(
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${this.baseUrl}/bulk-update
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${this.baseUrl}/bulk-delete
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/export?${params.toString(
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${this.baseUrl}/health
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/inventory-mfe/lib/services/analytics-service.ts
MFE: inventory-mfe
TYPE: Service
LINES: 151
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Analytics Service यह service automatically: 1. Real API try करती है अगर env variable set है 2. अगर API fail हो या available नहीं है, तो mock data return करती है Usage: import { getAnalyticsData } from '@/lib/services/analytics-service'; const data = await getAnalyticsData();

EXPORTS:
- AnalyticsData
- getAnalyticsData

PROPS / TYPES:
interface AnalyticsData {
  stockLevels: {
  inStock: number;
  lowStock: number;
  outOfStock: number;
  total: number;
  };
  categoryDistribution: Array<{
  category: string;
  count: number;
  percentage: number;
  value: number;
  }>;
  movementTrends: Array<{
  month: string;
  incoming: number;
  outgoing: number;
  net: number;
  }>;
  valueAnalysis: {
  totalValue: number;
  averageValue: number;
  topValueItems: number;
  valueGrowth: number;
  };
  locationAnalysis: Array<{
}

INTERNAL IMPORTS:
- @/lib/services/analytics-service
- @/lib/config/api-config

FEATURE STATUS:
□ Hardcoded array (likely mock data)
→ STATUS: MOCK


--- INVENTORY-MFE DEEP AUDIT COMPLETE: 60 files ---


# PHASE: packages/hrms-mfe


## Tier 1 entries (api≥3 OR mock≥2 OR stores/contexts/services/forms/hooks/main-page)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/api/attendance/[id]/route.ts
MFE: hrms-mfe
TYPE: API
LINES: 474
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
True when backend says the path/method is missing (try next URL), not "this id does not exist".

EXPORTS:
- dynamic
- GET
- PUT
- DELETE

INTERNAL IMPORTS:
- @/lib/api-config-helper

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/api/benefits/[id]/route.ts
MFE: hrms-mfe
TYPE: API
LINES: 198
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration

EXPORTS:
- GET
- PUT
- DELETE

INTERNAL IMPORTS:
- @/lib/api-config-helper

FEATURE STATUS:
□ console.log: 2 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/api/benefits/enrollment/route.ts
MFE: hrms-mfe
TYPE: API
LINES: 182
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration - Uses environment variables

EXPORTS:
- GET
- POST

INTERNAL IMPORTS:
- @/lib/api-config-helper

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ console.log: 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/api/compliance/policies/[id]/route.ts
MFE: hrms-mfe
TYPE: API
LINES: 199
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration

EXPORTS:
- GET
- PUT
- DELETE

INTERNAL IMPORTS:
- @/lib/api-config-helper

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/api/employees/[id]/route.ts
MFE: hrms-mfe
TYPE: API
LINES: 318
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration - Uses environment variables

EXPORTS:
- GET
- PUT
- DELETE

INTERNAL IMPORTS:
- @/lib/api-config-helper
- @/lib/api-route-helpers

FEATURE STATUS:
□ console.log: 6 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/api/hr/departments/[id]/route.ts
MFE: hrms-mfe
TYPE: API
LINES: 343
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Get tenant from header (any common casing) or JWT; trims and returns empty string if none.

EXPORTS:
- GET
- PUT
- DELETE

INTERNAL IMPORTS:
- @/lib/api-config-helper
- @/lib/api-route-helpers

FEATURE STATUS:
□ console.log: 7 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/api/hr/employees/[id]/route.ts
MFE: hrms-mfe
TYPE: API
LINES: 259
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/hr/employees/[id] - Get employee by ID PUT /api/hr/employees/[id] - Update employee Proxies to backend API (tenant from X-Tenant-Id or JWT — same as list route)

EXPORTS:
- GET
- PUT

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: ${HR_API_URL}/employees/${encodeURIComponent(id
└─ STATUS: REAL
┌─ METHOD: PUT
│  ENDPOINT: ${HR_API_URL}/employees/${encodeURIComponent(id
└─ STATUS: REAL

INTERNAL IMPORTS:
- @/lib/api-config-helper
- @/lib/api-route-helpers

FEATURE STATUS:
□ console.log: 6 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/api/hr/stores/[id]/route.ts
MFE: hrms-mfe
TYPE: Store
LINES: 302
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration

EXPORTS:
- GET
- PUT
- DELETE

INTERNAL IMPORTS:
- @/lib/api-config-helper
- @/lib/api-route-helpers

FEATURE STATUS:
□ console.log: 9 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/api/hr/stores/route.ts
MFE: hrms-mfe
TYPE: Store
LINES: 426
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration

EXPORTS:
- GET
- POST

INTERNAL IMPORTS:
- @/lib/api-config-helper
- @/lib/api-route-helpers

FEATURE STATUS:
□ console.log: 11 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/api/hrms/dashboard/stats/route.ts
MFE: hrms-mfe
TYPE: API
LINES: 318
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration - Uses environment variables

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/api-config-helper
- @/lib/api-route-helpers

FEATURE STATUS:
□ console.log: 15 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/api/payroll/payslips/route.ts
MFE: hrms-mfe
TYPE: API
LINES: 185
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: route

EXPORTS:
- GET
- POST
- PUT

INTERNAL IMPORTS:
- @/lib/api-config-helper
- @/lib/gateway-passthrough-status

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/api/payroll/salary/deductions/route.ts
MFE: hrms-mfe
TYPE: API
LINES: 336
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/payroll/salary/deductions - Get deductions for employee

EXPORTS:
- GET
- POST
- PUT
- DELETE

INTERNAL IMPORTS:
- @/lib/api-config-helper

FEATURE STATUS:
□ console.log: 8 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/api/payroll/salary/preview/route.ts
MFE: hrms-mfe
TYPE: API
LINES: 182
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/payroll/salary/preview - Get salary preview data

EXPORTS:
- GET
- POST
- PUT

INTERNAL IMPORTS:
- @/lib/api-config-helper

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/api/reports/route.ts
MFE: hrms-mfe
TYPE: API
LINES: 227
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration - Uses environment variables

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/api-config-helper

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockData
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/api/roster/route.ts
MFE: hrms-mfe
TYPE: API
LINES: 577
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration - Uses environment variables

EXPORTS:
- GET
- POST
- PUT
- DELETE

INTERNAL IMPORTS:
- @/lib/api-config-helper
- @/lib/forward-auth-from-request

FEATURE STATUS:
□ console.log: 6 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/api/roster/settings/route.ts
MFE: hrms-mfe
TYPE: API
LINES: 320
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration

EXPORTS:
- GET
- POST
- PUT

PROPS / TYPES:
interface RosterSettings {
  storeId: string
  storeName?: string
  minimumRequired: number
  maximumAllowed: number
  shiftRequirements: {
  morning: { min: number; max: number }
  evening: { min: number; max: number }
  night: { min: number; max: number }
  }
  utilizationRules: {
  enableAutoAllocation: boolean
  allowCrossStoreTransfer: boolean
  priorityLevel: 'low' | 'medium' | 'high'
  peakHoursMultiplier: number
  weekendMultiplier: number
  }
  businessHours: {
  openingTime: string
  closingTime: string
  workingDays: string[] // ['Monday', 'Tuesday', ...]
  }
  storeType?: 'retail' | 'warehouse' | 'office' | 'outlet' | 'flagship'
  updatedAt?: string
  updatedBy?: string
}

INTERNAL IMPORTS:
- @/lib/api-config-helper

FEATURE STATUS:
□ console.log: 6 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/api/settings/route.ts
MFE: hrms-mfe
TYPE: API
LINES: 266
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration

EXPORTS:
- GET
- POST
- PUT

INTERNAL IMPORTS:
- @/lib/api-config-helper

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/api/stores/route.ts
MFE: hrms-mfe
TYPE: Store
LINES: 170
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration - Uses environment variables

EXPORTS:
- GET

INTERNAL IMPORTS:
- @/lib/api-config-helper

FEATURE STATUS:
□ console.log: 2 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/attendance/list/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 655
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Backend + UI status → one key (e.g. present, on_leave)

EXPORTS:
- default: AttendanceListPage

STATE:
- useState searchTerm: inferred = ''
- useState selectedDepartment: inferred = 'All Departments'
- useState selectedStore: inferred = 'All Stores'
- useState selectedStatus: inferred = 'all'
- useState selectedEmployee: inferred = ''
- useState selectedDateRange: inferred = ''
- useState selectedRecords: string[] = []
- useState selectAll: inferred = false
- useState attendanceRecords: any[] = []
- useState loading: inferred = true
- useState pagination: inferred = {
    page: 1,
    limit: 10,
    totalRecords: 0,
    total
- React hooks: useState, useEffect, useMemo
- Custom hooks called: useDepartmentsList, useStoresList

UI SECTIONS:
▸ Section headings: Attendance Management
▸ Tables: 1
▸ Cards: 3
▸ Buttons: 8
▸ Inputs: 1
▸ Selects: 3

USER INTERACTIONS:
- handleBulkApprove
- handleBulkReject
- handleBulkExport

INTERNAL IMPORTS:
- @/components/AppLayout
- @/lib/api-utils
- @etelios/shared
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label
- @/components/ui/card
- @/components/ui/select
- @/components/ui/checkbox
- @/components/ui/badge
- @/lib/dept-utils
- @/hooks/useDepartmentsList
- @/hooks/useStoresList
- @/core/api

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 10 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/attendance/reports/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 423
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: AttendanceReportsPage

STATE:
- useState reportType: inferred = ''
- useState dateFrom: inferred = ''
- useState dateTo: inferred = ''
- useState selectedDepartment: inferred = ''
- useState selectedStore: inferred = ''
- useState selectedEmployee: inferred = ''
- useState reportData: inferred = null
- useState loading: inferred = false
- React hooks: useState

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/attendance/reports?${params}
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: Overall Statistics | Department Breakdown | Store Breakdown
▸ Cards: 2
▸ Buttons: 5
▸ Inputs: 2
▸ Selects: 4

USER INTERACTIONS:
- handleGenerateReport
- handleDownloadReport
- handleEmailReport
- handlePrintReport

INTERNAL IMPORTS:
- @/components/AppLayout
- @/lib/api-utils
- @/lib/api-auth
- @etelios/shared
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label
- @/components/ui/card
- @/components/ui/select

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 7 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/benefits/self-service/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 226
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: EmployeeBenefitsSelfServicePage

STATE:
- useState employeeData: inferred = {
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-O
- useState currentBenefits: inferred = [
    {
      id: '1',
      name: 'Health Insurance',
     
- useState availableBenefits: inferred = [
    {
      id: '9',
      name: 'Dental Insurance',
     
- React hooks: useState

UI SECTIONS:
▸ Cards: 1
▸ Buttons: 1

INTERNAL IMPORTS:
- @/components/AppLayout
- @/components/ui/button
- @/components/ui/card
- @/components/ui/badge

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 6 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/compliance/audit/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 588
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ComplianceAuditPage

STATE:
- useState isLoading: inferred = true
- useState filters: inferred = {
    eventType: 'all',
    user: 'all',
    date: 'all'
  }
- useState stats: inferred = {
    totalAuditEvents: 0,
    policyChanges: 0,
    assignm
- useState auditData: any[] = []
- React hooks: useState, useEffect
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: 🔍 Compliance Audit Trail | Audit Trail Overview | Audit Trail | Audit Analytics
▸ Tables: 1
▸ Selects: 3

INTERNAL IMPORTS:
- @/lib/api-utils

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/employees/[id]/edit/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 1971
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Radix Select: keep `value` a string for the component lifetime (no `undefined` when department empty).

EXPORTS:
- default: EmployeeEditPage

PROPS / TYPES:
interface EmployeeState {
  id: string
  employeeId: string
  code: string
  firstName: string
  lastName: string
  fullName: string
  email: string
  phone: string
  avatar: string
  department: string
  designation: string
  jobTitle: string
  roleFamily: string
  gradeBand: string
  grade_band: string
  status: string
  salary: string
  annual_ctc: string
  salary_breakdown: {
  basic: string
  hra: string
  special_allowance: string
  pf_employer: string
  gratuity: string
  other_allowances: string
}

STATE:
- useState loading: inferred = true
- useState saving: inferred = false
- useState error: string | null = null
- useState uploadingDocuments: inferred = false
- useState stores: any[] = []
- useState managers: any[] = []
- useState managerSearch: inferred = ''
- useState showManagerDropdown: inferred = false
- useState employee: EmployeeState = {
    id: '',
    employeeId: '',
    code: '',
    firstNam
- React hooks: useState, useEffect
- Custom hooks called: useRouter

API CALLS:
┌─ METHOD: POST
│  ENDPOINT: /api/documents/upload
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: Error Loading Employee
▸ Cards: 13
▸ Buttons: 8
▸ Inputs: 48
▸ Selects: 9

USER INTERACTIONS:
- handleCancel
- handleSave
- router.push(/employees/${resolvedParams.id})

INTERNAL IMPORTS:
- @/components/AppLayout
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label
- @/components/ui/card
- @/components/ui/select
- @/components/ui/checkbox
- @etelios/shared
- @/lib/ctc-calculator
- @/lib/dept-utils
- @/lib/api-auth
- @etelios/shared/utils

FEATURE STATUS:
□ TODO/FIXME quotes:
   "// TODO: API call to delete document"
□ Hardcoded array (likely mock data)
□ console.log: 11 calls
□ alert(): 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/employees/add/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 68
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: AddEmployeePage

STATE:
- useState formData: inferred = {
    firstName: '',
    lastName: '',
    email: '',
    ph
- useState isSubmitting: inferred = false
- React hooks: useState

UI SECTIONS:
▸ Buttons: 1

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label
- @/components/ui/card
- @/components/ui/select

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/employees/onboarding/step1/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 1201
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: OnboardingStep1Page

STATE:
- useState formData: inferred = {
    employee_id: '',
    code: '',
    name: '',
    fathe
- useState employeeIdMode: 'auto' | 'manual' = 'auto'
- useState codeMode: 'auto' | 'manual' = 'auto'
- useState isSaving: inferred = false
- useState errors: { [key: string]: string } = {}
- useState citySearch: inferred = ''
- useState showCityDropdown: inferred = false
- useState filteredCities: string[] = []
- useState isFetchingPincode: inferred = false
- useState pincodeError: string | null = null
- useState companyName: string = 'ETELIOS'
- useState isLoadingCompany: inferred = true
- React hooks: useState, useRef, useEffect
- Custom hooks called: useRouter

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/onboarding/draft
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: Step 1: Basic Information | Current Address
▸ Cards: 5
▸ Buttons: 7
▸ Inputs: 13
▸ Selects: 3

USER INTERACTIONS:
- handleSaveDraft
- handleNext
- router.push(/employees/onboarding/step2)
- router.push(/employees/onboarding)

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label
- @/components/ui/card
- @/components/ui/select
- @/components/ui/progress
- @etelios/shared/components/ui
- @etelios/shared/lib/auth/tokenManager
- @/lib/api-auth

FEATURE STATUS:
□ TODO/FIXME quotes:
   "// TODO: Show multiple options to user or let them enter manually"
□ alert(): 2 calls
→ STATUS: PARTIAL

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/employees/onboarding/step2/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 1665
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Parse address string like "area, city, state, 492001" to { city, state, pincode }

EXPORTS:
- default: OnboardingStep2Page

STATE:
- useState formData: inferred = {
    designation: '',
    department: '',
    role_family: 
- useState isSaving: inferred = false
- useState errors: { [key: string]: string } = {}
- useState departments: Department[] = []
- useState departmentOptions: string[] = []
- useState employees: Employee[] = []
- useState eligibleManagers: Employee[] = []
- useState suggestedManager: Employee | null = null
- useState loadingData: inferred = false
- useState dataFetchError: string | null = null
- useState mounted: inferred = false
- React hooks: useState, useEffect, useCallback
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Step 2: Work Details
▸ Cards: 7
▸ Buttons: 9
▸ Inputs: 23
▸ Selects: 8

USER INTERACTIONS:
- addIncentiveSlab
- handleSaveDraft
- handleNext
- router.push(/employees/onboarding/step3)
- router.push(/employees/onboarding/step1)

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label
- @/components/ui/card
- @/components/ui/select
- @/components/ui/checkbox
- @/components/ui/progress
- @etelios/shared
- @etelios/shared/services/organization
- @/lib/ctc-calculator
- @/lib/dept-utils
- @etelios/shared/components/ui
- @/core/api
- @etelios/shared/utils

FEATURE STATUS:
□ console.log: 4 calls
□ alert(): 2 calls
→ STATUS: PARTIAL

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/employees/onboarding/step4/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 697
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: OnboardingStep4Page

PROPS / TYPES:
interface Document {
  id: string
  type: string
  file?: File
  fileName?: string
  fileSize?: number
  uploadDate?: string
  status: 'uploaded' | 'pending' | 'required' | 'optional'
  category: 'IDENTITY' | 'EDUCATION' | 'EXPERIENCE' | 'STATUTORY' | 'OTHER'
}

STATE:
- useState documents: Document[] = [
    { id: 'aadhar', type: 'Aadhar Card', status: 'required
- useState isSaving: inferred = false
- useState uploading: string | null = null
- React hooks: useState, useEffect
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Step 4: Document Upload
▸ Cards: 4
▸ Buttons: 11
▸ Inputs: 2

USER INTERACTIONS:
- handleSaveDraft
- handleNext
- router.push(/employees/onboarding/step5)
- router.push(/employees/onboarding/step3)

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label
- @/components/ui/card
- @/components/ui/progress
- @/lib/services/onboarding-api

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ console.log: 3 calls
□ alert(): 8 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/employees/onboarding/step5/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 1275
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: OnboardingStep5Page

STATE:
- useState onboardingData: any = {}
- useState systemAccess: inferred = {
    create_system_account: true,
    role_name: 'employee'
- useState isSubmitting: inferred = false
- useState isSaving: inferred = false
- useState errors: { [key: string]: string } = {}
- React hooks: useState, useEffect
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Step 5: Review & Submit
▸ Cards: 5
▸ Buttons: 8
▸ Inputs: 3
▸ Selects: 1

USER INTERACTIONS:
- generatePassword
- handleSaveDraft
- handleCompleteOnboarding
- router.push(/employees)
- router.push(/employees/onboarding/step4)

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label
- @/components/ui/card
- @/components/ui/select
- @/components/ui/checkbox
- @/components/ui/progress
- @etelios/shared
- @/lib/services/onboarding-api
- @/lib/dept-utils
- @etelios/shared/utils

FEATURE STATUS:
□ console.log: 23 calls
□ alert(): 9 calls
→ STATUS: PARTIAL

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/employees/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 1419
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Helper function to validate token

EXPORTS:
- default: EmployeeManagementPage

PROPS / TYPES:
interface Employee {
  id: string
  employeeId: string
  code?: string
  fullName: string
  firstName?: string
  lastName?: string
  email: string
  phone?: string
  designation: string
  department: string
  roleFamily?: string
  status: string
  workLocation?: {
  storeId?: string
  storeName?: string
  city?: string
  state?: string
  }
  reportingManager?: string
  doj?: string
}

STATE:
- useState tokenAvailable: inferred = false
- useState employees: Employee[] = []
- useState loading: inferred = true
- useState searchTerm: inferred = ''
- useState selectedDepartment: string = 'dept-0'
- useState selectedStore: string = 'all'
- useState selectedStatus: string = 'status-0'
- useState selectedRole: string = 'role-0'
- useState selectedManager: string = 'manager-0'
- useState selectedEmployees: string[] = []
- useState selectAll: inferred = false
- useState bulkActionLoading: string | null = null
- useState currentPage: inferred = 1
- useState actualTotalRecords: number | null = null
- useState pagination: inferred = {
    page: 1,
    limit: 10,
    totalRecords: 0,
    total
- useState roles: string[] = ['All Roles']
- React hooks: useState, useEffect, useCallback
- Custom hooks called: useAuthReady, useAuthStore, useHrFilterOptions

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/employees/bulk-actions
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/employees/bulk-actions
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: /api/hr/employees/export
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/employees/email
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: Employee Management
▸ Cards: 3
▸ Buttons: 18
▸ Inputs: 1
▸ Selects: 5

USER INTERACTIONS:
- handleSearch
- handleDeleteEmployee
- handleBulkDeactivate
- handleBulkActivate
- handleBulkExport
- handleBulkEmail

INTERNAL IMPORTS:
- @/components/AppLayout
- @/lib/api-utils
- @/lib/api-auth
- @etelios/shared
- @etelios/shared/lib/auth/tokenManager
- @/hooks/useHrFilterOptions
- @/core/api
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label
- @/components/ui/card
- @/components/ui/select
- @/components/ui/checkbox
- @/components/ui/badge
- ./components/EmployeesTable

FEATURE STATUS:
□ console.log: 26 calls
□ alert(): 20 calls
→ STATUS: PARTIAL

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/hr/departments/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 608
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: DepartmentsPage

STATE:
- useState searchTerm: inferred = ''
- useState selectedStatus: inferred = 'All Status'
- useState currentPage: inferred = 1
- React hooks: useState, useEffect
- Custom hooks called: useRouter, useDepartmentsList

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/departments/${deptId}
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: 🏢 Departments
▸ Tables: 1
▸ Cards: 7
▸ Buttons: 16
▸ Inputs: 1
▸ Selects: 1

USER INTERACTIONS:
- handleReports
- router.push(/hr/departments/${deptId})
- router.push(/hr/departments/reports)
- router.push(/)

INTERNAL IMPORTS:
- @etelios/shared
- @/components/AppLayout
- @/components/ui/button
- @/components/ui/input
- @/components/ui/card
- @/components/ui/badge
- @/hooks/useDepartmentsList

FEATURE STATUS:
□ TODO/FIXME quotes:
   "// TODO: Show dropdown menu with more options"
□ Hardcoded array (likely mock data)
□ alert(): 4 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/hr/stores/page.tsx
MFE: hrms-mfe
TYPE: Store
LINES: 300
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Helper function to format address (handles both string and object)

EXPORTS:
- default: StoreManagementPage

PROPS / TYPES:
type StoreRow = {

STATE:
- useState searchTerm: inferred = ''
- useState filterStatus: inferred = 'all'
- React hooks: useState
- Custom hooks called: useHrStoresQuery

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/stores/${store.id}
└─ STATUS: REAL
┌─ METHOD: DELETE
│  ENDPOINT: /api/hr/stores/${store.id}
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: Store Management
▸ Cards: 2
▸ Buttons: 4
▸ Inputs: 1
▸ Selects: 1

INTERNAL IMPORTS:
- @/core/api
- @/core/hooks
- @/components/AppLayout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/badge
- @/lib/api-auth

FEATURE STATUS:
□ alert(): 7 calls
→ STATUS: PARTIAL

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/hr/time-tracking/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 800
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Using Next.js API routes instead of direct backend calls

EXPORTS:
- default: TimeTrackingPage

PROPS / TYPES:
interface TimeEntry {
  id: string
  employeeId: string
  employeeName: string
  projectId?: string
  projectName?: string
  task?: string
  description?: string
  startTime: string
  endTime?: string
  duration: number // in hours (per API guide; decimal e.g. 0.1 = 6 min)
  date: string
  status: 'running' | 'completed' | 'paused'
  billable?: boolean
  hourlyRate?: number
  createdAt: string
  updatedAt: string
}
interface TimeStats {
  totalHours: number
  todayHours: number
  weekHours: number
  monthHours: number
  activeEntries: number
  completedEntries: number
  billableHours: number
  billableAmount: number
}

STATE:
- useState timeEntries: TimeEntry[] = []
- useState stats: TimeStats = defaultStats
- useState loading: inferred = true
- useState activeTimer: string | null = null
- useState searchQuery: inferred = ''
- useState filterStatus: string = 'all'
- useState isAddingEntry: inferred = false
- useState newEntry: inferred = {
    projectName: '',
    task: '',
    description: '',
  
- React hooks: useState, useEffect
- Custom hooks called: useRouter

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/time-tracking
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/time-tracking/stats
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: /api/hr/time-tracking/start
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: /api/hr/time-tracking/${entryId}/stop
└─ STATUS: REAL
┌─ METHOD: DELETE
│  ENDPOINT: /api/hr/time-tracking/${id}
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: Time Tracking
▸ Cards: 10
▸ Buttons: 10
▸ Inputs: 5
▸ Selects: 1

USER INTERACTIONS:
- fetchTimeEntries
- router.push(/hr/dashboard)

INTERNAL IMPORTS:
- @/components/layout/Layout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/input
- @/components/ui/textarea
- @/lib/api-auth
- @etelios/shared/components/navigation

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/incentive/claim/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 295
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: SubmitIncentiveClaimPage

STATE:
- useState loading: inferred = false
- useState formData: inferred = {
    type: '',
    period: '',
    date: new Date(
- React hooks: useState
- Custom hooks called: useRouter

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/documents/upload
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/incentive/claims
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: Submit Incentive Claim
▸ Forms: 1
▸ Cards: 3
▸ Buttons: 4
▸ Inputs: 4
▸ Selects: 1

USER INTERACTIONS:
- handleSubmit
- handleFileChange
- router.push(/incentive/my-claims)

INTERNAL IMPORTS:
- @/components/AppLayout
- @/components/ui/button
- @/components/ui/card
- @etelios/shared

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 4 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/incentive/create-department/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 372
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: CreateDepartmentIncentivePage

PROPS / TYPES:
interface Employee {
  id: string
  name: string
  employeeId: string
  department: string
}

STATE:
- useState loading: inferred = false
- useState employees: Employee[] = []
- useState selectedEmployees: string[] = []
- useState formData: inferred = {
    department: '',
    incentiveType: '',
    period: '',
- React hooks: useState, useEffect
- Custom hooks called: useRouter

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/incentive/claims
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: Create Department Incentive
▸ Forms: 1
▸ Cards: 4
▸ Buttons: 4
▸ Inputs: 5
▸ Selects: 2

USER INTERACTIONS:
- handleSubmit
- handleSelectAll
- router.push(/incentive)

INTERNAL IMPORTS:
- @/components/AppLayout
- @/components/ui/button
- @/components/ui/card
- @/lib/api-utils
- @etelios/shared
- @/core/api

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 4 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/incentive/create-performance/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 763
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: CreatePerformanceIncentivePage

PROPS / TYPES:
interface Employee {
  id: string
  name: string
  employeeId: string
  department: string
  role: string
}
interface IncentiveTarget {
  id: string
  label: string
  value: string
  unit: string
  achieved: string
}

STATE:
- useState loading: inferred = false
- useState employees: Employee[] = []
- useState selectedEmployees: string[] = []
- useState formData: inferred = {
    date: new Date(
- React hooks: useState, useEffect
- Custom hooks called: useRouter

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/incentive/claims
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: Create Performance Incentive (Daily)
▸ Forms: 1
▸ Cards: 6
▸ Buttons: 6
▸ Inputs: 11
▸ Selects: 1

USER INTERACTIONS:
- handleSubmit
- addTarget
- handleSelectAll
- router.push(/incentive)

INTERNAL IMPORTS:
- @/components/AppLayout
- @/components/ui/button
- @/components/ui/card
- @/lib/api-utils
- @etelios/shared
- @/core/api

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 5 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/letters/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 485
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: HRLettersPage

PROPS / TYPES:
interface Letter {
  id: string
  letterId: string
  type: string
  employeeId: string
  employeeName: string
  date: string
  status: string
  createdAt: string
  updatedAt: string
}
interface Employee {
  id: string
  employeeId: string
  fullName: string
  email: string
  department: string
}

STATE:
- useState isLoading: inferred = false
- useState letters: Letter[] = []
- useState employees: Employee[] = []
- useState loading: inferred = true
- useState selectedLetters: string[] = []
- useState isCreateDialogOpen: inferred = false
- useState formData: inferred = {
    letterType: '',
    employeeId: '',
    date: '',
    
- React hooks: useState, useEffect
- Custom hooks called: useRouter

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/letters
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: HR Letters
▸ Forms: 1
▸ Modals/Dialogs: 1
▸ Cards: 2
▸ Buttons: 7
▸ Inputs: 1
▸ Selects: 2

USER INTERACTIONS:
- handleSubmit
- router.push(/letters/${letterId})
- router.push(/letters/${letterId}/edit)

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/ui/card
- @/components/ui/input
- @/components/ui/label
- @/components/ui/select
- @/components/ui/textarea
- @/components/ui/checkbox
- @/components/ui/badge
- @/components/ui/dialog
- @etelios/shared
- @/lib/api-utils
- @/lib/dept-utils
- @/core/api

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 3 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 6
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: HrmsDashboardPage

INTERNAL IMPORTS:
- @/features/dashboard/HrmsDashboardPage

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/payroll/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 771
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: PayrollDashboardPage
- dynamic

STATE:
- useState employeeId: string | null = null
- useState employeePayrollStats: inferred = {
    currentMonthNetPay: 0,
    currentMonthGross: 0,
    y
- useState payrollStatus: inferred = {
    processed: 0,
    pending: 0,
    failed: 0,
    locke
- React hooks: useState, useEffect, useMemo
- Custom hooks called: useSearchParams, usePermissions, useAuthStore

UI SECTIONS:
▸ Section headings: My Payroll | My Payslips | Payroll Dashboard
▸ Cards: 15
▸ Buttons: 18

INTERNAL IMPORTS:
- @/components/AppLayout
- @/core/api/payrollDashboardServiceReadsApi
- @/core/api/queryKeys
- @/constants
- @/components/ui/button
- @/components/ui/card
- @/components/ui/badge
- @/lib/navigation-helpers
- @/lib/auth-helpers
- @etelios/shared
- @etelios/shared/lib/hrms-nav-access

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/payroll/payslips/print/all/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 726
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: PrintAllPayslipsPage

PROPS / TYPES:
interface PayslipData {
  id: string
  employee: {
  name: string
  code: string
  designation: string
  department: string
  location: string
  bankAccount: string
  }
  period: string
  earnings: {
  basicSalary: number
  hra: number
  specialAllowance: number
  variablePay: number
  }
  deductions: {
  epfEmployee: number
  esicEmployee: number
  professionalTax: number
  tds: number
  }
  netTakeHome: number
}

STATE:
- useState payslips: PayslipData[] = []
- useState isLoading: inferred = true
- useState isDownloading: inferred = false
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Payslip | Employee Information | Salary Summary | Earnings | Deductions | Print All Payslips
▸ Buttons: 3

USER INTERACTIONS:
- handleDownloadPDF
- handlePrint

INTERNAL IMPORTS:
- @/components/AppLayout
- @/components/ui/button
- @/components/ui/card
- @/lib/dept-utils

FEATURE STATUS:
□ Mock vars: mockPayslips
□ alert(): 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/payroll/payslips/send/all/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 547
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: SendAllPayslipsPage

PROPS / TYPES:
interface Employee {
  id: string
  name: string
  email: string
  phone: string
  department: string
  designation: string
  location: string
  payslipStatus: string
  lastSent: string | null
}

STATE:
- useState distributionMethod: inferred = 'email'
- useState emailTemplate: inferred = 'standard'
- useState smsTemplate: inferred = 'standard'
- useState whatsappTemplate: inferred = 'standard'
- useState customMessage: inferred = ''
- useState scheduledTime: inferred = ''
- useState loading: inferred = false
- useState employees: Employee[] = []
- useState isLoadingEmployees: inferred = true
- useState sendToOptions: inferred = {
    employeeEmail: true,
    managerEmail: false,
    hrEm
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Send All Payslips
▸ Cards: 7
▸ Buttons: 4
▸ Inputs: 1
▸ Selects: 4

USER INTERACTIONS:
- handleSendAll
- handleScheduleSend
- handlePreviewMessage

INTERNAL IMPORTS:
- @/components/AppLayout
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label
- @/components/ui/card
- @/components/ui/select
- @/components/ui/checkbox
- @/components/ui/badge
- @/components/ui/textarea
- @/lib/dept-utils

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockEmployees
□ alert(): 6 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/payroll/payslips/send/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 188
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: SendPayslipsPage

STATE:
- useState selectedEmployees: string[] = []
- useState distributionMethod: inferred = 'email'
- useState emailTemplate: inferred = 'standard'
- useState smsTemplate: inferred = 'standard'
- useState whatsappTemplate: inferred = 'standard'
- useState customMessage: inferred = ''
- useState scheduledTime: inferred = ''
- useState loading: inferred = false
- useState searchTerm: inferred = ''
- useState departmentFilter: inferred = 'all'
- useState departments: string[] = ['All']
- React hooks: useState

UI SECTIONS:
▸ Section headings: Send Payslips
▸ Cards: 1
▸ Buttons: 1

INTERNAL IMPORTS:
- @/components/AppLayout
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label
- @/components/ui/card
- @/components/ui/select
- @/components/ui/checkbox
- @/components/ui/badge
- @/components/ui/textarea
- @/lib/dept-utils

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 4 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/payroll/reports/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 985
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: PayrollReportsPage
- dynamic

STATE:
- useState period: inferred = getDateRangeForMonth(initialMonth, initialYear
- useState month: inferred = initialMonth
- useState year: inferred = initialYear
- useState department: inferred = 'All'
- useState category: inferred = 'All'
- useState store: inferred = 'All'
- useState status: inferred = 'all'
- useState loading: inferred = false
- useState generating: inferred = false
- useState reportData: any = null
- useState message: { type: 'success' | 'error', text: string } | null = null
- React hooks: useState, useEffect
- Custom hooks called: useSearchParams

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/payroll/reports?${params}
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/payroll/reports?${params}
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/payroll/reports?${params}
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/payroll/reports
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: Payroll Reports | Overview: | Financial Summary: | Department Breakdown:
▸ Tables: 1
▸ Cards: 7
▸ Buttons: 10
▸ Inputs: 6
▸ Selects: 5

USER INTERACTIONS:
- handleExport
- handleGenerateReport
- handleResetFilters
- handleDownloadPDF
- handleDownloadExcel
- handleEmailReport

INTERNAL IMPORTS:
- @/components/AppLayout
- @/components/ui/button
- @/components/ui/input
- @/components/ui/card
- @/components/ui/select
- @/components/ui/label
- @/lib/dept-utils
- @/lib/api-auth
- @etelios/shared
- @/core/api

FEATURE STATUS:
□ Hardcoded array (likely mock data)
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/payroll/self-service/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 199
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: EmployeeSelfServicePage

STATE:
- useState employeeData: inferred = {
    name: 'Dr. Priya Sharma',
    employeeId: 'LENSTRACK-O
- useState payslips: inferred = [
    {
      id: 'payslip-001',
      month: 'January 2024'
- useState salaryBreakdown: inferred = {
    basicSalary: 22500,
    hra: 11250,
    specialAllowan
- useState salaryHistory: inferred = [
    {
      period: 'Jan 2024',
      grossSalary: 52500,

- React hooks: useState

UI SECTIONS:
▸ Section headings: Employee Self Service
▸ Cards: 1
▸ Buttons: 1

INTERNAL IMPORTS:
- @/components/AppLayout
- @/components/ui/button
- @/components/ui/card
- @/components/ui/badge

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 7 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/performance/admin/incentive-structure/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 180
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: IncentiveStructurePage

STATE:
- useState incentives: inferred = [
    { id: 1, name: 'Top Performer Bonus', type: 'fixed', a
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Active Incentives | Add/Edit Incentive
▸ Inputs: 3
▸ Selects: 1

USER INTERACTIONS:
- router.push(/performance/admin)

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 3 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/performance/admin/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 524
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: AdminPerformanceDashboard

PROPS / TYPES:
interface PerformanceStats {
  totalEmployees: number
  activeEmployees: number
  totalRevenue: number
  revenueTarget: number
  averagePerformance: number
  goalAchievement: number
  incentivePayout: number
  activeReviews: number
}
interface StorePerformance {
  id: string
  name: string
  revenue: number
  target: number
  achievement: number
  rank: number
}
interface EmployeePerformance {
  id: string
  name: string
  store: string
  rating: number
  status: 'top' | 'needs-improvement'
}

STATE:
- useState selectedStore: inferred = 'all'
- useState selectedPeriod: inferred = 'month'
- useState loading: inferred = true
- useState stats: PerformanceStats = {
    totalEmployees: 0,
    activeEmployees: 0,
    totalRe
- useState storeRankings: StorePerformance[] = []
- useState topPerformers: EmployeePerformance[] = []
- useState needsImprovement: EmployeePerformance[] = []
- React hooks: useState, useEffect
- Custom hooks called: useRouter

USER INTERACTIONS:
- router.push(/)
- router.push(/performance/admin/notifications)
- router.push(/performance/admin/settings)
- router.push(/performance/admin/stores/${store.id})
- router.push(/performance/admin/employees/${employee.id})
- router.push(/performance/admin/rules)
- router.push(/performance/admin/incentive-structure)
- router.push(/performance/admin/review-cycles)
- router.push(/performance/admin/reporting)

INTERNAL IMPORTS:
- @etelios/shared
- @/core/api

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ console.log: 2 calls
□ alert(): 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/performance/admin/reporting/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 191
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ReportingPage

STATE:
- useState reports: inferred = [
    { id: 1, name: 'Monthly Performance Report', frequency
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Configured Reports | Add/Edit Report
▸ Inputs: 2
▸ Selects: 2

USER INTERACTIONS:
- router.push(/performance/admin)

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 4 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/performance/admin/review-cycles/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 182
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ReviewCyclesPage

STATE:
- useState cycles: inferred = [
    { id: 1, name: 'Quarterly Review', duration: '90 days'
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Review Cycles | Add/Edit Review Cycle
▸ Inputs: 4

USER INTERACTIONS:
- router.push(/performance/admin)

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 3 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/performance/admin/rules/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 174
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: PerformanceRulesPage

STATE:
- useState rules: inferred = [
    { id: 1, name: 'Minimum Performance Threshold', value:
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Active Rules | Add/Edit Rule
▸ Inputs: 2
▸ Selects: 1

USER INTERACTIONS:
- router.push(/performance/admin)

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 3 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/performance/admin/stores/[id]/page.tsx
MFE: hrms-mfe
TYPE: Store
LINES: 151
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Store module: page

EXPORTS:
- default: StoreDetailPage

STATE:
- Custom hooks called: useRouter, useParams

UI SECTIONS:
▸ Section headings: Store Performance Overview | Top Performers

USER INTERACTIONS:
- router.push(/performance/admin)

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/performance/me/PerformanceMeTrendsChart.tsx
MFE: hrms-mfe
TYPE: Util
LINES: 33
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Util module: PerformanceMeTrendsChart

EXPORTS:
- default: PerformanceMeTrendsChart

UI SECTIONS:
▸ Cards: 1

INTERNAL IMPORTS:
- @/components/ui/card

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/performance/me/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 343
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: MyPerformancePage

STATE:
- useState period: 'weekly' | 'monthly' | 'quarterly' = 'weekly'
- useQuery queryKey: ['/performance/me', { period_type: period }]
- useQuery queryKey: ['/performance/me/trends', { period: period === 'weekly' ? 'month' : period }]
- useQuery queryKey: ['/performance/peers', { period }]
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: My Performance
▸ Tabs: 2
▸ Cards: 4
▸ Buttons: 1

INTERNAL IMPORTS:
- @/components/AppLayout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/tabs
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/performance/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 927
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Dashboard Content Component

EXPORTS:
- default: PerformanceManagementPage

STATE:
- useState activeTab: inferred = 'dashboard'
- useState isMobileMenuOpen: inferred = false
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: EXCELLENT (4.2/5.0) | Incentive Breakdown | Comparative Analysis | Report Generation
▸ Selects: 3

USER INTERACTIONS:
- handleGenerateReport
- handlePreviewReport
- router.push(/)
- router.push(/performance/notifications)
- router.push(/performance/settings)
- router.push(/performance/goals)
- router.push(/performance/goals?tab=history)

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/recruitment/applications/[id]/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 603
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: CandidateProfilePage

PROPS / TYPES:
interface CandidateProfile {
  id: number
  name: string
  email: string
  phone: string
  dob: string
  gender: string
  address: string
  linkedin: string
  portfolio: string
  appliedFor: string
  appliedDate: string
  expectedSalary: number
  noticePeriod: string
  availability: string
  applicationSource: string
  currentStatus: string
  nextAction: string
  assignedTo: string
  education: Array<{ degree: string; institution: string; year: string; percentage: string }>
  experience: Array<{
  position: string
  company: string
  duration: string
  description: string
  achievements: string[]
}

STATE:
- useState isLoading: inferred = true
- useState candidate: CandidateProfile | null = null
- useState activeTab: inferred = 'personal'
- useState isEditing: inferred = false
- useState candidateData: CandidateProfile = {
    id: 1,
    name: 'Dr. Priya Sharma',
    email: 'priya
- React hooks: useState, useEffect
- Custom hooks called: useParams

UI SECTIONS:
▸ Section headings: Personal Information | Application Details | Education & Qualifications | Work Experience | Skills Assessment | Assessment Tests | Documents | Application Status & Actions
▸ Selects: 3

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/recruitment/applications/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 524
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ApplicationsPage

STATE:
- useState isLoading: inferred = true
- useState searchTerm: inferred = ''
- useState statusFilter: inferred = 'all'
- useState jobFilter: inferred = 'all'
- useState dateFilter: inferred = 'all'
- useState sourceFilter: inferred = 'all'
- useState applications: inferred = [
    {
      id: 1,
      candidateName: 'Dr. Priya Sharma'
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Candidate Applications
▸ Tables: 1
▸ Inputs: 3
▸ Selects: 4

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 10 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/recruitment/candidates/search/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 701
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: CandidateSearchPage

PROPS / TYPES:
interface SearchCandidateRow {
  id: number
  name: string
  email: string
  phone: string
  location: string
  experience: string
  skills: string[]
  education: string
  availability: string
  expectedSalary: number
  status: string
  source: string
  lastActive: string
  rating: number
  profileCompleteness: number
  resume: string
  linkedin: string
  portfolio: string
}

STATE:
- useState isLoading: inferred = true
- useState searchTerm: inferred = ''
- useState advancedSearch: inferred = false
- useState filters: inferred = {
    experience: '',
    location: '',
    skills: '',
    
- useState candidates: SearchCandidateRow[] = [
    {
      id: 1,
      name: 'Dr. Priya Sharma',
      e
- useState searchResults: SearchCandidateRow[] = []
- useState totalResults: inferred = 0
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Candidate Search | Advanced Search Filters | Search Results
▸ Inputs: 4
▸ Selects: 6

USER INTERACTIONS:
- clearFilters

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 8 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/recruitment/decisions/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 528
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: HiringDecisionsPage

STATE:
- useState isLoading: inferred = true
- useState searchTerm: inferred = ''
- useState statusFilter: inferred = 'all'
- useState dateFilter: inferred = 'all'
- useState pendingDecisions: inferred = [
    {
      id: 1,
      candidateName: 'Dr. Priya Sharma'
- useState recentDecisions: inferred = [
    {
      id: 5,
      candidateName: 'Suresh Gupta',
  
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Hiring Decisions | Pending Decisions | Recent Decisions
▸ Tables: 1
▸ Inputs: 1
▸ Selects: 2

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 4 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/recruitment/interviews/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 586
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: InterviewsPage

STATE:
- useState isLoading: inferred = true
- useState searchTerm: inferred = ''
- useState statusFilter: inferred = 'all'
- useState dateFilter: inferred = 'all'
- useState viewMode: inferred = 'list'
- useState interviews: inferred = [
    {
      id: 1,
      candidateName: 'Dr. Priya Sharma'
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Interview Management | Today's Interviews
▸ Tables: 1
▸ Inputs: 1
▸ Selects: 2

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 11 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/recruitment/interviews/schedule/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 673
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ScheduleInterviewPage

PROPS / TYPES:
interface InterviewFormState {
  candidateName: string
  candidateEmail: string
  candidatePhone: string
  jobTitle: string
  interviewDate: string
  interviewTime: string
  duration: number
  type: string
  round: number
  location: string
  interviewer: string
  backupInterviewer: string
  venue: string
  address: string
  meetingLink: string
  instructions: string
  sendEmailToCandidate: boolean
  sendEmailToInterviewer: boolean
  sendSMSToCandidate: boolean
  sendCalendarInvite: boolean
  sendReminder24Hours: boolean
  sendReminder2Hours: boolean
  agenda: string[]
}
type InterviewFormErrors = Partial<

STATE:
- useState isLoading: inferred = true
- useState isSaving: inferred = false
- useState formData: InterviewFormState = {
    // Candidate Information
    candidateName: 'Dr. Priya
- useState errors: InterviewFormErrors = {}
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Schedule Interview | Candidate Information | Interview Details | Interviewer Information | Location Details | Notification Settings | Interview Agenda | Send Options
▸ Inputs: 10
▸ Selects: 7

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ alert(): 3 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/recruitment/jobs/create/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 646
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: CreateJobPostingPage

PROPS / TYPES:
interface JobFormState {
  jobTitle: string
  department: string
  jobType: string
  location: string
  store: string
  experience: string
  salaryRange: { min: string; max: string }
  postedBy: string
  postedDate: string
  jobSummary: string
  keyResponsibilities: string[]
  requiredQualifications: string[]
  preferredQualifications: string[]
  applicationDeadline: string
  maxApplications: number
  interviewRounds: number
  hiringManager: string
  autoScreening: boolean
  publicPosting: boolean
}
type JobFormErrors = Partial<
type JobArrayField = 'keyResponsibilities' | 'requiredQualifications' | 'preferredQualifications'

STATE:
- useState isLoading: inferred = true
- useState isSaving: inferred = false
- useState formData: JobFormState = {
    // Basic Information
    jobTitle: '',
    department:
- useState errors: JobFormErrors = {}
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Create Job Posting | Basic Information | Job Description | Recruitment Settings | Publishing Options
▸ Inputs: 12
▸ Selects: 5

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ alert(): 3 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/recruitment/jobs/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 461
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: JobPostingsPage

STATE:
- useState isLoading: inferred = true
- useState searchTerm: inferred = ''
- useState statusFilter: inferred = 'all'
- useState departmentFilter: inferred = 'all'
- useState locationFilter: inferred = 'all'
- useState jobPostings: inferred = [
    {
      id: 1,
      title: 'Senior Optometrist',
    
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Job Postings
▸ Tables: 1
▸ Inputs: 3
▸ Selects: 3

INTERNAL IMPORTS:
- @/lib/dept-utils

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 8 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/recruitment/offers/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 459
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: OfferLettersPage

STATE:
- useState isLoading: inferred = true
- useState searchTerm: inferred = ''
- useState statusFilter: inferred = 'all'
- useState dateFilter: inferred = 'all'
- useState offers: inferred = [
    {
      id: 1,
      candidateName: 'Dr. Priya Sharma'
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Offer Letters
▸ Tables: 1
▸ Inputs: 1
▸ Selects: 2

INTERNAL IMPORTS:
- @/lib/dept-utils

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 11 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/recruitment/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 498
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: RecruitmentDashboard

STATE:
- useState isLoading: inferred = true
- useState searchTerm: inferred = ''
- useState activeTab: inferred = 'overview'
- useState stats: inferred = {
    activeJobPostings: 12,
    appliedCandidates: 45,
    
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Recruitment Dashboard | Quick Actions | Recent Activity | Urgent Tasks | Active Job Postings
▸ Tables: 1

INTERNAL IMPORTS:
- @/lib/dept-utils

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/recruitment/settings/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 710
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: RecruitmentSettingsPage

STATE:
- useState isLoading: inferred = true
- useState isSaving: inferred = false
- useState activeTab: inferred = 'email-templates'
- useState emailTemplates: inferred = [
    {
      id: 1,
      name: 'Application Acknowledgment
- useState smsTemplates: inferred = [
    {
      id: 1,
      name: 'Interview Reminder',
     
- useState workflowConfig: inferred = {
    autoScreening: {
      enabled: true,
      criteria: 
- useState reportingSettings: inferred = {
    frequency: 'weekly',
    recipients: ['hr@lenstrack.co
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Recruitment Settings | Email Templates | SMS Templates | Workflow Configuration | Notification Settings | Reporting Settings
▸ Inputs: 13
▸ Selects: 1

USER INTERACTIONS:
- handleSave

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ alert(): 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/roster/workforce/components/PerformanceTab.tsx
MFE: hrms-mfe
TYPE: Component
LINES: 177
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Mock performance data - in production, this would come from backend

EXPORTS:
- PerformanceTab

PROPS / TYPES:
interface PerformanceTabProps {
  environment: Environment['id']
  units: Unit[]
}

STATE:
- useState performanceData: PerformanceData[] = []
- useState loading: inferred = false
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: AI Engine
▸ Cards: 2

INTERNAL IMPORTS:
- @/components/ui/card
- @/lib/api-utils
- ../types
- ../utils/efficiencyCalculator

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockData
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/roster/workforce/utils/dataTransformers.ts
MFE: hrms-mfe
TYPE: Util
LINES: 214
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Map store types to environments

EXPORTS:
- transformBackendDataToRoster

PROPS / TYPES:
interface BackendEmployee {
  id: string
  employeeId?: string
  fullName?: string
  name?: string
  post?: string
  department?: string
  storeId?: string
  branchId?: string
  status?: string
}
interface BackendStore {
  id: string
  name?: string
  storeName?: string
  city?: string
  state?: string
  type?: string
  manager?: { name?: string }
  managerName?: string
}
interface BackendRosterEntry {
  id: string
  employeeId: string
  employeeName?: string
  storeId: string
  storeName?: string
  date: string
  shift?: 'MORNING' | 'EVENING' | 'NIGHT'
  shiftStart?: string
  shiftEnd?: string
  status?: 'ASSIGNED' | 'CONFIRMED' | 'CANCELLED'
}

INTERNAL IMPORTS:
- ../types

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/settings/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 1837
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: HRSettingsPage

STATE:
- useState isLoading: inferred = true
- useState isSaving: inferred = false
- useState activeTab: inferred = 'general'
- useState selectedBranchId: string = ''
- useState loadingBranches: inferred = false
- useState savingWorkforce: inferred = false
- useState workforceMessage: { type: 'success' | 'error', text: string } | null = null
- useState settingsMessage: { type: 'success' | 'error', text: string } | null = null
- useState generalSettings: inferred = {
    companyName: 'LensTrack',
    defaultLanguage: 'en',
 
- useState employeeSettings: inferred = {
    allowEmployeeSelfService: true,
    allowProfileUpdate
- useState organizationSettings: inferred = {
    organizationStructure: 'hierarchical',
    allowMultip
- useState notificationSettings: inferred = {
    emailNotifications: {
      newEmployeeOnboarding: tru
- useState securitySettings: inferred = {
    requireTwoFactorAuth: false,
    passwordMinLength: 8,
- useState payrollSettings: inferred = {
    payrollFrequency: 'monthly',
    payrollCutoffDate: 25
- useState attendanceSettings: inferred = {
    defaultWorkHours: 8,
    enableFlexibleTimings: false,
- React hooks: useState, useEffect

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/roster/settings
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/attendance/settings
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/settings
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: HR Settings | Self-Service Options | Approval Settings | Onboarding Settings | Reporting Structure | Location & Tracking | Additional Features | Business Hours | Notification Preferences | Authentication
▸ Cards: 8
▸ Buttons: 4
▸ Inputs: 21
▸ Selects: 10

USER INTERACTIONS:
- handleResetDefaults
- handleSave

INTERNAL IMPORTS:
- @/components/AppLayout
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label
- @/components/ui/card
- @/components/ui/checkbox
- @/components/ui/select
- @etelios/shared
- @/lib/api-utils
- @/core/api

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/sla/config/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 393
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: SLAConfigPage

STATE:
- useState slaRules: inferred = [
    {
      id: '1',
      name: 'Task Completion - Critic
- useState isAdding: inferred = false
- useState editingId: string | null = null
- useState showDeleteConfirm: string | null = null
- useState newRule: inferred = {
    name: '',
    taskType: 'Task Completion',
    priorit
- React hooks: useState
- Custom hooks called: useAuthStore

UI SECTIONS:
▸ Section headings: SLA Configuration
▸ Modals/Dialogs: 1
▸ Cards: 6
▸ Buttons: 7
▸ Inputs: 3
▸ Selects: 4

USER INTERACTIONS:
- handleSaveNewRule
- confirmDelete

INTERNAL IMPORTS:
- @/components/AppLayout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/input
- @/components/ui/label
- @/components/ui/Modal
- @etelios/shared
- @etelios/shared/lib/hrms-nav-access

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/statutory/deductions/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 337
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: StatutoryDeductionsPage

PROPS / TYPES:
interface Deduction {
  id: string
  type: 'pf' | 'esi' | 'tds' | 'lwf' | 'pt'
  name: string
  amount: number
  employerContribution?: number
  employeeContribution?: number
  totalContribution?: number
  period: string
  year: string
}
interface DeductionSummary {
  totalPF: number
  totalESI: number
  totalTDS: number
  totalLWF: number
  totalPT: number
  grandTotal: number
  currentYearTotal: number
  lastYearTotal: number
}

STATE:
- useState loading: inferred = true
- useState deductions: Deduction[] = []
- useState summary: DeductionSummary = {
    totalPF: 0,
    totalESI: 0,
    totalTDS: 0,
    tota
- useState selectedYear: string = new Date(
- useState selectedPeriod: string = 'all'
- React hooks: useState, useEffect
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Statutory Deductions
▸ Tables: 1
▸ Cards: 7
▸ Buttons: 2
▸ Selects: 2

USER INTERACTIONS:
- router.push(/statutory/my-documents)

INTERNAL IMPORTS:
- @/components/AppLayout
- @/components/ui/button
- @/components/ui/card
- @/components/ui/badge
- @etelios/shared
- @/core/api

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockDeductions
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/statutory/my-documents/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 329
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: MyStatutoryDocumentsPage

PROPS / TYPES:
interface StatutoryDocument {
  id: string
  type: 'form16' | 'payslip' | 'pf_statement' | 'esi_statement' | 'tds_certificate'
  title: string
  period: string
  year?: string
  fileName: string
  fileUrl?: string
  downloadUrl?: string
  createdAt: string
  status: 'available' | 'pending' | 'generating'
}

STATE:
- useState filteredDocuments: StatutoryDocument[] = []
- useState searchTerm: inferred = ''
- useState typeFilter: string = 'all'
- useState yearFilter: string = 'all'
- React hooks: useMemo, useState, useEffect
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: My Statutory Documents
▸ Cards: 4
▸ Buttons: 3
▸ Inputs: 1
▸ Selects: 2

USER INTERACTIONS:
- router.push(/statutory/form-16)
- router.push(/statutory/deductions)

INTERNAL IMPORTS:
- @/components/AppLayout
- @/components/ui/button
- @/components/ui/card
- @/components/ui/badge
- @/core/api

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/stores/[id]/edit/page.tsx
MFE: hrms-mfe
TYPE: Store
LINES: 575
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Store module: page

EXPORTS:
- default: StoreEditPage

STATE:
- useState loading: inferred = true
- useState saving: inferred = false
- useState formData: inferred = {
    name: '',
    code: '',
    address: {
      street: '
- useState coordinatesStatus: 'idle' | 'extracted' | 'error' = 'idle'
- React hooks: useState, useEffect
- Custom hooks called: useRouter, useParams

UI SECTIONS:
▸ Section headings: Edit Store
▸ Forms: 1
▸ Cards: 1
▸ Buttons: 3
▸ Inputs: 9
▸ Selects: 3

USER INTERACTIONS:
- handleSubmit
- router.push(/stores/${storeId})

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/ui/card
- @/components/ui/input
- @/components/ui/label
- @/components/ui/select

FEATURE STATUS:
□ console.log: 1 calls
□ alert(): 6 calls
→ STATUS: PARTIAL

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/stores/[id]/page.tsx
MFE: hrms-mfe
TYPE: Store
LINES: 267
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Store module: page

EXPORTS:
- default: StoreViewPage

STATE:
- useState store: any = null
- useState loading: inferred = true
- useState deleting: inferred = false
- React hooks: useState, useEffect
- Custom hooks called: useRouter, useParams

UI SECTIONS:
▸ Section headings: Store Details | Contact Information | Statistics
▸ Cards: 1
▸ Buttons: 4

USER INTERACTIONS:
- handleDelete
- router.push(/stores)

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/ui/card
- @/components/ui/badge

FEATURE STATUS:
□ alert(): 3 calls
→ STATUS: PARTIAL

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/stores/page.tsx
MFE: hrms-mfe
TYPE: Store
LINES: 1022
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Helper function to format address (handles both string and object)

EXPORTS:
- default: StoreManagementPage

STATE:
- useState isLoading: inferred = false
- useState stores: any[] = []
- useState loading: inferred = false
- useState searchTerm: inferred = ''
- useState showForm: inferred = false
- useState filterStatus: string = 'all'
- useState filterType: string = 'all'
- useState filterCity: string = ''
- useState filterState: string = 'all'
- useState formData: inferred = {
    name: '',
    code: '',
    address: {
      street: '
- useState coordinatesStatus: 'idle' | 'extracted' | 'error' = 'idle'
- React hooks: useState, useCallback, useEffect

UI SECTIONS:
▸ Section headings: Store Management
▸ Forms: 1
▸ Cards: 4
▸ Buttons: 7
▸ Inputs: 13
▸ Selects: 6

USER INTERACTIONS:
- handleSubmit

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/ui/card
- @/components/ui/input
- @/components/ui/label
- @/components/ui/select
- @/components/ui/badge

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ console.log: 1 calls
□ alert(): 8 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/test-routes/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 252
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: TestRoutesPage

STATE:
- useState isRunning: inferred = false
- React hooks: useState

UI SECTIONS:
▸ Section headings: Route Testing Dashboard
▸ Cards: 5
▸ Buttons: 3

USER INTERACTIONS:
- runAllTests

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/training/create/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 925
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: CreateLessonPage

PROPS / TYPES:
interface LessonForm {
  title: string
  description: string
  track: string
  subtrack: string
  duration: number
  level: string
  language: string
  validFrom: string
  validTo: string
  tags: string[]
  mediaFiles: File[]
  questions: QuizQuestion[]
  requireWatch: boolean
}
interface QuizQuestion {
  id: string
  type: 'mcq' | 'truefalse' | 'short'
  question: string
  options?: string[]
  correctAnswer: string | number
  points: number
}
type Step = 1 | 2 | 3 | 4

STATE:
- useState currentStep: Step = 1
- useState isDragOver: inferred = false
- useState isSaving: inferred = false
- useState isPublishing: inferred = false
- useState showQuestionForm: inferred = false
- useState editingQuestion: QuizQuestion | null = null
- useState formData: LessonForm = {
    title: '',
    description: '',
    track: '',
    sub
- React hooks: useRef, useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Create Lesson
▸ Tabs: 2
▸ Cards: 7
▸ Buttons: 12
▸ Inputs: 13
▸ Selects: 3

USER INTERACTIONS:
- handleFileSelect
- handleAddQuestion
- handleSaveQuestion
- handleBack
- handleSave
- handleNext
- handlePublish
- router.push(/training)

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label
- @/components/ui/textarea
- @/components/ui/card
- @/components/ui/tabs

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ alert(): 9 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/app/workforce/workday/page.tsx
MFE: hrms-mfe
TYPE: Page
LINES: 408
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: UnifiedWorkforcePage

STATE:
- useState selectedDate: inferred = new Date(
- useState filterDepartment: inferred = 'all'
- useState showFilter: inferred = false
- useState showExportModal: inferred = false
- useState exportFormat: inferred = 'excel'
- React hooks: useState

UI SECTIONS:
▸ Section headings: Unified Workforce
▸ Tables: 1
▸ Modals/Dialogs: 2
▸ Cards: 6
▸ Buttons: 6
▸ Inputs: 9
▸ Selects: 4

USER INTERACTIONS:
- handleFilter
- handleExport
- handleExportConfirm

INTERNAL IMPORTS:
- @/components/AppLayout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/Modal
- @/components/ui/label
- @etelios/shared
- @/lib/dept-utils

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/components/Navbar.tsx
MFE: hrms-mfe
TYPE: Component
LINES: 362
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: Navbar

EXPORTS:
- default: Navbar

PROPS / TYPES:
interface NavbarProps {
  onMenuToggle: () => void
  isSidebarOpen: boolean
}

STATE:
- useState isProfileOpen: inferred = false
- useState isNotificationsOpen: inferred = false
- useState showBackButton: inferred = false
- useState mounted: inferred = false
- useState notificationItems: 
    { id: string; title: string; subtitle: string; read: boolean }[]
   = []
- useState notificationsLoaded: inferred = false
- React hooks: useState, useLayoutEffect, useEffect
- Custom hooks called: useRouter, usePathname, useAuthStore, useGlobalTheme

UI SECTIONS:
▸ Section headings: Notifications
▸ Inputs: 1

USER INTERACTIONS:
- onMenuToggle
- toggleTheme
- handleLogout

INTERNAL IMPORTS:
- ./GlobalThemeProvider
- @/lib/navigation-helpers
- @/lib/api-auth
- @/lib/auth-helpers
- @etelios/shared
- @etelios/shared/lib/auth/tokenManager
- @/lib/api/jts-client

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ console.log: 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/attendanceApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 65
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Same parallel GETs as `app/attendance/history/page.tsx` `load()`.

EXPORTS:
- AttendanceHistoryBundle
- fetchAttendanceHistoryBundle

PROPS / TYPES:
type Row = Record<string, unknown>
type AttendanceHistoryBundle = {

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/attendance/history
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/attendance/summary
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared
- @/lib/api-utils

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/attendanceLeaveListApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 26
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET `/api/attendance/leave` — same params as `app/leaves/page.tsx` fetchLeaves.

EXPORTS:
- LeaveListApiResponse
- fetchAttendanceLeaveList

PROPS / TYPES:
type LeaveListApiResponse = {

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/attendance/leave
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/attendanceRosterTimeApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 58
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET `/api/attendance` with no params (legacy HR attendance hub).

EXPORTS:
- fetchAttendanceRoot
- fetchRoster
- fetchRosterSettings
- fetchAttendanceToday
- fetchAttendanceRecords
- fetchAttendanceSummary
- fetchAttendanceReports
- fetchAttendanceStats
- fetchHrTimeTracking
- fetchLeavesGeneric
- fetchPerformanceGeneric

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/attendance
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/roster
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/roster/settings
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/attendance/today
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/attendance
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/attendance/summary
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/attendance/reports
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/attendance/stats
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/time-tracking
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/leaves
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/performance
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/auditReadsApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 12
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: auditReadsApi

EXPORTS:
- fetchHrAuditLogs
- fetchHrAuditVerifyConsistency

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/audit-logs
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/audit/verify-consistency
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/benefitsHomeReadsApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 44
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: benefitsHomeReadsApi

EXPORTS:
- fetchBenefitsStats
- fetchBenefitsActivity
- fetchBenefitsPendingTasks
- fetchBenefitsAnalytics
- fetchBenefitsEnrollment
- fetchBenefitsHomePageBundle

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/benefits/stats
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/benefits/activity
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/benefits/pending-tasks
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/benefits/analytics
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/benefits/enrollment
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/benefits/stats
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/benefits/activity
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/benefits/pending-tasks
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/benefitsListApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 59
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET `/api/benefits` — same as `app/benefits/list/page.tsx`.

EXPORTS:
- BenefitsListPageResult
- fetchBenefitsListPage

PROPS / TYPES:
type BenefitsListPageResult = {

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/benefits
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/complianceReadsApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 38
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: complianceReadsApi

EXPORTS:
- fetchComplianceStats
- fetchComplianceAssignments
- fetchCompliancePolicies
- fetchCompliancePoliciesRoot
- fetchCompliancePolicyById
- fetchComplianceHomeBundle

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/compliance/stats
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/compliance/assignments
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/compliance/policies
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/compliance/policies
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/compliance/policies/${policyId}
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/compliance/stats
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/compliance/assignments
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/dashboardHrmsApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 39
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Parallel dashboard GETs with the same soft-fail behavior as `app/page.tsx`.

EXPORTS:
- fetchHrmsDashboardStats
- fetchHrmsDashboardRecentActivities
- fetchHrmsDashboardDepartments
- fetchHrmsDashboardBundle

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hrms/dashboard/stats
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hrms/dashboard/recent-activities
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hrms/dashboard/departments
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/fnfIncentiveReadsApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 22
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: fnfIncentiveReadsApi

EXPORTS:
- fetchHrFnfList
- fetchHrFnfById
- fetchHrIncentiveClaimsList
- fetchHrIncentiveClaimById

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/fnf
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/fnf/${encodeURIComponent(caseId
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/incentive/claims
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/incentive/claims/${encodeURIComponent(claimId
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/hrAssetsReadsApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: hrAssetsReadsApi

EXPORTS:
- fetchHrAssets

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/assets
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/hrDepartmentsClientApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 17
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: hrDepartmentsClientApi

EXPORTS:
- fetchHrDepartmentById
- fetchHrDepartmentsList
- fetchHrDepartmentsRoot

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/departments/${deptId}
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/departments
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/departments
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/hrEmployeesApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 32
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET `/api/hr/employees` — same params and mapping as `app/payroll/salaries/page.tsx`.

EXPORTS:
- PayrollSalaryEmployeeRow
- fetchEmployeesForPayrollSalariesPage

PROPS / TYPES:
type PayrollSalaryEmployeeRow = {

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/employees
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/hrEmployeesListApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 18
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Raw `response.data` from GET `/api/hr/employees` (pagination, nested shapes).

EXPORTS:
- fetchHrEmployeesResponse
- fetchHrEmployeesList

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/employees
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/hrLeaveDashboardApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 189
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Same aggregation as `app/hr/leave/dashboard/page.tsx` `fetchDashboardData`.

EXPORTS:
- UrgentApproval
- LeaveStats
- HrLeaveDashboardBundle
- fetchHrLeaveDashboard

PROPS / TYPES:
type UrgentApproval = {
type LeaveStats = {
type HrLeaveDashboardBundle = {

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/leaves
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/leaves
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/leaves
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/leaves
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/leaves
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/leaves
└─ STATUS: REAL

INTERNAL IMPORTS:
- @/lib/api-utils
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/hrLeaveExtraReadsApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 27
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: hrLeaveExtraReadsApi

EXPORTS:
- fetchHrLeaveReports
- fetchHrLeaveWorkflow
- fetchHrLeaveNotificationSettings
- fetchHrLeaveRequestById
- fetchAttendanceLeaveBalances

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/leave/reports
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/leave/workflow
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/leave/notification-settings
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/leave-requests/${encodeURIComponent(leaveId
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/attendance/leave/balances
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/hrLeaveHolidayCalendarApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 128
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Parallel GETs + normalization from `app/hr/leave/holidays/page.tsx` `loadData`.

EXPORTS:
- HolidayType
- HolidayRow
- BlackoutRow
- LeaveHolidayCalendarBundle
- fetchLeaveHolidayCalendarBundle

PROPS / TYPES:
type HolidayType = 'National' | 'Regional' | 'Religious'
type HolidayRow = {
type BlackoutRow = {
type LeaveHolidayCalendarBundle = {

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/holidays
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/leave/blackout
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/hrLeavesListApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 11
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET `/api/hr/leaves` — same as bulk-approve / dashboard callers.

EXPORTS:
- fetchHrLeavesList

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/leaves
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/hrManagerTeamApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 53
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Same team-id resolution as `tasks/review-queue` and `tasks/reviews` manager scope.

EXPORTS:
- fetchManagerTeamEmployeeIds

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/employees
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/employees
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/hrPoliciesApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 36
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET `/api/hr/policies/leave` — same URL and parsing as `app/hr/leave/policies/page.tsx`.

EXPORTS:
- LeavePoliciesQueryResult
- fetchLeavePolicies

PROPS / TYPES:
type LeavePoliciesQueryResult = {

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/policies/leave
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/hrRecruitmentApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 30
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Parallel GETs from `app/hr/recruitment/page.tsx` (soft-fail per request).

EXPORTS:
- RecruitmentDashboardBundle
- fetchRecruitmentDashboard

PROPS / TYPES:
type RecruitmentDashboardBundle = {

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/recruitment/jobs
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/recruitment/candidates
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/recruitment/interviews
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/hrStoreByIdApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: hrStoreByIdApi

EXPORTS:
- fetchHrStoreById

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/stores/${storeId}
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/hrStoresApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 27
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET `/api/hr/stores` — same handling as `app/hr/stores/page.tsx`.

EXPORTS:
- fetchHrStores
- fetchHrStoresWithParams

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/stores
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/stores
└─ STATUS: REAL

INTERNAL IMPORTS:
- @/lib/api-utils
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/incentiveMyClaimsApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 13
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET `/api/hr/incentive/my-claims` — same as `app/incentive/my-claims/page.tsx`.

EXPORTS:
- fetchIncentiveMyClaims

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/incentive/my-claims
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/index.ts
MFE: hrms-mfe
TYPE: API
LINES: 158
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: index

EXPORTS:
- coreQueryKeys
- fetchLeavePolicies
- type LeavePoliciesQueryResult
- fetchEmployeesForPayrollSalariesPage
- type PayrollSalaryEmployeeRow
- fetchHrStores
- fetchHrStoresWithParams
- fetchHrEmployeesList
- fetchHrEmployeesResponse
- fetchPayrollMonthSummary
- fetchPayrollCycleSnapshot
- fetchRecruitmentDashboard
- type RecruitmentDashboardBundle
- fetchHrLeavesList
- fetchPayrollSalaryDeductionsList
- fetchPayrollReviewBundle
- type PayrollReviewBundle
- type EmployeePayrollRow
- fetchPayrollProcessRealtimeBundle
- type PayrollProcessRealtimeBundle
- type PayrollProcessEmployeeRow
- type PayrollProcessStepRow
- type PayrollProcessStepDetails
- type PayrollProcessStepDistributionBucket
- fetchEmployeeSalaryDetail
- fetchPayslipsForEmployee
- fetchAttendanceHistoryBundle
- type AttendanceHistoryBundle
- fetchMyDocuments
- fetchManagerTeamEmployeeIds
- fetchPayrollEmployeesPage
- type PayrollEmployeesPageResult
- fetchPayrollApprovalsList
- fetchIncentiveMyClaims
- fetchTrainingProgressPage
- type TrainingProgressPageResult
- type TrainingProgressStats
- fetchBenefitsListPage
- type BenefitsListPageResult
- fetchAttendanceLeaveList
- type LeaveListApiResponse
- fetchLeaveHolidayCalendarBundle
- type LeaveHolidayCalendarBundle
- type HolidayRow
- type BlackoutRow
- type HolidayType
- fetchHrLeaveDashboard
- type HrLeaveDashboardBundle
- type LeaveStats
- type UrgentApproval
- fetchHrmsDashboardStats
- fetchHrmsDashboardRecentActivities
- fetchHrmsDashboardDepartments
- fetchHrmsDashboardBundle
- fetchRoster
- fetchRosterSettings
- fetchAttendanceToday
- fetchAttendanceRoot
- fetchAttendanceRecords
- fetchAttendanceSummary
- fetchAttendanceReports
- fetchAttendanceStats
- fetchHrTimeTracking
- fetchLeavesGeneric
- fetchPerformanceGeneric
- fetchReportsList
- fetchPayrollReports
- fetchLettersList
- fetchLetterPreview
- fetchAppSettings
- fetchAppSettingsCategory
- fetchBranches
- fetchHrDepartmentById
- fetchHrDepartmentsList
- fetchHrDepartmentsRoot
- fetchHrStoreById
- fetchComplianceStats
- fetchComplianceAssignments
- fetchCompliancePolicies
- fetchCompliancePoliciesRoot
- fetchCompliancePolicyById
- fetchComplianceHomeBundle
- fetchHrPerformanceAnalytics
- fetchHrPerformanceReviews
- fetchHrPerformanceMeMetrics
- fetchHrPerformanceMeTrends
- fetchHrPerformanceMePeers
- fetchPerformanceMeBundle
- fetchPerformanceAdminDashboardBundle
- fetchBenefitsStats
- fetchBenefitsActivity
- fetchBenefitsPendingTasks
- fetchBenefitsAnalytics
- fetchBenefitsEnrollment
- fetchBenefitsHomePageBundle
- fetchHrStatutoryMyDocuments
- fetchHrStatutoryDeductions
- fetchHrStatutoryExports
- fetchHrStatutoryForm16List
- fetchHrStatutoryForm16ByYear
- fetchHrAuditLogs
- fetchHrAuditVerifyConsistency
- fetchTransfersList
- fetchTrainingReports
- fetchTrainingPrograms
- fetchHrAssets
- fetchHrLeaveReports
- fetchHrLeaveWorkflow
- fetchHrLeaveNotificationSettings
- fetchHrLeaveRequestById
- fetchAttendanceLeaveBalances
- fetchWorkdayConfig
- fetchPayrollSalaryPreview
- fetchPayrollSalaryAdjustments
- fetchHrFnfList
- fetchHrFnfById
- fetchHrIncentiveClaimsList
- fetchHrIncentiveClaimById
- fetchWorkdayOversightMainParallel
- fetchWorkdayTeamEmployeeIds
- fetchWorkdayTeamEmployeeIdsFallback
- fetchWorkdayTimeTrackingForEmployee
- fetchMyWorkdaySelfBundle
- type MyWorkdaySelfBundle
- type MyWorkdayAttendanceRecord
- fetchUnifiedRosterEmployeeProfile
- fetchPayrollDashboardStats
- fetchPayrollRecentActivity
- fetchPayrollPendingTasks
- type PayrollDashboardStatsPayload
- getPermissionCatalog
- getPermissionUsers
- getPermissionUser
- postEscalationPreview
- patchUserOverrides
- postUserPermissionReset
- flattenCatalog
- parseUserPermissionState
- buildIfMatch
- parseEscalationPreviewAllowed
- mapPermissionUsers
- type PermissionEntry
- type PermissionUsersQuery
- type UserPermissionState

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/myWorkdaySelfBundleApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 215
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Same reads + normalization as `EmployeeSelfWorkdayPanel` `fetchAllData` (GETs only; JTS unchanged).

EXPORTS:
- MyWorkdayAttendanceRecord
- MyWorkdaySelfBundle
- fetchMyWorkdaySelfBundle

PROPS / TYPES:
type MyWorkdayAttendanceRecord = {
type MyWorkdaySelfBundle = {

INTERNAL IMPORTS:
- @etelios/shared
- @/lib/api/jts-client
- ./attendanceRosterTimeApi

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/payrollApprovalsApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 13
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET `/api/payroll/approvals` — same params as `app/payroll/approvals/page.tsx`.

EXPORTS:
- fetchPayrollApprovalsList

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/payroll/approvals
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/payrollDashboardServiceReadsApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 62
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Payroll dashboard reads (same-origin `PAYROLL_API_URL` paths as `@/lib/services/payroll-api`). Centralized for TanStack Query; contracts unchanged.

EXPORTS:
- PayrollDashboardStatsPayload
- fetchPayrollDashboardStats
- fetchPayrollRecentActivity
- fetchPayrollPendingTasks

PROPS / TYPES:
type PayrollDashboardStatsPayload = {

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: ${PAYROLL_API_URL}/stats
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared
- @/config
- @/lib/api-auth
- @/utils

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/payrollEmployeesPageApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 67
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET `/api/payroll/employees` — same as `app/payroll/employees/page.tsx`.

EXPORTS:
- PayrollEmployeesPageResult
- fetchPayrollEmployeesPage

PROPS / TYPES:
type PayrollEmployeesPageResult = {

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/payroll/employees
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/payrollMonthSummaryApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 8
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET `/api/payroll/summary/:month/:year`

EXPORTS:
- fetchPayrollMonthSummary

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/payroll/summary/${monthNum}/${yearNum}
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/payrollPayslipsApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 15
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET `/api/payroll/payslips` — same params as employee self-view in `app/payroll/payslips/page.tsx`.

EXPORTS:
- fetchPayslipsForEmployee

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/payroll/payslips
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/payrollProcessPageApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 197
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
UI row for “Processing Steps”; shape comes from payroll cycle snapshot `steps`.

EXPORTS:
- PayrollProcessEmployeeRow
- PayrollProcessStepDistributionBucket
- PayrollProcessStepDetails
- PayrollProcessStepRow
- PayrollProcessRealtimeBundle
- fetchPayrollProcessRealtimeBundle

PROPS / TYPES:
type PayrollProcessEmployeeRow = {
type PayrollProcessStepDistributionBucket = { count?: number
type PayrollProcessStepDetails = {
type PayrollProcessStepRow = {
type PayrollProcessRealtimeBundle = {

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/employees
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/payroll/summary/${monthNum}/${yearNum}
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared
- @/lib/services/payroll-workflow-api
- @/lib/types/payroll-workflow

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/payrollReviewPageApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 134
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Same `Promise.allSettled` + mapping as `app/payroll/review/page.tsx` `load()`.

EXPORTS:
- EmployeePayrollRow
- PayrollReviewBundle
- fetchPayrollReviewBundle

PROPS / TYPES:
type EmployeePayrollRow = {
type PayrollReviewBundle = {

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/payroll/summary/${monthNum}/${yearNum}
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/payroll/employees
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared
- @/lib/services/payroll-workflow-api
- @/lib/types/payroll-workflow

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/payrollSalaryApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 86
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET `/api/payroll/salary/employee/:id` — same as `app/payroll/employees/[id]/salary/page.tsx`.

EXPORTS:
- EmployeeSalaryDetailPayload
- fetchEmployeeSalaryDetail

PROPS / TYPES:
type EmployeeSalaryDetailPayload = {

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/payroll/salary/employee/${employeeId}
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/payrollSalaryDeductionsApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 13
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET `/api/payroll/salary/deductions`

EXPORTS:
- fetchPayrollSalaryDeductionsList

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/payroll/salary/deductions
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/payrollSalaryPreviewReadsApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 12
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: payrollSalaryPreviewReadsApi

EXPORTS:
- fetchPayrollSalaryPreview
- fetchPayrollSalaryAdjustments

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/payroll/salary/preview
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/payroll/salary/adjustments
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/payrollWorkflowCycleApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 11
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET `/api/payroll-workflow/cycle/:ref` via existing `getPayrollCycle`.

EXPORTS:
- fetchPayrollCycleSnapshot

INTERNAL IMPORTS:
- @/lib/services/payroll-workflow-api
- @/lib/api-utils
- @/lib/types/payroll-workflow

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/performanceReadsApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 61
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Parallel GETs for admin performance dashboard (same URLs/params as legacy page).

EXPORTS:
- fetchHrPerformanceAnalytics
- fetchHrPerformanceReviews
- fetchHrPerformanceMeMetrics
- fetchHrPerformanceMeTrends
- fetchHrPerformanceMePeers
- fetchPerformanceMeBundle
- fetchPerformanceAdminDashboardBundle

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/performance/analytics
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/performance/reviews
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/performance/me/metrics
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/performance/me/trends
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/performance/me/peers
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hrms/dashboard/stats
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/performance/analytics
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/performance/reviews
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/stores
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/permissionMatrixApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 236
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Permission matrix — same-origin /api/permission/* proxy (Bearer + X-Tenant-Id via apiClient). Backend paths: catalog, users, user/:userId, user/:userId/overrides, escalation-preview.

EXPORTS:
- PermissionEntry
- flattenCatalog
- getPermissionCatalog
- PermissionUsersQuery
- getPermissionUsers
- UserPermissionState
- parseUserPermissionState
- getPermissionUser
- buildIfMatch
- postEscalationPreview
- parseEscalationPreviewAllowed
- patchUserOverrides
- postUserPermissionReset
- mapPermissionUsers

PROPS / TYPES:
type PermissionEntry = { id: string
type PermissionUsersQuery = {
type UserPermissionState = {

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/permission/catalog
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/permission/users
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/permission/user/${id}
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/permission/user/${id}/escalation-preview
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/permission/user/${id}/overrides
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/permission/user/${id}/reset
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/queryKeys.ts
MFE: hrms-mfe
TYPE: API
LINES: 105
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Central TanStack Query keys for `core/api` surfaces (extend per domain).

EXPORTS:
- coreQueryKeys

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/reportsLettersPayrollReportsApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 22
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: reportsLettersPayrollReportsApi

EXPORTS:
- fetchReportsList
- fetchPayrollReports
- fetchLettersList
- fetchLetterPreview

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/reports
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/payroll/reports
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/letters
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/letters/${letterId}/preview
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/rosterUnifiedProfileApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 20
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Parallel GETs for unified roster employee profile sidebar (same URLs/params as legacy page).

EXPORTS:
- fetchUnifiedRosterEmployeeProfile

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/attendance/stats
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/performance
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/leaves
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/settingsBranchesApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 17
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: settingsBranchesApi

EXPORTS:
- fetchAppSettings
- fetchAppSettingsCategory
- fetchBranches

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/settings
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/settings
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/branches
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/statutoryApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET `/api/statutory/my-documents` — same import path and handling as `app/hr/documents/page.tsx`.

EXPORTS:
- fetchMyDocuments

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/statutory/my-documents
└─ STATUS: REAL

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/statutoryHrReadsApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 27
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: statutoryHrReadsApi

EXPORTS:
- fetchHrStatutoryMyDocuments
- fetchHrStatutoryDeductions
- fetchHrStatutoryExports
- fetchHrStatutoryForm16List
- fetchHrStatutoryForm16ByYear

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/statutory/my-documents
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/statutory/deductions
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/statutory/exports
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/statutory/form-16
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/hr/statutory/form-16/${encodeURIComponent(financialYear
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/trainingProgressApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 49
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Parallel GETs for `app/training/progress/page.tsx`.

EXPORTS:
- TrainingProgressStats
- TrainingProgressPageResult
- fetchTrainingProgressPage

PROPS / TYPES:
type TrainingProgressStats = Record<string, number>
type TrainingProgressPageResult = {

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/training/progress/stats
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/training/progress
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/trainingReadsApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 12
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: trainingReadsApi

EXPORTS:
- fetchTrainingReports
- fetchTrainingPrograms

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/training/reports
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/training/programs
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/transfersReadsApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: transfersReadsApi

EXPORTS:
- fetchTransfersList

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/transfers
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/workdayConfigReadsApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: workdayConfigReadsApi

EXPORTS:
- fetchWorkdayConfig

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/workday/config
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/api/workdayOversightBundleApi.ts
MFE: hrms-mfe
TYPE: API
LINES: 29
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Parallel GETs for Workday oversight main grid (same params as `WorkdayOversightPanel`).

EXPORTS:
- fetchWorkdayOversightMainParallel
- fetchWorkdayTeamEmployeeIds
- fetchWorkdayTeamEmployeeIdsFallback
- fetchWorkdayTimeTrackingForEmployee

INTERNAL IMPORTS:
- ./attendanceRosterTimeApi
- ./hrEmployeesListApi

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/index.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 26
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: index

EXPORTS:
- useLeavePoliciesQuery
- usePayrollEmployeesListQuery
- useEmployeeSalaryDetailQuery
- useMyDocumentsQuery
- useHrStoresQuery
- useEmployeePayslipsQuery
- useAttendanceHistoryQuery
- useManagerTeamEmployeeIdsQuery
- usePayrollEmployeesPageQuery
- usePayrollApprovalsQuery
- useIncentiveMyClaimsQuery
- useTrainingProgressPageQuery
- useBenefitsListQuery
- useAttendanceLeaveListQuery
- useLeaveHolidayCalendarQuery
- useHrLeaveDashboardQuery
- useHrEmployeesListQuery
- usePayrollMonthSummaryQuery
- usePayrollCycleQuery
- useHrRecruitmentDashboardQuery
- useHrLeavesListQuery
- usePayrollSalaryDeductionsListQuery
- useHrStoresWithParamsQuery
- usePayrollReviewBundleQuery
- usePayrollProcessRealtimeBundleQuery

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/useAttendanceHistoryQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 14
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useAttendanceHistoryQuery

EXPORTS:
- useAttendanceHistoryQuery

STATE:
- Custom hooks called: useAttendanceHistoryQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/useAttendanceLeaveListQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 14
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useAttendanceLeaveListQuery

EXPORTS:
- useAttendanceLeaveListQuery

STATE:
- Custom hooks called: useAttendanceLeaveListQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/useBenefitsListQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 13
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useBenefitsListQuery

EXPORTS:
- useBenefitsListQuery

STATE:
- Custom hooks called: useBenefitsListQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/useEmployeePayslipsQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 14
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useEmployeePayslipsQuery

EXPORTS:
- useEmployeePayslipsQuery

STATE:
- Custom hooks called: useEmployeePayslipsQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/useEmployeeSalaryDetailQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 14
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useEmployeeSalaryDetailQuery

EXPORTS:
- useEmployeeSalaryDetailQuery

STATE:
- Custom hooks called: useEmployeeSalaryDetailQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/useHrEmployeesListQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 14
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useHrEmployeesListQuery

EXPORTS:
- useHrEmployeesListQuery

STATE:
- Custom hooks called: useHrEmployeesListQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/useHrLeaveDashboardQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 13
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useHrLeaveDashboardQuery

EXPORTS:
- useHrLeaveDashboardQuery

STATE:
- Custom hooks called: useHrLeaveDashboardQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/useHrLeavesListQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 14
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useHrLeavesListQuery

EXPORTS:
- useHrLeavesListQuery

STATE:
- Custom hooks called: useHrLeavesListQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/useHrRecruitmentDashboardQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 13
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useHrRecruitmentDashboardQuery

EXPORTS:
- useHrRecruitmentDashboardQuery

STATE:
- Custom hooks called: useHrRecruitmentDashboardQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/useHrStoresQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 13
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useHrStoresQuery

EXPORTS:
- useHrStoresQuery

STATE:
- Custom hooks called: useHrStoresQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/useHrStoresWithParamsQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 13
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useHrStoresWithParamsQuery

EXPORTS:
- useHrStoresWithParamsQuery

STATE:
- Custom hooks called: useHrStoresWithParamsQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/useIncentiveMyClaimsQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 13
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useIncentiveMyClaimsQuery

EXPORTS:
- useIncentiveMyClaimsQuery

STATE:
- Custom hooks called: useIncentiveMyClaimsQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/useLeaveHolidayCalendarQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 13
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useLeaveHolidayCalendarQuery

EXPORTS:
- useLeaveHolidayCalendarQuery

STATE:
- Custom hooks called: useLeaveHolidayCalendarQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/useLeavePoliciesQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 13
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useLeavePoliciesQuery

EXPORTS:
- useLeavePoliciesQuery

STATE:
- Custom hooks called: useLeavePoliciesQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/useManagerTeamEmployeeIdsQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 22
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useManagerTeamEmployeeIdsQuery

EXPORTS:
- useManagerTeamEmployeeIdsQuery

STATE:
- Custom hooks called: useManagerTeamEmployeeIdsQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/useMyDocumentsQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 13
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useMyDocumentsQuery

EXPORTS:
- useMyDocumentsQuery

STATE:
- Custom hooks called: useMyDocumentsQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/usePayrollApprovalsQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 13
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: usePayrollApprovalsQuery

EXPORTS:
- usePayrollApprovalsQuery

STATE:
- Custom hooks called: usePayrollApprovalsQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/usePayrollCycleQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 14
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: usePayrollCycleQuery

EXPORTS:
- usePayrollCycleQuery

STATE:
- Custom hooks called: usePayrollCycleQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/usePayrollEmployeesListQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 15
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: usePayrollEmployeesListQuery

EXPORTS:
- usePayrollEmployeesListQuery

STATE:
- Custom hooks called: usePayrollEmployeesListQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/usePayrollEmployeesPageQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 13
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: usePayrollEmployeesPageQuery

EXPORTS:
- usePayrollEmployeesPageQuery

STATE:
- Custom hooks called: usePayrollEmployeesPageQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/usePayrollMonthSummaryQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 14
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: usePayrollMonthSummaryQuery

EXPORTS:
- usePayrollMonthSummaryQuery

STATE:
- Custom hooks called: usePayrollMonthSummaryQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/usePayrollProcessRealtimeBundleQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 13
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: usePayrollProcessRealtimeBundleQuery

EXPORTS:
- usePayrollProcessRealtimeBundleQuery

STATE:
- Custom hooks called: usePayrollProcessRealtimeBundleQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/usePayrollReviewBundleQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 13
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: usePayrollReviewBundleQuery

EXPORTS:
- usePayrollReviewBundleQuery

STATE:
- Custom hooks called: usePayrollReviewBundleQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/usePayrollSalaryDeductionsListQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 13
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: usePayrollSalaryDeductionsListQuery

EXPORTS:
- usePayrollSalaryDeductionsListQuery

STATE:
- Custom hooks called: usePayrollSalaryDeductionsListQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/core/hooks/useTrainingProgressPageQuery.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 13
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useTrainingProgressPageQuery

EXPORTS:
- useTrainingProgressPageQuery

STATE:
- Custom hooks called: useTrainingProgressPageQuery

INTERNAL IMPORTS:
- @/core/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/features/dashboard/HrmsDashboardPage.tsx
MFE: hrms-mfe
TYPE: Util
LINES: 1007
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Util module: HrmsDashboardPage

EXPORTS:
- HrmsDashboardPage

STATE:
- useState isLoading: inferred = false
- useState tokenAvailable: inferred = false
- useState stats: inferred = {
    totalEmployees: 0,
    activeEmployees: 0,
    newHire
- useState error: string | null = null
- useState hrModules: inferred = [
    {
      id: 'employees',
      title: 'Employee Manage
- React hooks: useState, useRef, useEffect
- Custom hooks called: useAuth, useAuthStore

UI SECTIONS:
▸ Section headings: HRMS Dashboard
▸ Cards: 9

INTERNAL IMPORTS:
- @/components/AppLayout
- @/components/Navigation
- @/components/ui/card
- @etelios/shared
- @etelios/shared/lib/auth/tokenManager
- @/lib/dept-utils
- @/core/api
- @/modules/hrms/services/accessTokenValidation
- @/features/dashboard/components/HrManagementModulesGrid

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ console.log: 30 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/features/tasks/hooks/useTasksList.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 134
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useTasksList

EXPORTS:
- UseTasksListFilters
- useTasksList

PROPS / TYPES:
type UseTasksListFilters = {

STATE:
- React hooks: useMemo
- Custom hooks called: useTasksList

INTERNAL IMPORTS:
- @etelios/shared/components/jts
- @/lib/jts-query-keys
- @/lib/auth-helpers
- ../api/tasksApi
- ../types/tasks.types

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/hooks/useDepartmentsList.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 69
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Single source of truth for fetching departments list. Uses TanStack Query + `core/api` (same URL/params and 403 handling as before).

EXPORTS:
- UseDepartmentsListResult
- useDepartmentsList

PROPS / TYPES:
interface UseDepartmentsListResult {
  departments: any[]
  loading: boolean
  error: AxiosError | null
  accessError: string | null
  refetch: () => Promise<void>
}
type DeptQueryResult = | { kind: 'ok'

STATE:
- React hooks: useCallback
- Custom hooks called: useDepartmentsList

INTERNAL IMPORTS:
- @/core/api
- @/core/api/queryKeys

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/hooks/useEmployeesList.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 46
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Fetches employees list for dropdowns (e.g. payroll/salaries/add, benefits/enroll). Uses TanStack Query + `core/api` (same URL/params as before).

EXPORTS:
- UseEmployeesListResult
- useEmployeesList
- EmployeeOption

PROPS / TYPES:
interface UseEmployeesListResult {
  employees: EmployeeOption[]
  loading: boolean
  error: Error | null
  refetch: () => Promise<void>
}

STATE:
- React hooks: useCallback
- Custom hooks called: useEmployeesList

INTERNAL IMPORTS:
- @/core/api
- @/core/api/queryKeys
- @/modules/hrms/services/employeeOptionsMapper

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/hooks/useHrFilterOptions.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 63
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Fetches HR filter options (departments, stores, managers) in parallel. Uses TanStack Query + `core/api` fetchers (same URLs/params as before).

EXPORTS:
- HrFilterOptions
- useHrFilterOptions

PROPS / TYPES:
interface HrFilterOptions {
  departments: string[]
  stores: string[]
  managers: string[]
  isLoading: boolean
  error: Error | null
  refetch: () => void
}

STATE:
- React hooks: useCallback
- Custom hooks called: useHrFilterOptions

INTERNAL IMPORTS:
- @/core/api
- @/modules/hrms/services/hrFilterOptionsMapper

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/hooks/useSlaTimeRemaining.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 24
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Earliest of: policy window (anchor + slaMinutes), SLA `dueAt`, task `dueAt` — re-evaluated every 30s.

EXPORTS:
- useSlaDeadline

STATE:
- useState tick: inferred = 0
- React hooks: useState, useEffect, useMemo
- Custom hooks called: useSlaDeadline

INTERNAL IMPORTS:
- @/lib/types/task.types
- @/lib/jts-formatters

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/hooks/useStoresList.ts
MFE: hrms-mfe
TYPE: Hook
LINES: 41
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Single source of truth for fetching stores list. Uses TanStack Query + `core/api` (same URL/params as before).

EXPORTS:
- UseStoresListResult
- useStoresList

PROPS / TYPES:
interface UseStoresListResult {
  stores: any[]
  loading: boolean
  error: Error | null
  refetch: () => Promise<void>
}

STATE:
- React hooks: useCallback
- Custom hooks called: useStoresList

INTERNAL IMPORTS:
- @/core/api
- @/core/api/queryKeys

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/lib/api/__tests__/jts-error.test.ts
MFE: hrms-mfe
TYPE: API
LINES: 28
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: jts-error.test

INTERNAL IMPORTS:
- ../jts-error

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/lib/api/jts-client.ts
MFE: hrms-mfe
TYPE: API
LINES: 1505
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
JTS API client — production default: same-origin HRMS proxy (/api/jts/*) to avoid CORS and hide JTS topology.

EXPORTS:
- JtsBulkTaskAction
- JtsBulkTasksResult
- mapReviewDecisionToApiBody
- SLAAlertsQuery
- getEscalationsConsole
- jtsClient
- submitTaskReview
- listPendingApprovals
- approveApproval
- rejectApproval
- listPerformanceReviews
- getTaskSummaryMe
- getTaskSummaryForEmployee
- getActiveTimers

PROPS / TYPES:
type JtsBulkTaskAction = | 'complete'
type JtsBulkTasksResult = {
type SLAAlertsQuery = {

STATE:
- Custom hooks called: useHrmsJtsProxy

INTERNAL IMPORTS:
- ../types/task.types
- @etelios/shared/lib/jts
- @etelios/shared/lib/auth/tokenManager
- @etelios/shared/lib/auth/hrmsAppBasePath
- @etelios/shared/lib/auth/refreshManager
- @etelios/shared/lib/tenant-resolver
- ./jts-response
- ./jts-error

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/lib/api/jts-error.ts
MFE: hrms-mfe
TYPE: API
LINES: 130
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Normalizes JTS / HRMS proxy error bodies until backend fully adopts `{ success, code, message, details? }` everywhere.

EXPORTS:
- ParsedJtsApiError
- parseJtsApiErrorBody
- formatJtsApiErrorMessage

PROPS / TYPES:
type ParsedJtsApiError = {

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/lib/api/jts-response.ts
MFE: hrms-mfe
TYPE: API
LINES: 155
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Normalize JTS API responses — backend often returns `{ success?, data, message?, pagination? }` or raw entities.

EXPORTS:
- unwrapJtsData
- normalizeTaskList
- normalizeTask
- normalizeSLA
- normalizeTimer
- normalizeApproval
- normalizeApprovalList
- normalizeQuality
- normalizeTimelineArray
- normalizeSubtasks
- normalizeExtensionRequest
- normalizeBulkResult
- normalizeCommentList
- normalizeComment
- normalizeAttachmentList
- normalizeTaskAttachment
- normalizeReviewList
- normalizeTaskQuality
- normalizeTimerSessions

INTERNAL IMPORTS:
- ../types/task.types
- @etelios/shared/lib/jts

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/lib/api-auth.ts
MFE: hrms-mfe
TYPE: Util
LINES: 56
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Authentication utilities for API calls Handles token storage and retrieval

EXPORTS:
- getAuthToken
- setAuthToken
- clearAuthToken
- getAuthHeaders

INTERNAL IMPORTS:
- @etelios/shared/lib/auth/tokenManager
- @etelios/shared/lib/browser-api-headers

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/lib/api-client-standardized.ts
MFE: hrms-mfe
TYPE: Util
LINES: 282
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Standardized API Client Use this for ALL API calls across the application Features: - Centralized token retrieval (checks all possible keys) - URL normalization (prevents double prefixes) - Automatic retry on transient failures - Proper error handling and status code mapping - Timeout configuration

EXPORTS:
- ApiResponse
- apiRequest
- api

PROPS / TYPES:
interface ApiRequestOptions {
  requireAuth?: boolean
  timeout?: number
  retries?: number
}

INTERNAL IMPORTS:
- ./api-config-helper
- ./api-auth

FEATURE STATUS:
□ Fake API delay via setTimeout present
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/lib/api-config-helper.ts
MFE: hrms-mfe
TYPE: Util
LINES: 77
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration Helper NO HARDCODED URLs - Only uses environment variables Throws error if environment variable is not set

EXPORTS:
- getApiBaseUrl
- getBackendApiUrl
- getHrApiUrl
- getAttendanceApiUrl
- getAuthApiUrl

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/lib/api-config.ts
MFE: hrms-mfe
TYPE: Util
LINES: 147
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration with Environment Variables Set these in your .env.local file or environment

EXPORTS:
- API_BASE_URL
- HRMS_API_URL
- API_TIMEOUT
- API_TIMEOUT_GET
- API_TIMEOUT_POST
- API_TIMEOUT_HEALTH
- USE_MOCK_API
- PAYROLL_API_URL
- HR_SERVICE_URL
- ATTENDANCE_SERVICE_URL
- FINANCIAL_SERVICE_URL
- HRMS_ENDPOINTS
- getApiUrl

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/lib/api-route-helpers.ts
MFE: hrms-mfe
TYPE: Util
LINES: 325
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Shared helpers for Next.js API routes Use these functions in all API route handlers

EXPORTS:
- getAuthHeader
- resolveAuthorizationForUpstream
- getTenantIdFromRequest
- validateTenantHeader
- createFetchOptions
- handleApiError

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ console.log: 2 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/lib/api-utils-optimized.ts
MFE: hrms-mfe
TYPE: Util
LINES: 196
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Optimized API utility functions with retry logic and better timeout handling

EXPORTS:
- ApiResponse
- optimizedFetch
- safeFetch

PROPS / TYPES:
interface RetryOptions {
  maxRetries?: number
  retryDelay?: number
  retryableStatuses?: number[]
}

INTERNAL IMPORTS:
- ./api-config
- ./api-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/lib/api-utils.ts
MFE: hrms-mfe
TYPE: Util
LINES: 595
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Safe API utility functions to handle JSON parsing errors Updated to use environment variables for API URLs

EXPORTS:
- ApiResponse
- safeJsonParse
- safeFetch
- fetchHRMSApi
- isJsonResponse
- getErrorMessage
- shouldUseMock
- getBackendUrl

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/hr/employees
└─ STATUS: REAL

INTERNAL IMPORTS:
- ./api-config
- @etelios/shared/lib/auth/hrmsAppBasePath

FEATURE STATUS:
□ console.log: 4 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/lib/config/training-api-config.ts
MFE: hrms-mfe
TYPE: Util
LINES: 150
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Training API Configuration with Mock Data Fallback यह file training API URLs को manage करती है बस .env file में NEXT_PUBLIC_TRAINING_API_URL update करो और सब जगह automatically apply हो जाएगा Usage: - Environment variable set होने पर real API use होगी - Environment variable नहीं होने पर automatically mock data use होगा

EXPORTS:
- TRAINING_API_CONFIG
- checkTrainingApiHealth
- trainingApiRequest

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: ${TRAINING_API_CONFIG.TRAINING_API_BASE_URL}/health
└─ STATUS: REAL

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/lib/jts-formatters.ts
MFE: hrms-mfe
TYPE: Util
LINES: 71
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Timezone-safe display helpers for JTS (checklist §0).

EXPORTS:
- formatDueAt
- formatIsoShort
- EarliestSlaTimeSource
- getEarliestSlaDeadline

PROPS / TYPES:
type EarliestSlaTimeSource = 'none' | 'sla_due_at' | 'task_due_at' | 'policy_window'

INTERNAL IMPORTS:
- @/lib/types/task.types

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/lib/services/financial-api.ts
MFE: hrms-mfe
TYPE: Service
LINES: 136
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Financial gateway APIs — routed via same-origin `/api/financial/*` (Next BFF → backend). Month-end payroll posting should go through `payroll-workflow-api` (cycle post + reconcile) first; use expenses / by-source here for verification and non-payroll flows.

EXPORTS:
- postPayrollPosting
- postSalaryReflectionExpense
- getFinancialExpenses
- getFinancialExpenseById
- createFinancialExpense
- patchFinancialExpense
- putFinancialExpense
- deleteFinancialExpense
- getFinancialExpensesBySource
- approveFinancialExpense
- rejectFinancialExpense

INTERNAL IMPORTS:
- ../api-utils
- ../api-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/lib/services/onboarding-api.ts
MFE: hrms-mfe
TYPE: Service
LINES: 931
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Employee Onboarding API Service Uses environment variables for API configuration

EXPORTS:
- BasicInfo
- WorkDetails
- StatutoryInfo
- DocumentUpload
- SystemAccess
- OnboardingData
- registerEmployee
- createEmployee
- resolveEmployeeBackendId
- updateStatutoryInfo
- uploadDocument
- assignRole
- updateEmployeeStatus
- saveDraft
- getDraft
- postHrOnboardingWorkDetails

PROPS / TYPES:
interface BasicInfo {
  employee_id?: string
  code?: string
  name: string
  father_name?: string
  date_of_birth: string
  email: string
  phone: string
  aadhar_number?: string
  current_address: {
  address_line_1: string
  address_line_2?: string
  city: string
  state: string
  pincode: string
  country?: string
  }
}
interface WorkDetails {
  designation: string  // Frontend uses 'designation', will be transformed to 'jobTitle' for backend
  department: string
  role_family: string
  grade_band?: string
  joining_date: string
  confirmation_date?: string
  store_id: string
  work_location_city: string
  work_location_state: string
  work_location_pincode: string
  reporting_manager_id?: string
  reporting_manager_name?: string // For manual typing
  employee_status: 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE' | 'TERMINATED'
  category?: string
  base_salary?: number
  target_sales?: number
  pf_applicable?: boolean
  esic_applicable?: boolean
  pt_applicable?: boolean
  tds_applicable?: boolean
  pan_number?: string
  tax_state?: string
  leave_entitlements?: {
  casual_leave: number
  sick_leave: number
}
interface StatutoryInfo {
  uan?: string
  esi_number?: string  // Frontend uses 'esi_number', will be transformed to 'esiNo' for backend
  aadhar_masked?: string
  pan_number?: string  // Frontend uses 'pan_number', will be transformed to 'panNumber' for backend
  bank_account: {  // Frontend uses 'bank_account', will be transformed to 'bankAccount' for backend
  account_number: string
  ifsc_code: string
  bank_name: string
  branch_name?: string
  account_type: 'Savings' | 'Current' | 'Salary'
  }
  previous_employment?: {
  has_previous_employment: boolean
  employer_name?: string
  from_date?: string
  to_date?: string
  form_16_available?: boolean
  }
  declaration?: {
  information_true: boolean
  terms_accepted: boolean
  }
}
interface DocumentUpload {
  document_type: string
  file: File
  category: 'IDENTITY' | 'EDUCATION' | 'EXPERIENCE' | 'STATUTORY' | 'OTHER'
  compliance_required: boolean
}
interface SystemAccess {
  create_system_account: boolean
  role_name: string
  default_password: string
  password_options: {
  force_change_on_first_login: boolean
  send_via_email: boolean
  send_via_sms: boolean
  }
  notifications: {
  email_welcome: boolean
  email_credentials: boolean
  email_completion: boolean
  email_training: boolean
  email_policies: boolean
  sms_welcome: boolean
  sms_credentials: boolean
  sms_reminder: boolean
  notify_manager: boolean
  notify_hr: boolean
  }
}
interface OnboardingData {
  basic_info: BasicInfo
  work_details: WorkDetails
  statutory_info: StatutoryInfo
  documents: DocumentUpload[]
  system_access: SystemAccess
}

INTERNAL IMPORTS:
- ../api-utils
- ../api-auth
- ../api-config
- @etelios/shared/utils
- @etelios/shared
- @etelios/shared/lib/auth/tokenManager

FEATURE STATUS:
□ console.log: 16 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/lib/services/payroll-api.ts
MFE: hrms-mfe
TYPE: Service
LINES: 864
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Payroll API Service All payroll-related API calls with environment variable configuration

EXPORTS:
- EmployeeSalary
- SalaryCalculationRequest
- SalaryCalculationResponse
- UpdateSalaryRequest
- EmployeeMaster
- AttendanceRecord
- ProcessPayrollRequest
- PayrollRecord
- MonthlyPayrollRequest
- MonthlyPayrollResponse
- PayrollSummary
- PerformanceAnalytics
- getEmployeeSalary
- calculateSalary
- updateEmployeeSalary
- getSalaryHistory
- createEmployeeMaster
- getEmployeeMaster
- submitAttendanceRecord
- approveAttendance
- getAttendanceForMonth
- processIndividualPayroll
- processMonthlyPayroll
- getEmployeePayroll
- getPayrollSummary
- lockMonthlyPayroll
- submitPayrollForApproval
- approvePayroll
- generatePayslips
- getPayslip
- sendPayslip
- downloadPayslip
- getPerformanceAnalytics
- getSalaryRegisterReport
- getDeductionsRegisterReport
- getComplianceReport
- createJournalEntry
- getPayrollStats
- getRecentActivity
- getPendingTasks

PROPS / TYPES:
interface EmployeeSalary {
  employee_id: string
  gross_monthly: number
  basic_salary: number
  hra: number
  special_allowance: number
  total_earnings: number
  epf_employee: number
  esic_employee: number
  professional_tax: number
  tds: number
  total_deductions: number
  net_take_home: number
  epf_employer: number
  esic_employer: number
  gratuity: number
  monthly_ctc: number
  annual_ctc: number
  effective_date: string
  is_active: boolean
}
interface SalaryCalculationRequest {
  employee_id: string
  gross_monthly: number
  variable_incentive?: number
  professional_tax?: number
  tds?: number
}
interface SalaryCalculationResponse {
  basic_salary: number
  hra: number
  special_allowance: number
  total_earnings: number
  epf_employee: number
  esic_employee: number
  total_deductions: number
  net_take_home: number
  monthly_ctc: number
  annual_ctc: number
}
interface UpdateSalaryRequest {
  gross_monthly?: number
  effective_date?: string
  reason?: string
}
interface EmployeeMaster {
  employee_code: string
  name: string
  designation: string
  store_id: string
  joining_date: string
  category: string
  base_salary: number
  target_sales?: number
  pf_applicable: boolean
  esic_applicable: boolean
  pt_applicable: boolean
  tds_applicable: boolean
  state: string
  pan_number?: string
  leave_entitlements: {
  casual_leave: number
  sick_leave: number
  privilege_leave: number
  }
}
interface AttendanceRecord {
  employee_code: string
  date: string
  clock_in?: string
  clock_out?: string
  break_duration?: number
  overtime_hours?: number
  status: 'Present' | 'Absent' | 'Leave' | 'Holiday'
  remarks?: string
}
interface ProcessPayrollRequest {
  employee_code: string
  month: number
  year: number
  attendance_days: number
  overtime_hours?: number
  bonus?: number
  deductions?: any[]
  adjustments?: any[]
}
interface PayrollRecord {
  employee_code: string
  month: number
  year: number
  base_salary: number
  adjusted_gross: number
  basic_salary: number
  hra: number
  special_allowance: number
  sales_percentage?: number
  performance_status?: string
  sales_deduction?: number
  sales_incentive?: number
  epf_employee: number
  esic_employee: number
  professional_tax: number
  tds: number
  total_employee_deductions: number
  net_take_home: number
  epf_employer: number
  esic_employer: number
  gratuity: number
  total_employer_contributions: number
  monthly_ctc: number
  annual_ctc: number
  status: 'DRAFT' | 'SUBMITTED' | 'APPROVED' | 'LOCKED'
}
interface MonthlyPayrollRequest {
  month: number
  year: number
  include_inactive?: boolean
}
interface MonthlyPayrollResponse {
  month: number
  year: number
  total_employees: number
  processed: number
  failed: number
  status: string
  total_gross: number
  total_net_pay: number
  total_employer_cost: number
  total_ctc: number
}
interface PayrollSummary {
  month: number
  year: number
  total_employees: number
  total_gross: number
  total_net_pay: number
  total_employee_deductions: number
  total_employer_contributions: number
  total_ctc: number
  breakdown: {
  department?: Record<string, any>
  category?: Record<string, any>
  store?: Record<string, any>
  }
}
interface PerformanceAnalytics {
  month: number
  year: number
  performance_distribution: {
  EXCELLENT: number
  GOOD: number
  AVERAGE: number
  BELOW_AVERAGE: number
  POOR: number
  }
  avg_achievement: number
  total_incentive: number
  total_deductions: number
  cost_analysis: {
  gross_salary: number
  employer_contributions: number
  total_ctc: number
  }
}

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: ${PAYROLL_API_URL}/salary/employee/${employeeId}/history
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${PAYROLL_API_URL}/attendance/${attendanceId}/approve
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${PAYROLL_API_URL}/lock/${month}/${year}
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${PAYROLL_API_URL}/generate-payslips
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${PAYROLL_API_URL}/payslip/${payslipId}
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${PAYROLL_API_URL}/send-payslip/${payslipId}
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${PAYROLL_API_URL}/payslip/${payslipId}/download
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${PAYROLL_API_URL}/reports/salary-register
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${PAYROLL_API_URL}/reports/deductions
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${PAYROLL_API_URL}/reports/compliance
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared
- ../api-config
- ./payroll-workflow-api
- ../api-utils
- ../api-auth
- @etelios/shared/lib/auth/tokenManager

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/lib/services/payroll-workflow-api.ts
MFE: hrms-mfe
TYPE: Service
LINES: 239
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Payroll cycle workflow — same-origin `/api/payroll-workflow/*` (Next BFF → gateway). Backend is source of truth: use getPayrollCycle + allowedActions; send version on mutations.

EXPORTS:
- getPayrollCycle
- unlockPayrollCycle
- getPayrollCycleAuditTrail
- freezePayrollCycle
- postPayrollCycleToFinance
- getPayrollCycleReconcile
- submitPayrollCycleToHr
- startFinanceReview
- postFinanceDecision
- getEmployeeMasterGate
- getAttendanceLeaveGate
- getPayrollValidationGate
- gatesAllOk
- actionAllowed
- AllowedActionsMode
- allowedActionsMode
- canPerformAction
- buildPayrollCycleRef

PROPS / TYPES:
type AllowedActionsMode = 'unknown' | 'empty' | 'list'

INTERNAL IMPORTS:
- ../api-utils
- ../api-auth
- ../payroll-cycle-ref
- ../types/payroll-workflow

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/lib/types/performance.types.ts
MFE: hrms-mfe
TYPE: Util
LINES: 161
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Performance Types - JTS v3

EXPORTS:
- PerformancePeriod
- PerformanceGrade
- PerformanceTier
- PerformanceMetrics
- PerformanceScoreBreakdown
- PerformanceTrend
- PerformanceAlert
- TeamPerformanceMetrics
- PerformanceComparison
- PerformanceFilters
- PerformanceReportRequest

PROPS / TYPES:
interface PerformanceMetrics {
  id: string
  employeeId: string
  employee?: {
  id: string
  name: string
  employeeId: string
  }
  period: PerformancePeriod
  periodStart: Date | string
  periodEnd: Date | string
  totalTasksAssigned: number
  totalTasksCompleted: number
  completionRate: number // percentage
  tasksWithinSLA: number
  tasksBreachedSLA: number
  tasksExtraDelay: number
  slaComplianceRate: number // percentage
  avgCompletionTimeMinutes: number
  totalHoursLogged: number
  selfTaskApprovalRate?: number // percentage
  timerUsageRate?: number // percentage
  avgAcceptanceSpeedMinutes?: number
  completionScore: number // out of 25
  slaScore: number // out of 30
  qualityScore: number // out of 25
}
interface PerformanceScoreBreakdown {
  category: string
  score: number
  maxScore: number
  percentage: number
  weight: number
}
interface PerformanceTrend {
  period: string
  totalScore: number
  grade: PerformanceGrade
  completionRate: number
  slaComplianceRate: number
  tasksCompleted: number
}
interface PerformanceAlert {
  id: string
  employeeId: string
  alertType:
  | 'UNDERPERFORMANCE'
  | 'CONSISTENT_DELAYS'
  | 'LOW_SLA'
  | 'HIGH_PERFORMER'
  | 'IMPROVEMENT'
  severity: 'INFO' | 'WARNING' | 'CRITICAL'
  description: string
  metricName: string
  metricValue: number
  thresholdValue: number
  createdAt: Date | string
  resolvedAt?: Date | string
}
interface TeamPerformanceMetrics {
  teamId: string
  teamName: string
  period: PerformancePeriod
  periodStart: Date | string
  periodEnd: Date | string
  totalMembers: number
  avgPerformanceScore: number
  avgSLACompliance: number
  totalTasksCompleted: number
  totalTasksAssigned: number
  gradeDistribution: {
  [key in PerformanceGrade]?: number
  }
  topPerformers: PerformanceMetrics[]
  needsAttention: PerformanceMetrics[]
  trends?: PerformanceTrend[]
}
interface PerformanceComparison {
  employeeId: string
  currentPeriod: PerformanceMetrics
  previousPeriod?: PerformanceMetrics
  change: {
  totalScore: number
  completionRate: number
  slaCompliance: number
  grade: string
  }
  insights: string[]
}
interface PerformanceFilters {
  employeeId?: string
  period?: PerformancePeriod
  startDate?: string
  endDate?: string
  minScore?: number
  maxScore?: number
  grade?: PerformanceGrade
  teamId?: string
}
interface PerformanceReportRequest {
  employeeIds?: string[]
  teamId?: string
  orgNodeId?: string
  period: PerformancePeriod
  startDate: string
  endDate: string
  includeCharts?: boolean
  format?: 'pdf' | 'excel' | 'json'
}
type PerformancePeriod = 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'annual'
type PerformanceGrade = 'A+' | 'A' | 'B+' | 'B' | 'C+' | 'C' | 'D' | 'F'
type PerformanceTier = 'EXCELLENT' | 'GOOD' | 'AVERAGE' | 'BELOW_AVERAGE' | 'POOR'

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/modules/hrms/services/accessTokenValidation.ts
MFE: hrms-mfe
TYPE: Service
LINES: 11
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Shared validation for HRMS bearer-style tokens (access or refresh) when the product rule is: length > 20 and not mock. Matches previous dashboard inline checks.

EXPORTS:
- isValidHrmsAccessToken

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/modules/hrms/services/employeeOptionsMapper.ts
MFE: hrms-mfe
TYPE: Service
LINES: 16
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Same mapping as legacy `useEmployeesList` (code / employeeCode, name / employeeName).

EXPORTS:
- EmployeeOption
- mapRawEmployeesToOptions

PROPS / TYPES:
type EmployeeOption = {

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/hrms-mfe/src/modules/hrms/services/hrFilterOptionsMapper.ts
MFE: hrms-mfe
TYPE: Service
LINES: 96
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Builds HR filter dropdown labels from three parallel API payloads. Mirrors legacy `useHrFilterOptions` behavior (403 → no thrown error object; other failures → error).

EXPORTS:
- HrFilterOptionsMapped
- buildHrFilterOptionsFromSettled

PROPS / TYPES:
type HrFilterOptionsMapped = {

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE


--- HRMS-MFE DEEP AUDIT COMPLETE: 179 files ---


# PHASE: packages/financial-mfe


## Tier 1 entries (api≥3 OR mock≥2 OR stores/contexts/services/forms/hooks/main-page)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/api/budgets/route.ts
MFE: financial-mfe
TYPE: API
LINES: 556
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/budgets - Get all budgets

EXPORTS:
- GET
- POST
- PUT

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ console.log: 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/api/forecasting/route.ts
MFE: financial-mfe
TYPE: API
LINES: 333
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
GET /api/forecasting - Get financial forecasts

EXPORTS:
- GET
- POST
- PUT

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ console.log: 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/dashboard/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 210
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: FinancialDashboard

PROPS / TYPES:
interface FinancialSummary {
  revenue: number
  expenses: number
  profit: number
  cashFlow: number
  growthRate: number
  profitMargin: number
  cashFlowStatus: 'positive' | 'negative' | 'neutral'
}
interface Transaction {
  id: string
  date: string
  description: string
  type: 'income' | 'expense'
  category: string
  amount: number
  account: string
  status: 'completed' | 'pending' | 'cancelled'
}

STATE:
- useState summary: FinancialSummary = {
    revenue: 0,
    expenses: 0,
    profit: 0,
    cashFl
- useState recentTransactions: Transaction[] = []
- useState isLoading: inferred = true
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Financial Dashboard

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/back-button

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockSummary, mockTransactions
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/expenses/approvals/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 353
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ExpenseApprovalWorkflow

PROPS / TYPES:
interface ApprovalLevel {
  id: number;
  name: string;
  approver: string;
  status: 'completed' | 'current' | 'waiting' | 'not_required';
  approvedAt?: string;
  comments?: string;
  dueDate?: string;
  notificationSent?: string;
}
interface ExpenseDetails {
  id: string;
  expenseNumber: string;
  employee: string;
  department: string;
  amount: string;
  category: string;
  description: string;
  submittedAt: string;
  currentStatus: string;
  currentLevel: number;
}

STATE:
- useState approvalComment: inferred = ''
- useState showCommentModal: inferred = false
- React hooks: useState

UI SECTIONS:
▸ Cards: 4
▸ Buttons: 6

USER INTERACTIONS:
- handleAddComment
- handleApprove
- handleReject
- handleRequestInfo
- handleSubmitComment

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/textarea
- @/components/ui/back-button

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 4 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/expenses/payments/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 487
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: PaymentTracking

PROPS / TYPES:
interface Payment {
  id: string;
  paymentId: string;
  amount: string;
  status: 'paid' | 'pending' | 'failed';
  date: string;
  method: string;
  vendor: string;
  description: string;
  reference?: string;
}
interface PaymentStats {
  totalPayments: number;
  paidPayments: number;
  pendingPayments: number;
  failedPayments: number;
}
interface PaymentMethodBreakdown {
  method: string;
  amount: string;
  percentage: number;
  icon: React.ReactNode;
  color: string;
}

STATE:
- useState filters: inferred = {
    status: 'All',
    method: 'All',
    dateFrom: '',
  
- React hooks: useState

UI SECTIONS:
▸ Tables: 1
▸ Cards: 7
▸ Buttons: 5
▸ Inputs: 1
▸ Selects: 2

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/input
- @/components/ui/back-button

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/expenses/reports/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 449
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ExpenseReports

PROPS / TYPES:
interface ExpenseReport {
  id: string;
  name: string;
  type: string;
  period: string;
  amount: string;
  status: 'ready' | 'generating' | 'error';
  generatedAt: string;
  description: string;
}
interface ReportStats {
  totalReports: number;
  readyReports: number;
  generatingReports: number;
  totalAmount: string;
}
interface CategoryBreakdown {
  category: string;
  amount: number;
  percentage: number;
  icon: React.ReactNode;
  color: string;
}

STATE:
- useState selectedPeriod: inferred = '12months'
- useState selectedType: inferred = 'All'
- useState selectedStatus: inferred = 'All'
- React hooks: useState

UI SECTIONS:
▸ Cards: 7
▸ Buttons: 3
▸ Selects: 3

USER INTERACTIONS:
- handleGenerateReport

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/input
- @/components/ui/back-button

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 3 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/expenses/submit/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 438
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ExpenseSubmissionForm

PROPS / TYPES:
interface ExpenseCategory {
  id: string;
  name: string;
  code: string;
  icon: React.ReactNode;
  taxRate: number;
}
interface Vendor {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
}
interface PaymentMethod {
  id: string;
  name: string;
  icon: React.ReactNode;
}
interface Attachment {
  id: string;
  name: string;
  size: string;
  type: string;
}

STATE:
- useState formData: inferred = {
    expenseNumber: 'EXP-2024-001',
    employee: 'John Doe
- useState attachments: Attachment[] = []
- useState showVendorForm: inferred = false
- React hooks: useState

UI SECTIONS:
▸ Cards: 5
▸ Buttons: 3
▸ Inputs: 6
▸ Selects: 3

USER INTERACTIONS:
- handleSaveDraft
- handleSubmit
- handleFileUpload

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/input
- @/components/ui/label
- @/components/ui/checkbox
- @/components/ui/back-button

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/financial/accounts-receivable/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 1515
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Types matching backend API structure

EXPORTS:
- default: AccountsReceivable

PROPS / TYPES:
interface ReceivableInvoice {
  id: string
  invoiceNumber: string
  customerId: string
  customerName: string
  customerEmail?: string
  customerPhone?: string
  invoiceDate: string
  dueDate: string
  amount: number
  paidAmount: number
  outstandingAmount: number
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'partial' | 'cancelled'
  paymentStatus: 'pending' | 'partial' | 'paid'
  currency: string
  items: InvoiceItem[]
  notes?: string
  terms?: string
  taxAmount?: number
  discountAmount?: number
  totalAmount: number
  createdBy?: string
  createdAt: string
  updatedAt: string
  daysOverdue?: number
}
interface InvoiceItem {
  id: string
  description: string
  quantity: number
  unitPrice: number
  amount: number
  taxRate?: number
}
interface ReceivableStats {
  totalReceivable: number
  overdueAmount: number
  currentAmount: number
  collectionRate: number
  avgDaysOutstanding: number
  totalInvoices: number
  paidInvoices: number
  pendingInvoices: number
  overdueInvoices: number
}
interface PaymentRecord {
  id: string
  invoiceId: string
  amount: number
  paymentDate: string
  paymentMethod: string
  reference: string
  notes?: string
}

STATE:
- useState loading: inferred = true
- useState stats: ReceivableStats = {
    totalReceivable: 3500000,
    overdueAmount: 750000,
 
- useState invoices: ReceivableInvoice[] = []
- useState filteredInvoices: ReceivableInvoice[] = []
- useState searchQuery: inferred = ''
- useState statusFilter: string = 'all'
- useState dateFilter: string = 'all'
- useState selectedInvoice: ReceivableInvoice | null = null
- useState showInvoiceDialog: inferred = false
- useState showPaymentDialog: inferred = false
- useState showCreateDialog: inferred = false
- useState currentPage: inferred = 1
- useState paymentForm: inferred = {
    amount: '',
    paymentDate: new Date(
- useState invoiceForm: inferred = {
    customerId: '',
    customerName: '',
    invoiceDate:
- React hooks: useState, useEffect
- Custom hooks called: useRouter

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: ${API_BASE_URL}/accounts-receivable
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: ${API_BASE_URL}/accounts-receivable/stats
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${API_BASE_URL}/accounts-receivable
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${API_BASE_URL}/accounts-receivable/${invoiceId}/payments
└─ STATUS: REAL
┌─ METHOD: DELETE
│  ENDPOINT: ${API_BASE_URL}/accounts-receivable/${invoiceId}
└─ STATUS: REAL
┌─ METHOD: POST
│  ENDPOINT: ${API_BASE_URL}/accounts-receivable/${invoiceId}/send
└─ STATUS: REAL

UI SECTIONS:
▸ Tables: 2
▸ Modals/Dialogs: 3
▸ Cards: 11
▸ Buttons: 20
▸ Inputs: 12
▸ Selects: 4

USER INTERACTIONS:
- handleCreateInvoice

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/input
- @/components/ui/select
- @/components/ui/dialog
- @/components/ui/label
- @/components/ui/textarea

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockInvoices
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/financial/balance-sheet/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 1386
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: BalanceSheet

STATE:
- useState reportDate: inferred = '2024-03-31'
- useState company: inferred = 'ABC Manufacturing Ltd.'
- useState currency: inferred = 'INR'
- useState format: inferred = 'standard'
- useState includeNotes: inferred = true
- useState showAnalysis: inferred = false
- useState showExport: inferred = false
- useState showReport: inferred = false
- useState isGeneratingReport: inferred = false
- useState isExporting: inferred = false
- useState generatedReport: any = null
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Modals/Dialogs: 3
▸ Tabs: 2
▸ Cards: 12
▸ Buttons: 13
▸ Inputs: 2
▸ Selects: 3

USER INTERACTIONS:
- handleBack
- handleGenerateReport
- handleExportExcel
- handleExportPDFFile
- handleExportAnalysis
- handleExportReport

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/input
- @/components/ui/label
- @/components/ui/textarea
- @/components/ui/select
- @/components/ui/checkbox
- @/components/ui/tabs
- @/components/ui/dialog
- @/components/ui/dropdown-menu

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 5 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/financial/budget-creation/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 226
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: BudgetCreation

STATE:
- useState darkMode: inferred = false
- useState budgetData: inferred = {
    name: '',
    period: '',
    type: '',
    totalAmoun
- useState categories: inferred = [
    { id: 1, name: 'Office Supplies', amount: '100000', de
- useState newCategory: inferred = {
    name: '',
    amount: '',
    description: ''
  }
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: 📊 Budget Creation
▸ Cards: 2
▸ Buttons: 2
▸ Inputs: 2
▸ Selects: 2

USER INTERACTIONS:
- handleBack

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/ui/card
- @/components/ui/input
- @/components/ui/label
- @/components/ui/select
- @/components/ui/textarea
- @/components/ui/checkbox

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/financial/chart-of-accounts/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 3692
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Account Types and Icons

EXPORTS:
- default: ChartOfAccounts

STATE:
- useState activeTab: inferred = 'dashboard'
- useState showCreateForm: inferred = false
- useState showAccountDetails: inferred = false
- useState showGSTConfig: inferred = false
- useState showBulkOperations: inferred = false
- useState showHierarchyEditor: inferred = false
- useState showBulkEditDialog: inferred = false
- useState showMoveAccountsDialog: inferred = false
- useState showConfigureHierarchyDialog: inferred = false
- useState showEditAccountDialog: inferred = false
- useState showReportDialog: inferred = false
- useState showExportDialog: inferred = false
- useState selectedAccountsForMove: any[] = []
- useState moveFormData: inferred = {
    newParent: '',
    position: 'end',
    notes: ''
  }
- useState selectedAccount: any = null
- useState isEditing: inferred = false
- useState editFormData: inferred = {
    accountCode: '',
    accountName: '',
    accountType:
- useState reportData: any = null
- useState exportFormat: inferred = 'excel'
- useState isGeneratingReport: inferred = false
- useState isExporting: inferred = false
- useState gstRates: inferred = [
    { id: 1, rate: 0, cgst: 0, sgst: 0, igst: 0, utgst: 0,
- useState hsnCodes: inferred = [
    { id: 1, code: '9987', description: 'Business Support 
- useState newGSTRate: inferred = {
    rate: 0,
    cgst: 0,
    sgst: 0,
    igst: 0,
    ut
- useState newHSNCode: inferred = {
    code: '',
    description: '',
    gstRate: 18,
    st
- useState showAddGSTRate: inferred = false
- useState showAddHSNCode: inferred = false
- useState expandedNodes: inferred = new Set(['1000', '2000', '3000', '4000', '5000']
- useState selectedFile: File | null = null
- useState searchTerm: inferred = ''
- useState filterType: inferred = 'all'
- useState filterLevel: inferred = 'all'
- useState filterStatus: inferred = 'all'
- useState formData: inferred = {
    accountCode: '',
    accountName: '',
    accountType:
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Trial Balance | Balance Sheet | Profit & Loss | GST Configuration | Bulk Operations | Account Hierarchy | GST Rates Management | HSN Codes Management
▸ Modals/Dialogs: 13
▸ Tabs: 10
▸ Cards: 35
▸ Buttons: 67
▸ Inputs: 41
▸ Selects: 17

USER INTERACTIONS:
- handleBack
- handlePreviewChanges
- handleApplyBulkChanges
- handleSelectAccountsForMove
- handleMoveAccounts
- handleSaveDraft
- handleSubmit
- handleGenerateReport
- handleExportData
- handleEditAccount
- handleFileUpload
- downloadTemplate
- exportToExcel
- exportToCSV
- handleBulkUpdate

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/input
- @/components/ui/label
- @/components/ui/textarea
- @/components/ui/select
- @/components/ui/checkbox
- @/components/ui/tabs
- @/components/ui/dialog
- @/components/ui/dropdown-menu

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockReportData, mockAccounts
□ alert(): 44 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/financial/cost-center/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 187
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: CostCenterPage

STATE:
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Cards: 5
▸ Buttons: 2

USER INTERACTIONS:
- handleBack
- handleAddCostCenter

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/ui/card
- @/components/ui/badge

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/financial/expenses/approvals/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 148
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ExpenseApprovalsPage

STATE:
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Cards: 1
▸ Buttons: 4

USER INTERACTIONS:
- handleBack

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/ui/card
- @/components/ui/badge

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 3 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/financial/forecasting/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 977
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: FinancialForecasting

PROPS / TYPES:
interface Forecast {
  id: number
  name: string
  type: string
  period: string
  amount: string
  status: string
  accuracy: string
  createdDate: string
  description?: string
  amountValue?: number // For calculations
}
interface ChartData {
  month: string
  revenue: number
  expense: number
  net: number
}
interface ForecastTypeData {
  type: string
  amount: number
  percentage: number
}
interface FutureForecast {
  period: string
  revenue: number
  expense: number
  net: number
  growthRate: number
  prediction: string
}

STATE:
- useState showViewDialog: inferred = false
- useState viewingForecast: Forecast | null = null
- useState forecasts: Forecast[] = []
- useState isLoading: inferred = true
- useState isRefreshing: inferred = false
- useState useMockData: inferred = false
- useState chartData: ChartData[] = []
- useState forecastTypeData: ForecastTypeData[] = []
- useState futureForecasts: FutureForecast[] = []
- React hooks: useState, useEffect
- Custom hooks called: useRouter

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: ${FINANCE_API_URL}/forecasting
└─ STATUS: REAL

UI SECTIONS:
▸ Section headings: Forecasting Overview
▸ Modals/Dialogs: 1
▸ Cards: 5
▸ Buttons: 4

USER INTERACTIONS:
- handleRefresh

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/dialog
- @/components/ui/label

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockForecasts, mockChartData, mockTypeData, mockFutureForecasts
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/financial/payroll/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 349
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: PayrollPage

PROPS / TYPES:
interface Employee {
  id: number
  name: string
  position: string
  basicSalary: number
  allowances: number
  deductions: number
  netSalary: number
  status: 'paid' | 'pending'
}

STATE:
- useState employees: Employee[] = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      posit
- useState processingPayroll: inferred = false
- useState payingEmployeeId: number | null = null
- useState showConfirmDialog: inferred = false
- useState confirmMessage: inferred = ''
- React hooks: useState, useMemo
- Custom hooks called: useRouter

UI SECTIONS:
▸ Modals/Dialogs: 1
▸ Cards: 5
▸ Buttons: 5

USER INTERACTIONS:
- handleBack
- handleProcessPayroll
- executeConfirmedAction

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/ui/card
- @/components/ui/badge
- @/components/ui/dialog

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ alert(): 5 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/financial/petty-cash/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 192
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: PettyCashPage

STATE:
- useState transactions: inferred = [
    {
      id: 1,
      date: '2024-01-15',
      descrip
- useState showForm: inferred = false
- useState formData: inferred = {
    date: '',
    description: '',
    amount: '',
    typ
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Forms: 1
▸ Cards: 2
▸ Buttons: 4
▸ Inputs: 2
▸ Selects: 1

USER INTERACTIONS:
- handleBack
- handleAddTransaction
- handleSubmit

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/ui/card
- @/components/ui/input
- @/components/ui/label
- @/components/ui/textarea
- @/components/ui/select

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/financial/risk/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 955
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: RiskManagement

PROPS / TYPES:
interface RiskItem {
  id: string
  title: string
  category: string
  severity: 'high' | 'medium' | 'low'
  probability: 'high' | 'medium' | 'low'
  impact: 'high' | 'medium' | 'low'
  status: 'active' | 'mitigated' | 'monitored' | 'resolved'
  description: string
  mitigation: string
  owner: string
  lastUpdated: string
  nextReview: string
  financialImpact: string
}

STATE:
- useState riskItems: RiskItem[] = [
    {
      id: '1',
      title: 'Currency Fluctuation Ri
- useState stats: inferred = {
    totalRisks: 15,
    activeRisks: 8,
    mitigatedRisks
- useState showAddDialog: inferred = false
- useState showEditDialog: inferred = false
- useState showViewDialog: inferred = false
- useState selectedRisk: RiskItem | null = null
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Forms: 2
▸ Modals/Dialogs: 3
▸ Cards: 6
▸ Buttons: 12
▸ Inputs: 10
▸ Selects: 8

USER INTERACTIONS:
- handleExport
- handleRefresh
- handleAddNew
- handleSubmitAdd
- handleSubmitEdit
- router.push(/financial)

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/dialog
- @/components/ui/input
- @/components/ui/label
- @/components/ui/textarea
- @/components/ui/select

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/financial/settings/gst-configuration/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 1292
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: GSTConfiguration

STATE:
- useState gstSettings: inferred = {
    gstNumber: '29ABCDE1234F1Z5',
    companyName: 'ABC Ma
- useState gstRates: inferred = [
    { rate: 0, cgst: 0, sgst: 0, igst: 0, utgst: 0, descri
- useState hsnCodes: inferred = [
    { code: '9987', description: 'Business Support Service
- useState accountMapping: inferred = [
    { code: '1001', name: 'Cash in Hand', gstApplicable: f
- useState showAddRate: inferred = false
- useState showEditRate: inferred = false
- useState showAddHSN: inferred = false
- useState showEditHSN: inferred = false
- useState showBulkConfig: inferred = false
- useState showEditAccount: inferred = false
- useState editingRateIndex: number | null = null
- useState editingHSNIndex: number | null = null
- useState editingAccountIndex: number | null = null
- useState newRate: inferred = {
    rate: 0,
    cgst: 0,
    sgst: 0,
    igst: 0,
    ut
- useState newHSN: inferred = {
    code: '',
    description: '',
    gstRate: 18,
    st
- useState bulkConfig: inferred = {
    defaultGSTRate: 18,
    defaultHSNCode: '9987',
    ap
- React hooks: useState

UI SECTIONS:
▸ Forms: 6
▸ Modals/Dialogs: 6
▸ Tabs: 2
▸ Cards: 4
▸ Buttons: 22
▸ Inputs: 31
▸ Selects: 7

USER INTERACTIONS:
- handleRefresh
- handleSaveConfiguration
- handleAddRate
- handleUpdateRate
- handleAddHSN
- handleUpdateHSN
- handleBulkConfig
- handleUpdateAccount

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/input
- @/components/ui/label
- @/components/ui/textarea
- @/components/ui/select
- @/components/ui/checkbox
- @/components/ui/tabs
- @/components/ui/dialog
- @/components/ui/dropdown-menu

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/financial/settings/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 739
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: FinancialSettings

STATE:
- useState activeTab: inferred = 'currency'
- useState isSaving: inferred = false
- useState showSuccessMessage: inferred = false
- useState showErrorMessage: inferred = false
- useState message: inferred = ''
- useState showTaxCategoryDialog: inferred = false
- useState editingTaxCategory: string | null = null
- useState taxCategoryInput: inferred = ''
- useState showAccountCategoryDialog: inferred = false
- useState editingAccountCategory: {name: string; description: string} | null = null
- useState accountCategoryInput: inferred = { name: '', description: '' }
- useState settings: inferred = {
    currency: {
      defaultCurrency: 'INR',
      curren
- React hooks: useState, useEffect

API CALLS:
┌─ METHOD: POST
│  ENDPOINT: /api/financial/settings
└─ STATUS: REAL

UI SECTIONS:
▸ Modals/Dialogs: 2
▸ Cards: 1
▸ Buttons: 11
▸ Inputs: 6
▸ Selects: 2

USER INTERACTIONS:
- handleAddTaxCategory
- handleAddAccountCategory
- handleSave
- handleSaveTaxCategory
- handleSaveAccountCategory

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge
- @/components/ui/input
- @/components/ui/label
- @/components/ui/dialog

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/financial/treasury/[id]/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 725
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ViewTreasuryItem

PROPS / TYPES:
interface TreasuryItem {
  id: string
  title: string
  type: 'investment' | 'deposit' | 'loan' | 'bond' | 'equity'
  amount: string
  maturityDate: string
  interestRate: string
  status: 'active' | 'matured' | 'pending' | 'cancelled'
  description: string
  institution: string
  lastUpdated: string
  nextReview: string
  return: string
}

STATE:
- useState item: TreasuryItem | null = null
- useState loading: inferred = true
- React hooks: useState, useEffect
- Custom hooks called: useRouter, useParams

UI SECTIONS:
▸ Section headings: 💰 TREASURY ITEM DETAILS | Basic Information | Financial Details | Description | Additional Notes | Treasury Item Not Found | Treasury Item Details
▸ Tables: 1
▸ Cards: 3
▸ Buttons: 5

USER INTERACTIONS:
- handleBack
- handlePrint
- handleEdit
- router.push(/financial/treasury)
- router.push(/financial/treasury/edit/${id})

INTERNAL IMPORTS:
- ../../../../components/layout/AdminLayout
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ Mock vars: mockTreasuryItems
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/financial/treasury/edit/[id]/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 334
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Mock data - in a real app, this would come from an API

EXPORTS:
- default: EditTreasuryItem

PROPS / TYPES:
interface TreasuryItemForm {
  title: string
  type: 'investment' | 'deposit' | 'loan' | 'bond' | 'equity'
  amount: string
  maturityDate: string
  interestRate: string
  status: 'active' | 'matured' | 'pending' | 'cancelled'
  description: string
  institution: string
  nextReview: string
}

STATE:
- useState formData: TreasuryItemForm = {
    title: '',
    type: 'investment',
    amount: '',
   
- React hooks: useState, useEffect
- Custom hooks called: useRouter, useParams

UI SECTIONS:
▸ Section headings: Treasury Item Not Found
▸ Forms: 1
▸ Cards: 1
▸ Buttons: 4
▸ Inputs: 6
▸ Selects: 2

USER INTERACTIONS:
- handleBack
- handleSubmit
- router.push(/financial/treasury)

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label
- @/components/ui/textarea
- @/components/ui/select

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockTreasuryItems
□ alert(): 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/management-reports/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 143
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ManagementReportsDashboard

STATE:
- useState searchTerm: inferred = ''
- useState filterType: inferred = 'all'
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: 📊 Management Reports
▸ Cards: 1

USER INTERACTIONS:
- router.push(/financial/management-reports/builder)
- router.push(/financial/management-reports/${reportId})
- router.push(/financial/management-reports/${reportId}/edit)

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/badge

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 1 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 25
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: FinancialRootRedirect

STATE:
- React hooks: useEffect
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Loading Financial Dashboard...

USER INTERACTIONS:
- router.push(/financial)

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/reports/hooks/useReportsQueries.ts
MFE: financial-mfe
TYPE: Hook
LINES: 242
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Prefer completing the linked JTS task; otherwise call analytics resolve.

EXPORTS:
- useReportStores
- useLensPowerStockQuery
- useCLStockQuery
- useDeadStockQuery
- useAuditMismatchesQuery
- useDamageReportQuery
- useVendorScorecardQuery
- useVendorReturnPendingQuery
- useLabPendingQuery
- useLabDelayQuery
- useLabQCQuery
- useLabBreakageValueQuery
- useGstLiabilityQuery
- usePLStatementQuery
- useAttendancePayrollQuery
- useJTSProductivityQuery
- useTechnicianBreakageQuery
- useDeadStockJtsMutation
- useLabQcJtsMutation
- useVendorReturnResolveMutation
- useLabTrainingJtsMutation

STATE:
- useMutation calls: 4
- Custom hooks called: useReportStores, useAuthStore, useLensPowerStockQuery, useCLStockQuery, useDeadStockQuery, useAuditMismatchesQuery, useDamageReportQuery, useVendorScorecardQuery, useVendorReturnPendingQuery, useLabPendingQuery, useLabDelayQuery, useLabQCQuery

INTERNAL IMPORTS:
- @etelios/shared/stores
- @/core/api/queryKeys
- @/core/api/reportsReadsApi
- @/core/api/reportsStoresApi
- @/core/api/reportsMutationsApi

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/tax-management/gst-rates/create/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 338
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: CreateGSTRatePage

PROPS / TYPES:
interface GSTRateFormData {
  rateName: string;
  ratePercentage: number;
  rateType: 'CGST' | 'SGST' | 'IGST' | 'CESS';
  description: string;
  applicableFrom: string;
  applicableTo: string;
  isActive: boolean;
  isDefault: boolean;
  roundingMethod: 'round' | 'floor' | 'ceil';
  calculationMethod: 'percentage' | 'fixed';
  reverseCharge: boolean;
}

STATE:
- useState formData: GSTRateFormData = {
    rateName: '',
    ratePercentage: 0,
    rateType: 'CG
- useState isSubmitting: inferred = false
- React hooks: useState

UI SECTIONS:
▸ Section headings: Create GST Rate
▸ Forms: 1
▸ Cards: 2
▸ Buttons: 3
▸ Inputs: 7
▸ Selects: 3

USER INTERACTIONS:
- handleSubmit

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/tax-management/gst-rates/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 368
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: GSTRatesPage

PROPS / TYPES:
interface GSTRate {
  id: string;
  rateName: string;
  ratePercentage: number;
  rateType: 'CGST' | 'SGST' | 'IGST' | 'CESS';
  description?: string;
  applicableFrom: string;
  applicableTo?: string;
  isActive: boolean;
  isDefault: boolean;
  roundingMethod: 'round' | 'floor' | 'ceil';
  calculationMethod: 'percentage' | 'fixed';
  reverseCharge: boolean;
  createdAt: string;
  updatedAt: string;
}

STATE:
- useState gstRates: GSTRate[] = []
- useState filteredRates: GSTRate[] = []
- useState searchTerm: inferred = ''
- useState filterType: inferred = 'all'
- useState isLoading: inferred = true
- useState showAddForm: inferred = false
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: GST Rate Management
▸ Tables: 1
▸ Cards: 6
▸ Buttons: 7
▸ Inputs: 1
▸ Selects: 1

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/badge

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockData
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/tax-management/hsn-codes/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 275
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: HSNCodesPage

PROPS / TYPES:
interface HSNCode {
  id: string;
  hsnCode: string;
  description: string;
  chapter: string;
  category: string;
  gstRate: number;
  cessRate: number;
  applicableFrom: string;
  applicableTo?: string;
  keywords: string[];
  isActive: boolean;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

STATE:
- useState hsnCodes: HSNCode[] = []
- useState filteredCodes: HSNCode[] = []
- useState searchTerm: inferred = ''
- useState filterCategory: inferred = 'all'
- useState filterGstRate: inferred = 'all'
- useState isLoading: inferred = true
- useState showAddForm: inferred = false
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: HSN Code Management
▸ Cards: 5
▸ Buttons: 3

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/badge

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockData
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/tax-management/integration/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 374
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: TaxIntegrationPage

PROPS / TYPES:
interface Product {
  id: string;
  name: string;
  hsnCode: string;
  basePrice: number;
  gstRate: number;
  cessRate: number;
  category: string;
}
interface State {
  id: string;
  name: string;
  code: string;
  gstCode: string;
  region: string;
}
interface TaxCalculation {
  baseAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  cess: number;
  totalTax: number;
  totalAmount: number;
}

STATE:
- useState selectedProduct: Product | null = null
- useState selectedState: State | null = null
- useState quantity: inferred = 1
- useState taxCalculation: TaxCalculation | null = null
- useState products: Product[] = []
- useState states: State[] = []
- useState searchTerm: inferred = ''
- useState isCalculating: inferred = false
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Tax Integration
▸ Cards: 3
▸ Buttons: 3
▸ Inputs: 2

USER INTERACTIONS:
- calculateTax

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label
- @/components/ui/badge

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockProducts, mockStates
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/tax-management/reports/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 362
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: TaxReportsPage

PROPS / TYPES:
interface TaxReport {
  id: string;
  title: string;
  type: 'gst' | 'hsn' | 'state' | 'compliance';
  period: string;
  totalAmount: number;
  taxCollected: number;
  status: 'completed' | 'pending' | 'error';
  generatedAt: string;
}
interface TaxSummary {
  totalSales: number;
  totalTax: number;
  cgst: number;
  sgst: number;
  igst: number;
  cess: number;
  returnsFiled: number;
  pendingReturns: number;
}

STATE:
- useState reports: TaxReport[] = []
- useState taxSummary: TaxSummary | null = null
- useState selectedPeriod: inferred = 'current-month'
- useState selectedState: inferred = 'all'
- useState isLoading: inferred = true
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Tax Reports
▸ Cards: 10
▸ Buttons: 3
▸ Selects: 2

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label
- @/components/ui/badge

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockReports, mockSummary
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/app/tax-management/states/page.tsx
MFE: financial-mfe
TYPE: Page
LINES: 417
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: StatesPage

PROPS / TYPES:
interface State {
  id: string;
  stateCode: string;
  stateName: string;
  fullName: string;
  region: 'North' | 'South' | 'East' | 'West' | 'Central' | 'Northeast';
  country: string;
  gstStateCode: string;
  isUnionTerritory: boolean;
  specialCategory: boolean;
  capital: string;
  language: string[];
  applicableFrom: string;
  isActive: boolean;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

STATE:
- useState states: State[] = []
- useState filteredStates: State[] = []
- useState searchTerm: inferred = ''
- useState filterRegion: inferred = 'all'
- useState isLoading: inferred = true
- useState showAddForm: inferred = false
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: State Management
▸ Tables: 1
▸ Cards: 6
▸ Buttons: 6
▸ Inputs: 1
▸ Selects: 1

INTERNAL IMPORTS:
- @/components/ui/card
- @/components/ui/button
- @/components/ui/input
- @/components/ui/badge

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ Mock vars: mockData
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/core/api/financialEmployeeExpensesReadsApi.ts
MFE: financial-mfe
TYPE: API
LINES: 63
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: financialEmployeeExpensesReadsApi

EXPORTS:
- FinancialExpenseRow
- EmployeeExpenseStats
- fetchEmployeeExpensesList
- deriveEmployeeExpenseStats

PROPS / TYPES:
interface FinancialExpenseRow {
  id: string
  status?: string
  category?: string
  description?: string
  expenseDate?: string
  submissionDate?: string
  amount?: string | number
  currency?: string
}
interface EmployeeExpenseStats {
  totalExpenses: number
  pendingApprovals: number
  approvedThisMonth: number
  totalAmount: string
}

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth
- @/lib/financial-mfe-base-path

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/core/api/financialRevenueReadsApi.ts
MFE: financial-mfe
TYPE: API
LINES: 110
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: financialRevenueReadsApi

EXPORTS:
- FinancialRevenueRecord
- FinancialRevenueListData
- FinancialRevenueSummaryRow
- FinancialRevenueListFilters
- fetchFinancialRevenueList
- FinancialRevenueSummaryFilters
- fetchFinancialRevenueSummary

PROPS / TYPES:
type FinancialRevenueRecord = {
type FinancialRevenueListData = {
type FinancialRevenueSummaryRow = {
type FinancialRevenueListFilters = {
type FinancialRevenueSummaryFilters = {

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth
- @/lib/financial-mfe-base-path

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/core/api/queryKeys.ts
MFE: financial-mfe
TYPE: API
LINES: 28
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: queryKeys

EXPORTS:
- financialQueryKeys
- reportsQueryKeys

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/core/api/reportsMutationsApi.ts
MFE: financial-mfe
TYPE: API
LINES: 65
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Mark a vendor return as resolved (analytics). Backend: POST …/return-pending/:returnId/resolve

EXPORTS:
- resolveVendorReturnPending
- completeJtsTask
- createLabTrainingJtsTask

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth
- @/lib/financial-mfe-base-path

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/core/api/reportsReadsApi.ts
MFE: financial-mfe
TYPE: API
LINES: 335
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Upstream 404 “route not found” → demo payload in non-production unless opted out.

EXPORTS:
- fetchLensPowerStock
- fetchCLStock
- fetchDeadStock
- fetchAuditMismatches
- fetchDamageReport
- fetchVendorScorecard
- fetchVendorReturnPending
- fetchLabPending
- fetchLabDelay
- fetchLabQCRejections
- fetchLabBreakageValue
- fetchGstLiability
- fetchPLStatement
- fetchAttendancePayroll
- fetchJTSProductivity
- fetchTechnicianBreakage
- createDeadStockJtsTask
- createLabQcConcernTask

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth
- @/lib/financial-mfe-base-path
- @/lib/reports-route-missing-dev-mocks
- ./reportsTypes

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/core/api/reportsStoresApi.ts
MFE: financial-mfe
TYPE: API
LINES: 48
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API module: reportsStoresApi

EXPORTS:
- ReportStoreOption
- fetchReportStoresList

PROPS / TYPES:
interface ReportStoreOption {
  id: string
  name: string
}

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth
- @/lib/financial-mfe-base-path

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/core/api/reportsTypes.ts
MFE: financial-mfe
TYPE: API
LINES: 359
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Types aligned with Reports Hub API guide (Sprint S5).

EXPORTS:
- LensPowerStockItem
- LensPowerStockData
- CLStockItem
- CLStockData
- DeadStockItem
- DeadStockData
- AuditMismatchEntry
- AuditSession
- AuditMismatchesData
- DamageEntry
- DamageReportData
- VendorScore
- VendorScorecardData
- VendorReturnPending
- VendorReturnPendingData
- LabStageStats
- LabPendingData
- LabDelayStageRow
- LabDelayData
- QCRejectionsData
- LabBreakageValueData
- GstLiabilityData
- PLData
- AttendancePayrollStaff
- AttendancePayrollData
- JTSProductivityData
- TechnicianBreakageData

PROPS / TYPES:
interface LensPowerStockItem {
  lensMasterId: string
  brand: string
  model: string
  index: string
  sph: number
  cyl: number
  physicalQty: number
  reservedQty: number
  availableQty: number
  reorderLevel: number
  belowReorder: boolean
}
interface LensPowerStockData {
  storeId: string
  generatedAt: string
  filters?: { brand?: string; index?: string }
  powerGroups: Array<{
  sphRange: string
  cylRange: string
  items: LensPowerStockItem[]
  }>
  summary: {
  totalSKUs: number
  totalUnits: number
  belowReorderCount: number
  outOfStock: number
  }
}
interface CLStockItem {
  clMasterId: string
  brand: string
  model: string
  modality: string
  baseCurve: number
  diameter: number
  power: number
  boxQty: number
  physicalBoxes: number
  availableBoxes: number
  reorderLevel: number
  belowReorder: boolean
}
interface CLStockData {
  summary: { totalVariants: number; totalUnits: number; belowReorderCount: number }
  byModality: Record<string, CLStockItem[]>
}
interface DeadStockItem {
  lensMasterId: string
  brand: string
  model: string
  index: string
  sph: number
  cyl: number
  physicalQty: number
  lastSoldDate: string
  daysSinceLastSold: number
  estimatedCostPerUnit: number
  totalEstimatedValue: number
  deadStockReason: string
  suggestedAction: string
}
interface DeadStockData {
  generatedAt: string
  totalDeadStockValue: number
  currency: string
  items: DeadStockItem[]
  byBrand: Record<string, { units: number; value: number }>
}
interface AuditMismatchEntry {
  lensMasterId: string
  brand: string
  model: string
  sph: number
  expectedQty: number
  scannedQty: number
  difference: number
  jtsTaskId?: string
  jtsStatus?: string
}
interface AuditSession {
  sessionId: string
  conductedBy: string
  auditDate: string
  totalScanned: number
  mismatches: AuditMismatchEntry[]
  mismatchCount: number
  mismatchValueINR: number
}
interface AuditMismatchesData {
  month: string
  storeId: string
  auditSessions: AuditSession[]
  summary: {
  totalSessions: number
  totalMismatches: number
  totalMismatchValue: number
  resolvedMismatches: number
  openMismatches: number
  }
}
interface DamageEntry {
  damageId: string
  date: string
  type: string
  productType: string
  qty: number
  estimatedCostPerUnit: number
  totalCost: number
  fineDecision: string
  fineAmount?: number
  fineAppliedTo?: string
  financePosted: boolean
  financeExpenseId?: string
  reviewStatus: string
  /** When API links a damage review to HRMS JTS */
  jtsTaskId?: string | null
}
interface DamageReportData {
  summary: {
  totalEntries: number
  totalCost: number
  byFineDecision: Record<string, { count: number; value: number }>
  byType: Record<string, number>
  }
  entries: DamageEntry[]
}
interface VendorScore {
  vendorId: string
  vendorName: string
  totalOrders: number
  onTimeDelivery: number
  onTimeRate: number
  avgDeliveryDays: number
  qualityRejections: number
  returnCount: number
  totalOrderValue: number
  score: number
  grade: string
  trend: string
}
interface VendorScorecardData {
  period: { from: string; to: string }
  vendors: VendorScore[]
}
interface VendorReturnPending {
  returnId: string
  vendorId: string
  vendorName: string
  returnReason: string
  qty: number
  estimatedValue: number
  createdAt: string
  daysPending: number
  jtsTaskId?: string
  jtsStatus?: string
  urgency: string
}
interface VendorReturnPendingData {
  totalPending: number
  totalValuePending: number
  returns: VendorReturnPending[]
}
interface LabStageStats {
  count: number
  avgAgeHours: number
  slaBreached: number
}
interface LabPendingData {
  storeId: string
  generatedAt: string
  byStage: Record<string, LabStageStats>
  totalPending: number
  totalSlaBreached: number
}
interface LabDelayStageRow {
  stage: string
  totalOrders: number
  slaBreached: number
  slaBreachRate: number
  avgDelayHours: number
  maxDelayHours: number
}
interface LabDelayData {
  period: { from: string; to: string }
  byStage: LabDelayStageRow[]
  summary: {
  totalSlaBreaches: number
  overallBreachRate: number
  worstStage: string
  avgResolutionHours: number
  }
}
interface QCRejectionsData {
  totalRejections: number
  rejectionRate: number
  byReason: Array<{ reason: string; count: number; percent: number }>
  byVendorLab: Array<{ labName: string; rejections: number; rate: number }>
}
interface LabBreakageValueData {
  totalBreakages: number
  totalValue: number
  byType: Array<{ type: string; count: number; value: number }>
  byStaff: Array<{ employeeId: string; name: string; breakages: number; value: number }>
}
interface GstLiabilityData {
  month: string
  tenantId: string
  gstin: string
  liability: {
  totalTaxableValue: number
  cgst: Record<string, { taxableValue: number; tax: number }>
  sgst: Record<string, { taxableValue: number; tax: number }>
  igst: { total: number }
  totalTax: number
  inputTaxCredit: number
  netPayable: number
  }
  byCategory: Array<{
  hsnCode: string
  description: string
  taxableValue: number
  gstRate: number
  tax: number
  }>
}
interface PLData {
  month: string
  revenue: {
  grossSales: number
  returns: number
  netSales: number
  byCategory: Array<{ category: string; amount: number }>
  }
  directCosts: { costOfGoods: number; labCharges: number; total: number }
  grossProfit: number
  grossMarginPct: number
  operatingExpenses: {
  salaries: number
  rent: number
  utilities: number
  damages: number
  complaintExpenses: number
  other: number
  total: number
  }
  operatingProfit: number
  operatingMarginPct: number
  previousMonth: { netSales: number; operatingProfit: number }
}
interface AttendancePayrollStaff {
  employeeId: string
  name: string
  role: string
  daysPresent: number
  daysAbsent: number
  attendancePct: number
  leavesUsed: number
  overtimeHours: number
  grossSalary: number
  deductions: number
  netPayroll: number
  costPerPresentDay: number
  /**
  dailyStatus?: string[]
  /** Snake_case alias from some backends */
  daily_status?: string[]
}
interface AttendancePayrollData {
  month: string
  storeId: string
  storeName: string
  workingDays: number
  staff: AttendancePayrollStaff[]
  summary: {
  totalStaff: number
  avgAttendancePct: number
  totalPayrollCost: number
  costPerPresentDayAvg: number
  }
}
interface JTSProductivityData {
  month: string
  storeId: string
  summary: {
  totalTasksCreated: number
  totalTasksCompleted: number
  completionRate: number
  avgResolutionHours: number
  slaBreachRate: number
  overdueTasks: number
  }
  byType: Array<{
  taskType: string
  created: number
  completed: number
  avgResolutionHours: number
  slaHours: number
  slaBreachCount: number
  }>
  byAssignee: Array<{
  employeeId: string
  name: string
  assigned: number
  completed: number
  completionRate: number
  avgResolutionHours: number
}
interface TechnicianBreakageData {
  month: string
  storeId: string
  summary: { totalBreakages: number; totalValue: number; avgBreakagePerTech: number }
  technicians: Array<{
  employeeId: string
  name: string
  jobTitle: string
  ordersHandled: number
  breakages: number
  breakageRate: number
  breakageValue: number
  breakageTypes: Record<string, number>
  trend: string
  }>
}

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/features/vendor/components/VendorForm.tsx
MFE: financial-mfe
TYPE: Component
LINES: 142
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Component module: VendorForm

EXPORTS:
- default: VendorForm

PROPS / TYPES:
type VendorFormProps = {

STATE:
- useState currentStep: inferred = 0
- useState stepError: string | null = null
- useState isCurrentStepValid: inferred = false
- React hooks: useState, useMemo, useEffect
- Custom hooks called: useCreateVendor, useForm

UI SECTIONS:
▸ Buttons: 3

USER INTERACTIONS:
- handleNext
- handleSubmit

INTERNAL IMPORTS:
- @/components/ui/button
- ./Stepper
- ./steps/BasicDetails
- ./steps/ContactDetails
- ./steps/BusinessTerms
- ./steps/SupplyDetails
- ./steps/SystemConfig
- ./steps/ReviewSubmit
- ../hooks/useCreateVendor
- ../types/vendor.types

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/features/vendor/hooks/useCreateVendor.ts
MFE: financial-mfe
TYPE: Hook
LINES: 10
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useCreateVendor

EXPORTS:
- useCreateVendor

STATE:
- useMutation calls: 1
- Custom hooks called: useCreateVendor

INTERNAL IMPORTS:
- ../services/vendorService
- ../types/vendor.types

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/features/vendor/services/vendorService.ts
MFE: financial-mfe
TYPE: Service
LINES: 55
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Service module: vendorService

EXPORTS:
- createVendor

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth
- @/lib/financial-mfe-base-path
- ../types/vendor.types

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/hooks/useClientMounted.ts
MFE: financial-mfe
TYPE: Hook
LINES: 13
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
True after mount — avoids SSR vs client mismatch when Zustand / TanStack hydrate only in the browser.

EXPORTS:
- useClientMounted

STATE:
- useState mounted: inferred = false
- React hooks: useState, useEffect
- Custom hooks called: useClientMounted

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/hooks/useFinancialEmployeeExpenses.ts
MFE: financial-mfe
TYPE: Hook
LINES: 16
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useFinancialEmployeeExpenses

EXPORTS:
- useFinancialEmployeeExpenses

STATE:
- Custom hooks called: useFinancialEmployeeExpenses

INTERNAL IMPORTS:
- @/core/api/financialEmployeeExpensesReadsApi
- @/core/api/queryKeys

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/hooks/useFinancialRevenueQueries.ts
MFE: financial-mfe
TYPE: Hook
LINES: 42
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Hook module: useFinancialRevenueQueries

EXPORTS:
- useFinancialRevenue
- useFinancialRevenueSummary

STATE:
- Custom hooks called: useFinancialRevenue, useFinancialRevenueSummary

INTERNAL IMPORTS:
- @/constants/queryDefaults
- @/core/api/queryKeys
- @/core/api/financialRevenueReadsApi

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/hooks/useRevenue.ts
MFE: financial-mfe
TYPE: Hook
LINES: 8
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Day 6 doc hook names — implementations in `useFinancialRevenueQueries`.

EXPORTS:
- useRevenue
- useRevenueSummary

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/lib/api/tax-api.ts
MFE: financial-mfe
TYPE: API
LINES: 544
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Tax Management API Services

EXPORTS:
- GSTRate
- HSNCode
- State
- TaxCalculation
- TaxReport
- taxAPI
- formatCurrency
- formatPercentage
- formatDate
- formatDateTime

PROPS / TYPES:
interface GSTRate {
  id: string;
  rateName: string;
  ratePercentage: number;
  rateType: 'CGST' | 'SGST' | 'IGST' | 'CESS';
  description?: string;
  applicableFrom: string;
  applicableTo?: string;
  isActive: boolean;
  isDefault: boolean;
  roundingMethod: 'round' | 'floor' | 'ceil';
  calculationMethod: 'percentage' | 'fixed';
  reverseCharge: boolean;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  updatedBy?: string;
}
interface HSNCode {
  id: string;
  hsnCode: string;
  description: string;
  chapter: string;
  category: string;
  gstRate: number;
  cessRate: number;
  applicableFrom: string;
  applicableTo?: string;
  keywords: string[];
  isActive: boolean;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  updatedBy?: string;
}
interface State {
  id: string;
  stateCode: string;
  stateName: string;
  fullName: string;
  region: 'North' | 'South' | 'East' | 'West' | 'Central' | 'Northeast';
  country: string;
  gstStateCode: string;
  isUnionTerritory: boolean;
  specialCategory: boolean;
  capital: string;
  language: string[];
  applicableFrom: string;
  isActive: boolean;
  notes?: string;
  taxConfiguration?: {
  standardRate: {
  cgst: number;
  sgst: number;
  igst: number;
  cess: number;
  };
  reducedRates: Array<{
  name: string;
  cgst: number;
  sgst: number;
}
interface TaxCalculation {
  baseAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  cess: number;
  totalTax: number;
  totalAmount: number;
  taxType: 'intrastate' | 'interstate';
}
interface TaxReport {
  id: string;
  title: string;
  type: 'gst' | 'hsn' | 'state' | 'compliance';
  period: string;
  totalAmount: number;
  taxCollected: number;
  status: 'completed' | 'pending' | 'error';
  generatedAt: string;
  parameters?: Record<string, any>;
}

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: ${this.baseURL}/tax-reports/${id}/download?format=${format}
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/lib/api-config-helper.ts
MFE: financial-mfe
TYPE: Util
LINES: 77
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration Helper NO HARDCODED URLs - Only uses environment variables Throws error if environment variable is not set

EXPORTS:
- getApiBaseUrl
- getBackendApiUrl
- getHrApiUrl
- getAttendanceApiUrl
- getAuthApiUrl

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/financial-mfe/lib/api-route-helpers.ts
MFE: financial-mfe
TYPE: Util
LINES: 300
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Shared helpers for Next.js API routes Use these functions in all API route handlers

EXPORTS:
- getAuthHeader
- resolveAuthorizationForUpstream
- getTenantIdFromRequest
- validateTenantHeader
- createFetchOptions
- handleApiError

INTERNAL IMPORTS:
- @etelios/shared
- @etelios/shared/lib/tenant-resolver

FEATURE STATUS:
□ console.log: 2 calls
→ STATUS: COMPLETE


--- FINANCIAL-MFE DEEP AUDIT COMPLETE: 47 files ---


# PHASE: packages/admin-mfe


## Tier 1 entries (api≥3 OR mock≥2 OR stores/contexts/services/forms/hooks/main-page)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/app/api/users/route.ts
MFE: admin-mfe
TYPE: API
LINES: 404
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration

EXPORTS:
- GET
- POST
- PUT
- PUT_OLD
- DELETE
- DELETE_OLD

FEATURE STATUS:
□ console.log: 6 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/app/employees/[id]/edit/page.tsx
MFE: admin-mfe
TYPE: Page
LINES: 369
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: EditEmployee

STATE:
- useState formData: inferred = {
    firstName: '',
    lastName: '',
    email: '',
    ph
- useState isSubmitting: inferred = false
- useState isLoading: inferred = true
- React hooks: useState, useEffect
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Personal Information | Work Information | Emergency Contact
▸ Forms: 1
▸ Cards: 1
▸ Buttons: 3
▸ Inputs: 11

USER INTERACTIONS:
- handleSubmit
- handleInputChange
- router.push(/employees)

INTERNAL IMPORTS:
- @/components/layout/AdminLayout
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label
- @/components/ui/card

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Mock vars: mockEmployee
□ console.log: 1 calls
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/app/page.tsx
MFE: admin-mfe
TYPE: Page
LINES: 233
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: AdminDashboard

STATE:
- useState dashboardUrl: inferred = `${defaultShellUrl}/admin/super-admin`
- React hooks: useState, useEffect

UI SECTIONS:
▸ Section headings: Admin Dashboard | Total Users | Active Sessions | System Health | Storage Used | System Settings | Monitoring & Logs

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/app/platform/companies/[companyId]/billing/page.tsx
MFE: admin-mfe
TYPE: Page
LINES: 292
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: CompanyBillingPage

PROPS / TYPES:
interface BillingData {
  currentPlan: {
  name: string
  price: number
  currency: string
  billingCycle: 'monthly' | 'yearly'
  nextBillingDate: string
  }
  paymentMethod: {
  type: string
  last4: string
  expiryDate: string
  }
  invoices: Array<{
  id: string
  date: string
  amount: number
  status: 'paid' | 'pending' | 'overdue'
  description: string
  }>
  totalRevenue: number
  lifetimeValue: number
}
interface CompanyBillingPageProps {
  params: Promise<{ companyId: string }>
}

STATE:
- useState billing: BillingData | null = null
- useState loading: inferred = true
- React hooks: useState, useEffect
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Billing data not found | Billing Overview
▸ Cards: 5
▸ Buttons: 3

USER INTERACTIONS:
- router.push(/platform/companies/${resolvedParams.companyId}/overview)

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/layout/AdminLayout
- @/components/ui/badge
- @/components/ui/card

FEATURE STATUS:
□ TODO/FIXME quotes:
   "// TODO: Replace with actual API call using service layer"
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/app/platform/companies/[companyId]/limits/page.tsx
MFE: admin-mfe
TYPE: Page
LINES: 302
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: CompanyLimitsPage

PROPS / TYPES:
interface ResourceLimits {
  storage: {
  limit: number
  unit: 'GB'
  plan: string
  }
  users: {
  limit: number
  plan: string
  }
  apiCalls: {
  limit: number
  period: 'month'
  plan: string
  }
  documents: {
  limit: number
  plan: string
  }
  modules: string[]
  features: {
  customBranding: boolean
  apiAccess: boolean
  advancedReports: boolean
  prioritySupport: boolean
  }
}
interface CompanyLimitsPageProps {
  params: Promise<{ companyId: string }>
}

STATE:
- useState limits: ResourceLimits | null = null
- useState loading: inferred = true
- React hooks: useState, useEffect
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Resource limits not found | Resource Limits
▸ Cards: 6
▸ Buttons: 3

USER INTERACTIONS:
- router.push(/platform/companies/${resolvedParams.companyId}/overview)

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/layout/AdminLayout
- @/components/ui/badge
- @/components/ui/card

FEATURE STATUS:
□ TODO/FIXME quotes:
   "// TODO: Replace with actual API call using service layer"
□ Fake API delay via setTimeout present
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/app/platform/companies/[companyId]/usage/page.tsx
MFE: admin-mfe
TYPE: Page
LINES: 294
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: CompanyUsagePage

PROPS / TYPES:
interface UsageData {
  storage: {
  used: number
  limit: number
  unit: 'GB'
  }
  apiCalls: {
  current: number
  limit: number
  period: 'month'
  }
  users: {
  active: number
  total: number
  limit: number
  }
  documents: {
  count: number
  limit: number
  }
}
interface CompanyUsagePageProps {
  params: Promise<{ companyId: string }>
}

STATE:
- useState usage: UsageData | null = null
- useState loading: inferred = true
- React hooks: useState, useEffect
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Usage data not found | Usage Tracking
▸ Cards: 4
▸ Buttons: 3

USER INTERACTIONS:
- router.push(/platform/companies/${resolvedParams.companyId}/overview)

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/layout/AdminLayout
- @/components/ui/badge
- @/components/ui/card

FEATURE STATUS:
□ TODO/FIXME quotes:
   "// TODO: Replace with actual API call using service layer"
□ Fake API delay via setTimeout present
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/app/platform/companies/new/page.tsx
MFE: admin-mfe
TYPE: Page
LINES: 714
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: NewCompanyPage

PROPS / TYPES:
interface TenantFormData {
  name: string
  subdomain: string
  email: string
  phone: string
  address: {
  street: string
  city: string
  state: string
  country: string
  pincode: string
  }
  plan: 'Trial' | 'Basic' | 'Professional' | 'Enterprise' | 'Enterprise Plus'
  modules: string[]
  timezone: string
  currency: string
  language: string
  dateFormat: string
  primaryContact: string
}
interface CreatedTenantData {
  tenantName: string
  adminEmail: string
  adminPassword: string
  superAdminEmail?: string
  superAdminPassword?: string
}

STATE:
- useState loading: inferred = false
- useState showPasswordModal: inferred = false
- useState createdTenantData: CreatedTenantData | null = null
- useState copiedField: string = ''
- useState confirmSaved: inferred = false
- useState formData: TenantFormData = {
    name: '',
    subdomain: '',
    email: '',
    phone:
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Create New Company
▸ Forms: 1
▸ Cards: 6
▸ Buttons: 8
▸ Inputs: 19

USER INTERACTIONS:
- handleSubmit
- handleCloseModal
- router.push(/platform/companies)

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label
- @/components/ui/card
- @/components/ui/badge
- @/components/layout/AdminLayout
- @/lib/api

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ console.log: 2 calls
□ alert(): 4 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/app/reports/[id]/page.tsx
MFE: admin-mfe
TYPE: Page
LINES: 298
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ReportView

STATE:
- useState isRefreshing: inferred = false
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Data Visualizations
▸ Cards: 4
▸ Buttons: 4

USER INTERACTIONS:
- handleRefresh
- handleShare
- handleDownload

INTERNAL IMPORTS:
- @/components/layout/AdminLayout
- @/components/ui/button
- @/components/ui/card
- @/components/ui/badge

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
□ alert(): 3 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/app/reports/page.tsx
MFE: admin-mfe
TYPE: Page
LINES: 346
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: AdminReports

STATE:
- useState selectedModule: inferred = 'all'
- useState dateRange: inferred = '30d'
- React hooks: useState
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: No reports found
▸ Cards: 7
▸ Buttons: 4
▸ Selects: 1

USER INTERACTIONS:
- router.push(/reports/${reportId})

INTERNAL IMPORTS:
- @/components/layout/AdminLayout
- @/components/ui/button
- @/components/ui/card
- @/components/ui/badge

FEATURE STATUS:
□ Hardcoded array (likely mock data)
□ alert(): 2 calls
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/app/tenants/[id]/branding/page.tsx
MFE: admin-mfe
TYPE: Page
LINES: 584
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: TenantBrandingPage

PROPS / TYPES:
interface BrandingSettings {
  id: string
  tenantId: string
  primaryColor: string
  secondaryColor: string
  accentColor: string
  backgroundColor: string
  textColor: string
  logo: string
  favicon: string
  fontFamily: string
  fontSize: string
  borderRadius: string
  shadow: string
  customCSS: string
  theme: 'light' | 'dark' | 'auto'
}
interface TenantBrandingPageProps {
  params: Promise<{ id: string }>
}

STATE:
- useState branding: BrandingSettings | null = null
- useState loading: inferred = true
- useState saving: inferred = false
- useState previewMode: inferred = false
- useState activeTab: 'colors' | 'logo' | 'typography' | 'layout' | 'custom' = 'colors'
- React hooks: useState, useEffect
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Branding not found | Branding & Theme (READ-ONLY) | Color Palette | Logo & Images | Typography Settings | Layout Settings | Custom CSS | Live Preview
▸ Buttons: 4
▸ Inputs: 10
▸ Selects: 5

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/ui/input
- @/components/ui/label
- @/components/ui/badge
- @/components/layout/AdminLayout

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/app/theme-manager/page.tsx
MFE: admin-mfe
TYPE: Page
LINES: 531
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Page module: page

EXPORTS:
- default: ThemeManagerPage

PROPS / TYPES:
interface GlobalTheme {
  id: string
  name: string
  description: string
  primaryColor: string
  secondaryColor: string
  accentColor: string
  backgroundColor: string
  textColor: string
  logo: string
  favicon: string
  fontFamily: string
  fontSize: string
  borderRadius: string
  shadow: string
  customCSS: string
  isDefault: boolean
  createdAt: string
  updatedAt: string
}
interface TenantTheme {
  tenantId: string
  tenantName: string
  themeId: string
  customizations: {
  primaryColor?: string
  secondaryColor?: string
  logo?: string
  customCSS?: string
  }
}

STATE:
- useState globalThemes: GlobalTheme[] = []
- useState tenantThemes: TenantTheme[] = []
- useState loading: inferred = true
- useState activeTab: 'themes' | 'tenants' | 'settings' = 'themes'
- useState showCreateTheme: inferred = false
- useState editingTheme: GlobalTheme | null = null
- React hooks: useState, useEffect
- Custom hooks called: useRouter

UI SECTIONS:
▸ Section headings: Theme Manager | Tenant Theme Assignments | Global Theme Settings
▸ Tables: 1
▸ Buttons: 6
▸ Inputs: 4
▸ Selects: 1

USER INTERACTIONS:
- handleCreateTheme
- router.push(/admin/tenants/${tenantTheme.tenantId}/branding)
- router.push(/admin/tenants/${tenantTheme.tenantId})

INTERNAL IMPORTS:
- @/components/ui/button
- @/components/ui/label
- @/components/layout/AdminLayout

FEATURE STATUS:
□ Fake API delay via setTimeout present
□ Hardcoded array (likely mock data)
→ STATUS: MOCK

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/core/api/adminReadsApi.ts
MFE: admin-mfe
TYPE: API
LINES: 50
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Centralized GET wrappers — same URLs and behavior as `lib/api` `apiClient` methods.

EXPORTS:
- fetchAdminPlatformMetrics
- fetchAdminSystemAlerts
- fetchAdminRecentActivities
- fetchAdminSystemHealth
- fetchAdminAnalytics
- AdminBillingParams
- fetchAdminBillingData
- fetchAdminSecurityMetrics
- fetchAdminSettings
- AdminUsersListParams
- fetchAdminUsersList

PROPS / TYPES:
type AdminBillingParams = { tenantId?: string
type AdminUsersListParams = {

INTERNAL IMPORTS:
- @/lib/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/core/api/adminTenantsReadsApi.ts
MFE: admin-mfe
TYPE: API
LINES: 26
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Shape returned by `GET /api/tenants` (via `apiClient.getTenants`).

EXPORTS:
- AdminTenantsListParams
- AdminTenantsListPayload
- fetchAdminTenantsList

PROPS / TYPES:
type AdminTenantsListParams = {
type AdminTenantsListPayload = {

INTERNAL IMPORTS:
- @/lib/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/core/api/queryKeys.ts
MFE: admin-mfe
TYPE: API
LINES: 27
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Central TanStack Query keys for `admin-mfe` `core/api` surfaces.

EXPORTS:
- adminQueryKeys

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/hooks/useAdminReads.ts
MFE: admin-mfe
TYPE: Hook
LINES: 111
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Matches legacy `useApi` surface — `data` stays loosely typed until API responses are modeled.

EXPORTS:
- usePlatformMetrics
- useSystemAlerts
- useRecentActivities
- useSystemHealth
- useAnalytics
- useBilling
- useSecurityMetrics
- useSettings
- useUsers

STATE:
- Custom hooks called: usePlatformMetrics, useSystemAlerts, useRecentActivities, useSystemHealth, useAnalytics, useBilling, useSecurityMetrics, useSettings, useUsers

INTERNAL IMPORTS:
- @/core/api/adminReadsApi
- @/core/api/queryKeys

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/hooks/useApi.ts
MFE: admin-mfe
TYPE: Hook
LINES: 104
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Generic API hook

EXPORTS:
- useApi
- usePlatformMetrics
- useTenants
- useUsers
- useSystemAlerts
- useRecentActivities
- useAnalytics
- useSystemHealth
- useBilling
- useSecurityMetrics
- useSettings

STATE:
- useState data: T | null = null
- useState loading: inferred = true
- useState error: string | null = null
- React hooks: useState, useEffect
- Custom hooks called: useApi, usePlatformMetrics, useTenants, useUsers, useSystemAlerts, useRecentActivities, useAnalytics, useSystemHealth, useBilling, useSecurityMetrics, useSettings

INTERNAL IMPORTS:
- @/lib/api

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/hooks/useTenants.ts
MFE: admin-mfe
TYPE: Hook
LINES: 35
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Companies / tenants list — React Query wrapper around existing `apiClient.getTenants`. Return shape matches other admin read hooks (`{ data, loading, error, refetch }`).

EXPORTS:
- useTenants

STATE:
- Custom hooks called: useTenants

INTERNAL IMPORTS:
- @/core/api/adminTenantsReadsApi
- @/core/api/queryKeys

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/lib/api-config.ts
MFE: admin-mfe
TYPE: Util
LINES: 64
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration with Environment Variables Set these in your .env.local file or environment

EXPORTS:
- API_BASE_URL
- ADMIN_API_URL
- API_TIMEOUT
- USE_MOCK_API
- ADMIN_ENDPOINTS
- getApiUrl

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/lib/api-route-helpers.ts
MFE: admin-mfe
TYPE: Util
LINES: 153
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Shared helpers for Next.js API routes Use these functions in all API route handlers

EXPORTS:
- getAuthHeader
- createFetchOptions
- handleApiError

FEATURE STATUS:
□ console.log: 3 calls
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/lib/api.ts
MFE: admin-mfe
TYPE: Util
LINES: 281
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
API Configuration and Client

EXPORTS:
- default: apiClient
- apiClient

INTERNAL IMPORTS:
- @etelios/shared/lib/browser-api-headers
- @etelios/shared/lib/auth/tokenManager

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/lib/platform-super-admin-token.ts
MFE: admin-mfe
TYPE: Util
LINES: 25
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
True when JWT carries platform super-admin capability codes (no `role` string checks).

EXPORTS:
- tokenAllowsSuperAdminAccess

INTERNAL IMPORTS:
- @etelios/shared

FEATURE STATUS:
□ Clean: no mock signals detected
→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/lib/services/billing.service.ts
MFE: admin-mfe
TYPE: Service
LINES: 100
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Billing Service Service layer for platform billing operations. Platform Admin can only VIEW billing data (READ-ONLY). Billing management is tenant-operational.

EXPORTS:
- BillingOverview
- CompanyBillingData
- billingService

PROPS / TYPES:
interface BillingOverview {
  totalRevenue: number
  totalCompanies: number
  activeSubscriptions: number
  monthlyRecurringRevenue: number
  averageRevenuePerCompany: number
}
interface CompanyBillingData {
  companyId: string
  currentPlan: {
  name: string
  price: number
  currency: string
  billingCycle: 'monthly' | 'yearly'
  nextBillingDate: string
  }
  paymentMethod: {
  type: string
  last4: string
  expiryDate: string
  }
  invoices: Array<{
  id: string
  date: string
  amount: number
  status: 'paid' | 'pending' | 'overdue'
  description: string
  }>
  totalRevenue: number
  lifetimeValue: number
}

INTERNAL IMPORTS:
- ../api

FEATURE STATUS:
□ TODO/FIXME quotes:
   "// TODO: Implement API call when backend endpoint is available"
   "// TODO: Implement API call when backend endpoint is available"
→ STATUS: PARTIAL

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/lib/services/metrics.service.ts
MFE: admin-mfe
TYPE: Service
LINES: 110
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Metrics Service Service layer for platform metrics operations. All operations are READ-ONLY.

EXPORTS:
- PlatformMetrics
- SystemHealth
- metricsService

PROPS / TYPES:
interface PlatformMetrics {
  totalRevenue: number
  totalUsers: number
  activeTenants: number
  systemUptime: number
  apiCalls: number
  storageUsed: number
  securityIncidents: number
  performanceScore: number
}
interface SystemHealth {
  status: 'healthy' | 'degraded' | 'down'
  services: Array<{
  name: string
  status: 'up' | 'down' | 'degraded'
  responseTime?: number
  }>
  lastChecked: string
}

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: /api/system/alerts
└─ STATUS: REAL
┌─ METHOD: GET
│  ENDPOINT: /api/activities
└─ STATUS: REAL

INTERNAL IMPORTS:
- @etelios/shared/lib/fetch-with-browser-auth
- ../api

FEATURE STATUS:
□ TODO/FIXME quotes:
   "// TODO: Implement API call when backend endpoint is available"
→ STATUS: PARTIAL

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/lib/services/system.service.ts
MFE: admin-mfe
TYPE: Service
LINES: 82
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
System Service Service layer for platform system operations. All operations are READ-ONLY for viewing system status. System management operations are platform-level only.

EXPORTS:
- SystemStatus
- BackupStatus
- systemService

PROPS / TYPES:
interface SystemStatus {
  uptime: number
  cpuUsage: number
  memoryUsage: number
  diskUsage: number
  networkLatency: number
}
interface BackupStatus {
  lastBackup: string
  nextBackup: string
  status: 'success' | 'failed' | 'in_progress'
  size: number
}

FEATURE STATUS:
□ TODO/FIXME quotes:
   "// TODO: Implement API call when backend endpoint is available"
   "// TODO: Implement API call when backend endpoint is available"
   "// TODO: Implement API call when backend endpoint is available"
→ STATUS: PARTIAL

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/admin-mfe/lib/services/tenants.service.ts
MFE: admin-mfe
TYPE: Service
LINES: 211
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Tenants Service Service layer for tenant (company) management operations. Platform Admin can only: - Create companies - Suspend/delete companies - View company data (READ-ONLY) Tenant operational tasks (user management, settings, etc.) are NOT handled here.

EXPORTS:
- Tenant
- CreateTenantPayload
- TenantsListParams
- TenantsListResponse
- tenantsService

PROPS / TYPES:
interface Tenant {
  id: string
  name: string
  domain: string
  email: string
  phone?: string
  status: 'active' | 'inactive' | 'suspended'
  plan: string
  users?: number
  createdAt: string
  lastActive?: string
  revenue?: number
  address?: {
  street?: string
  city?: string
  state?: string
  country?: string
  pincode?: string
  }
  modules?: string[]
  timezone?: string
  currency?: string
  language?: string
  dateFormat?: string
}
interface CreateTenantPayload {
  name: string
  email: string
  subdomain?: string
  phone?: string
  plan: string
  modules?: string[]
  address?: {
  street?: string
  city?: string
  state?: string
  country?: string
  pincode?: string
  }
  timezone?: string
  currency?: string
  language?: string
  dateFormat?: string
  primaryContact?: string
}
interface TenantsListParams {
  search?: string
  status?: string
  page?: number
  limit?: number
}
interface TenantsListResponse {
  data: Tenant[]
  total: number
  page: number
  limit: number
  totalPages: number
}

INTERNAL IMPORTS:
- ../api

FEATURE STATUS:
□ TODO/FIXME quotes:
   "// TODO: Implement API call when backend endpoint is available"
   "// TODO: Implement API call when backend endpoint is available"
   "// TODO: Implement API call when backend endpoint is available"
→ STATUS: PARTIAL


--- ADMIN-MFE DEEP AUDIT COMPLETE: 25 files ---


---

# CRITICAL FILES — MANUAL DEEP DIVES

Files in this section were read line-by-line and analyzed by hand. Each entry reflects the actual code behavior, not regex extraction.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/middleware.ts
MFE: shell
TYPE: Middleware (Next.js edge)
READ METHOD: MANUAL — LINE BY LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
The single edge gate for every request entering the shell app. It decides whether the user is authenticated before the page renders. Despite its prominence, it explicitly does NOT enforce per-route ACL or role-based access — the leading comment says "authentication only (no permission / role route ACL). Route and feature access is enforced client-side via hasPermission() + backend APIs." If deleted, every protected page would silently render without an auth check (browser would see them) until the per-page guards kick in.

WHAT IT ACTUALLY DOES (step by step):
1. **Skip non-page paths**: bails out early for `/_next/`, `/api/`, `/favicon.ico`, `/sw.js`, `/manifest.json`, and any static asset extension (png/jpg/svg/woff/css/js/etc.). These never hit the auth check.
2. **Allow public routes**: returns `NextResponse.next()` for an explicit hardcoded list — `/`, `/auth/login`, `/auth/register`, `/auth/forgot-password`, `/auth/reset-password`, `/auth/change-password`, `/login`, `/register`, `/forgot-password`, `/reset-password`, `/test-login`, `/access-denied`, `/api/health`, `/manifest.json`. Notably both `/auth/login` and bare `/login` are listed — that's a duplicate route surface.
3. **Read cookies**: pulls `access_token` and `refresh_token` from cookies.
4. **Refresh-token recovery**: if no `access_token` but has `refresh_token`, calls `refreshAccessTokenViaRefreshToken()` which POSTs to `${apiBase}/api/auth/refresh-token` (and fallback `/api/auth/refresh`) with both `refreshToken` and `refresh_token` keys (defending against either backend naming).
5. **Cookie-dropped fallback**: if still no access_token but refresh_token exists, sets header `x-auth-needs-refresh: 1` and lets the page render anyway, expecting client-side refresh flow to recover. This is a workaround for "oversized cookie on localhost".
6. **Redirect to login**: if no access_token at all, builds `/auth/login?returnUrl=<original>` and 302s.
7. **Mock-token rejection**: if the token starts with `mock_access_token_` or `mock_`, logs `❌ SECURITY: Mock tokens are not allowed` and redirects to login.
8. **Profile validation**: `validateJWTToken()` calls `${apiBase}/api/auth/profile` (then `auth/me`, then `v1/auth/profile`, then `v1/auth/me` — four candidate endpoints, first-success wins) with `Authorization: Bearer <token>` and `X-Tenant-Id: <jwt.tenantId>`. 5-second timeout per endpoint.
9. **JWT fallback**: if backend profile is unreachable, decodes the JWT payload locally and builds a minimal `user = { id, email, role }` from claims (`sub`, `userId`, `employeeId`, `email`, `preferred_username`, etc.).
10. **Dev fallback**: if even JWT decode fails, in non-production env returns hardcoded `{ id: 'dev-user', role: 'admin', email: 'dev@localhost' }`. **This is a security risk in any non-production environment** — anyone with a malformed token gets admin access.
11. **Role normalization**: `normalizeUserRoleField()` reconciles `role` / `roles[]` / `roleName` / `realm_access.roles` / `authorities[]` to a single string. Handles Keycloak-style payloads.
12. **Must-change-password flag**: if JWT or user object has any of `mustChangePassword`, `force_change_password`, `force_change_on_first_login`, `passwordTemporary`, `password_temporary`, `isFirstLogin`, redirects to `/auth/change-password` unless already there.
13. **Cookie rotation**: if tokens were refreshed in step 4, writes new `access_token` (7d maxAge) and `refresh_token` (30d maxAge) cookies with `httpOnly`, `sameSite: strict` (or `lax` on localhost), `secure` based on env.
14. **Inject identity headers**: sets `x-user-id`, `x-user-role`, `x-user-email` on the response so downstream server components / API routes can read user identity without re-decoding the token.

EXPORTS:
- `middleware(request: NextRequest): Promise<NextResponse>` — default Next.js middleware
- `config = { matcher: ['/:path*'] }` — runs on every URL

API CALLS:
┌─ METHOD: POST
│  ENDPOINT: `${apiBase}/api/auth/refresh-token` (with fallback `${apiBase}/api/auth/refresh`)
│  TRIGGER: access_token cookie missing AND refresh_token present
│  PAYLOAD: `{ refreshToken, refresh_token }` (sends both field names)
│  RESPONSE: extracts `data.accessToken | data.access_token`, optional `data.refreshToken | data.refresh_token`
│  ERROR HANDLING: silent — falls through to login redirect if all candidates fail
└─ STATUS: REAL

┌─ METHOD: GET
│  ENDPOINT: `${apiBase}/api/auth/profile` (+ `/auth/me`, `/v1/auth/profile`, `/v1/auth/me` fallbacks)
│  TRIGGER: every authenticated page request
│  PAYLOAD: none — Authorization: Bearer + X-Tenant-Id header
│  RESPONSE: `data.user` or `data` or `user` or root — picks the first object with `role/email/id`
│  ERROR HANDLING: on all-fail, attempts JWT-payload-only user; on dev env, returns hardcoded admin
└─ STATUS: REAL (but with dangerous dev fallback)

FEATURE STATUS:
□ Mock data: NONE in middleware itself, but **dev fallback returns `{ id: 'dev-user', role: 'admin' }`** when backend unreachable
□ console.log: yes — `🔍 [Middleware]`, `❌`, `⚠️` logs
□ Hardcoded values: 5-second timeout per profile endpoint; 8-second timeout for refresh; cookie maxAges 7d/30d
□ Has 11 hardcoded public routes — adding a new public page requires editing this list

→ STATUS: COMPLETE (production-functional)

🔍 NOTABLE:
- Profile endpoint discovery (4 candidates) is defensive — suggests backend has been moved or proxied multiple times.
- The `decodeJWT()` helper handles BOTH `Buffer` (Node runtime) and `atob` (Edge runtime) — runs on edge.
- `normalizeUserRoleField()` has 4 layers of fallback for role extraction — implies multiple identity providers (Keycloak roles, flat string role, role as object).

⚠️ WARNING:
- **Dev fallback at line 253 + 325**: returns hardcoded admin user `{ id: 'dev-user', role: 'admin' }` when backend can't validate. Only `NODE_ENV !== 'production'` guards it. If a staging env gets misconfigured `NODE_ENV`, ANY token shape grants admin.
- **No CSRF**: refresh-token POST has no CSRF protection (it's a same-origin call but worth noting).
- **`matcher: ['/:path*']`** runs on EVERY URL — including images/static assets. The early bailout handles them but adds per-request overhead.

💎 HIDDEN GEM:
- The `x-user-id` / `x-user-role` / `x-user-email` response headers are set on every authenticated request — downstream RSC/Server Components can read these without re-decoding the JWT. Don't see anything that consumes them in shell/app/page.tsx, so this signal may be under-used.

NOTES:
- Note the comment "Avoid login redirect loop when access_token cookie gets dropped (commonly oversized cookie on localhost)" — there's a real-world bug being worked around here.
- `4 changePasswordPaths` list at line 434 has a bug: it includes `/auth/login` and `/auth/logout` — meaning a user with `mustChangePassword` flag can navigate to login/logout and never be forced to change. That may be intentional (logout to switch users) but should be reviewed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/contexts/TenantContext.tsx
MFE: shared
TYPE: Context (Security-critical)
READ METHOD: MANUAL — LINE BY LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
The app-level guard that enforces multi-tenant isolation in the browser. After middleware lets a request through, this provider re-derives the tenant from the JWT on the client, refuses to render the app if tenant resolution fails, and actively detects tenant changes (other tabs, token rotation) — forcing a hard reload if anything inconsistent is observed. If deleted, MFE pages would render against potentially-mismatched tenant data; cross-tenant data leakage becomes possible.

WHAT IT ACTUALLY DOES (step by step):
1. **Bootstrap**: `useLayoutEffect` sets `hasMounted = true` after first commit so SSR and first client paint always match (avoids hydration mismatch).
2. **Initial resolution**: on mount, reads token from `getAccessToken()`. If absent AND on a public route (`/`, `/auth/*`), no-ops. Otherwise resolves tenant from token via `resolveTenantFromToken()`.
3. **On token expiry**: if `resolveTenantFromToken` throws `TOKEN_EXPIRED`, calls `refreshAccessTokenSingleFlight()` (a singleton refresh promise to avoid concurrent refresh attempts), then re-resolves. If refresh returns `invalid_refresh`, sets error state and clears tenantInfo.
4. **Cross-tab listener**: registers `window.addEventListener('storage', ...)` — if `access_token` changes in another tab, **hard-reloads the page**. Same for `user_data`. This is paranoid but correct — prevents users from being in two different tenants in two tabs.
5. **Periodic re-validation** (every 30 seconds): re-reads current token. If removed entirely, calls `redirectToShellLogin()`. If changed (refresh happened mid-session), re-resolves. If the resolved `tenantId` differs from `lastTenantIdRef.current`, **logs SECURITY error and hard-reloads** the page.
6. **Token-expired refresh-and-retry**: in the 30s interval, expired tokens trigger `refreshAccessTokenSingleFlight()`; on `invalid_refresh`, redirects to login UNLESS env var `NEXT_PUBLIC_DISABLE_AUTO_LOGOUT_ON_REFRESH_FAILURE` is `'false'` (default is to NOT logout — `DISABLE_AUTO_LOGOUT_ON_REFRESH_FAILURE = true` by default, line 33-35).
7. **Render gating**: returns one of: children (during SSR / hydration / public route / success), a "Redirecting to login..." div, or a full-screen error card with "Clear Session & Login" button that calls `localStorage.clear() + redirectToShellLogin()`.
8. **Three exported hooks**: `useTenantContext()` throws if used outside provider; `useTenantId()` throws if `tenantId` is missing (fail-fast); `useTenantIdSafe()` returns `null` on either.

EXPORTS:
- `TenantProvider({ children, allowSuperAdminWithoutTenant? }): JSX.Element` — wraps the app
- `useTenantContext(): TenantContextValue` — throws if outside provider
- `useTenantId(): string` — throws if no tenant
- `useTenantIdSafe(): string | null`

PROPS / TYPES / INTERFACES:
```ts
interface TenantContextValue {
  tenantInfo: TenantInfo | null
  isLoading: boolean
  error: TenantResolverError | null
  refetchTenant: () => void
}
interface TenantProviderProps {
  children: React.ReactNode
  allowSuperAdminWithoutTenant?: boolean   // shell=true, MFEs=false
}
```

STATE:
- `tenantInfo: TenantInfo | null` — resolved tenant or null
- `isLoading: boolean` — until first resolution completes
- `error: TenantResolverError | null` — set when resolution fails non-transiently
- `shouldRedirectToLogin: boolean` — escape hatch for hooks-rules-compatible redirect
- `hasMounted: boolean` — gates render branches until after hydration
- `lastTokenRef: useRef<string|null>` — diff against current token in 30s tick
- `lastTenantIdRef: useRef<string|null>` — detect tenant mutation under same token

INTERNAL IMPORTS:
- `../lib/tenant-resolver` — `resolveTenantFromToken`, `TenantInfo`, `TenantResolverError`, `TenantResolutionError`
- `../lib/auth-redirect` — `redirectToShellLogin` (lazy-loaded via dynamic import in authStore but static here)
- `../lib/auth/tokenManager` — `getAccessToken` (single source of truth for token reads)
- `../lib/auth/refreshManager` — `refreshAccessTokenSingleFlight`

FEATURE STATUS:
□ Mock data: NONE
□ TODOs: NONE
□ console.log: yes — `[TenantContext] Token changed in another tab - reloading`, `SECURITY: Tenant changed`, etc. — security trace logging
□ Notable env-driven safety toggle: `NEXT_PUBLIC_DISABLE_AUTO_LOGOUT_ON_REFRESH_FAILURE` defaults to `true` (don't auto-logout) — comment marks it `TEMP SAFEGUARD` (line 31)
→ STATUS: COMPLETE

🔍 NOTABLE:
- Uses `useLayoutEffect` instead of `useEffect` for the `hasMounted` flag — runs after DOM commit but before paint, so loading/error UI never flashes during the hydration pass. Genuine SSR-aware design.
- The 30s interval doesn't just CHECK the token, it actively RESOLVES tenant fresh and compares — catches tenant-mutation attacks even if token signature is valid.
- Single-flight refresh (`refreshAccessTokenSingleFlight()`) avoids the classic "10 tabs all firing refresh at the same time → backend nuke" problem.

⚠️ WARNING:
- The `TEMP SAFEGUARD` toggle (line 31-35) is concerning: by default, refresh failure does NOT log the user out, just keeps them in a loading-ish state. Intended as a workaround for a bug, but if the bug is fixed, this var needs to flip. There's no follow-up tracking.
- **Hard reload on cross-tab token change** loses any unsaved form state in other tabs. Acceptable for security, but worth noting for UX.

💎 HIDDEN GEM:
- `useTenantIdSafe()` exists but I haven't seen it used in any pages we've audited so far. Most code uses `useTenantId()` which throws. The safe variant is a discoverable utility for components that need to render-without-tenant (e.g. login pages embedded in iframes).

NOTES:
- This is one of the best-engineered files in the whole codebase. Security-paranoid, hydration-aware, defensive against concurrent flows. Treat as load-bearing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/stores/authStore.ts
MFE: shared
TYPE: Store (Zustand, security-critical)
READ METHOD: MANUAL — LINE BY LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
The global auth store. Holds `user`, `token`, `refreshToken`, `isAuthenticated`, `isReady`. Persisted to localStorage via `zustand/middleware/persist`. The `setAuth()` action is the single chokepoint for landing user identity in memory after login — and the file goes to great lengths to enforce tenant isolation as a security invariant. If deleted, every MFE breaks (this is the most-imported store in the system).

WHAT IT ACTUALLY DOES (step by step):
1. **Synchronous bootstrap** (lines 84-144): runs in the factory closure, BEFORE Zustand returns the initial state. Reads token + user JSON from `localStorage`, resolves tenant from the token (or from user payload as fallback), constructs a `User` object with permissions merged from JWT claims (`mergePermissionsFromJwtPayload`), and seeds `initialAuth = { user, token, refreshToken, isAuthenticated: true }` and `initialIsReady = true`. This means MFEs reading the store on first render get an already-authenticated state — no flash of unauthenticated content.
2. **`setAuth(user, token, refreshToken)`**: rejects any token containing `mock` or starting with `mock-` (line 177). Resolves tenant from token; falls back to user-object tenantId if backend forgot to include the claim (dev-only warning logged). If neither yields a tenant, refuses to set auth and returns silently with `❌ [authStore] Cannot set auth: Failed to resolve tenant`. Else merges JWT-claim permissions into the user, sets state, and persists to localStorage via `tokenManager` (single source of truth for keys).
3. **`setToken(token)`** and **`setRefreshToken(token)`**: thin wrappers; the refresh setter also rejects mock tokens.
4. **`logout()`**: clears state AND calls `clearAllAuthStorage()` (which wipes all 5 access-token storage key variants + 2 refresh-token variants).
5. **`waitForAuth()`**: returns a Promise that resolves when `isReady = true`. Used by MFEs that mount before bootstrap completes.
6. **`onRehydrateStorage()` callback** (lines 297-399): runs on every Zustand rehydration. Cleans mock tokens; validates tenant consistency between token and persisted user; on tenant mismatch, hard-clears auth and redirects to shell login via dynamic import of `auth-redirect`. Has fallback path for platform-super-admin tokens that have no tenantId claim — those are allowed if their JWT contains `PLATFORM_SUPER_ADMIN_IDENTITY_CODES`.
7. **`syncAuthFromBrowserStorageIfNeeded()`** (exported separately, line 408): late-binding sync used by MFE NavigationContextHandlers that write storage AFTER the store initializes — calls `setAuth()` if storage has fresh tokens but store hasn't picked them up.

EXPORTS:
- `useAuthStore` (default export from `create<AuthState>()(...)`)
- `useAuth()` — backward-compat hook returning destructured store
- `syncAuthFromBrowserStorageIfNeeded(): void` — sync helper
- `interface User`, `interface AuthState` (implicit from generic)

PROPS / TYPES / INTERFACES:
```ts
interface User {
  id: string
  email: string
  name: string
  role: string
  permissions: string[]
  tenantId: string  // REQUIRED — security invariant
  avatar?, lastLogin?
  employeeId?, employee_id?    // alias support
  storeId?, storeName?, companyId?, companyName?
  modules?: Array<string | { id?: string }>
  permRev?: number
}
interface AuthState {
  user: User | null
  token, refreshToken: string | null
  isAuthenticated: boolean
  loading: boolean
  isReady: boolean
  setUser, setToken, setRefreshToken, setAuth, logout, setLoading: ...
  waitForAuth: () => Promise<void>
  normalizeRole: (role) => string | null
}
```

STATE:
The store itself IS the state. Persisted keys: `user, token, refreshToken, isAuthenticated` (excludes `loading, isReady`).

INTERNAL IMPORTS:
- `../lib/tenant-resolver` — `extractTenantIdFromClaims, normalizeTenantIdValue, resolveTenantSafe`
- `../lib/auth/tokenManager` — `clearTokens, getAccessToken, getRefreshToken, readUserDataJson, setAccessToken, setRefreshToken, setUserDataJson`
- `../lib/permissions` — `mergePermissionsFromJwtPayload, parseEffectiveCodesFromPermissionPayload, effectivePermissionSet, hasAnyPermission, hasWildcard, PLATFORM_SUPER_ADMIN_IDENTITY_CODES`
- `../lib/auth-redirect` (dynamic, only on tenant-mismatch logout path)

FEATURE STATUS:
□ Mock data: NONE — actively REJECTS mock tokens at 3 places (setAuth, setRefreshToken, onRehydrate)
□ console.log: yes — 7+ security trace lines. Some are `console.warn` for security events, `console.error` for tenant mismatch.
□ TODOs: NONE explicit, but several `// SECURITY:` comments mark invariants.
□ Mock vars: NONE
→ STATUS: COMPLETE

🔍 NOTABLE:
- The factory-closure bootstrap (the IIFE-style initialization before `return { ... }`) is unusual for Zustand — typically you'd let `persist` handle hydration. This bypasses the async rehydration race entirely and gives the store a hot start on every page load.
- `mergePermissionsFromJwtPayload` is called on EVERY state change involving the token — meaning the user's permissions are always re-derived from the current JWT, not trusted from localStorage. Defense against an attacker editing `user_data` directly in DevTools.
- `tenantKeysMatch()` does case-insensitive comparison — backend casing was apparently inconsistent.

⚠️ WARNING:
- The `merge` callback returns `currentState` as-is when fresh login is detected — but the comment `console.log('✅ [authStore] Fresh login state detected, skipping rehydration')` runs on every fresh-login → persist round-trip. That's a benign console.log but it's noisy in production logs.
- **Platform-super-admin without tenantId** is allowed (line 322-346) — relies on permission-code allowlist `PLATFORM_SUPER_ADMIN_IDENTITY_CODES`. If that list is wrong or compromised, any user matching those codes bypasses tenant validation.

💎 HIDDEN GEM:
- `syncAuthFromBrowserStorageIfNeeded()` is a public helper but I haven't seen any caller of it in the routes we've audited so far. It's the escape hatch for MFEs whose context handlers write storage after init — possibly under-used, possibly orphaned.

NOTES:
- The store has THREE places that drop auth/redirect to login: `setAuth()` (silent fail on no-tenant), `onRehydrateStorage()` (tenant mismatch), and consumers using `logout()`. Make sure these all converge — they currently do via `clearAllAuthStorage` + `getShellLoginUrl()`.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/auth-redirect.ts
MFE: shared
TYPE: Util (auth-critical)
READ METHOD: MANUAL — LINE BY LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
The cross-MFE "kick the user back to login" utility. Used everywhere a 401 or tenant-resolution failure happens. Two big jobs: (1) build the correct absolute shell login URL even when the env has a stale ALB hostname, (2) wipe every known auth storage key before redirecting. If deleted, every MFE would have its own logout/redirect duplicated, leading to inconsistent storage cleanup and broken cross-origin returns.

WHAT IT ACTUALLY DOES (step by step):
1. **`resolveUrlToCustomDomain(envUrl, requestOrOrigin)`**: if env var is an internal AWS ALB hostname (`*.elb.amazonaws.com`) but the user is currently on a custom domain (`*.etelios.com`), rewrites the env URL to use the custom domain. This keeps the URL bar on `app.etelios.com` even when env was misconfigured with the raw ALB host.
2. **`getShellUrlBase(requestUrl?)`**: reads `NEXT_PUBLIC_SHELL_URL`, rejects literal `${VAR}` template strings (catches Docker env interpolation failures), falls back to `http://localhost:3000` if missing/invalid, and applies `resolveUrlToCustomDomain` if a request URL is available.
3. **`getShellLoginUrl(currentUrl?, requestUrl?)`**: builds an absolute URL `<shellBase>/auth/login?returnUrl=<currentUrl>` using `new URL()` (required for Edge Runtime — no string concat). If currentUrl is relative, makes it absolute against shellBase first. On any URL parse error, returns bare `${shellBase}/auth/login` (graceful fallback).
4. **`redirectToShellLogin(currentUrl?)`**: the destructive operation. Wipes 7 storage keys (`access_token, accessToken, auth_token, auth-token, token, refresh_token, refreshToken`) from BOTH localStorage and sessionStorage. Also removes `user_data`, `userData`, `userRole`, `user_role`. Calls `useAuthStore.getState().logout()` if available. Then assigns `window.location.href = loginUrl`.
5. **`isTokenFormatValid(token)`**: returns false if null, starts with `mock_`, isn't a 3-part JWT, or shorter than 20 chars. Used by auth checks throughout.
6. **`validateJWTToken(token)`**: alternative to middleware's validator — for client-side use. Decodes payload, attempts `${apiBase}/api/auth/profile` (single endpoint, not the 4-candidate fan-out the middleware uses), 5-second timeout. On dev + backend-unavailable, falls back to JWT-decoded user. On production-no-config, returns null.

EXPORTS:
- `getShellLoginUrl(currentUrl?, requestUrl?): string`
- `redirectToShellLogin(currentUrl?): void` — clears storage, navigates
- `isTokenFormatValid(token: string | null): boolean`
- `validateJWTToken(token: string): Promise<any>`

API CALLS:
┌─ METHOD: GET
│  ENDPOINT: `${apiBase}/api/auth/profile` (single, no fallbacks unlike middleware)
│  TRIGGER: `validateJWTToken(token)` called by client-side flows
│  RESPONSE: `result.data || result.user || result` — picks first object with user shape
│  ERROR HANDLING: 5s AbortController timeout; on error, dev returns JWT-decoded fallback, prod returns null
└─ STATUS: REAL (but with dev-fallback)

FEATURE STATUS:
□ Mock data: NONE — rejects mock tokens, falls back to dev-decoded JWT user only in `NODE_ENV !== 'production'`
□ console.log: yes — `🔐 Redirecting to Shell login:`, `⚠️ Failed to construct returnUrl`, etc.
□ TODOs: NONE
□ Hardcoded values: 5s timeout for auth profile; 7 token-key variants; `http://localhost:3000` fallback shell URL
→ STATUS: COMPLETE

🔍 NOTABLE:
- The ALB→custom-domain rewrite is a real production fix — the team has clearly hit "user lands on internal AWS hostname after login" before. Solid defensive engineering.
- Wiping 7 token-key variants is the kind of cleanup that prevents zombie auth state when migrating between keys.

⚠️ WARNING:
- **Dev fallback** in `validateJWTToken()` is identical to middleware's: hardcoded `{ id: 'dev-user', role: 'admin' }` when no backend AND non-production. Two redundant security holes — same root cause as middleware.
- `getShellUrlBase()` ultimately falls back to `http://localhost:3000` if env is unconfigured. In a misconfigured staging deployment, the user would be redirected to `localhost:3000/auth/login` — a 404 from their perspective.

NOTES:
- The function `validateJWTToken` is duplicated in 3 places: shell middleware (full version), this file (client version), and `packages/shared/src/lib/permissions.ts` (claims-only version). They should be consolidated.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/rbac.ts
MFE: shared
TYPE: Util (RBAC types + adapter)
READ METHOD: MANUAL — LINE BY LINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Defines the legacy resource/action permission model (e.g. `attendance:read`, `payroll:admin`) and provides ONE function — `canAccess(user, resource, action)` — that delegates to `permissions.ts`'s `userCanAccessResourceAction`. The file is a thin wrapper that exists for backward compatibility; the real permission logic now lives in `permissions.ts` against effective permission codes derived from the JWT.

WHAT IT ACTUALLY DOES (step by step):
1. Declares 15 resource names (`attendance`, `roster`, `time-tracking`, `payroll`, `performance`, `goals`, `tasks`, `leaves`, `employees`, `training`, `benefits`, `compliance`, `reports`, `settings`) and 4 actions (`read`, `write`, `delete`, `admin`).
2. Declares 8 user roles (`super-admin`, `tenant-admin`, `admin`, `hr`, `manager`, `employee`, `moc`, `module-owner`).
3. `getPermissionsForRole(role)` is **deprecated** — comment explicitly says "Backend no longer exposes a static role→permission map. Returns []." It exists to satisfy old imports.
4. `canAccess(user, resource, action)` — calls into `permissions.ts`. That function checks the user's `permissions[]` array (which was merged from JWT claims by `authStore.mergePermissionsFromJwtPayload`).

EXPORTS:
- `type PermissionAction = 'read' | 'write' | 'delete' | 'admin'`
- `type PermissionResource = 'attendance' | 'roster' | ...` (15 values)
- `interface Permission { resource, action }`
- `type UserRole = 'super-admin' | 'tenant-admin' | ...` (8 values)
- `getPermissionsForRole(role: UserRole): Permission[]` — deprecated, returns `[]`
- `canAccess(user, resource, action): boolean`

FEATURE STATUS:
□ TODOs: NONE
□ Mock data: NONE
□ Deprecated function `getPermissionsForRole` still exported — anyone calling it gets empty array
□ console.log: NONE
→ STATUS: PARTIAL (legacy adapter, deprecated function still in place)

🔍 NOTABLE:
- The fact that `getPermissionsForRole` exists at all but returns `[]` suggests there ARE still callers somewhere — they all silently get "no permissions" and presumably fail-close. That's a hidden source of "feature works in dev but not in prod" issues. Search for usages and remove.

⚠️ WARNING:
- The role union includes `'moc'` and `'module-owner'` which don't appear elsewhere we've audited. May be legacy / aspirational roles that aren't fully wired.

NOTES:
- Real authorization logic lives in `packages/shared/src/lib/permissions.ts`. This file is a 57-line shim.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/fetch-with-browser-auth.ts
MFE: shared
TYPE: Util (network-critical)
READ METHOD: MANUAL — read earlier in session
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
The fetch wrapper used by every authenticated API call across all MFEs. Injects `Authorization: Bearer <jwt>` and `X-Tenant-Id: <tenant>` headers on every browser-side request, while delegating to plain `fetch()` on the server. If deleted, every API call in every MFE loses authentication; everything 401s.

WHAT IT ACTUALLY DOES (step by step):
1. If `typeof window === 'undefined'` (server-side runtime — RSC, route handlers), passes through to native `fetch(input, init)` with no auth headers. Server code is expected to add its own auth via the proxy route handlers.
2. Browser-side: calls `getBrowserApiHeaders()` from `./browser-api-headers.ts`. That helper pulls the token via `getAccessToken()` (which scans 5 storage key variants in localStorage then sessionStorage, validating JWT shape and required claims). Then attempts to extract tenantId from the JWT payload (via `resolveTenantSafe`) or falls back to `useAuthStore.getState().user?.tenantId`.
3. Builds merged headers: auth headers first, then caller-provided headers on top (Headers instance, array, or plain object). Caller can override Content-Type if needed.
4. Special FormData case: removes `Content-Type` from merged headers when body is FormData, so the browser sets the correct multipart boundary automatically.
5. Returns `fetch(input, { ...init, credentials: 'include', headers: merged })`. The `credentials: 'include'` lets cookies flow on same-origin (and on cross-origin if CORS allows).

EXPORTS:
- `fetchWithBrowserAuth(input, init?): Promise<Response>` — single export

INTERNAL IMPORTS:
- `./browser-api-headers` — `getBrowserApiHeaders()`

FEATURE STATUS:
□ Mock data: NONE
□ TODOs: NONE
□ console.log: NONE — clean
→ STATUS: COMPLETE

🔍 NOTABLE:
- The server-side passthrough (no auth) is correct — server code is expected to add auth from request cookies, not from localStorage (which doesn't exist server-side).
- Header merge order is deliberate: caller-provided headers WIN over auth headers (caller can override Content-Type to `application/octet-stream` for example). The FormData branch is the one exception where auth helper takes priority.

NOTES:
- This is the foundation of every authenticated fetch in the codebase. Treat as load-bearing. Used by `salesOpticalOrdersApi`, the shared `customers/products/journalEntry` APIs we built, every MFE's BFF proxy POST, etc.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/lib/auth/tokenManager.ts
MFE: shared
TYPE: Util (auth-critical, storage layer)
READ METHOD: MANUAL — read earlier in session
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Single source of truth for auth token storage in the browser. Reads and writes both `localStorage` AND `sessionStorage` under a canonical key, while keeping read-side compat for 4 legacy key variants. Validates JWT shape and required claims before treating a stored value as a real token. If deleted, every MFE's reads of `getAccessToken()` break, and the auth store can't bootstrap.

WHAT IT ACTUALLY DOES (step by step):
1. Defines `ACCESS_KEYS = ['access_token', 'accessToken', 'token', 'auth_token', 'auth-token']`. Canonical write key: `access_token`.
2. Same for refresh: `REFRESH_KEYS = ['refresh_token', 'refreshToken']`. Canonical: `refresh_token`.
3. `getAccessToken()`: scans 5 access keys in localStorage first, then sessionStorage. For each candidate, validates: length > 20, doesn't contain "mock", and `hasRequiredAccessClaims(token)` is true (decodes payload and checks for `sub | userId | id`). Returns the first valid token or null.
4. `getAccessTokenForCrossOriginHandoff()`: same scan but RELAXED — accepts any 3-part JWT with non-empty segments, even without required claims. Used when shell hands off to an MFE via URL token-transfer and the JWT might lack the email/sub the strict reader requires.
5. `setAccessToken(token)`: writes to both `localStorage['access_token']` AND `sessionStorage['access_token']`, then DELETES the other 4 legacy keys from both storages. Migration-safe: any legacy keys are cleaned up on every write.
6. `getRefreshToken()`, `setRefreshToken()`: same pattern, less strict validation.
7. `readUserDataJson()` / `setUserDataJson()`: reads/writes `localStorage['user_data']` (with legacy `userData` fallback for reads).
8. `clearTokenKeysOnly()`: removes all 5+2 key variants from both storages. Does NOT touch `user_data`.
9. `clearTokens()`: calls `clearTokenKeysOnly()` plus removes `user_data` and `userData`.

EXPORTS:
- `ACCESS_TOKEN_STORAGE_KEYS: readonly string[]` — exported for diagnostics
- `getAccessToken()`, `setAccessToken(token)`, `getAccessTokenForCrossOriginHandoff()`
- `getRefreshToken()`, `setRefreshToken(token)`
- `readUserDataJson()`, `setUserDataJson(json)`
- `clearTokenKeysOnly()`, `clearTokens()`

FEATURE STATUS:
□ Mock data: NONE — rejects mock tokens via `isMockToken()` helper
□ TODOs: NONE
□ console.log: NONE
→ STATUS: COMPLETE

🔍 NOTABLE:
- Writing to BOTH localStorage AND sessionStorage means a logged-in user's session survives both browser-close (localStorage) and tab-close (sessionStorage). Trade-off: stale state in two places to clean up.
- `hasRequiredAccessClaims()` is more conservative than just JWT-shape validation — it requires at least one of `sub | userId | id`. Prevents accepting a JWT that's structurally valid but contains no identity (e.g. a refresh token leaked into the access slot).

NOTES:
- This module + `fetch-with-browser-auth.ts` + `browser-api-headers.ts` form the network-auth foundation. Together they're ~150 lines but underpin every authenticated request.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/api/customers.ts
MFE: shared
TYPE: API
READ METHOD: MANUAL — built collaboratively earlier in session
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Single source of truth for the customers domain. Promoted from `crm-mfe/core/api/crmCustomers{Reads,Mutations}Api.ts` during this session. Holds the canonical `Customer` and `CustomerInput` types (consumed by 9 pages across sales-mfe, crm-mfe, financial-mfe) and exports four CRUD wrappers that handle the Etelios success-envelope, throw on `success: false`, and uniformly unwrap `data | customers | <bare>` payload shapes. If deleted, all 9 consumer pages break compilation.

WHAT IT ACTUALLY DOES (step by step):
1. `resolveCustomersBaseUrl()` reads `NEXT_PUBLIC_CUSTOMERS_API_URL` first, falls back to `NEXT_PUBLIC_API_BASE_URL` + `/api/crm`. Throws on missing config (no silent default).
2. `requestJson(input, method, body?)` is the central HTTP helper. Attaches `Content-Type: application/json` ONLY when method is POST/PUT/PATCH and a body is provided (GET/DELETE go without). Calls `fetchWithBrowserAuth`. On `!res.ok`, throws with status text + body excerpt. On 204, returns `undefined`. Parses JSON; if `json.success === false`, throws with `json.message`. Otherwise returns the JSON for caller-side unwrapping.
3. `unwrapList(payload)` accepts: bare array, `{ data: [...] }`, or `{ customers: [...] }`. Throws on any other shape.
4. `unwrapItem(payload)` accepts: `{ data: {...} }`, `{ customer: {...} }`, or bare object.
5. `fetchCustomers(query?)` — GET `/customers?search=<query>` if query.length ≥ 1, else `/customers`.
6. `fetchCustomerById(id)` — GET `/customers/<encoded-id>`. Throws if `!id`.
7. `createCustomer(data)` — POST `/customers` with body. Returns unwrapped item.
8. `deleteCustomer(id)` — DELETE `/customers/<encoded-id>`.

EXPORTS:
- `type CustomerType = 'Individual' | 'Corporate'`
- `type Gender = 'Male' | 'Female' | 'Other'`
- `type CustomerActivityStatus = 'active' | 'inactive' | 'vip' | 'new'`
- `interface CustomerInput { fullName, phone, email?, customerType, streetAddress?, city, state, pinCode, gstin?, preferredStore?, dob?, gender? }`
- `interface Customer extends CustomerInput { id, customerId?, company?, status?, location?, lastOrder?, avatar?, totalOrders?, lifetimeValue?, loyaltyPoints?, avgOrderValue?, totalSpent?, returnsCount?, lastPurchaseAmount?, preferences?, tags?, source?, notes?, lastVisit?, walletBalance?, createdAt?, updatedAt? }`
- `fetchCustomers, fetchCustomerById, createCustomer, deleteCustomer`

API CALLS:
┌─ METHOD: GET    │  ENDPOINT: `${BASE}/customers?search=<q>`    │  TRIGGER: fetchCustomers
└─ STATUS: REAL
┌─ METHOD: GET    │  ENDPOINT: `${BASE}/customers/${id}`        │  TRIGGER: fetchCustomerById
└─ STATUS: REAL
┌─ METHOD: POST   │  ENDPOINT: `${BASE}/customers`              │  PAYLOAD: CustomerInput
└─ STATUS: REAL
┌─ METHOD: DELETE │  ENDPOINT: `${BASE}/customers/${id}`        │  TRIGGER: deleteCustomer
└─ STATUS: REAL

FEATURE STATUS:
□ Mock data: NONE — explicitly removed in this session
□ TODOs: NONE
□ console.log: NONE
→ STATUS: COMPLETE

🔍 NOTABLE:
- The Etelios envelope check at `json.success === false` only triggers a throw on EXPLICIT false. A response missing the `success` key entirely is treated as success — that's correct for backends that return bare data.

NOTES:
- This file is the template for the products and journalEntry shared APIs (same shape).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/api/products.ts
MFE: shared
TYPE: API
READ METHOD: MANUAL — built collaboratively earlier in session
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Companion to customers.ts for the products domain. Built during the products migration. Calls **same-origin `/api/products`** (not a cross-origin backend URL) — each MFE provides its own proxy route handler that forwards to the inventory-service at `<base>/api/inventory/products`. The endpoint convention is a deliberate departure from the customers domain (which calls the CRM service directly) to match the architecture preference documented in CLAUDE.md ("Every MFE has Next.js API route handlers in app/api/. These handlers proxy to the real backend.").

EXPORTS:
- `type ProductStatus = 'in_stock' | 'low_stock' | 'out_of_stock'`
- `interface Product { id, name, sku?, category?, brand?, price?, stock?, status?, image?, description?, barcode?, createdAt?, updatedAt? }`
- `fetchProducts(query?: string): Promise<Product[]>`
- `fetchProductById(id: string): Promise<Product>`

API CALLS:
┌─ METHOD: GET │ ENDPOINT: `/api/products?search=<q>` (same-origin) │ STATUS: REAL
┌─ METHOD: GET │ ENDPOINT: `/api/products/${id}` (same-origin)      │ STATUS: REAL

INTERNAL IMPORTS:
- `../lib/fetch-with-browser-auth`

FEATURE STATUS:
□ Mock data: NONE
□ Has list/detail only — no mutations exposed (the POS catalogue page is read-only)
→ STATUS: COMPLETE

🔍 NOTABLE:
- The Product type makes everything except `id, name` optional. That's intentional: backend contract is unconfirmed at write time, so we type-conservatively and let consumers narrow with `?? defaults`.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shared/src/api/journalEntry.ts
MFE: shared
TYPE: API
READ METHOD: MANUAL — built collaboratively earlier in session
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Canonical types and read functions for the journal-entries domain. Consolidates three local interfaces that previously diverged across `financial/journal-entries/page.tsx`, `journal-entries/reports/page.tsx`, and `finance/journal-entry/page.tsx`. Same architectural pattern as products: same-origin `/api/journal-entries`, each MFE supplies its own proxy. The type system covers both the workflow-approval shape (used by tracking pages) AND the double-entry accounting shape (used by ledger entry page) — most fields optional because the two shapes are largely disjoint.

EXPORTS:
- `type JournalEntryType` — 10 values: MANUAL, AUTO, RECURRING, SYSTEM, ADJUSTMENT, CLOSING, REVERSAL, TEMPLATE, BUSINESS, FINANCIAL
- `type JournalEntryStatus` — 9 values: uppercase DRAFT/PENDING/APPROVED/POSTED/REJECTED/REVERSED AND lowercase draft/pending/posted (covers both observed ecosystems)
- `interface JournalLine { id, account, description, debit, credit }`
- `interface JournalEntry` — required: id, entryNumber, date, description, status; optional: type, amount, department, requester, approver, reference, lines, totalDebit, totalCredit, difference, approvalRequired, createdAt, updatedAt
- `fetchJournalEntries(query?), fetchJournalEntryById(id)`

API CALLS:
┌─ METHOD: GET │ ENDPOINT: `/api/journal-entries?search=<q>` │ STATUS: REAL
┌─ METHOD: GET │ ENDPOINT: `/api/journal-entries/${id}`      │ STATUS: REAL

FEATURE STATUS:
□ Mock data: NONE
□ The JournalEntryStatus union deliberately includes both uppercase AND lowercase variants — a workaround for the two ecosystems having different conventions
→ STATUS: COMPLETE

⚠️ WARNING:
- No proxy route handler at `/api/journal-entries/*` exists in financial-mfe yet (we created the products one but not this one). Calling `fetchJournalEntries()` today would 404. Flag for follow-up.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/core/api/salesOpticalOrdersApi.ts
MFE: sales-mfe
TYPE: API service (most complete domain in the repo)
READ METHOD: MANUAL — read earlier in session
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
The optical-orders backend client — the single best-built API service we've seen. 152 lines, no mock fallback, real timeouts, proper envelope handling, real error propagation. All seven optical-orders pages route through this. If deleted, the optical POS flow (the heart of Etelios) collapses.

WHAT IT ACTUALLY DOES:
1. Defines `OpticalOrderListFilters { page?, limit?, storeId?, customerId?, status?, paymentStatus?, dateFrom?, dateTo? }`.
2. Helper `qs(params)` — builds `?key=val&...` skipping undefined/null/empty values.
3. Helper `throwIfNotOk(res)` — extracts `json.message` if present, otherwise `HTTP <status>`, throws.
4. Seven functions, all using `salesMfeApiUrl()` (basePath-aware) + `fetchWithBrowserAuth` + 28-second `AbortSignal.timeout()`:
   - `fetchOpticalOrdersList(filters)` — GET `/api/sales/optical-orders?<filters>`
   - `fetchOpticalOrder(id)` — GET `/api/sales/optical-orders/:id`, reconciles `id || _id`
   - `fetchCustomerOpticalOrders(customerId, page, limit)` — GET `/api/sales/optical-orders/customer/:customerId?page&limit`
   - `postCreateOpticalOrder(payload)` — POST `/api/sales/optical-orders` with `Content-Type: application/json`
   - `patchOpticalOrderStatus(orderId, body)` — PATCH `/:id/status`
   - `patchOpticalOrderPayment(orderId, body)` — PATCH `/:id/payment`
   - `patchOpticalOrderCancel(orderId, reason?)` — PATCH `/:id/cancel` with `{ reason }`

EXPORTS:
- `OpticalOrderListFilters` (type)
- `fetchOpticalOrdersList, fetchOpticalOrder, fetchCustomerOpticalOrders`
- `postCreateOpticalOrder, patchOpticalOrderStatus, patchOpticalOrderPayment, patchOpticalOrderCancel`

API CALLS: 7 endpoints, all REAL, all behind sales-mfe's `/api/sales/[[...path]]/route.ts` BFF proxy.

INTERNAL IMPORTS:
- `@etelios/shared/lib/fetch-with-browser-auth`
- `@/lib/sales-mfe-base-path` — `salesMfeApiUrl`
- `@/types/opticalOrder` — `AddPaymentPayload, CreateOrderPayload, OpticalOrder, OpticalOrdersListResponse, UpdateStatusPayload`

FEATURE STATUS:
□ Mock data: ZERO
□ TODOs: NONE
□ Timeouts: 28s on every request (matches the BFF proxy convention)
□ Error envelope: `{ success: boolean, data?, message? }` — checked on every response
→ STATUS: COMPLETE

💎 HIDDEN GEM:
- The `id || _id` reconciliation in `fetchOpticalOrder` and `postCreateOpticalOrder` reveals the backend returns Mongo-style `_id` for some endpoints. The client normalizes silently — but only here, not in other API services. If the backend is consistent, this code is harmless; if it's not, other services may quietly accept missing IDs.

NOTES:
- This file should be the gold standard the rest of the codebase moves toward.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/hooks/useOpticalOrders.ts
MFE: sales-mfe
TYPE: Hook
READ METHOD: MANUAL — read earlier in session
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
Thin React Query layer over `salesOpticalOrdersApi`. Three hooks: `useOpticalOrders(filters)` for the list, `useOpticalOrder(id)` for the detail, `useCustomerOpticalOrders(customerId, page, limit)` for a customer's orders. Each maps filter args to a stable queryKey via `salesQueryKeys` and delegates queryFn to the corresponding service function. Sets `staleTime: OPTICAL_QUERY_STALE_TIME_MS` (defined in `@/constants/queryDefaults`). 

EXPORTS:
- `useOpticalOrders(filters?)`
- `useOpticalOrder(id?)` — `enabled: Boolean(id?.trim())`
- `useCustomerOpticalOrders(customerId?, page, limit)` — also enabled-gated
- alias: `useCustomerOrders = useCustomerOpticalOrders` (the "Day 5 doc name")

INTERNAL IMPORTS:
- `@/constants/queryDefaults` — `OPTICAL_QUERY_STALE_TIME_MS`
- `@/core/api/queryKeys` — `salesQueryKeys`
- `@/core/api/salesOpticalOrdersApi`

→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/hooks/useOpticalOrderMutations.ts
MFE: sales-mfe
TYPE: Hook
READ METHOD: MANUAL — read earlier in session
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
React Query mutations for the four optical-order writes: `useCreateOpticalOrder`, `useUpdateOpticalOrderStatus(orderId)`, `useAddOpticalOrderPayment(orderId)`, `useCancelOpticalOrder(orderId)`. Each `onSuccess` invalidates the order detail key + the orders list key, so the UI auto-refreshes after a write.

EXPORTS: 4 named hooks.

→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/hooks/useCreateOrder.ts
MFE: sales-mfe
TYPE: Hook (alias re-export)
READ METHOD: MANUAL — read earlier in session
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
6-line re-export — `export { useCreateOpticalOrder as useCreateOrder } from '@/hooks/useOpticalOrderMutations'`. Exists only to satisfy "Day 5 doc hook name". A textbook example of doc-driven naming creating thin alias files; could be inlined.

→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/core/api/shellAuthFormsApi.ts
MFE: shell
TYPE: API service (auth forms)
READ METHOD: MANUAL — read earlier in session
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
The three auth-form POSTs the shell exposes: login, register, change-password. Same-origin calls; each is a 5-7 line wrapper around plain `fetch()` with `credentials: 'include'`. No use of `fetchWithBrowserAuth` here because these calls happen BEFORE the user has a token (login, register) or with a session-only token (change-password from a temp session).

EXPORTS:
- `type ShellLoginFormBody = { email, password, rememberMe, tenantId? }`
- `postShellAuthLoginForm(body): Promise<Response>` — POST `/api/auth/login`
- `postShellAuthRegisterForm(body): Promise<Response>` — POST `/api/auth/register`
- `type ShellChangePasswordBody = { currentPassword, newPassword }`
- `postShellAuthChangePassword(body, extraHeaders): Promise<Response>` — POST `/api/auth/change-password`

API CALLS:
┌─ POST `/api/auth/login` — bodied with email/password/rememberMe/tenantId?
┌─ POST `/api/auth/register` — body unknown shape
┌─ POST `/api/auth/change-password` — body { currentPassword, newPassword } + caller-supplied headers (used to inject `Authorization: Bearer <temp_auth_token>` from session)

→ STATUS: COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/shell/app/api/auth/login/route.ts
MFE: shell
TYPE: Route handler (Next.js)
READ METHOD: MANUAL — read earlier in session
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
The same-origin POST endpoint the browser hits to log in. 6 lines total — purely a thin delegation to `proxyShellAuthLoginPost(request)` from `lib/shell-auth-login-proxy.ts`. The proxy is where the real backend forwarding + HttpOnly cookie setting happens.

EXPORTS:
- `POST(request: NextRequest)` — delegates to `proxyShellAuthLoginPost(request)`

INTERNAL IMPORTS:
- `@/lib/shell-auth-login-proxy` — `proxyShellAuthLoginPost`

→ STATUS: COMPLETE (delegation)

NOTES:
- Pattern repeats: Next.js convention forces a `route.ts` file at the URL path, and the team chose to keep these as 5-10 line delegations to actual proxy modules in `lib/`. Trade-off: more files but cleaner separation between routing concern and BFF logic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE: packages/sales-mfe/app/api/sales/[[...path]]/route.ts
MFE: sales-mfe
TYPE: BFF proxy (catch-all)
READ METHOD: MANUAL — read earlier in session
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PURPOSE:
The catch-all proxy that converts every same-origin `/api/sales/*` request into an authenticated backend call to `<NEXT_PUBLIC_API_BASE_URL>/api/sales/<tail>`. Handles auth header injection, tenant resolution, failover between two candidate base URLs, status-code-specific retry behavior, and a 28s timeout. All seven optical-orders endpoints flow through here. If deleted, the entire optical POS breaks; same for any other sales-service endpoint.

WHAT IT ACTUALLY DOES:
1. **Runtime**: `nodejs` (not edge) — needs Buffer/streams for arrayBuffer body buffering.
2. **forwardHeaders**: builds headers to send upstream. Content-Type only on non-GET/HEAD/OPTIONS. Resolves `Authorization` via `resolveAuthorizationForUpstream(req)` (checks Authorization header, then access_token cookie). Resolves `X-Tenant-Id` from the request headers OR the JWT in the request cookies, normalizes via `normalizeTenantIdForUpstream`. Passes through `X-Company-Id` and `If-Match` if present.
3. **proxy()**: builds candidate URLs from `getBackendApiUrl()` and `getApiBaseUrl()` (both env-derived, may be equal). On no candidates, returns `{ success: false, code: 'SALES_PROXY_CONFIG', message: 'API base URL is not configured' }` with status 503.
4. **Failover loop**: for each candidate URL, fetches with the forwarded headers and timeout. On 2xx/201/204, returns body + ETag header. On 4xx in `[400, 401, 403, 404, 409, 412, 422, 429]`, returns the response immediately UNLESS it's a 404 and we have more candidates to try. On 5xx or network error, continues to next candidate. After all candidates fail, returns `{ success: false, code: 'SALES_UPSTREAM', message: 'Sales service unavailable' }` with status 502 (production) or `lastStatus` (dev).
5. **Exported methods**: GET / POST / PUT / PATCH / DELETE — all 5 delegate to the same `proxy()` function with the dynamic `path?: string[]` segments.

INTERNAL IMPORTS:
- `@etelios/shared/lib/tenant-resolver` — `normalizeTenantIdForUpstream`
- `@/lib/sales-upstream-url` — `getBackendApiUrl, getApiBaseUrl, buildSalesUpstreamUrl`
- `@/lib/sales-bff-auth` — `resolveAuthorizationForUpstream, getTenantIdFromRequest`

→ STATUS: COMPLETE

💎 HIDDEN GEM:
- The `[400, 401, 403, 404, 409, 412, 422, 429]` allow-list for "return immediately" handling is precise — these are the codes where retrying with a different candidate URL won't help (it's a real client error, not a transient infra issue). 5xx and network errors fall through to next candidate.
- The 404-with-more-candidates exception lets the proxy try a fallback host for unknown paths — useful when the primary backend has moved.

NOTES:
- This is the architectural template for `app/api/products/[[...path]]/route.ts` we built in this session.


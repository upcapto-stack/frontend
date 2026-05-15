// Shared Library Exports

// Export all components
export * from './components';

// Export all hooks
export { useGlobalTheme, useLazyLoad, useOptimizedFetch } from './hooks';
export { useAuthReady } from './hooks/useAuthReady';
export { useAuthReadyClient } from './hooks/useAuthReadyClient';
export { usePermissions } from './hooks/usePermissions';
export { useAuth } from './hooks/useAuth';
export type { AuthState } from './hooks/useAuth';
export { useAuthClient } from './hooks/useAuthClient';

// Export all services
export * from './services';

// Export all types
export * from './types';

// Export all utils
export * from './utils';

// Export theme system
export * from './themes';

// Export design tokens
export * from './design';

// Export stores
export * from './stores';

// Export global theme components and hooks
export { GlobalThemeToggle, SimpleGlobalThemeToggle } from './components/GlobalThemeToggle';
// Note: useGlobalTheme is already exported from hooks

// Export navigation utilities
export { 
  getModuleUrl, 
  buildModuleUrl, 
  buildModuleAbsoluteUrl,
  navigateToModule, 
  getModuleReferrer, 
  navigateBackToReferrer 
} from './lib/cross-module-navigation';
export {
  REPORT_HUB_CATALOG,
  reportHubShellPath,
  type ReportHubCatalogEntry,
  type ReportHubPresentation,
} from './lib/report-hub-catalog';
export type { ModuleType } from './lib/cross-module-navigation';
export * from './config/routes';

// Export RBAC & backend permission codes
export * from './lib/permissions';
export {
  resolveShellReferrerUrl,
  resolveShellReferrerUrlFromBrowserStorage,
  hydrateUserPermissionsFromBrowserStorage,
  isShellMfeRedirectGatewayPath,
  type BrowserStoredUser,
} from './lib/shell-referrer-from-permissions';
export * from './lib/rbac';
export {
  refreshEffectivePermissionsFromBackend,
  ensureEffectivePermissionsLoaded,
} from './lib/permission-sync';
export { PermissionProvider } from './providers/PermissionProvider';
export { PermissionWrapper } from './components/auth/PermissionWrapper';
export {
  ProtectedByPermissions,
  type ProtectedByPermissionsProps,
} from './components/auth/ProtectedByPermissions';

// Export API utilities
export { default as apiClient, apiUtils, checkAPIHealth } from './lib/api-client';
export { classifyError, isNetworkError, isRetryableError } from './lib/api-error-classifier';

// Export token transfer utilities
export { getTokenBroadcastChannel, receiveTokenFromMFE, transferTokenToMFE } from './lib/token-transfer';
export { getShellLoginUrl, redirectToShellLogin, validateJWTToken, isTokenFormatValid } from './lib/auth-redirect';
export { storeTokenWithCode, exchangeCodeForToken, removeCodeFromUrl, hasCodeInUrl, getCodeFromUrl } from './lib/secure-token-transfer';
export type { ClassifiedError } from './lib/api-error-classifier';

// Export migration helpers
export { 
  getAuthToken, 
  getUser, 
  getRefreshToken, 
  isAuthenticated, 
  waitForAuthReady 
} from './lib/migration-helpers';

// Export layout
export * from './components/layout';

// Export multi-tenant security utilities
export { 
  resolveTenantFromToken, 
  resolveTenantSafe,
  normalizeTenantIdForUpstream,
  normalizeTenantIdValue,
  extractTenantIdFromClaims,
  TenantResolverError,
  TenantResolutionError 
} from './lib/tenant-resolver';
export type { TenantInfo } from './lib/tenant-resolver';
export { TenantProvider, useTenantContext, useTenantId, useTenantIdSafe } from './contexts/TenantContext';

// Attendance display (safe string from API objects e.g. { time, location, selfie })
export { toDisplayTime, toDisplayLocation, safeAttendanceDisplay } from './lib/format-attendance';
export { stripEmptyStringGpsFields } from './lib/attendance-request-sanitize';


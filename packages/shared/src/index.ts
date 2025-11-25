// Shared Library Exports

// Export all components
export * from './components';

// Export all hooks (except useAuth which is exported from stores)
export { useGlobalTheme, useLazyLoad, useOptimizedFetch } from './hooks';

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
  navigateToModule, 
  getModuleReferrer, 
  navigateBackToReferrer 
} from './lib/cross-module-navigation';
export type { ModuleType } from './lib/cross-module-navigation';
export * from './config/routes';

// Export RBAC
export * from './lib/rbac';
export { PermissionWrapper } from './components/auth/PermissionWrapper';

// Export layout
export * from './components/layout';


/**
 * Cross-Module Navigation Utilities
 * Helper functions for navigating between micro-frontends
 *
 * Production-ready: Uses environment variables for module URLs
 * Each module should be deployed on separate app services with their own URLs
 */
import type { ModuleType } from '../types/module';
export type { ModuleType };
/**
 * Get module URL from environment variables
 * In production, environment variables must be set for each module
 */
export declare function getModuleUrl(module: ModuleType): string;
/**
 * Build full URL for a module path
 * Handles both same-origin and cross-origin navigation
 * Avoids duplicate path segments (e.g. .../hrms + /hrms => .../hrms)
 */
export declare function buildModuleUrl(module: ModuleType, path: string): string;
/**
 * Navigate to a module path
 * Validates URL before navigation to prevent errors in production
 */
export declare function navigateToModule(module: ModuleType, path: string, params?: Record<string, string>): void;
/**
 * Get referrer for a module (for back navigation)
 */
export declare function getModuleReferrer(module: ModuleType): string | null;
/**
 * Navigate back to referrer module
 */
export declare function navigateBackToReferrer(module: ModuleType, fallbackPath?: string): void;

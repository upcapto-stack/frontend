/**
 * Cross-Module Navigation Utilities
 * Helper functions for navigating between micro-frontends
 */
import type { ModuleType } from '../types/module';
export type { ModuleType };
/**
 * Get module URL from environment variables
 */
export declare function getModuleUrl(module: ModuleType): string;
/**
 * Build full URL for a module path
 */
export declare function buildModuleUrl(module: ModuleType, path: string): string;
/**
 * Navigate to a module path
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

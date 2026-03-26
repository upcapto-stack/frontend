/**
 * @file Navigation SDK - Shell-Owned Navigation Coordination
 * @architecture Industry-standard MFE navigation with explicit intent system
 *
 * PROBLEM SOLVED (from forensic analysis):
 * - Section 1: Split-brain navigation ownership
 * - Section 3: Distributed navigation decisions
 * - Section 4: MFEs calling router.back() blindly
 * - Section 9: No centralized navigation contract
 *
 * DESIGN PRINCIPLES:
 * 1. Shell is the SINGLE navigation authority
 * 2. MFEs emit navigation INTENTS, Shell executes
 * 3. All cross-app navigation is explicit and trackable
 * 4. Browser history is managed by Shell only
 * 5. Deep URLs are preserved and recoverable
 */
/**
 * Navigation Intent - What the MFE wants to do
 * MFEs NEVER navigate directly, they emit intents
 */
export type NavigationIntent = {
    type: 'BACK_TO_SOURCE';
    context?: Record<string, any>;
} | {
    type: 'BACK_TO_SHELL_ROOT';
} | {
    type: 'NAVIGATE_TO_MODULE';
    module: MFEModule;
    path: string;
} | {
    type: 'BACK_ONE_LEVEL';
    fallbackPath?: string;
} | {
    type: 'LOGOUT';
} | {
    type: 'EXTERNAL_URL';
    url: string;
};
/**
 * MFE Modules Registry
 */
export type MFEModule = 'shell' | 'hrms' | 'crm' | 'sales' | 'financial' | 'inventory' | 'admin';
/**
 * Navigation Context - Passed from Shell to MFE
 * Contains everything MFE needs to know about where it came from
 */
export interface NavigationContext {
    sourceUrl: string;
    sourceModule: MFEModule;
    timestamp: number;
    userId?: string;
    userRole?: string;
    metadata?: Record<string, any>;
}
/**
 * Navigation Event - Emitted by MFEs, consumed by Shell
 */
export interface NavigationEvent {
    intent: NavigationIntent;
    from: {
        module: MFEModule;
        path: string;
        timestamp: number;
    };
}
/**
 * Standard URL params for cross-app navigation
 * Using URL params because sessionStorage is cross-origin blocked
 */
export declare const NAV_PARAMS: {
    /** Navigation context (base64 encoded JSON) */
    readonly CONTEXT: "_nav_ctx";
    /** One-time auth transfer code */
    readonly AUTH_CODE: "_auth_code";
    /** Navigation intent for Shell to process */
    readonly INTENT: "_nav_intent";
};
/**
 * Manages navigation context using URL params (cross-origin safe)
 *
 * REPLACES: sessionStorage cross-origin usage (Section 6 - always returns null)
 */
export declare class NavigationContextManager {
    private static readonly STORAGE_KEY;
    /**
     * Store navigation context for SAME-ORIGIN use only
     * For cross-origin, use URL params
     */
    static storeLocal(context: NavigationContext): void;
    /**
     * Retrieve navigation context from multiple sources (priority order)
     * 1. URL params (for cross-origin navigation)
     * 2. localStorage (for same-origin or page refresh)
     */
    static retrieve(): NavigationContext | null;
    /**
     * Extract navigation context from URL params
     */
    private static retrieveFromUrl;
    /**
     * Remove navigation context from URL (clean up after retrieval)
     * Uses history.replaceState to avoid creating history entry
     *
     * FIXES: Section 5 - History pollution from middleware redirects
     */
    private static removeFromUrl;
    /**
     * Clear stored context (on logout or explicit clear)
     */
    static clear(): void;
    /**
     * Encode navigation context to URL-safe format
     */
    static encode(context: NavigationContext): string;
}
/**
 * MFE Navigation API
 * MFEs use this to emit navigation intents
 *
 * REPLACES: Direct router.back(), window.location.href, etc.
 * FIXES: Section 4 - MFEs calling router.back() blindly
 */
export declare class MFENavigator {
    private currentModule;
    constructor(module: MFEModule);
    /**
     * Navigate back to the Shell page that opened this MFE
     *
     * REPLACES: handleBackToShell() 120-line complexity
     * FIXES: Section 3 - Why user lands on Shell root
     */
    backToSource(): void;
    /**
     * Navigate to Shell root (role-based dashboard)
     */
    backToShellRoot(): void;
    /**
     * Navigate to another MFE module
     */
    navigateToModule(module: MFEModule, path?: string): void;
    /**
     * Navigate back one level in current MFE (internal navigation)
     * Uses pathname manipulation, NOT browser history
     *
     * REPLACES: BackButton.tsx getParentRoute() logic
     */
    backOneLevel(fallbackPath?: string): string;
    /**
     * Execute navigation (private helper)
     * Uses window.location.href for cross-origin navigation
     */
    private executeNavigation;
    /**
     * Get module base URL (uses getModuleUrl so ALB → custom domain resolved when on app.etelios.com)
     */
    private getModuleBaseUrl;
    /**
     * Get role-based dashboard path
     */
    private getDashboardPath;
}
/**
 * Shell-side navigation coordination
 * Handles navigation TO MFEs with proper context
 *
 * FIXES: Section 7 - Shell stores wrong referrer (role dashboard instead of source)
 */
export declare class ShellNavigationCoordinator {
    /**
     * Navigate to MFE with full context preservation
     *
     * REPLACES: Sidebar.tsx onClick logic that stores role dashboard
     * FIXES: Preserves ACTUAL source URL, not constructed dashboard
     */
    static navigateToMFE(targetModule: MFEModule, targetPath?: string, options?: {
        userRole?: string;
        userId?: string;
        metadata?: Record<string, any>;
    }): Promise<void>;
    /**
     * Add secure token transfer to URL
     * Uses sessionStorage secure code (same origin) or direct token (cross origin)
     */
    private static addSecureTokenTransfer;
    /**
     * Build MFE URL from base URL and path without duplicating path segment.
     * e.g. baseUrl "http://alb/hrms" + path "/hrms" or "/" => "http://alb/hrms" (not .../hrms/hrms)
     */
    private static buildMFEUrl;
    /**
     * Get module base URL (uses getModuleUrl so ALB → custom domain resolved when on app.etelios.com)
     */
    private static getModuleBaseUrl;
}
/**
 * Factory function to create MFE navigator instance
 */
export declare function createMFENavigator(module: MFEModule): MFENavigator;
/**
 * Check if current environment is Shell
 */
export declare function isShellEnvironment(): boolean;
/**
 * Get current module from environment
 */
export declare function getCurrentModule(): MFEModule | null;

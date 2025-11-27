/**
 * Cross-Module Navigation Utilities
 * Helper functions for navigating between micro-frontends
 *
 * Production-ready: Uses environment variables for module URLs
 * Each module should be deployed on separate app services with their own URLs
 */
/**
 * Get module URL from environment variables
 * In production, environment variables must be set for each module
 */
export function getModuleUrl(module) {
    if (typeof window === 'undefined')
        return '';
    // Production: Use environment variables only (no hardcoded fallbacks)
    const envMap = {
        hrms: process.env.NEXT_PUBLIC_HRMS_MFE_URL,
        crm: process.env.NEXT_PUBLIC_CRM_MFE_URL,
        financial: process.env.NEXT_PUBLIC_FINANCIAL_MFE_URL,
        inventory: process.env.NEXT_PUBLIC_INVENTORY_MFE_URL,
        sales: process.env.NEXT_PUBLIC_SALES_MFE_URL,
        admin: process.env.NEXT_PUBLIC_ADMIN_MFE_URL,
        shell: process.env.NEXT_PUBLIC_SHELL_URL,
    };
    const moduleUrl = envMap[module];
    // If environment variable is not set, log warning and return empty string
    if (!moduleUrl) {
        if (process.env.NODE_ENV === 'development') {
            console.warn(`⚠️  NEXT_PUBLIC_${module.toUpperCase()}_MFE_URL is not set. ` +
                `Cross-module navigation to ${module} will not work. ` +
                `Please set the environment variable in your Azure App Service configuration.`);
            // Development fallback: use localhost only in dev mode
            const devFallbacks = {
                hrms: 'http://localhost:3002',
                crm: 'http://localhost:3001',
                financial: 'http://localhost:3004',
                inventory: 'http://localhost:3003',
                sales: 'http://localhost:3005',
                admin: 'http://localhost:3006',
                shell: 'http://localhost:3000',
            };
            return devFallbacks[module] || '';
        }
        else {
            // Production: throw error if environment variable is missing
            console.error(`❌ NEXT_PUBLIC_${module.toUpperCase()}_MFE_URL is not set. ` +
                `This is required for production deployment. ` +
                `Please configure it in Azure App Service Configuration settings.`);
            return '';
        }
    }
    return moduleUrl;
}
/**
 * Build full URL for a module path
 * Handles both same-origin and cross-origin navigation
 */
export function buildModuleUrl(module, path) {
    const moduleUrl = getModuleUrl(module);
    // If module URL is not set, return empty string (navigation will fail gracefully)
    if (!moduleUrl) {
        console.error(`Cannot build URL for module ${module}: environment variable not set`);
        return '';
    }
    // Remove leading slash from path if present
    const cleanPath = path.startsWith('/') ? path.slice(1) : path;
    // Check if we're navigating to the same origin (same app service)
    if (typeof window !== 'undefined') {
        try {
            const currentOrigin = window.location.origin;
            const moduleOrigin = new URL(moduleUrl).origin;
            // If same origin, use relative path for better performance
            if (currentOrigin === moduleOrigin) {
                return `/${cleanPath}`;
            }
        }
        catch (e) {
            // If URL parsing fails, continue with full URL construction
            console.warn(`Failed to parse module URL: ${moduleUrl}`, e);
        }
    }
    // Cross-origin navigation: use full URL
    // Ensure moduleUrl doesn't end with slash and path starts with slash
    const normalizedModuleUrl = moduleUrl.endsWith('/') ? moduleUrl.slice(0, -1) : moduleUrl;
    return `${normalizedModuleUrl}/${cleanPath}`;
}
/**
 * Navigate to a module path
 * Validates URL before navigation to prevent errors in production
 */
export function navigateToModule(module, path, params) {
    if (typeof window === 'undefined')
        return;
    let fullPath = path;
    // Add query parameters if provided
    if (params && Object.keys(params).length > 0) {
        const searchParams = new URLSearchParams(params);
        fullPath = `${path}?${searchParams.toString()}`;
    }
    const url = buildModuleUrl(module, fullPath);
    // Validate URL before navigation
    if (!url) {
        console.error(`Cannot navigate to ${module} module: URL could not be constructed. ` +
            `Please ensure NEXT_PUBLIC_${module.toUpperCase()}_MFE_URL is set in your environment variables.`);
        return;
    }
    // Store referrer for back navigation
    const referrerKey = `${module}_referrer`;
    sessionStorage.setItem(referrerKey, window.location.href);
    // Navigate to module
    window.location.href = url;
}
/**
 * Get referrer for a module (for back navigation)
 */
export function getModuleReferrer(module) {
    if (typeof window === 'undefined')
        return null;
    const referrerKey = `${module}_referrer`;
    return sessionStorage.getItem(referrerKey);
}
/**
 * Navigate back to referrer module
 */
export function navigateBackToReferrer(module, fallbackPath = '/') {
    if (typeof window === 'undefined')
        return;
    const referrer = getModuleReferrer(module);
    if (referrer) {
        window.location.href = referrer;
    }
    else {
        window.location.href = fallbackPath;
    }
}

/**
 * Same-origin base path for HRMS MFE: `/api/*`, `/api/auth/refresh`, etc.
 * Must match NavigationContextHandler `window.__BASE_PATH__` and refresh flows.
 */
export declare function getHrmsAppBasePath(): string;

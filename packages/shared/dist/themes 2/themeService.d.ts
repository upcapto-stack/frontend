import { TenantTheme } from './types';
/**
 * Theme Service
 * Handles API calls for tenant theme management
 */
export declare class ThemeService {
    private baseUrl;
    constructor(baseUrl?: string);
    /**
     * Fetch tenant theme by tenant ID
     */
    getTenantTheme(tenantId: string): Promise<TenantTheme>;
    /**
     * Update tenant theme (Super Admin only)
     */
    updateTenantTheme(tenantId: string, theme: Partial<TenantTheme>): Promise<TenantTheme>;
    /**
     * Create new tenant theme
     */
    createTenantTheme(theme: TenantTheme): Promise<TenantTheme>;
    /**
     * Upload logo (Super Admin only)
     */
    uploadLogo(tenantId: string, file: File, type?: 'main' | 'light' | 'dark' | 'favicon'): Promise<string>;
    /**
     * Upload background image
     */
    uploadBackground(tenantId: string, file: File, type: 'login' | 'dashboard'): Promise<string>;
    /**
     * Reset tenant theme to default
     */
    resetTenantTheme(tenantId: string): Promise<TenantTheme>;
    /**
     * Get all tenant themes (Super Admin only)
     */
    getAllTenantThemes(): Promise<TenantTheme[]>;
    /**
     * Delete tenant theme
     */
    deleteTenantTheme(tenantId: string): Promise<void>;
    /**
     * Get request headers with auth token
     */
    private getHeaders;
    /**
     * Get authentication token from storage
     */
    private getAuthToken;
}
export declare const themeService: ThemeService;

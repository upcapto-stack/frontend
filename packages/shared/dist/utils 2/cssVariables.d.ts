import { TenantTheme } from '../themes/types';
/**
 * CSS Variable Manager
 * Manages dynamic CSS variables for multi-tenant theming
 */
export declare class CSSVariableManager {
    private static instance;
    private constructor();
    static getInstance(): CSSVariableManager;
    /**
     * Apply tenant theme by setting CSS variables
     */
    applyTheme(theme: TenantTheme): void;
    private applyColors;
    private applyTypography;
    private injectCustomCSS;
    private updateBranding;
    private updateFavicon;
    /**
     * Remove all theme variables
     */
    removeTheme(): void;
    /**
     * Save theme to localStorage
     */
    private saveThemeToStorage;
    /**
     * Load theme from localStorage
     */
    loadThemeFromStorage(): TenantTheme | null;
    /**
     * Convert camelCase to kebab-case
     */
    private camelToKebab;
    /**
     * Convert HEX color to HSL
     */
    private hexToHSL;
}
export declare const cssVariableManager: CSSVariableManager;

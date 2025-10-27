import { ReactNode } from 'react';
import { TenantTheme, ThemeContextValue } from './types';
interface ThemeProviderProps {
    children: ReactNode;
    tenantId?: string;
    initialTheme?: TenantTheme;
}
export declare function ThemeProvider({ children, tenantId, initialTheme }: ThemeProviderProps): import("react/jsx-runtime").JSX.Element;
/**
 * Hook to access theme context
 */
export declare function useTheme(): ThemeContextValue;
/**
 * Hook to get current theme colors
 */
export declare function useThemeColors(): import("./types").ThemeColors;
/**
 * Hook to get current branding
 */
export declare function useThemeBranding(): import("./types").ThemeBranding;
export {};

'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { defaultTheme } from './defaultTheme';
import { themeService } from './themeService';
import { cssVariableManager } from '../utils/cssVariables';
const ThemeContext = createContext(undefined);
export function ThemeProvider({ children, tenantId, initialTheme }) {
    const [theme, setTheme] = useState(initialTheme || defaultTheme);
    const [isLoading, setIsLoading] = useState(true);
    // Load tenant theme on mount
    useEffect(() => {
        loadTenantTheme();
    }, [tenantId]);
    // Listen for theme updates from other micro-frontends
    useEffect(() => {
        const handleThemeUpdate = (event) => {
            const customEvent = event;
            if (customEvent.detail) {
                setTheme(customEvent.detail);
                cssVariableManager.applyTheme(customEvent.detail);
            }
        };
        window.addEventListener('theme-updated', handleThemeUpdate);
        return () => {
            window.removeEventListener('theme-updated', handleThemeUpdate);
        };
    }, []);
    // Listen for storage changes (cross-tab synchronization)
    useEffect(() => {
        const handleStorageChange = (e) => {
            if (e.key === 'tenantTheme' && e.newValue) {
                try {
                    const newTheme = JSON.parse(e.newValue);
                    setTheme(newTheme);
                    cssVariableManager.applyTheme(newTheme);
                }
                catch (error) {
                    console.error('Failed to parse theme from storage:', error);
                }
            }
        };
        window.addEventListener('storage', handleStorageChange);
        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);
    const loadTenantTheme = async () => {
        try {
            setIsLoading(true);
            // Priority order:
            // 1. Provided tenantId
            // 2. Tenant ID from localStorage
            // 3. Stored theme from localStorage
            // 4. Default theme
            const currentTenantId = tenantId ||
                (typeof window !== 'undefined' ? localStorage.getItem('tenantId') : null) ||
                'default';
            // Try to load from storage first (faster)
            const storedTheme = cssVariableManager.loadThemeFromStorage();
            if (storedTheme && storedTheme.tenantId === currentTenantId) {
                setTheme(storedTheme);
                cssVariableManager.applyTheme(storedTheme);
                setIsLoading(false);
                // Fetch updated theme in background
                refreshThemeInBackground(currentTenantId);
                return;
            }
            // Fetch theme from API
            const fetchedTheme = await themeService.getTenantTheme(currentTenantId);
            setTheme(fetchedTheme);
            cssVariableManager.applyTheme(fetchedTheme);
        }
        catch (error) {
            console.error('Failed to load tenant theme:', error);
            // Fallback to default theme
            setTheme(defaultTheme);
            cssVariableManager.applyTheme(defaultTheme);
        }
        finally {
            setIsLoading(false);
        }
    };
    const refreshThemeInBackground = async (tenantId) => {
        try {
            const fetchedTheme = await themeService.getTenantTheme(tenantId);
            if (JSON.stringify(fetchedTheme) !== JSON.stringify(theme)) {
                setTheme(fetchedTheme);
                cssVariableManager.applyTheme(fetchedTheme);
            }
        }
        catch (error) {
            console.error('Failed to refresh theme in background:', error);
        }
    };
    const updateTheme = useCallback(async (updates) => {
        try {
            const tenantId = theme.tenantId;
            const updatedTheme = await themeService.updateTenantTheme(tenantId, updates);
            setTheme(updatedTheme);
            cssVariableManager.applyTheme(updatedTheme);
            // Notify other micro-frontends and tabs about theme change
            window.dispatchEvent(new CustomEvent('theme-updated', { detail: updatedTheme }));
            // Also trigger storage event for cross-tab sync
            window.dispatchEvent(new StorageEvent('storage', {
                key: 'tenantTheme',
                newValue: JSON.stringify(updatedTheme),
            }));
        }
        catch (error) {
            console.error('Failed to update theme:', error);
            throw error;
        }
    }, [theme.tenantId]);
    const resetTheme = useCallback(async () => {
        try {
            const tenantId = theme.tenantId;
            const resetTheme = await themeService.resetTenantTheme(tenantId);
            setTheme(resetTheme);
            cssVariableManager.applyTheme(resetTheme);
            window.dispatchEvent(new CustomEvent('theme-updated', { detail: resetTheme }));
        }
        catch (error) {
            console.error('Failed to reset theme:', error);
            throw error;
        }
    }, [theme.tenantId]);
    const applyTheme = useCallback((newTheme) => {
        setTheme(newTheme);
        cssVariableManager.applyTheme(newTheme);
    }, []);
    const refreshTheme = useCallback(async () => {
        await loadTenantTheme();
    }, [tenantId]);
    const value = useMemo(() => ({
        theme,
        isLoading,
        updateTheme,
        resetTheme,
        applyTheme,
        refreshTheme,
    }), [theme, isLoading, updateTheme, resetTheme, applyTheme, refreshTheme]);
    return _jsx(ThemeContext.Provider, { value: value, children: children });
}
/**
 * Hook to access theme context
 */
export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
/**
 * Hook to get current theme colors
 */
export function useThemeColors() {
    const { theme } = useTheme();
    return theme.colors;
}
/**
 * Hook to get current branding
 */
export function useThemeBranding() {
    const { theme } = useTheme();
    return theme.branding;
}

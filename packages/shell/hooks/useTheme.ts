'use client'

import { usePathname } from 'next/navigation'
import { GLOBAL_ETELIOS_THEME, isGlobalThemePage } from '../config/global-theme'

export type ThemeType = 'global' | 'tenant'

/** Inline-style palette for auth-style pages (e.g. reset-password). */
export interface PageColorPalette {
  background: string
  surface: string
  success: string
  textPrimary: string
  textSecondary: string
  primary: string
  primaryText: string
  inputBackground: string
  border: string
  error: string
}

const globalPageColors: PageColorPalette = {
  background: '#0f172a',
  surface: 'rgba(255, 255, 255, 0.1)',
  success: '#22c55e',
  textPrimary: '#ffffff',
  textSecondary: '#cbd5e1',
  primary: '#9333ea',
  primaryText: '#ffffff',
  inputBackground: 'rgba(255, 255, 255, 0.1)',
  border: 'rgba(255, 255, 255, 0.2)',
  error: '#ef4444',
}

const tenantPageColors: PageColorPalette = {
  background: '#f8fafc',
  surface: '#ffffff',
  success: '#22c55e',
  textPrimary: '#0f172a',
  textSecondary: '#64748b',
  primary: '#7c3aed',
  primaryText: '#ffffff',
  inputBackground: '#ffffff',
  border: '#e2e8f0',
  error: '#ef4444',
}

export interface UseThemeReturn extends PageColorPalette {
  themeType: ThemeType;
  theme: any;
  canCustomize: boolean;
  isLoginPage: boolean;
  brandName: string;
  logo: string;
}

/**
 * Hook to get the appropriate theme based on current page
 * - Login/public pages: Always use Etelios global theme
 * - Dashboard/internal pages: Use tenant custom theme
 */
export function useTheme(): UseThemeReturn {
  const pathname = usePathname() ?? ''

  // Check if current page should use global Etelios theme
  const shouldUseGlobalTheme = isGlobalThemePage(pathname)
  const canCustomize = !shouldUseGlobalTheme

  if (shouldUseGlobalTheme) {
    // Return Etelios global theme (login pages)
    return {
      ...globalPageColors,
      themeType: 'global',
      theme: GLOBAL_ETELIOS_THEME.login,
      canCustomize: false,
      isLoginPage: pathname.includes('/login'),
      brandName: 'Etelios',
      logo: GLOBAL_ETELIOS_THEME.login.logo.url
    };
  }
  
  // Return tenant theme for dashboard/internal pages
  // This would load from tenant settings/database
  const tenantTheme = loadTenantTheme(); // To be implemented with backend
  
  return {
    ...tenantPageColors,
    themeType: 'tenant',
    theme: tenantTheme,
    canCustomize: true,
    isLoginPage: false,
    brandName: tenantTheme.companyName || 'Etelios',
    logo: tenantTheme.logo ?? GLOBAL_ETELIOS_THEME.login.logo.url
  };
}

// Mock function - will be replaced with actual API call
function loadTenantTheme() {
  // This will fetch from backend/localStorage based on logged-in tenant
  return {
    primaryColor: '#8B5CF6', // purple-600
    secondaryColor: '#EC4899', // pink-600
    accentColor: '#0F172A',    // slate-900
    companyName: 'Tenant Company',
    logo: null
  };
}

/**
 * Check if current page allows tenant customization
 */
export function useCanCustomizeTheme(): boolean {
  return !isGlobalThemePage(usePathname() ?? '')
}

/**
 * Get the appropriate logo based on page context
 */
export function useLogoUrl(): string {
  const { logo } = useTheme();
  return logo;
}



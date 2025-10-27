'use client'

import { usePathname } from 'next/navigation';
import { GLOBAL_ETELIOS_THEME, isGlobalThemePage } from '../config/global-theme';
import { TENANT_CUSTOMIZATION_RULES } from '../config/tenant-theme-rules';
import { Check, Check as CheckIcon } from 'lucide-react'


export type ThemeType = 'global' | 'tenant';

export interface UseThemeReturn {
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
  const pathname = usePathname();
  
  // Check if current page should use global Etelios theme
  const shouldUseGlobalTheme = isGlobalThemePage(pathname);
  const canCustomize = !shouldUseGlobalTheme;
  
  if (shouldUseGlobalTheme) {
    // Return Etelios global theme (login pages)
    return {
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
    themeType: 'tenant',
    theme: tenantTheme,
    canCustomize: true,
    isLoginPage: false,
    brandName: tenantTheme.companyName || 'Etelios',
    logo: tenantTheme.logo || GLOBAL_ETELIOS_THEME.login.logo.url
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
  const pathname = usePathname();
  return !isGlobalThemePage(pathname);
}

/**
 * Get the appropriate logo based on page context
 */
export function useLogoUrl(): string {
  const { logo } = useTheme();
  return logo;
}



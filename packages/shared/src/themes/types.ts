// Theme Type Definitions for Multi-Tenant System

export interface TenantTheme {
  tenantId: string;
  tenantName: string;
  colors: ThemeColors;
  branding: ThemeBranding;
  typography: ThemeTypography;
  customCss?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ThemeColors {
  // Primary colors
  primary: string;
  primaryForeground?: string;
  
  // Secondary colors
  secondary: string;
  secondaryForeground?: string;
  
  // Accent colors
  accent: string;
  accentForeground?: string;
  
  // Status colors
  success: string;
  warning: string;
  error: string;
  info: string;
  
  // Background colors
  background: string;
  foreground: string;
  
  // UI colors
  muted: string;
  mutedForeground?: string;
  border: string;
  input?: string;
  ring?: string;
  
  // Card colors
  card?: string;
  cardForeground?: string;
  
  // Popover colors
  popover?: string;
  popoverForeground?: string;
}

export interface ThemeBranding {
  // Logo URLs
  logoUrl: string;
  logoLight?: string;
  logoDark?: string;
  faviconUrl: string;
  
  // Company info
  companyName: string;
  tagline?: string;
  
  // Additional branding
  loginBackgroundUrl?: string;
  dashboardBackgroundUrl?: string;
}

export interface ThemeTypography {
  fontFamily: string;
  headingFont?: string;
  fontSize?: {
    base?: string;
    sm?: string;
    lg?: string;
    xl?: string;
  };
}

export interface ThemeContextValue {
  theme: TenantTheme;
  isLoading: boolean;
  updateTheme: (theme: Partial<TenantTheme>) => Promise<void>;
  resetTheme: () => Promise<void>;
  applyTheme: (theme: TenantTheme) => void;
  refreshTheme: () => Promise<void>;
}

export interface ThemePreset {
  name: string;
  colors: ThemeColors;
  description?: string;
}



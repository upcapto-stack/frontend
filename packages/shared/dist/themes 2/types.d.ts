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
    primary: string;
    primaryForeground?: string;
    secondary: string;
    secondaryForeground?: string;
    accent: string;
    accentForeground?: string;
    success: string;
    warning: string;
    error: string;
    info: string;
    background: string;
    foreground: string;
    muted: string;
    mutedForeground?: string;
    border: string;
    input?: string;
    ring?: string;
    card?: string;
    cardForeground?: string;
    popover?: string;
    popoverForeground?: string;
}
export interface ThemeBranding {
    logoUrl: string;
    logoLight?: string;
    logoDark?: string;
    faviconUrl: string;
    companyName: string;
    tagline?: string;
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

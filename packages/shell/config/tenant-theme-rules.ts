/**
 * TENANT THEME CUSTOMIZATION RULES
 * Defines what tenants CAN and CANNOT customize
 */

export const TENANT_CUSTOMIZATION_RULES = {
  // What tenants CAN customize
  allowed: {
    dashboard: {
      colors: true,           // Can change dashboard colors
      logo: true,            // Can upload their own logo (for dashboard only)
      fonts: false,          // Cannot change fonts (consistency)
      layout: false          // Cannot change layout structure
    },
    
    internalPages: {
      colors: true,          // Can customize internal page colors
      primaryColor: true,    // Can set primary brand color
      secondaryColor: true,  // Can set secondary color
      accentColor: true,     // Can set accent color
      logo: true,           // Can use their logo in dashboard/internal pages
    },
    
    branding: {
      companyName: true,     // Can set their company name (shown after login)
      tagline: true,         // Can set their tagline
      favicon: true,         // Can customize favicon (after login)
      dashboardLogo: true    // Can set dashboard logo
    }
  },

  // What tenants CANNOT customize (always Etelios)
  restricted: {
    loginPage: {
      background: false,     // Cannot change login background
      logo: false,           // Cannot change login logo (always Etelios)
      colors: false,         // Cannot change login colors
      layout: false,         // Cannot change login layout
      branding: false        // Cannot change login branding
    },
    
    publicPages: {
      theme: false,          // Cannot change public page theme
      logo: false,           // Cannot change public logo
      branding: false        // Cannot change public branding
    },
    
    authentication: {
      pages: false,          // Cannot customize auth pages
      flows: false,          // Cannot customize auth flows
      branding: false        // Cannot change auth branding
    }
  },

  // Pages that use tenant theme (after login)
  tenantThemedPages: [
    '/dashboard',
    '/analytics',
    '/crm',
    '/hrms', 
    '/inventory',
    '/financial',
    '/sales',
    '/admin',
    '/profile',
    '/settings'
  ],

  // Pages that ALWAYS use Etelios theme (before login)
  globalThemedPages: [
    '/login',
    '/register',
    '/forgot-password',
    '/reset-password',
    '/verify-email'
  ]
} as const;

export type TenantThemeConfig = {
  // Tenant can only customize these
  dashboard: {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    logo?: string;
    companyName: string;
    favicon?: string;
  };
  
  // Login theme is always Etelios (not customizable)
  login: typeof import('./global-theme').GLOBAL_ETELIOS_THEME.login;
};



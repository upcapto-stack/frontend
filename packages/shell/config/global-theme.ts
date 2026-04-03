/**
 * GLOBAL ETELIOS THEME - LOCKED FOR ALL TENANTS
 * This theme is used for login, registration, and all public-facing pages
 * Tenants CANNOT modify this theme - it's fixed across all tenants
 */

export const GLOBAL_ETELIOS_THEME = {
  // Login Page Theme - FIXED
  login: {
    background: {
      type: 'gradient',
      from: 'slate-900',
      via: 'purple-900', 
      to: 'slate-900',
      direction: 'to-br'
    },
    card: {
      background: 'white/10',
      backdropBlur: 'lg',
      border: 'white/20',
      shadow: '2xl',
      borderRadius: '2xl'
    },
    logo: {
      url: '/etelios-logo.png',
      alt: 'Etelios Logo',
      height: 'h-16'
    },
    title: {
      text: 'Etelios ERP System',
      color: 'text-white',
      size: 'text-4xl',
      weight: 'font-bold'
    },
    subtitle: {
      text: 'Enterprise Resource Planning',
      color: 'text-slate-300',
      size: 'text-lg'
    },
    button: {
      background: 'bg-gradient-to-r from-purple-600 to-pink-600',
      hoverBackground: 'hover:from-purple-700 hover:to-pink-700',
      textColor: 'text-white',
      fontWeight: 'font-semibold'
    },
    input: {
      background: 'bg-white/10',
      borderColor: 'border-white/20',
      textColor: 'text-white',
      placeholderColor: 'placeholder-slate-400',
      focusRing: 'focus:ring-purple-500'
    },
    text: {
      primary: 'text-white',
      secondary: 'text-slate-300',
      tertiary: 'text-slate-400'
    }
  },
  
  // Public Pages Theme - FIXED
  public: {
    brandName: 'Etelios',
    primaryColor: 'purple-600',
    secondaryColor: 'pink-600',
    accentColor: 'slate-900'
  },

  // These pages ALWAYS use Etelios branding
  protectedPages: [
    '/login',
    '/register', 
    '/forgot-password',
    '/reset-password',
    '/verify-email',
    '/terms',
    '/privacy',
    '/about'
  ]
} as const;

// Function to check if a page should use global Etelios theme
export function isGlobalThemePage(pathname: string | null | undefined): boolean {
  if (!pathname) return false
  return GLOBAL_ETELIOS_THEME.protectedPages.some((page) => pathname.startsWith(page))
}

// Tenant customization is NOT allowed for these pages
export function canTenantCustomize(pathname: string | null | undefined): boolean {
  return !isGlobalThemePage(pathname)
}



/**
 * Comprehensive Theme Configuration for Day and Night Modes
 * This file ensures all components work properly with both themes
 */

type ThemeComponentKey = 'sidebar' | 'navbar' | 'table' | 'select' | 'form' | 'button' | 'card'

export const themeConfig = {
  // Color schemes for both light and dark modes
  colors: {
    light: {
      background: 'bg-white',
      foreground: 'text-gray-900',
      card: 'bg-white',
      cardForeground: 'text-gray-900',
      popover: 'bg-white',
      popoverForeground: 'text-gray-900',
      primary: 'bg-blue-600',
      primaryForeground: 'text-white',
      secondary: 'bg-gray-100',
      secondaryForeground: 'text-gray-900',
      muted: 'bg-gray-50',
      mutedForeground: 'text-gray-600',
      accent: 'bg-gray-100',
      accentForeground: 'text-gray-900',
      destructive: 'bg-red-500',
      destructiveForeground: 'text-white',
      border: 'border-gray-200',
      input: 'border-gray-300',
      ring: 'ring-blue-500',
    },
    dark: {
      background: 'bg-gray-900',
      foreground: 'text-white',
      card: 'bg-gray-800',
      cardForeground: 'text-white',
      popover: 'bg-gray-800',
      popoverForeground: 'text-white',
      primary: 'bg-blue-600',
      primaryForeground: 'text-white',
      secondary: 'bg-gray-800',
      secondaryForeground: 'text-white',
      muted: 'bg-gray-800',
      mutedForeground: 'text-gray-400',
      accent: 'bg-gray-800',
      accentForeground: 'text-white',
      destructive: 'bg-red-500',
      destructiveForeground: 'text-white',
      border: 'border-gray-700',
      input: 'border-gray-600',
      ring: 'ring-blue-500',
    }
  },

  // Component-specific theme classes
  components: {
    // Sidebar theme classes
    sidebar: {
      light: {
        container: 'bg-white/90 backdrop-blur-sm border-r border-gray-200/50',
        header: 'border-b border-gray-200/50 bg-gradient-to-r from-blue-50 to-purple-50',
        title: 'text-gray-900',
        subtitle: 'text-gray-600',
        navItem: 'text-gray-700 hover:bg-gray-100',
        navItemActive: 'bg-blue-50 text-blue-600 border-l-4 border-blue-500',
        navIcon: 'text-gray-600 group-hover:text-gray-900',
        footer: 'border-t border-gray-200/50',
        footerText: 'text-gray-900',
        footerSubtext: 'text-gray-600',
      },
      dark: {
        container: 'bg-gray-800/90 backdrop-blur-sm border-r border-gray-700/50',
        header: 'border-b border-gray-700/50 bg-gradient-to-r from-blue-900/20 to-purple-900/20',
        title: 'text-white',
        subtitle: 'text-gray-300',
        navItem: 'text-gray-300 hover:bg-gray-700',
        navItemActive: 'bg-blue-900/20 text-blue-400 border-l-4 border-blue-500',
        navIcon: 'text-gray-400 group-hover:text-gray-200',
        footer: 'border-t border-gray-700/50',
        footerText: 'text-white',
        footerSubtext: 'text-gray-300',
      }
    },

    // Navbar theme classes
    navbar: {
      light: {
        container: 'bg-white/80 backdrop-blur-sm border-b border-gray-200',
        title: 'text-gray-900',
        subtitle: 'text-gray-600',
        searchInput: 'bg-white/50 border-gray-300 text-gray-900 placeholder-gray-500',
        searchIcon: 'text-gray-500',
        button: 'text-gray-600 hover:text-gray-900',
        dropdown: 'bg-white border-gray-200 text-gray-900',
      },
      dark: {
        container: 'bg-gray-800/80 backdrop-blur-sm border-b border-gray-700',
        title: 'text-white',
        subtitle: 'text-gray-300',
        searchInput: 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400',
        searchIcon: 'text-gray-400',
        button: 'text-gray-300 hover:text-white',
        dropdown: 'bg-gray-800 border-gray-700 text-white',
      }
    },

    // Table theme classes
    table: {
      light: {
        container: 'bg-white border border-gray-200',
        header: 'bg-gray-50 border-b border-gray-200',
        headerCell: 'text-gray-600',
        row: 'border-b border-gray-200 hover:bg-gray-50',
        cell: 'text-gray-900',
        footer: 'bg-gray-50 border-t border-gray-200',
      },
      dark: {
        container: 'bg-gray-800 border border-gray-700',
        header: 'bg-gray-900/50 border-b border-gray-700',
        headerCell: 'text-gray-300',
        row: 'border-b border-gray-700 hover:bg-gray-700/50',
        cell: 'text-white',
        footer: 'bg-gray-900/50 border-t border-gray-700',
      }
    },

    // Select/Dropdown theme classes
    select: {
      light: {
        trigger: 'bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-blue-500',
        content: 'bg-white border-gray-200 text-gray-900',
        item: 'text-gray-900 hover:bg-gray-50 focus:bg-blue-50 focus:text-blue-600',
        icon: 'text-gray-600',
      },
      dark: {
        trigger: 'bg-gray-800 border-gray-600 text-white focus:border-blue-500 focus:ring-blue-500',
        content: 'bg-gray-800 border-gray-700 text-white',
        item: 'text-white hover:bg-gray-700 focus:bg-blue-900/20 focus:text-blue-400',
        icon: 'text-gray-400',
      }
    },

    // Form theme classes
    form: {
      light: {
        label: 'text-gray-700',
        input: 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500',
        textarea: 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500',
        checkbox: 'border-gray-300 text-blue-600 focus:ring-blue-500',
        radio: 'border-gray-300 text-blue-600 focus:ring-blue-500',
      },
      dark: {
        label: 'text-gray-300',
        input: 'bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500',
        textarea: 'bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500',
        checkbox: 'border-gray-600 text-blue-600 focus:ring-blue-500',
        radio: 'border-gray-600 text-blue-600 focus:ring-blue-500',
      }
    },

    // Button theme classes
    button: {
      light: {
        primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
        secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-500',
        outline: 'border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-gray-500',
        ghost: 'text-gray-700 hover:bg-gray-100 focus:ring-gray-500',
      },
      dark: {
        primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
        secondary: 'bg-gray-800 text-white hover:bg-gray-700 focus:ring-gray-500',
        outline: 'border-gray-600 text-gray-300 hover:bg-gray-700 focus:ring-gray-500',
        ghost: 'text-gray-300 hover:bg-gray-700 focus:ring-gray-500',
      }
    },

    // Card theme classes
    card: {
      light: {
        container: 'bg-white border-gray-200 shadow-sm',
        header: 'border-b border-gray-200',
        content: 'text-gray-900',
        footer: 'border-t border-gray-200',
      },
      dark: {
        container: 'bg-gray-800 border-gray-700 shadow-sm',
        header: 'border-b border-gray-700',
        content: 'text-white',
        footer: 'border-t border-gray-700',
      }
    }
  },

  // Utility functions for theme-aware classes
  getThemeClasses: (component: ThemeComponentKey, isDark: boolean) => {
    const theme = isDark ? 'dark' : 'light'
    return themeConfig.components[component][theme]
  },

  // Common theme-aware class combinations
  common: {
    light: {
      background: 'bg-white',
      text: 'text-gray-900',
      textSecondary: 'text-gray-600',
      border: 'border-gray-200',
      shadow: 'shadow-sm',
      hover: 'hover:bg-gray-50',
      focus: 'focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
    },
    dark: {
      background: 'bg-gray-800',
      text: 'text-white',
      textSecondary: 'text-gray-300',
      border: 'border-gray-700',
      shadow: 'shadow-sm',
      hover: 'hover:bg-gray-700',
      focus: 'focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
    }
  }
}

export default themeConfig


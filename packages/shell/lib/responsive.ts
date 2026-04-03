import { Tablet, Check, Tablet as TabletIcon, Check as CheckIcon } from 'lucide-react'

/**
 * Responsive Design Utilities
 * Breakpoints, device detection, and responsive helpers
 */

// Tailwind breakpoints
export const BREAKPOINTS = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const

export type Breakpoint = keyof typeof BREAKPOINTS

// Check if window is available
const isClient = typeof window !== 'undefined'

// Get current breakpoint
export function getCurrentBreakpoint(): Breakpoint {
  if (!isClient) return 'lg'

  const width = window.innerWidth

  if (width < BREAKPOINTS.sm) return 'xs'
  if (width < BREAKPOINTS.md) return 'sm'
  if (width < BREAKPOINTS.lg) return 'md'
  if (width < BREAKPOINTS.xl) return 'lg'
  if (width < BREAKPOINTS['2xl']) return 'xl'
  return '2xl'
}

// Check if mobile
export function isMobile(): boolean {
  if (!isClient) return false
  return window.innerWidth < BREAKPOINTS.md
}

// Check if tablet
export function isTablet(): boolean {
  if (!isClient) return false
  return window.innerWidth >= BREAKPOINTS.md && window.innerWidth < BREAKPOINTS.lg
}

// Check if desktop
export function isDesktop(): boolean {
  if (!isClient) return false
  return window.innerWidth >= BREAKPOINTS.lg
}

// Device type detection
export function getDeviceType(): 'mobile' | 'tablet' | 'desktop' {
  if (!isClient) return 'desktop'

  const width = window.innerWidth

  if (width < BREAKPOINTS.md) return 'mobile'
  if (width < BREAKPOINTS.lg) return 'tablet'
  return 'desktop'
}

// Touch device detection
export function isTouchDevice(): boolean {
  if (!isClient) return false
  
  const msTouch = (navigator as unknown as { msMaxTouchPoints?: number }).msMaxTouchPoints
  return (
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0 ||
    (typeof msTouch === 'number' && msTouch > 0)
  )
}

// Orientation detection
export function getOrientation(): 'portrait' | 'landscape' {
  if (!isClient) return 'portrait'
  
  return window.innerHeight > window.innerWidth ? 'portrait' : 'landscape'
}

// Responsive value selector
export function getResponsiveValue<T>(values: {
  xs?: T
  sm?: T
  md?: T
  lg?: T
  xl?: T
  '2xl'?: T
  default: T
}): T {
  const breakpoint = getCurrentBreakpoint()
  
  return values[breakpoint] ?? values.default
}

// Media query hook helper
export function useMediaQuery(query: string): boolean {
  if (!isClient) return false

  const mediaQuery = window.matchMedia(query)
  return mediaQuery.matches
}

// Viewport size
export function getViewportSize(): { width: number; height: number } {
  if (!isClient) return { width: 0, height: 0 }

  return {
    width: window.innerWidth,
    height: window.innerHeight,
  }
}

// Safe area insets (for mobile notches)
export function getSafeAreaInsets(): {
  top: number
  right: number
  bottom: number
  left: number
} {
  if (!isClient) return { top: 0, right: 0, bottom: 0, left: 0 }

  const getEnv = (key: string) => {
    const value = getComputedStyle(document.documentElement).getPropertyValue(`env(${key})`)
    return parseInt(value) || 0
  }

  return {
    top: getEnv('safe-area-inset-top'),
    right: getEnv('safe-area-inset-right'),
    bottom: getEnv('safe-area-inset-bottom'),
    left: getEnv('safe-area-inset-left'),
  }
}

// Responsive classes helper
export function responsiveClasses(
  base: string,
  responsive?: {
    xs?: string
    sm?: string
    md?: string
    lg?: string
    xl?: string
    '2xl'?: string
  }
): string {
  const classes = [base]

  if (responsive) {
    Object.entries(responsive).forEach(([breakpoint, className]) => {
      if (className) {
        classes.push(breakpoint === 'xs' ? className : `${breakpoint}:${className}`)
      }
    })
  }

  return classes.join(' ')
}

// Container max width helper
export function getContainerMaxWidth(size: 'sm' | 'md' | 'lg' | 'xl' | 'full' = 'lg'): string {
  const widths = {
    sm: 'max-w-screen-sm',
    md: 'max-w-screen-md',
    lg: 'max-w-screen-lg',
    xl: 'max-w-screen-xl',
    full: 'max-w-full',
  }

  return widths[size]
}

// Grid columns helper
export function getGridCols(
  mobile: number = 1,
  tablet: number = 2,
  desktop: number = 3
): string {
  return `grid-cols-${mobile} md:grid-cols-${tablet} lg:grid-cols-${desktop}`
}

export default {
  BREAKPOINTS,
  getCurrentBreakpoint,
  isMobile,
  isTablet,
  isDesktop,
  getDeviceType,
  isTouchDevice,
  getOrientation,
  getResponsiveValue,
  getViewportSize,
  getSafeAreaInsets,
  responsiveClasses,
  getContainerMaxWidth,
  getGridCols,
}

'use client'

import { useState, useEffect } from 'react'

// Responsive breakpoints
export const breakpoints = {
  xs: 475,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
  '3xl': 1920
} as const

export type Breakpoint = keyof typeof breakpoints

// Hook to get current screen size
export function useResponsive() {
  const [screenSize, setScreenSize] = useState<Breakpoint>('md')
  const [isMobile, setIsMobile] = useState(false)
  const [isTablet, setIsTablet] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const updateScreenSize = () => {
      const width = window.innerWidth
      
      if (width < breakpoints.sm) {
        setScreenSize('xs')
        setIsMobile(true)
        setIsTablet(false)
        setIsDesktop(false)
      } else if (width < breakpoints.md) {
        setScreenSize('sm')
        setIsMobile(true)
        setIsTablet(false)
        setIsDesktop(false)
      } else if (width < breakpoints.lg) {
        setScreenSize('md')
        setIsMobile(false)
        setIsTablet(true)
        setIsDesktop(false)
      } else if (width < breakpoints.xl) {
        setScreenSize('lg')
        setIsMobile(false)
        setIsTablet(false)
        setIsDesktop(true)
      } else if (width < breakpoints['2xl']) {
        setScreenSize('xl')
        setIsMobile(false)
        setIsTablet(false)
        setIsDesktop(true)
      } else {
        setScreenSize('2xl')
        setIsMobile(false)
        setIsTablet(false)
        setIsDesktop(true)
      }
    }

    updateScreenSize()
    window.addEventListener('resize', updateScreenSize)
    
    return () => window.removeEventListener('resize', updateScreenSize)
  }, [])

  return {
    screenSize,
    isMobile,
    isTablet,
    isDesktop,
    isSmallScreen: isMobile,
    isMediumScreen: isTablet,
    isLargeScreen: isDesktop
  }
}

// Hook to check if screen is at least a certain breakpoint
export function useBreakpoint(breakpoint: Breakpoint) {
  const { screenSize } = useResponsive()
  const breakpointIndex = Object.keys(breakpoints).indexOf(breakpoint)
  const currentIndex = Object.keys(breakpoints).indexOf(screenSize)
  
  return currentIndex >= breakpointIndex
}

// Hook to get responsive values based on screen size
export function useResponsiveValue<T>(values: Partial<Record<Breakpoint, T>>, defaultValue: T): T {
  const { screenSize } = useResponsive()
  
  // Find the closest breakpoint value
  const breakpointKeys = Object.keys(breakpoints) as Breakpoint[]
  const currentIndex = breakpointKeys.indexOf(screenSize)
  
  for (let i = currentIndex; i >= 0; i--) {
    const breakpoint = breakpointKeys[i]
    if (values[breakpoint] !== undefined) {
      return values[breakpoint]!
    }
  }
  
  return defaultValue
}

// Hook to detect if user prefers reduced motion
export function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  return prefersReducedMotion
}

// Hook to detect if user prefers dark mode
export function useDarkMode() {
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    setIsDarkMode(mediaQuery.matches)

    const handleChange = (event: MediaQueryListEvent) => {
      setIsDarkMode(event.matches)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  return isDarkMode
}

// Hook to detect if user prefers high contrast
export function useHighContrast() {
  const [isHighContrast, setIsHighContrast] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-contrast: high)')
    setIsHighContrast(mediaQuery.matches)

    const handleChange = (event: MediaQueryListEvent) => {
      setIsHighContrast(event.matches)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  return isHighContrast
}

// Hook to detect if user prefers large text
export function useLargeText() {
  const [isLargeText, setIsLargeText] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: no-preference)')
    setIsLargeText(mediaQuery.matches)

    const handleChange = (event: MediaQueryListEvent) => {
      setIsLargeText(event.matches)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  return isLargeText
}

// Hook to get viewport dimensions
export function useViewport() {
  const [viewport, setViewport] = useState({
    width: 0,
    height: 0
  })

  useEffect(() => {
    const updateViewport = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }

    updateViewport()
    window.addEventListener('resize', updateViewport)
    
    return () => window.removeEventListener('resize', updateViewport)
  }, [])

  return viewport
}

// Hook to detect if element is in viewport
export function useInViewport(ref: React.RefObject<HTMLElement>, threshold = 0.1) {
  const [isInViewport, setIsInViewport] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInViewport(entry.isIntersecting)
      },
      { threshold }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [ref, threshold])

  return isInViewport
}

// Hook to detect if user is scrolling
export function useScrolling() {
  const [isScrolling, setIsScrolling] = useState(false)

  useEffect(() => {
    let timeoutId: NodeJS.Timeout

    const handleScroll = () => {
      setIsScrolling(true)
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => setIsScrolling(false), 150)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearTimeout(timeoutId)
    }
  }, [])

  return isScrolling
}

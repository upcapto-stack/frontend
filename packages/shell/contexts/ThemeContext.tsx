'use client'

import { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'light' | 'dark' | 'system'

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  resolvedTheme: 'light' | 'dark'
  isDarkMode: boolean
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('system')
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light')
  const [isMounted, setIsMounted] = useState(false)

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme)
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', newTheme)
      // Broadcast theme change to all microservices
      broadcastThemeChange(newTheme)
    }
  }

  const toggleTheme = () => {
    const newTheme = resolvedTheme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
  }

  // Function to broadcast theme changes to all microservices
  const broadcastThemeChange = (newTheme: Theme) => {
    if (typeof window === 'undefined') return
    
    // Send theme change to all microservices via postMessage
    const themeData = {
      type: 'THEME_CHANGE',
      theme: newTheme,
      resolvedTheme: newTheme === 'system' 
        ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
        : newTheme
    }
    
    // Broadcast to all microservices
    window.postMessage(themeData, '*')
    
    // Also store in localStorage for persistence across microservices
    localStorage.setItem('global-theme', JSON.stringify(themeData))
  }

  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') {
      setIsMounted(true)
      return
    }

    // Get saved theme preference
    const savedTheme = localStorage.getItem('theme') as Theme
    if (savedTheme) {
      setThemeState(savedTheme)
    }

    // Get system preference
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

    const updateResolvedTheme = () => {
      let resolved: 'light' | 'dark'
      
      if (theme === 'system') {
        resolved = systemPrefersDark ? 'dark' : 'light'
      } else {
        resolved = theme
      }
      
      setResolvedTheme(resolved)
      
      // Apply theme to document
      const root = document.documentElement
      if (resolved === 'dark') {
        root.classList.add('dark')
      } else {
        root.classList.remove('dark')
      }
    }

    updateResolvedTheme()

    // Listen for system preference changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleSystemChange = () => {
      if (theme === 'system') {
        updateResolvedTheme()
      }
    }

    mediaQuery.addEventListener('change', handleSystemChange)

    // Listen for theme changes from other microservices
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'THEME_CHANGE') {
        setThemeState(event.data.theme)
        setResolvedTheme(event.data.resolvedTheme)
        
        // Apply theme to document
        const root = document.documentElement
        if (event.data.resolvedTheme === 'dark') {
          root.classList.add('dark')
        } else {
          root.classList.remove('dark')
        }
      }
    }

    window.addEventListener('message', handleMessage)

    // Mark as mounted
    setIsMounted(true)

    return () => {
      mediaQuery.removeEventListener('change', handleSystemChange)
      window.removeEventListener('message', handleMessage)
    }
  }, [theme])

  return (
    <ThemeContext.Provider value={{ 
      theme, 
      setTheme, 
      toggleTheme, 
      resolvedTheme,
      isDarkMode: resolvedTheme === 'dark'
    }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

'use client'

import { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'light' | 'dark' | 'system'

interface GlobalThemeData {
  type: 'THEME_CHANGE'
  theme: Theme
  resolvedTheme: 'light' | 'dark'
}

interface GlobalThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  resolvedTheme: 'light' | 'dark'
  isDarkMode: boolean
  isMounted: boolean
}

const GlobalThemeContext = createContext<GlobalThemeContextType | undefined>(undefined)

export function GlobalThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('system')
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light')
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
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

    // Listen for theme changes from shell or other microservices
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

    // Check for global theme in localStorage
    const globalTheme = localStorage.getItem('global-theme')
    if (globalTheme) {
      try {
        const themeData: GlobalThemeData = JSON.parse(globalTheme)
        setThemeState(themeData.theme)
        setResolvedTheme(themeData.resolvedTheme)
        
        // Apply theme to document
        const root = document.documentElement
        if (themeData.resolvedTheme === 'dark') {
          root.classList.add('dark')
        } else {
          root.classList.remove('dark')
        }
      } catch (error) {
        console.error('Error parsing global theme:', error)
      }
    }

    // Mark as mounted
    setIsMounted(true)

    return () => {
      mediaQuery.removeEventListener('change', handleSystemChange)
      window.removeEventListener('message', handleMessage)
    }
  }, [theme])

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme)
    localStorage.setItem('theme', newTheme)
    
    // Broadcast theme change to all microservices
    const themeData: GlobalThemeData = {
      type: 'THEME_CHANGE',
      theme: newTheme,
      resolvedTheme: newTheme === 'system' 
        ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
        : newTheme
    }
    
    window.postMessage(themeData, '*')
    localStorage.setItem('global-theme', JSON.stringify(themeData))
  }

  const toggleTheme = () => {
    const newTheme = resolvedTheme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
  }

  return (
    <GlobalThemeContext.Provider value={{ 
      theme, 
      setTheme, 
      toggleTheme, 
      resolvedTheme,
      isDarkMode: resolvedTheme === 'dark',
      isMounted
    }}>
      {children}
    </GlobalThemeContext.Provider>
  )
}

export function useGlobalTheme() {
  const context = useContext(GlobalThemeContext)
  if (context === undefined) {
    throw new Error('useGlobalTheme must be used within a GlobalThemeProvider')
  }
  return context
}
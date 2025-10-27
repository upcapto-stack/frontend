'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { Settings, Settings as SettingsIcon } from 'lucide-react'


interface ThemeSettings {
  primaryColor: string
  secondaryColor: string
  accentColor: string
  backgroundColor: string
  textColor: string
  logo: string
  favicon: string
  fontFamily: string
  fontSize: string
  borderRadius: string
  shadow: string
  customCSS: string
  theme: 'light' | 'dark' | 'auto'
}

interface ThemeManagerContextType {
  currentTheme: ThemeSettings
  setTheme: (theme: Partial<ThemeSettings>) => void
  resetTheme: () => void
  applyTheme: (theme: ThemeSettings) => void
  isCustomized: boolean
}

const defaultTheme: ThemeSettings = {
  primaryColor: '#3B82F6',
  secondaryColor: '#1E40AF',
  accentColor: '#10B981',
  backgroundColor: '#FFFFFF',
  textColor: '#1F2937',
  logo: '/etelios-logo.png',
  favicon: '/favicon.ico',
  fontFamily: 'Inter',
  fontSize: '16px',
  borderRadius: '8px',
  shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  customCSS: '',
  theme: 'light'
}

const ThemeManagerContext = createContext<ThemeManagerContextType | undefined>(undefined)

interface ThemeManagerProviderProps {
  children: ReactNode
  tenantId?: string
}

export function ThemeManagerProvider({ children, tenantId }: ThemeManagerProviderProps) {
  const [currentTheme, setCurrentTheme] = useState<ThemeSettings>(defaultTheme)
  const [isCustomized, setIsCustomized] = useState(false)

  useEffect(() => {
    // Load theme from localStorage or API
    const loadTheme = async () => {
      try {
        const savedTheme = localStorage.getItem(`theme-${tenantId || 'global'}`)
        if (savedTheme) {
          const theme = JSON.parse(savedTheme)
          setCurrentTheme(theme)
          setIsCustomized(true)
          applyThemeToDocument(theme)
        } else {
          applyThemeToDocument(defaultTheme)
        }
      } catch (error) {
        console.error('Error loading theme:', error)
        applyThemeToDocument(defaultTheme)
      }
    }

    loadTheme()
  }, [tenantId])

  const applyThemeToDocument = (theme: ThemeSettings) => {
    const root = document.documentElement
    
    // Apply CSS variables
    root.style.setProperty('--primary-color', theme.primaryColor)
    root.style.setProperty('--secondary-color', theme.secondaryColor)
    root.style.setProperty('--accent-color', theme.accentColor)
    root.style.setProperty('--background-color', theme.backgroundColor)
    root.style.setProperty('--text-color', theme.textColor)
    root.style.setProperty('--border-radius', theme.borderRadius)
    root.style.setProperty('--shadow', theme.shadow)
    root.style.setProperty('--font-family', theme.fontFamily)
    root.style.setProperty('--font-size', theme.fontSize)
    
    // Apply theme mode
    if (theme.theme === 'dark') {
      root.classList.add('dark')
    } else if (theme.theme === 'light') {
      root.classList.remove('dark')
    } else {
      // Auto mode - use system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      if (prefersDark) {
        root.classList.add('dark')
      } else {
        root.classList.remove('dark')
      }
    }
    
    // Apply custom CSS
    let customStyleElement = document.getElementById('custom-theme-styles')
    if (!customStyleElement) {
      customStyleElement = document.createElement('style')
      customStyleElement.id = 'custom-theme-styles'
      document.head.appendChild(customStyleElement)
    }
    customStyleElement.textContent = theme.customCSS
  }

  const setTheme = (newTheme: Partial<ThemeSettings>) => {
    const updatedTheme = { ...currentTheme, ...newTheme }
    setCurrentTheme(updatedTheme)
    setIsCustomized(true)
    applyThemeToDocument(updatedTheme)
    
    // Save to localStorage
    localStorage.setItem(`theme-${tenantId || 'global'}`, JSON.stringify(updatedTheme))
  }

  const resetTheme = () => {
    setCurrentTheme(defaultTheme)
    setIsCustomized(false)
    applyThemeToDocument(defaultTheme)
    localStorage.removeItem(`theme-${tenantId || 'global'}`)
  }

  const applyTheme = (theme: ThemeSettings) => {
    setCurrentTheme(theme)
    setIsCustomized(true)
    applyThemeToDocument(theme)
    localStorage.setItem(`theme-${tenantId || 'global'}`, JSON.stringify(theme))
  }

  return (
    <ThemeManagerContext.Provider value={{
      currentTheme,
      setTheme,
      resetTheme,
      applyTheme,
      isCustomized
    }}>
      {children}
    </ThemeManagerContext.Provider>
  )
}

export function useThemeManager() {
  const context = useContext(ThemeManagerContext)
  if (context === undefined) {
    throw new Error('useThemeManager must be used within a ThemeManagerProvider')
  }
  return context
}

// Hook for getting theme-aware styles
export function useThemeStyles() {
  const { currentTheme } = useThemeManager()
  
  return {
    primary: { backgroundColor: currentTheme.primaryColor },
    secondary: { backgroundColor: currentTheme.secondaryColor },
    accent: { backgroundColor: currentTheme.accentColor },
    background: { backgroundColor: currentTheme.backgroundColor },
    text: { color: currentTheme.textColor },
    rounded: { borderRadius: currentTheme.borderRadius },
    shadow: { boxShadow: currentTheme.shadow },
    font: { 
      fontFamily: currentTheme.fontFamily,
      fontSize: currentTheme.fontSize 
    }
  }
}

// Component for applying theme to a specific element
interface ThemedElementProps {
  children: ReactNode
  className?: string
  style?: React.CSSProperties
}

export function ThemedElement({ children, className = '', style = {} }: ThemedElementProps) {
  const { currentTheme } = useThemeManager()
  
  const themedStyle = {
    ...style,
    '--primary-color': currentTheme.primaryColor,
    '--secondary-color': currentTheme.secondaryColor,
    '--accent-color': currentTheme.accentColor,
    '--background-color': currentTheme.backgroundColor,
    '--text-color': currentTheme.textColor,
    '--border-radius': currentTheme.borderRadius,
    '--shadow': currentTheme.shadow,
    '--font-family': currentTheme.fontFamily,
    '--font-size': currentTheme.fontSize
  } as React.CSSProperties

  return (
    <div className={className} style={themedStyle}>
      {children}
    </div>
  )
}


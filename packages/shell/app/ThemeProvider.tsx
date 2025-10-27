// src/components/ThemeProvider.tsx
// SSR-safe theme provider with light/dark mode support
'use client'

import { createContext, useContext, ReactNode, useEffect, useState } from 'react'
import { ThemeConfig, lightTheme, darkTheme } from '@/config/theme'
import { Check, Check as CheckIcon } from 'lucide-react'

// import { companyTheme } from '@/config/company-theme' // Temporarily disabled

interface ThemeContextType extends ThemeConfig {
  isDarkMode: boolean
  toggleTheme: () => void
  setTheme: (theme: 'light' | 'dark') => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

interface ThemeProviderProps {
  children: ReactNode
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    // Only run on client side after component mounts
    if (typeof window !== 'undefined') {
      // Check for saved theme preference or default to light mode
      const savedTheme = localStorage.getItem('theme')
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      
      if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        setIsDarkMode(true)
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
      
      // Add a small delay to ensure DOM is ready
      setTimeout(() => {
        setIsMounted(true)
      }, 0)
    }
  }, [])

  const toggleTheme = () => {
    const newMode = !isDarkMode
    setIsDarkMode(newMode)
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', newMode ? 'dark' : 'light')
      if (newMode) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }
  }

  const setTheme = (mode: 'light' | 'dark') => {
    const newMode = mode === 'dark'
    setIsDarkMode(newMode)
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', mode)
      if (newMode) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }
  }

  // Always use light theme during SSR to prevent hydration mismatches
  // Only apply dark theme after client-side hydration is complete
  const theme = isMounted && isDarkMode ? darkTheme : lightTheme

  return (
    <ThemeContext.Provider value={{ ...theme, isDarkMode, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

'use client'

import { useTheme } from '@/contexts/ThemeContext'
import { Button } from '@/components/ui/button'
import { 
  Sun, 
  Moon, 
  Monitor, 
  Sun as SunIcon, 
  Moon as MoonIcon, 
  Monitor as MonitorIcon 
} from 'lucide-react'
import { useState } from 'react'

interface ThemeToggleProps {
  className?: string
  showLabel?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export default function ThemeToggle({ 
  className = '', 
  showLabel = false, 
  size = 'md' 
}: ThemeToggleProps) {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)

  const themes = [
    { value: 'light', label: 'Light', icon: SunIcon },
    { value: 'dark', label: 'Dark', icon: MoonIcon },
    { value: 'system', label: 'System', icon: MonitorIcon },
  ] as const

  const currentTheme = themes.find(t => t.value === theme) || themes[0]
  const CurrentIcon = currentTheme.icon

  const sizeClasses = {
    sm: 'h-8 w-8 p-1',
    md: 'h-10 w-10 p-2',
    lg: 'h-12 w-12 p-3'
  }

  const iconSizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6'
  }

  return (
    <div className={`relative ${className}`}>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className={`${sizeClasses[size]} hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors`}
        aria-label="Toggle theme"
      >
        <CurrentIcon className={iconSizes[size]} />
        {showLabel && (
          <span className="ml-2 text-sm font-medium">
            {currentTheme.label}
          </span>
        )}
      </Button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown */}
          <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50 animate-fade-in">
            <div className="p-2">
              <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 px-2">
                Theme
              </div>
              {themes.map((themeOption) => {
                const Icon = themeOption.icon
                const isSelected = theme === themeOption.value
                
                return (
                  <button
                    key={themeOption.value}
                    onClick={() => {
                      setTheme(themeOption.value as any)
                      setIsOpen(false)
                    }}
                    className={`w-full flex items-center px-3 py-2 text-sm rounded-md transition-colors ${
                      isSelected
                        ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Icon className="h-4 w-4 mr-3" />
                    <span className="flex-1 text-left">{themeOption.label}</span>
                    {isSelected && (
                      <div className="h-2 w-2 bg-primary-500 rounded-full" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

// Simple toggle button for quick theme switching
export function SimpleThemeToggle({ className = '' }: { className?: string }) {
  const { toggleTheme, resolvedTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className={`h-10 w-10 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 hover:scale-110 active:scale-95 ${className}`}
      aria-label={`Switch to ${resolvedTheme === 'light' ? 'dark' : 'light'} mode`}
      title={`Switch to ${resolvedTheme === 'light' ? 'dark' : 'light'} mode`}
    >
      <div className="relative">
        {resolvedTheme === 'light' ? (
          <MoonIcon className="h-5 w-5 text-gray-700 dark:text-gray-300 transition-all duration-300" />
        ) : (
          <SunIcon className="h-5 w-5 text-yellow-500 dark:text-yellow-400 transition-all duration-300" />
        )}
        {/* Subtle glow effect */}
        <div className={`absolute inset-0 rounded-full transition-all duration-300 ${
          resolvedTheme === 'light' 
            ? 'bg-blue-100 dark:bg-blue-900/20 opacity-0' 
            : 'bg-yellow-100 dark:bg-yellow-900/20 opacity-0'
        }`} />
      </div>
    </Button>
  )
}

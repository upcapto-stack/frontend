'use client'

import { Button } from '@/components/ui/button'
import { Sun, Moon } from 'lucide-react'
import { useGlobalTheme } from './GlobalThemeProvider'

interface GlobalThemeToggleProps {
  className?: string
  showLabel?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function GlobalThemeToggle({ 
  className = '', 
  showLabel = false, 
  size = 'md' 
}: GlobalThemeToggleProps) {
  const { toggleTheme, resolvedTheme, isMounted } = useGlobalTheme()

  if (!isMounted) {
    return (
      <Button
        variant="ghost"
        size="sm"
        className={`h-10 w-10 p-2 ${className}`}
        disabled
      >
        <div className="h-5 w-5 animate-pulse bg-gray-300 dark:bg-gray-600 rounded" />
      </Button>
    )
  }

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
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className={`${sizeClasses[size]} hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 hover:scale-110 active:scale-95 ${className}`}
      aria-label={`Switch to ${resolvedTheme === 'light' ? 'dark' : 'light'} mode`}
      title={`Switch to ${resolvedTheme === 'light' ? 'dark' : 'light'} mode`}
    >
      <div className="relative">
        {resolvedTheme === 'light' ? (
          <Moon className={`${iconSizes[size]} text-gray-700 dark:text-gray-300 transition-all duration-300`} />
        ) : (
          <Sun className={`${iconSizes[size]} text-yellow-500 dark:text-yellow-400 transition-all duration-300`} />
        )}
        {/* Subtle glow effect */}
        <div className={`absolute inset-0 rounded-full transition-all duration-300 ${
          resolvedTheme === 'light' 
            ? 'bg-blue-100 dark:bg-blue-900/20 opacity-0' 
            : 'bg-yellow-100 dark:bg-yellow-900/20 opacity-0'
        }`} />
      </div>
      {showLabel && (
        <span className="ml-2 text-sm font-medium">
          {resolvedTheme === 'light' ? 'Dark' : 'Light'}
        </span>
      )}
    </Button>
  )
}

// Simple toggle button for quick theme switching
export function SimpleGlobalThemeToggle({ className = '' }: { className?: string }) {
  return <GlobalThemeToggle className={className} />
}
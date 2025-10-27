#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// List of microservices to update
const microservices = [
  'hrms-mfe',
  'crm-mfe', 
  'financial-mfe',
  'inventory-mfe',
  'sales-mfe',
  'admin-mfe'
];

// GlobalThemeProvider component
const globalThemeProvider = `'use client'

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
}`;

// GlobalThemeToggle component
const globalThemeToggle = `'use client'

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
        className={\`h-10 w-10 p-2 \${className}\`}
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
      className={\`\${sizeClasses[size]} hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 hover:scale-110 active:scale-95 \${className}\`}
      aria-label={\`Switch to \${resolvedTheme === 'light' ? 'dark' : 'light'} mode\`}
      title={\`Switch to \${resolvedTheme === 'light' ? 'dark' : 'light'} mode\`}
    >
      <div className="relative">
        {resolvedTheme === 'light' ? (
          <Moon className={\`\${iconSizes[size]} text-gray-700 dark:text-gray-300 transition-all duration-300\`} />
        ) : (
          <Sun className={\`\${iconSizes[size]} text-yellow-500 dark:text-yellow-400 transition-all duration-300\`} />
        )}
        {/* Subtle glow effect */}
        <div className={\`absolute inset-0 rounded-full transition-all duration-300 \${
          resolvedTheme === 'light' 
            ? 'bg-blue-100 dark:bg-blue-900/20 opacity-0' 
            : 'bg-yellow-100 dark:bg-yellow-900/20 opacity-0'
        }\`} />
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
}`;

// Function to update layout.tsx
function updateLayout(microservice) {
  const layoutPath = path.join(__dirname, 'packages', microservice, 'app', 'layout.tsx');
  
  if (!fs.existsSync(layoutPath)) {
    console.log(`Layout file not found for ${microservice}, skipping...`);
    return;
  }

  let layoutContent = fs.readFileSync(layoutPath, 'utf8');
  
  // Check if already updated
  if (layoutContent.includes('GlobalThemeProvider')) {
    console.log(`${microservice} layout already updated, skipping...`);
    return;
  }

  // Update the layout
  layoutContent = layoutContent.replace(
    /import type { Metadata } from 'next'\nimport '\.\/globals\.css'/,
    `import type { Metadata } from 'next'\nimport './globals.css'\nimport { GlobalThemeProvider } from '@/components/GlobalThemeProvider'`
  );

  layoutContent = layoutContent.replace(
    /export const metadata: Metadata = \{\s*title: 'Etelios ERP - Micro Frontend',\s*description: 'Multi-tenant Enterprise Resource Planning System',\s*\}/,
    `export const metadata: Metadata = {
  title: 'Etelios ERP - ${microservice.replace('-mfe', '').toUpperCase()} Module',
  description: '${microservice.replace('-mfe', '').replace('-', ' ').toUpperCase()} Module',
}`
  );

  layoutContent = layoutContent.replace(
    /<body suppressHydrationWarning>\s*{children}\s*<\/body>/,
    `<body suppressHydrationWarning>
        <GlobalThemeProvider>
          {children}
        </GlobalThemeProvider>
      </body>`
  );

  fs.writeFileSync(layoutPath, layoutContent);
  console.log(`✅ Updated layout for ${microservice}`);
}

// Function to create components directory and files
function createThemeComponents(microservice) {
  const componentsDir = path.join(__dirname, 'packages', microservice, 'components');
  
  // Create components directory if it doesn't exist
  if (!fs.existsSync(componentsDir)) {
    fs.mkdirSync(componentsDir, { recursive: true });
  }

  // Write GlobalThemeProvider
  const providerPath = path.join(componentsDir, 'GlobalThemeProvider.tsx');
  fs.writeFileSync(providerPath, globalThemeProvider);
  console.log(`✅ Created GlobalThemeProvider for ${microservice}`);

  // Write GlobalThemeToggle
  const togglePath = path.join(componentsDir, 'GlobalThemeToggle.tsx');
  fs.writeFileSync(togglePath, globalThemeToggle);
  console.log(`✅ Created GlobalThemeToggle for ${microservice}`);
}

// Main execution
console.log('🚀 Setting up global theme system for all microservices...\n');

microservices.forEach(microservice => {
  console.log(`📦 Processing ${microservice}...`);
  
  try {
    // Update layout
    updateLayout(microservice);
    
    // Create theme components
    createThemeComponents(microservice);
    
    console.log(`✅ ${microservice} setup complete\n`);
  } catch (error) {
    console.error(`❌ Error setting up ${microservice}:`, error.message);
  }
});

console.log('🎉 Global theme system setup complete!');
console.log('\n📋 Next steps:');
console.log('1. Add theme toggle buttons to your microservice pages');
console.log('2. Test theme switching across all microservices');
console.log('3. Ensure all microservices are running on their respective ports');

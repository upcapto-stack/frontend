'use client'

import { ReactNode, useState, useEffect } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useRouter } from 'next/navigation'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ResponsiveContainer from '@/components/ui/ResponsiveContainer'

interface ResponsiveLayoutProps {
  children: ReactNode
  title?: string
  description?: string
  showBreadcrumb?: boolean
  breadcrumbItems?: Array<{ label: string; href?: string }>
}

export default function ResponsiveLayout({ 
  children, 
  title,
  description,
  showBreadcrumb = false,
  breadcrumbItems = []
}: ResponsiveLayoutProps) {
  const { isAuthenticated, loading, isReady } = useAuth()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Check if device is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Close sidebar on mobile when route changes
  useEffect(() => {
    if (isMobile) {
      setSidebarOpen(false)
    }
  }, [router, isMobile])

  // CRITICAL FIX: Only redirect if auth is ready AND not authenticated
  useEffect(() => {
    if (isReady && !loading && !isAuthenticated) {
      router.push('/auth/login')
    }
  }, [isReady, isAuthenticated, loading, router])

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  // PERFORMANCE OPTIMIZATION: Render shell immediately, show overlay during hydration
  const isHydrating = !isReady && loading

  // CRITICAL: Only redirect if auth is ready AND not authenticated
  if (isReady && !loading && !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4 border-blue-600"></div>
          <p className="text-gray-600 dark:text-gray-400">Redirecting to login...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 relative">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && isMobile && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {/* Main Content */}
      <div className="lg:ml-72">
        {/* Navbar */}
        <Navbar onMenuToggle={toggleSidebar} sidebarOpen={sidebarOpen} />
        
        {/* Page Content */}
        <main className="flex-1">
          <ResponsiveContainer padding="md" maxWidth={false}>
            {/* Breadcrumb */}
            {showBreadcrumb && breadcrumbItems.length > 0 && (
              <nav className="mb-6" aria-label="Breadcrumb">
                <ol className="flex items-center space-x-2 text-sm">
                  {breadcrumbItems.map((item, index) => (
                    <li key={index} className="flex items-center">
                      {index > 0 && (
                        <span className="mx-2 text-gray-400 dark:text-gray-500">/</span>
                      )}
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <span className="text-gray-900 dark:text-white font-medium">
                          {item.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {/* Page Header */}
            {(title || description) && (
              <div className="mb-8">
                {title && (
                  <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                    {title}
                  </h1>
                )}
                {description && (
                  <p className="text-lg text-gray-600 dark:text-gray-400">
                    {description}
                  </p>
                )}
              </div>
            )}

            {/* Page Content */}
            {children}
          </ResponsiveContainer>
        </main>
      </div>

      {/* PERFORMANCE: Non-blocking auth overlay during hydration */}
      {isHydrating && (
        <div className="absolute inset-0 bg-gray-50/80 dark:bg-gray-900/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4 border-blue-600"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading...</p>
          </div>
        </div>
      )}
    </div>
  )
}

// Mobile-First Page Layout
interface MobilePageLayoutProps {
  children: ReactNode
  header?: ReactNode
  footer?: ReactNode
  className?: string
}

export function MobilePageLayout({ 
  children, 
  header,
  footer,
  className = '' 
}: MobilePageLayoutProps) {
  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-gray-900 ${className}`}>
      {header && (
        <header className="sticky top-0 z-30 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
          {header}
        </header>
      )}
      
      <main className="flex-1">
        <ResponsiveContainer padding="md">
          {children}
        </ResponsiveContainer>
      </main>
      
      {footer && (
        <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
          {footer}
        </footer>
      )}
    </div>
  )
}

// Responsive Section Component
interface ResponsiveSectionProps {
  children: ReactNode
  title?: string
  description?: string
  className?: string
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
}

export function ResponsiveSection({ 
  children, 
  title,
  description,
  className = '',
  padding = 'md'
}: ResponsiveSectionProps) {
  const paddingClasses = {
    none: '',
    sm: 'p-4 sm:p-6',
    md: 'p-6 sm:p-8',
    lg: 'p-8 sm:p-12',
    xl: 'p-12 sm:p-16'
  }

  return (
    <section className={`${paddingClasses[padding]} ${className}`}>
      {title && (
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {title}
          </h2>
          {description && (
            <p className="text-gray-600 dark:text-gray-400">
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  )
}

// Responsive Grid Layout
interface ResponsiveGridLayoutProps {
  children: ReactNode
  className?: string
  cols?: 1 | 2 | 3 | 4 | 5 | 6
  gap?: 'sm' | 'md' | 'lg' | 'xl'
}

export function ResponsiveGridLayout({ 
  children, 
  className = '',
  cols = 3,
  gap = 'md'
}: ResponsiveGridLayoutProps) {
  const gridClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
    5: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5',
    6: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6'
  }

  const gapClasses = {
    sm: 'gap-2 sm:gap-3',
    md: 'gap-4 sm:gap-6',
    lg: 'gap-6 sm:gap-8',
    xl: 'gap-8 sm:gap-12'
  }

  return (
    <div 
      className={`grid ${gridClasses[cols]} ${gapClasses[gap]} ${className}`}
    >
      {children}
    </div>
  )
}

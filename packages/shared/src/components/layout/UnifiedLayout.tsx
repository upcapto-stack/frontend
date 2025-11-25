/**
 * Unified Layout Component
 * Consistent layout wrapper for all modules
 */

'use client'

import React, { useState } from 'react'
import { UnifiedSidebar } from '../navigation/UnifiedSidebar'
import { Menu, X } from 'lucide-react'
import { ModuleType } from '../../lib/cross-module-navigation'
import { cn } from '../../utils/cn'

interface UnifiedLayoutProps {
  children: React.ReactNode
  module?: ModuleType
  title?: string
  className?: string
  showSidebar?: boolean
}

export function UnifiedLayout({
  children,
  module = 'hrms',
  title,
  className,
  showSidebar = true
}: UnifiedLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 w-full border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <div className="flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            {showSidebar && (
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="lg:hidden p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {isSidebarOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            )}
            {title && (
              <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
                {title}
              </h1>
            )}
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        {showSidebar && (
          <UnifiedSidebar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
            module={module}
          />
        )}

        {/* Main Content */}
        <main
          className={cn(
            'flex-1 p-4 sm:p-6 lg:p-8',
            showSidebar && 'lg:ml-0',
            className
          )}
        >
          {children}
        </main>
      </div>
    </div>
  )
}


'use client'

import React, { useState } from 'react'
import { cn } from '@/lib/utils'
import SalesSidebar from './SalesSidebar'
import TopNavbar from './TopNavbar'

interface AdminLayoutProps {
  children: React.ReactNode
  className?: string
  showSidebar?: boolean
  showNavbar?: boolean
}

export default function AdminLayout({ children, className, showSidebar = true, showNavbar = true }: AdminLayoutProps) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  if (!showSidebar && !showNavbar) {
    return (
      <div className={cn("min-h-screen bg-gray-50 dark:bg-gray-900", className)}>
        {children}
      </div>
    )
  }

  return (
    <div className={cn("min-h-screen bg-gray-50 dark:bg-gray-900", className)}>
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        {showSidebar && (
          <SalesSidebar
            isMobileOpen={isMobileSidebarOpen}
            onMobileClose={() => setIsMobileSidebarOpen(false)}
          />
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top Navbar */}
          {showNavbar && (
            <TopNavbar
              onMenuToggle={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
              showMenuButton={showSidebar}
            />
          )}

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto overflow-x-hidden">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}

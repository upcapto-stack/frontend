'use client'

import { useState, useEffect } from 'react'
import { ThemeProvider } from '@/contexts/ThemeContext'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import { Menu, Menu as MenuIcon } from 'lucide-react'


interface DesktopLayoutProps {
  children: React.ReactNode
}

export default function DesktopLayout({ children }: DesktopLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  const closeSidebar = () => {
    setSidebarOpen(false)
  }

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        {/* Navbar */}
        <Navbar onMenuToggle={toggleSidebar} sidebarOpen={sidebarOpen} />

        {/* Main Layout */}
        <div className="flex relative min-h-screen">
          {/* Sidebar */}
          <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />

          {/* Main Content */}
          <div className="flex-1 lg:ml-64 min-h-screen bg-gray-50 dark:bg-gray-900">
            <main className="min-h-screen">
              <div className="w-full">
                {children}
              </div>
            </main>
          </div>
        </div>
      </div>
    </ThemeProvider>
  )
}


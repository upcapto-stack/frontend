'use client'

import { useState } from 'react'
import { useAuthClient as useAuth } from '@etelios/shared'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import { Menu, Menu as MenuIcon } from 'lucide-react'


interface LayoutProps {
  children: React.ReactNode
}

function Layout({ children }: LayoutProps) {
  const { isAuthenticated, loading, isReady } = useAuth()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)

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
  // This provides instant perceived load time while auth hydrates
  const isHydrating = !isReady && loading
  const [mounted, setMounted] = useState(false)

  // Mark mounted to avoid SSR/CSR markup mismatch for overlays/spinners
  useEffect(() => {
    setMounted(true)
  }, [])

  // CRITICAL: Only redirect if auth is ready AND not authenticated
  // Only show the redirecting UI after mount to keep SSR markup stable
  if (mounted && isReady && !loading && !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4 border-blue-600"></div>
          <p className="text-gray-200">Redirecting to login...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex relative">
      {/* PERFORMANCE: Render shell immediately for instant perceived load */}
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Navbar */}
        <Navbar onMenuToggle={toggleSidebar} sidebarOpen={sidebarOpen} />
        
        {/* Page Content */}
        <main className="flex-1 responsive-p overflow-auto">
          {children}
        </main>
      </div>

      {/* PERFORMANCE: Non-blocking auth overlay during hydration */}
      {mounted && isHydrating && (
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

export default Layout
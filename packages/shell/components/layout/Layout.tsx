'use client'

import { useState } from 'react'
import { useAuthClient as useAuth, usePermissions, useAuthStore } from '@etelios/shared'
import { getAccessToken, readUserDataJson } from '@etelios/shared/lib/auth/tokenManager'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import { Menu, Menu as MenuIcon } from 'lucide-react'


interface LayoutProps {
  children: React.ReactNode
}

function Layout({ children }: LayoutProps) {
  usePermissions()
  const { isAuthenticated, loading, isReady } = useAuth()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Defer login redirect so Zustand can rehydrate after full-page navigation (cookie + localStorage).
  useEffect(() => {
    if (!isReady || loading) return
    if (isAuthenticated) return
    const id = window.setTimeout(() => {
      if (useAuthStore.getState().isAuthenticated) return
      const token = getAccessToken()
      const raw = readUserDataJson()
      if (token && raw) {
        try {
          const u = JSON.parse(raw) as { id?: string; tenantId?: string }
          if (u?.id && u?.tenantId) {
            const p = (
              useAuthStore as unknown as { persist?: { rehydrate?: () => Promise<void> } }
            ).persist
            void p?.rehydrate?.()
            return
          }
        } catch {
          /* ignore */
        }
      }
      router.push('/auth/login')
    }, 250)
    return () => window.clearTimeout(id)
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

  // Session restoring from storage (same tab after login redirect)
  if (mounted && isReady && !loading && !isAuthenticated && getAccessToken()) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4 border-blue-600"></div>
          <p className="text-gray-200">Loading session…</p>
        </div>
      </div>
    )
  }

  // No token — redirecting to login
  if (mounted && isReady && !loading && !isAuthenticated && !getAccessToken()) {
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
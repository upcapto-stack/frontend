'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useRouter } from 'next/navigation'
import { useAuthStore, canAccessTenantAdminArea, ensureEffectivePermissionsLoaded } from '@etelios/shared'
import { getAccessToken, readUserDataJson } from '@etelios/shared/lib/auth/tokenManager'
import AdminNavbar from './AdminNavbar'
import SimpleSidebar from './SimpleSidebar'
import AIChatbot from '@shared/components/AIChatbot'

interface AdminLayoutProps {
  children: React.ReactNode
}

function AdminLoadingScreen() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
    </div>
  )
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { user, isAuthenticated, loading, isReady } = useAuth()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [hasMounted, setHasMounted] = useState(false)
  /** After mount: wait for optional GET /api/permission/user when permissions are still empty. */
  const [permissionsResolved, setPermissionsResolved] = useState(false)

  // Defer redirect: after login, Zustand rehydration can lag behind HttpOnly cookie + localStorage.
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

  // Avoid infinite spinner if token exists but store never becomes authenticated
  useEffect(() => {
    if (!isReady || loading || isAuthenticated) return
    if (!getAccessToken()) return
    const id = window.setTimeout(() => {
      if (!useAuthStore.getState().isAuthenticated) {
        router.push('/auth/login')
      }
    }, 5000)
    return () => window.clearTimeout(id)
  }, [isReady, loading, isAuthenticated, router])

  useEffect(() => {
    setHasMounted(true)
  }, [])

  useEffect(() => {
    if (!hasMounted || !isReady) return
    let cancelled = false
    const run = async () => {
      const token = getAccessToken()
      if (!user?.id || !token) {
        if (!cancelled) setPermissionsResolved(true)
        return
      }
      const perms = user.permissions
      if (Array.isArray(perms) && perms.length > 0) {
        if (!cancelled) setPermissionsResolved(true)
        return
      }
      await ensureEffectivePermissionsLoaded()
      if (!cancelled) setPermissionsResolved(true)
    }
    void run()
    return () => {
      cancelled = true
    }
  }, [hasMounted, isReady, user?.id, user?.permissions?.length])

  // PERFORMANCE: Show overlay only on client after mount to avoid hydration mismatch.
  const isHydrating = hasMounted && !isReady && loading

  // Wait until we know we're unauthenticated with no recoverable client session
  if (isReady && !loading && !isAuthenticated && !getAccessToken()) {
    return null
  }

  // Still rehydrating session from storage
  if (isReady && !loading && !isAuthenticated && getAccessToken()) {
    return <AdminLoadingScreen />
  }

  // Same loading shell on server + first client paint; then wait for auth readiness; then optional perm sync.
  if (!hasMounted || !isReady || loading) {
    return <AdminLoadingScreen />
  }

  const awaitingBackendPermissions =
    isAuthenticated &&
    Boolean(user?.id) &&
    Boolean(getAccessToken()) &&
    (!Array.isArray(user?.permissions) || user.permissions.length === 0) &&
    !permissionsResolved

  if (awaitingBackendPermissions) {
    return <AdminLoadingScreen />
  }

  if (isReady && user && !canAccessTenantAdminArea(user)) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="text-center px-4">
          <div className="w-16 h-16 mx-auto mb-4 text-red-400">
            <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Access Denied</h2>
          <p className="text-gray-600 dark:text-gray-300">
            You don&apos;t have permission to access the admin area. Ask for tenant-admin or route permissions, or sign out and sign in again.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <SimpleSidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Navbar */}
        <AdminNavbar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
        
        {/* Page Content */}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
      
      {/* AI Chatbot - Available on all admin pages */}
      <AIChatbot 
        position="bottom-right"
        title="Etelios Co-Founder"
        apiEndpoint="/api/chat"
        placeholder="Ask me anything about your dashboard..."
      />

      {/* PERFORMANCE: Non-blocking auth overlay during hydration */}
      {isHydrating && (
        <div className="absolute inset-0 bg-gray-50/80 dark:bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
          </div>
        </div>
      )}
    </div>
  )
}
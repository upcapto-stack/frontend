'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useRouter } from 'next/navigation'
import AdminNavbar from './AdminNavbar'
import SimpleSidebar from './SimpleSidebar'
import AIChatbot from '@shared/components/AIChatbot'


interface AdminLayoutProps {
  children: React.ReactNode
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { user, isAuthenticated, loading, isReady } = useAuth()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [hasMounted, setHasMounted] = useState(false)

  // CRITICAL FIX: Only redirect if auth is ready AND not authenticated
  useEffect(() => {
    if (isReady && !loading && !isAuthenticated) {
      router.push('/auth/login')
    }
  }, [isReady, isAuthenticated, loading, router])

  useEffect(() => {
    setHasMounted(true)
  }, [])

  // PERFORMANCE: Show overlay only on client after mount to avoid hydration mismatch.
  // (Server and first client render both have hasMounted=false, so no overlay = same HTML.)
  const isHydrating = hasMounted && !isReady && loading

  // CRITICAL: Only check authentication after isReady
  if (isReady && !loading && (!isAuthenticated || !user)) {
    return null
  }

  // Check if user has admin access (including moc role for tenant-admin access)
  if (isReady && user && !['super-admin', 'admin', 'tenant-admin', 'moc'].includes(user.role)) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 text-red-400">
            <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Access Denied</h2>
          <p className="text-gray-200">You don't have permission to access the admin area.</p>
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
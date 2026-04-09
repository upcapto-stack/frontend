'use client'

import { useState, useEffect } from 'react'
import { useAuthStore, usePermissions } from '@etelios/shared'
import { getNavTier } from '@etelios/shared/lib/hrms-nav-access'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

interface AppLayoutProps {
  children: React.ReactNode
}

const shellClassName =
  'min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900'

export default function AppLayout({ children }: AppLayoutProps) {
  usePermissions()
  const userRole = useAuthStore((s) => s.user?.role ?? null)
  /** Avoid hydration mismatch: SSR has no persisted auth; client rehydrate may flip admin chrome before paint. */
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])
  const showAdminChrome = mounted && getNavTier(userRole) === 'admin'

  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  if (!showAdminChrome) {
    return (
      <div className={shellClassName}>
        <main className="min-h-screen min-w-0 w-full overflow-x-hidden">
          <div className="p-4 sm:p-6 lg:p-6 min-w-0 max-w-full">{children}</div>
        </main>
      </div>
    )
  }

  return (
    <div className={shellClassName}>
      <Navbar onMenuToggle={toggleSidebar} isSidebarOpen={isSidebarOpen} />

      <div className="flex min-w-0">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        <main className="flex-1 min-w-0 max-w-full overflow-x-hidden lg:ml-0">
          <div className="p-4 sm:p-6 lg:p-6 min-w-0 max-w-full">{children}</div>
        </main>
      </div>
    </div>
  )
}

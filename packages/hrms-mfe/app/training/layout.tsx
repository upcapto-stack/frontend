'use client'

import { useState, useEffect, Suspense } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { 
  BookOpen, 
  Users, 
  BarChart3, 
  Award, 
  Settings,
  Search,
  User,
  Menu,
  X,
  ChevronDown
} from 'lucide-react'
import { Button } from '@/components/ui/button'

function TrainerLayoutContent({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // Check if employee view
  const isEmployeeView = 
    pathname?.includes('/learner') || 
    searchParams?.get('view') === 'employee' ||
    (typeof window !== 'undefined' && (() => {
      try {
        const userData = localStorage.getItem('user') || sessionStorage.getItem('user')
        if (userData) {
          const user = JSON.parse(userData)
          return user.role?.toLowerCase() === 'employee'
        }
      } catch (e) {
        // Ignore
      }
      return false
    })())

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setSidebarOpen(false)
  }, [pathname])

  // Prevent body scroll when sidebar is open on mobile
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [sidebarOpen])

  const navItems = [
    { href: '/training', label: 'Dashboard', icon: BarChart3 },
    { href: '/training/create', label: 'Create Lesson', icon: BookOpen },
    { href: '/training/assign', label: 'Assignments', icon: Users },
    { href: '/training/track', label: 'Track Progress', icon: BarChart3 },
    { href: '/training/certifications', label: 'Certifications', icon: Award },
    { href: '/training/settings', label: 'Settings', icon: Settings },
  ]

  const isActive = (href: string) => {
    if (href === '/training') {
      return pathname === '/training' || pathname === '/training/'
    }
    return pathname?.startsWith(href)
  }

  // If employee view, render without trainer sidebar
  if (isEmployeeView) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-gray-900">
        {children}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-gray-900 flex flex-col">
      {/* Header - Fixed at top */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50 shadow-sm flex-shrink-0">
        <div className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            {/* Left: Menu Button + Logo */}
            <div className="flex items-center gap-2 sm:gap-3 sm:gap-4 min-w-0 flex-shrink-0">
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden flex-shrink-0"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                aria-label="Toggle menu"
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <Link 
                href="/training" 
                className="flex items-center gap-2 sm:gap-3 min-w-0 flex-shrink-0"
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#0062FF] rounded-xl flex items-center justify-center flex-shrink-0">
                  <BookOpen className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                <div className="min-w-0 hidden sm:block">
                  <h1 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white truncate">
                    Trainer Dashboard
                  </h1>
                </div>
              </Link>
            </div>

            {/* Center: Search - Hidden on small screens, shown on md+ */}
            <div className="hidden md:flex flex-1 max-w-md mx-4 min-w-0">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search lessons or users..."
                  className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-[#0062FF] focus:border-transparent outline-none"
                />
              </div>
            </div>

            {/* Right: Profile - Always visible but responsive */}
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0 relative">
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 px-2 sm:px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                >
                  <div className="w-8 h-8 bg-[#0062FF] rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <div className="hidden lg:block text-left">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Trainer</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Admin</p>
                  </div>
                  <ChevronDown className="hidden lg:block h-4 w-4 text-gray-500" />
                </button>
                
                {/* Profile Dropdown */}
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50">
                    <Link
                      href="/training/settings"
                      className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                      onClick={() => setProfileOpen(false)}
                    >
                      Settings
                    </Link>
                    <button
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                      onClick={() => setProfileOpen(false)}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Sidebar - Fixed positioning on mobile, static on desktop */}
        <aside
          className={`
            fixed lg:static top-[73px] lg:top-0 left-0 z-40
            w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700
            transform transition-transform duration-300 ease-in-out
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            h-[calc(100vh-73px)] lg:h-full overflow-y-auto flex-shrink-0
          `}
        >
          <nav className="p-3 sm:p-4 space-y-1 sm:space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    flex items-center gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl transition-all duration-150
                    ${active
                      ? 'bg-[#0062FF] text-white shadow-lg'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }
                  `}
                  onClick={() => {
                    setSidebarOpen(false)
                  }}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  <span className="font-medium text-sm sm:text-base">{item.label}</span>
                </Link>
              )
            })}
          </nav>
        </aside>

        {/* Overlay for mobile sidebar */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Main Content - Properly sized with overflow handling */}
        <main className="flex-1 min-w-0 overflow-x-hidden overflow-y-auto bg-[#F8FAFC] dark:bg-gray-900">
          <div className="w-full max-w-full">
            {children}
          </div>
        </main>
      </div>

      {/* Close profile dropdown on outside click */}
      {profileOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setProfileOpen(false)}
          aria-hidden="true"
        />
      )}
    </div>
  )
}

export default function TrainerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8FAFC] dark:bg-gray-900">{children}</div>}>
      <TrainerLayoutContent>{children}</TrainerLayoutContent>
    </Suspense>
  )
}


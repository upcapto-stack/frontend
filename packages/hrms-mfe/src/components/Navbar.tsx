'use client'

import { useState, useEffect, useLayoutEffect } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { 
  Menu, 
  X, 
  Sun, 
  Moon, 
  Bell, 
  User, 
  Settings, 
  LogOut,
  Search,
  Home,
  Users,
  Clock,
  DollarSign,
  Heart,
  BarChart3,
  ArrowLeft
} from 'lucide-react'
import { useGlobalTheme } from './GlobalThemeProvider'
import { handleBackToShell } from '@/lib/navigation-helpers'
import { clearAuthToken } from '@/lib/api-auth'
import { getDisplayName } from '@/lib/auth-helpers'
import { useAuthStore } from '@etelios/shared'
import { clearTokens } from '@etelios/shared/lib/auth/tokenManager'
import { jtsClient } from '@/lib/api/jts-client'

function parseNotificationFeed(raw: unknown): { id: string; title: string; subtitle: string; read: boolean }[] {
  const mapOne = (o: Record<string, unknown>, fallbackId: string | number) => ({
    id: String(o.id ?? o._id ?? fallbackId),
    title: String(o.title ?? o.subject ?? o.message ?? o.body ?? 'Notification'),
    subtitle: String(o.createdAt ?? o.sentAt ?? o.updatedAt ?? ''),
    read: Boolean(o.read ?? o.isRead ?? o.readAt),
  })
  if (!raw) return []
  if (Array.isArray(raw)) {
    return raw.map((item, i) =>
      mapOne((item && typeof item === 'object' ? item : {}) as Record<string, unknown>, i)
    )
  }
  const r = raw as Record<string, unknown>
  const arr = r.data ?? r.notifications ?? r.items
  if (Array.isArray(arr)) {
    return arr.map((item, i) =>
      mapOne((item && typeof item === 'object' ? item : {}) as Record<string, unknown>, i)
    )
  }
  return []
}

interface NavbarProps {
  onMenuToggle: () => void
  isSidebarOpen: boolean
}

export default function Navbar({ onMenuToggle, isSidebarOpen }: NavbarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { user } = useAuthStore()
  const { resolvedTheme, toggleTheme } = useGlobalTheme()
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [showBackButton, setShowBackButton] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [notificationItems, setNotificationItems] = useState<
    { id: string; title: string; subtitle: string; read: boolean }[]
  >([])
  const [notificationsLoaded, setNotificationsLoaded] = useState(false)

  useLayoutEffect(() => setMounted(true), [])

  const displayName = getDisplayName(user ?? null)
  const displayEmail = user?.email || ''
  // Avoid hydration mismatch: server has no auth store, client gets user after rehydration. Show placeholder until mounted.
  const safeDisplayName = mounted ? displayName : 'User'
  const safeDisplayEmail = mounted ? displayEmail : ''

  // Check if we came from shell (should show back button)
  useEffect(() => {
    if (typeof window === 'undefined') return
    
    // Check if there's a stored referrer from shell
    const storedReferrer = sessionStorage.getItem('hrms_referrer')
    if (storedReferrer) {
      try {
        const referrerUrl = new URL(storedReferrer)
        // If referrer is from shell, show back button
        if (referrerUrl.hostname.includes('shell') || 
            referrerUrl.pathname.includes('dashboard') || 
            referrerUrl.pathname.includes('tenant-admin')) {
          setShowBackButton(true)
        }
      } catch {
        // Invalid URL, don't show back button
      }
    } else if (document.referrer) {
      // Check document.referrer
      try {
        const referrerUrl = new URL(document.referrer)
        if (referrerUrl.hostname.includes('shell') || 
            referrerUrl.pathname.includes('dashboard') || 
            referrerUrl.pathname.includes('tenant-admin')) {
          setShowBackButton(true)
        }
      } catch {
        // Invalid referrer
      }
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const raw = await jtsClient.getMyNotifications({ limit: '15' })
        if (cancelled) return
        setNotificationItems(parseNotificationFeed(raw))
      } catch {
        if (!cancelled) setNotificationItems([])
      } finally {
        if (!cancelled) setNotificationsLoaded(true)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const unreadNotificationCount = notificationItems.filter((n) => !n.read).length

  const navigationItems = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Employees', href: '/employees', icon: Users },
    { name: 'Attendance', href: '/attendance', icon: Clock },
    { name: 'Payroll', href: '/payroll', icon: DollarSign },
    { name: 'Benefits', href: '/benefits', icon: Heart },
    { name: 'Reports', href: '/reports', icon: BarChart3 },
  ]

  const handleLogout = () => {
    // Clear all auth tokens from localStorage
    clearAuthToken()
    localStorage.removeItem('userRole')
    clearTokens()
    
    // Clear Zustand auth store (use logout; setAuth expects a valid user and throws on null)
    const store = useAuthStore.getState()
    if (typeof store.logout === 'function') {
      store.logout()
    }
    
    // Get shell URL and redirect to shell's login page
    const shellUrl = process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'
    const loginUrl = `${shellUrl}/auth/login`
    console.log('🔐 [HRMS] Logging out, redirecting to shell login:', loginUrl)
    window.location.href = loginUrl
  }

  return (
    <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-[60]">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left side */}
          <div className="flex items-center space-x-4">
            {/* Mobile menu button */}
            <button
              onClick={onMenuToggle}
              className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 lg:hidden"
            >
              {isSidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            {/* Back Button - Show if came from shell */}
            {showBackButton && (
              <button
                onClick={() => handleBackToShell('hrms_referrer')}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
                title="Back to Dashboard"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Back</span>
              </button>
            )}

            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">HR</span>
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">HRMS</span>
            </Link>

            {/* Desktop navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navigationItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="hidden md:block">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 w-64 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              title={`Switch to ${resolvedTheme === 'light' ? 'dark' : 'light'} mode`}
            >
              {resolvedTheme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 relative"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5" />
                {unreadNotificationCount > 0 ? (
                  <span className="absolute -top-1 -right-1 min-w-[1rem] h-4 px-0.5 bg-red-500 text-white text-[10px] leading-4 rounded-full flex items-center justify-center">
                    {unreadNotificationCount > 9 ? '9+' : unreadNotificationCount}
                  </span>
                ) : null}
              </button>

              {/* Notifications dropdown — includes JTS /api/v1/notifications/me when available */}
              {isNotificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-[70]">
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Notifications</h3>
                    <Link
                      href="/sla/alerts"
                      className="text-xs text-primary hover:underline shrink-0"
                      onClick={() => setIsNotificationsOpen(false)}
                    >
                      SLA alerts
                    </Link>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {!notificationsLoaded ? (
                      <p className="p-4 text-sm text-muted-foreground">Loading…</p>
                    ) : notificationItems.length === 0 ? (
                      <div className="p-4 text-sm text-muted-foreground space-y-2">
                        <p>No inbox items yet. SLA due-soon / overdue emails and in-app toasts are sent by the JTS job when tasks breach.</p>
                        <Link href="/sla/alerts" className="text-primary text-xs hover:underline inline-block" onClick={() => setIsNotificationsOpen(false)}>
                          Open SLA alerts
                        </Link>
                      </div>
                    ) : (
                      notificationItems.map((n) => (
                        <div
                          key={n.id}
                          className={`p-4 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 ${
                            !n.read ? 'bg-blue-50/50 dark:bg-blue-950/20' : ''
                          }`}
                        >
                          <p className="text-sm text-gray-900 dark:text-white font-medium">{n.title}</p>
                          {n.subtitle ? (
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                              {(() => {
                                try {
                                  const d = new Date(n.subtitle)
                                  return Number.isNaN(d.getTime()) ? n.subtitle : d.toLocaleString()
                                } catch {
                                  return n.subtitle
                                }
                              })()}
                            </p>
                          ) : null}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile */}
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center space-x-2 p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
                <span className="hidden md:block text-sm font-medium">{safeDisplayName}</span>
              </button>

              {/* Profile dropdown */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-[70]">
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700">
<p className="text-sm font-medium text-gray-900 dark:text-white">{safeDisplayName}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{safeDisplayEmail || '—'}</p>
                  </div>
                  <div className="py-1">
                    <Link
                      href="/profile"
                      className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <User className="h-4 w-4" />
                      <span>Profile</span>
                    </Link>
                    <Link
                      href="/settings"
                      className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <Settings className="h-4 w-4" />
                      <span>Settings</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 w-full text-left"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

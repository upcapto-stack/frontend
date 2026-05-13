'use client'

import { useState, useEffect, useMemo, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '../../hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import TimeIndicator from '@/components/ui/TimeIndicator'
import SmartNotifications from '@/components/ai/SmartNotifications'
import {
  Search,
  Bell,
  User,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronDown,
  Shield,
  BarChart3,
  Users,
  Building2,
  FileText,
  Calendar,
  CreditCard,
  HelpCircle,
  Star,
  MessageSquare,
  Loader2,
  AlertCircle,
} from 'lucide-react'
import { SimpleThemeToggle } from '@/components/ui/ThemeToggle'
import {
  hasAnyPermission,
  PLATFORM_SUPER_ADMIN_IDENTITY_CODES,
  TENANT_ADMIN_AREA_PERMISSION_CODES,
} from '@etelios/shared'
import {
  mergeShellUniversalSearchResults,
  type ShellUniversalSearchResult,
} from '@/core/api/shellUniversalSearchModel'
import { useShellUniversalSearchQuery } from '@/hooks/useShellUniversalSearchQuery'

interface NavbarProps {
  onMenuToggle: () => void
  sidebarOpen: boolean
}

interface MessageRow {
  id: string | number
  sender?: string
  message?: string
  preview?: string
  timestamp?: string
  unread?: boolean
  read?: boolean
}

interface MessagesListResponse {
  data?: MessageRow[]
  messages?: MessageRow[]
  items?: MessageRow[]
}

function formatNotificationTime(iso: string): string {
  try {
    const d = new Date(iso).getTime()
    const diff = Date.now() - d
    const minutes = Math.floor(diff / 60_000)
    const hours = Math.floor(diff / 3_600_000)
    const days = Math.floor(diff / 86_400_000)
    if (minutes < 1) return 'Just now'
    if (minutes < 60) return `${minutes} min ago`
    if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`
    return `${days} day${days === 1 ? '' : 's'} ago`
  } catch {
    return ''
  }
}

interface Company {
  id: string
  name: string
  code: string
  admin: string
  role: 'SuperAdmin' | 'Admin'
}

interface User {
  id: string
  name: string
  email: string
  role: 'SuperAdmin' | 'Admin' | 'HR' | 'Manager' | 'Employee'
  companyId?: string
  companyName?: string
  permissions: string[]
}

// Static fallback search targets for tenant-facing navbar.
// Universal-search backend hits cover real entities (employees/customers/products/orders);
// these are the always-visible nav anchors for typical tenant users.
const SHELL_TENANT_NAV_STATIC_SEARCH_ITEMS: ShellUniversalSearchResult[] = [
  { id: 'dashboard', title: 'Dashboard', description: 'Your home dashboard', route: '/dashboard', icon: BarChart3, category: 'Main', type: 'page' },
  { id: 'profile', title: 'My Profile', description: 'Personal profile and preferences', route: '/profile', icon: User, category: 'Account', type: 'page' },
  { id: 'my-account', title: 'My Account', description: 'Account settings', route: '/my-account', icon: Settings, category: 'Account', type: 'page' },
  { id: 'notifications', title: 'Notifications', description: 'View all notifications', route: '/notifications', icon: Bell, category: 'Account', type: 'page' },
  { id: 'documents', title: 'Documents', description: 'Document library', route: '/documents', icon: FileText, category: 'Main', type: 'page' },
  { id: 'employees', title: 'Employees', description: 'Employee directory', route: '/employees', icon: Users, category: 'HR', type: 'module' },
  { id: 'attendance', title: 'Attendance', description: 'Track attendance', route: '/attendance', icon: Calendar, category: 'HR', type: 'module' },
  { id: 'payroll', title: 'Payroll', description: 'Payroll management', route: '/payroll', icon: CreditCard, category: 'HR', type: 'module' },
  { id: 'payslips', title: 'Payslips', description: 'View payslips', route: '/payroll/payslips', icon: FileText, category: 'HR', type: 'page' },
  { id: 'performance', title: 'Performance', description: 'Performance reviews and goals', route: '/performance', icon: BarChart3, category: 'HR', type: 'module' },
  { id: 'training', title: 'Training', description: 'Training programs', route: '/training', icon: Star, category: 'HR', type: 'module' },
  { id: 'benefits', title: 'Benefits', description: 'Employee benefits', route: '/benefits', icon: Star, category: 'HR', type: 'module' },
  { id: 'compliance', title: 'Compliance', description: 'Compliance dashboard', route: '/compliance', icon: Shield, category: 'HR', type: 'module' },
]

export default function Navbar({ onMenuToggle, sidebarOpen }: NavbarProps) {
  const router = useRouter()
  const { user: authUser } = useAuth()
  const permUser = authUser as { permissions?: string[] } | null | undefined
  const isPlatformSuperNav =
    !!permUser && hasAnyPermission(permUser, [...PLATFORM_SUPER_ADMIN_IDENTITY_CODES])
  const isTenantAdminNav =
    !!permUser && hasAnyPermission(permUser, [...TENANT_ADMIN_AREA_PERMISSION_CODES])
  const showCompanySelectorNav = isPlatformSuperNav || isTenantAdminNav
  const canOpenPermissionAdminNav =
    !!permUser &&
    hasAnyPermission(permUser, [
      'manage_permission_matrix',
      'route:/admin/permissions',
      ...TENANT_ADMIN_AREA_PERMISSION_CODES,
    ])

  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showCompanySelector, setShowCompanySelector] = useState(false)
  const [showMessages, setShowMessages] = useState(false)
  const [messages, setMessages] = useState<MessageRow[]>([])
  const [messagesLoading, setMessagesLoading] = useState(true)
  const [messagesError, setMessagesError] = useState<string | null>(null)
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [companies, setCompanies] = useState<Company[]>([])
  const [currentCompany, setCurrentCompany] = useState<Company | null>(null)

  // Universal-search state (mirrors AdminNavbar pattern via useShellUniversalSearchQuery)
  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [showSearchResults, setShowSearchResults] = useState(false)
  const [selectedSearchIndex, setSelectedSearchIndex] = useState(0)
  const searchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const trimmed = searchTerm.trim()
    if (!trimmed) {
      setDebouncedQuery('')
      return
    }
    const t = setTimeout(() => setDebouncedQuery(trimmed), 300)
    return () => clearTimeout(t)
  }, [searchTerm])

  const universalSearchQuery = useShellUniversalSearchQuery(debouncedQuery)
  const mergedResults = useMemo(() => {
    if (!debouncedQuery) return []
    return mergeShellUniversalSearchResults(
      SHELL_TENANT_NAV_STATIC_SEARCH_ITEMS,
      universalSearchQuery.data ?? [],
      debouncedQuery
    )
  }, [debouncedQuery, universalSearchQuery.data])

  const isSearchingRemote = universalSearchQuery.isFetching && debouncedQuery.length > 0

  useEffect(() => {
    setSelectedSearchIndex((i) =>
      mergedResults.length === 0 ? 0 : Math.min(i, Math.max(0, mergedResults.length - 1))
    )
  }, [mergedResults.length, debouncedQuery])

  // Click outside closes search results
  useEffect(() => {
    if (!showSearchResults) return
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSearchResults(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [showSearchResults])

  // Load user and company data (uses Zustand store)
  useEffect(() => {
    if (authUser) {
      setCurrentUser(authUser as any)

      if (isPlatformSuperNav) {
        // Platform operators can see all companies (mock list until wired to API)
        setCompanies([
          { id: '1', name: 'ABC Corp', code: 'ABC', admin: 'John Doe', role: 'Admin' },
          { id: '2', name: 'XYZ Ltd', code: 'XYZ', admin: 'Jane Smith', role: 'Admin' },
          { id: '3', name: 'DEF Inc', code: 'DEF', admin: 'Bob Wilson', role: 'SuperAdmin' },
          { id: '4', name: 'GHI Corp', code: 'GHI', admin: 'Alice Brown', role: 'SuperAdmin' },
        ])
      } else {
        setCompanies([
          { id: authUser.companyId || '1', name: authUser.companyName || 'Current Company', code: 'CURR', admin: authUser.name, role: authUser.role as 'Admin' },
        ])
      }

      if (authUser.companyId) {
        const company = companies.find((c) => c.id === authUser.companyId)
        setCurrentCompany(company || companies[0])
      } else {
        setCurrentCompany(companies[0])
      }
    }
  }, [authUser, isPlatformSuperNav])

  const fetchMessages = useCallback(async () => {
    try {
      setMessagesLoading(true)
      setMessagesError(null)
      const res = await fetch('/api/messages', { credentials: 'include' })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw body?.error ?? body ?? { error: { message: `Request failed (${res.status})` } }
      }
      const payload = (await res.json()) as MessagesListResponse | MessageRow[]
      const list = Array.isArray(payload)
        ? payload
        : payload.data ?? payload.messages ?? payload.items ?? []
      setMessages(list)
    } catch (err: unknown) {
      const e = err as { error?: { message?: string } }
      setMessagesError(e?.error?.message ?? 'Failed to load messages')
    } finally {
      setMessagesLoading(false)
    }
  }, [])

  useEffect(() => { fetchMessages() }, [fetchMessages])

  const unreadMessageCount = messages.filter((m) => m.unread === true || m.read === false).length

  const handleCompanySwitch = (company: Company) => {
    setCurrentCompany(company)
    setShowCompanySelector(false)
    if (currentUser) {
      const updatedUser = { ...currentUser, companyId: company.id }
      localStorage.setItem('user', JSON.stringify(updatedUser))
      setCurrentUser(updatedUser)
      window.location.reload()
    }
  }

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value)
    setShowSearchResults(true)
    setSelectedSearchIndex(0)
  }

  const handleSearchClick = (result: ShellUniversalSearchResult) => {
    router.push(result.route)
    setSearchTerm('')
    setDebouncedQuery('')
    setShowSearchResults(false)
  }

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setSearchTerm('')
      setShowSearchResults(false)
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedSearchIndex((i) => Math.min(i + 1, Math.max(0, mergedResults.length - 1)))
      return
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedSearchIndex((i) => Math.max(0, i - 1))
      return
    }
    if (e.key === 'Enter' && mergedResults[selectedSearchIndex]) {
      e.preventDefault()
      handleSearchClick(mergedResults[selectedSearchIndex])
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    router.push('/auth/login')
  }

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left side - Logo, Company Selector and Menu */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Mobile menu button */}
            <Button
              id="menu-button"
              variant="ghost"
              size="sm"
              onClick={onMenuToggle}
              className="lg:hidden text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 p-1.5"
            >
              {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>

            {/* Etelios Logo */}
            <div className="flex items-center space-x-3">
              <img
                src="/Etelios.png"
                alt="Etelios Logo"
                className="h-8 w-auto object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                  const fallback = e.currentTarget.nextElementSibling as HTMLElement
                  if (fallback) fallback.style.display = 'flex'
                }}
              />
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg hidden">
                <Building2 className="w-5 h-5 text-white" />
              </div>
            </div>

            {/* Company Selector - Only show for SuperAdmin and Admin */}
            {currentUser && showCompanySelectorNav && (
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowCompanySelector(!showCompanySelector)}
                  className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 px-3 py-2"
                >
                  <Building2 className="h-4 w-4" />
                  <span className="hidden sm:block text-sm font-medium">
                    {currentCompany?.name || 'Select Company'}
                  </span>
                  <ChevronDown className="h-3 w-3" />
                </Button>

                {showCompanySelector && (
                  <div className="absolute left-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50">
                    <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                      <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Available Companies</h3>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {companies.map((company) => (
                        <button
                          key={company.id}
                          onClick={() => handleCompanySwitch(company)}
                          className={`w-full text-left px-4 py-3 border-b border-gray-100 dark:border-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 transition-all duration-200 ${
                            currentCompany?.id === company.id ? 'bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20' : ''
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">{company.name}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">Admin: {company.admin}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className={`px-2 py-1 text-xs rounded-full ${
                                company.role === 'SuperAdmin'
                                  ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
                                  : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                              }`}>
                                {company.role}
                              </span>
                              {currentCompany?.id === company.id && (
                                <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                              )}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                    {isPlatformSuperNav && currentUser && (
                      <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full bg-white/10 backdrop-blur-sm text-blue-400 dark:text-blue-400 border-blue-200 dark:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                          onClick={() => router.push('/admin/companies')}
                        >
                          Manage Companies
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Center - Universal Search (wired to /api/v1/universal-search via useShellUniversalSearchQuery) */}
          <div className="flex-1 max-w-lg mx-4 hidden sm:block" ref={searchRef}>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500 dark:text-gray-400 z-10" />
              <Input
                type="text"
                placeholder="Search modules, employees, products, customers, orders..."
                value={searchTerm}
                onChange={handleSearchChange}
                onKeyDown={handleSearchKeyDown}
                onFocus={() => {
                  if (mergedResults.length > 0) setShowSearchResults(true)
                }}
                className="pl-10 pr-4 py-2 w-full bg-white/50 dark:bg-gray-700/50 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />

              {showSearchResults && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 max-h-96 overflow-y-auto z-50">
                  {isSearchingRemote && (
                    <div className="p-4 text-center">
                      <div className="inline-block animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Searching across all modules...</p>
                    </div>
                  )}

                  {!isSearchingRemote && mergedResults.length > 0 && (
                    <div className="p-2">
                      {Object.entries(
                        mergedResults.reduce((acc, result) => {
                          if (!acc[result.category]) acc[result.category] = []
                          acc[result.category].push(result)
                          return acc
                        }, {} as Record<string, ShellUniversalSearchResult[]>)
                      ).map(([category, categoryResults]) => (
                        <div key={category} className="mb-3 last:mb-0">
                          <div className="px-2 py-1 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                            {category} ({categoryResults.length})
                          </div>
                          {categoryResults.map((result) => {
                            const globalIndex = mergedResults.indexOf(result)
                            const Icon = result.icon
                            return (
                              <div
                                key={result.id}
                                onClick={() => handleSearchClick(result)}
                                onMouseEnter={() => setSelectedSearchIndex(globalIndex)}
                                className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
                                  globalIndex === selectedSearchIndex
                                    ? 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800'
                                    : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'
                                }`}
                              >
                                <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${
                                  result.type === 'employee' ? 'bg-green-100 dark:bg-green-900/30' :
                                  result.type === 'customer' ? 'bg-purple-100 dark:bg-purple-900/30' :
                                  result.type === 'product' ? 'bg-orange-100 dark:bg-orange-900/30' :
                                  result.type === 'order' ? 'bg-blue-100 dark:bg-blue-900/30' :
                                  'bg-blue-100 dark:bg-blue-900/30'
                                }`}>
                                  <Icon className={`h-5 w-5 ${
                                    result.type === 'employee' ? 'text-green-600 dark:text-green-400' :
                                    result.type === 'customer' ? 'text-purple-600 dark:text-purple-400' :
                                    result.type === 'product' ? 'text-orange-600 dark:text-orange-400' :
                                    result.type === 'order' ? 'text-blue-600 dark:text-blue-400' :
                                    'text-blue-600 dark:text-blue-400'
                                  }`} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                                    {result.title}
                                  </p>
                                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                    {result.description}
                                  </p>
                                </div>
                                <div className="flex-shrink-0">
                                  <span className={`text-xs px-2 py-1 rounded ${
                                    result.type === 'employee' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' :
                                    result.type === 'customer' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300' :
                                    result.type === 'product' ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300' :
                                    result.type === 'order' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300' :
                                    'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                                  }`}>
                                    {result.type}
                                  </span>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      ))}
                    </div>
                  )}

                  {!isSearchingRemote &&
                    debouncedQuery.length > 0 &&
                    mergedResults.length === 0 &&
                    !universalSearchQuery.isFetching && (
                    <div className="p-4 text-center">
                      <Search className="h-8 w-8 mx-auto mb-2 text-gray-400 opacity-50" />
                      <p className="text-sm text-gray-600 dark:text-gray-400">No results found</p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        Try searching for modules, employees, products, customers, or orders
                      </p>
                    </div>
                  )}

                  {!isSearchingRemote && searchTerm.trim().length === 0 && (
                    <div className="p-4 text-center">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Start typing to search across modules and entities…
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right side - Theme Toggle, Time Indicator, Notifications, User Menu */}
          <div className="flex items-center space-x-1 sm:space-x-2">
            {/* Theme Toggle */}
            <div className="flex items-center">
              <SimpleThemeToggle className="flex" />
              <span className="hidden lg:block ml-2 text-xs text-gray-500 dark:text-gray-400 font-medium">
                Theme
              </span>
            </div>

            {/* Time Indicator - Hidden on mobile */}
            <div className="hidden md:block">
              <TimeIndicator />
            </div>

            {/* Smart Notifications (real, wired via NotificationContext) */}
            <SmartNotifications />

            {/* Messages (wired to GET /api/messages — backend ship-blind) */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setShowMessages(!showMessages)
                  setShowUserMenu(false)
                  setShowCompanySelector(false)
                }}
                className="relative text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 p-1.5 sm:p-2"
              >
                <MessageSquare className="h-4 w-4" />
                {unreadMessageCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[0.75rem] h-3 px-0.5 bg-blue-400 rounded-full text-[10px] flex items-center justify-center text-white">
                    {unreadMessageCount > 9 ? '9+' : unreadMessageCount}
                  </span>
                )}
              </Button>

              {showMessages && (
                <div className="absolute right-0 mt-2 w-80 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50">
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Messages</h3>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {messagesLoading ? (
                      <div className="flex items-center justify-center py-8">
                        <Loader2 className="h-5 w-5 animate-spin text-blue-500" />
                      </div>
                    ) : messagesError ? (
                      <div className="p-6 text-center">
                        <AlertCircle className="h-6 w-6 text-orange-500 mx-auto mb-2" />
                        <p className="text-sm text-gray-700 dark:text-gray-300 mb-1">Failed to load messages</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{messagesError}</p>
                        <Button variant="outline" size="sm" onClick={fetchMessages}>
                          Retry
                        </Button>
                      </div>
                    ) : messages.length === 0 ? (
                      <div className="p-6 text-center text-sm text-gray-500 dark:text-gray-400">
                        No messages yet
                      </div>
                    ) : (
                      messages.slice(0, 20).map((m) => {
                        const isUnread = m.unread === true || m.read === false
                        return (
                          <div
                            key={m.id}
                            className={`p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 ${
                              isUnread ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                            }`}
                          >
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{m.sender || 'Unknown sender'}</p>
                            {(m.message || m.preview) && (
                              <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">{m.message || m.preview}</p>
                            )}
                            {m.timestamp && (
                              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{formatNotificationTime(m.timestamp)}</p>
                            )}
                          </div>
                        )
                      })
                    )}
                  </div>
                  <div className="p-4 border-t border-white/20">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      type="button"
                      onClick={() => {
                        setShowMessages(false)
                        router.push('/messages')
                      }}
                    >
                      View All Messages
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* User Menu */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-1 sm:space-x-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 p-1.5 sm:p-2"
              >
                <div className="h-6 w-6 sm:h-8 sm:w-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                </div>
                <span className="hidden md:block text-sm font-medium text-gray-900 dark:text-white">
                  {currentUser?.name || 'User'}
                </span>
                <ChevronDown className="h-3 w-3 sm:h-4 sm:w-4 text-gray-700 dark:text-gray-300 hidden sm:block" />
              </Button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50">
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                        <User className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {currentUser?.name || 'User'}
                        </p>
                        <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                          {currentUser?.email || 'user@example.com'}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {currentUser?.role || 'Employee'} • {currentCompany?.name || 'Company'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="py-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white"
                      onClick={() => router.push('/profile')}
                    >
                      <User className="h-4 w-4 mr-3" />
                      Profile
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white"
                      onClick={() => {
                        setShowUserMenu(false)
                        router.push('/my-account')
                      }}
                    >
                      <Settings className="h-4 w-4 mr-3" />
                      Settings
                    </Button>
                    {isPlatformSuperNav && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full justify-start text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white"
                        onClick={() => router.push('/admin/companies')}
                      >
                        <Building2 className="h-4 w-4 mr-3" />
                        Company Management
                      </Button>
                    )}
                    {canOpenPermissionAdminNav && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full justify-start text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white"
                        onClick={() => router.push('/admin/permissions')}
                      >
                        <Shield className="h-4 w-4 mr-3" />
                        Permission Management
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white"
                      onClick={() => router.push('/help')}
                    >
                      <HelpCircle className="h-4 w-4 mr-3" />
                      Help & Support
                    </Button>
                    <div className="border-t border-gray-200 dark:border-gray-700 my-2"></div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20"
                      onClick={handleLogout}
                    >
                      <LogOut className="h-4 w-4 mr-3" />
                      Logout
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Click outside to close user menu / company selector / messages */}
      {(showUserMenu || showCompanySelector || showMessages) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setShowUserMenu(false)
            setShowCompanySelector(false)
            setShowMessages(false)
          }}
        />
      )}
    </nav>
  )
}

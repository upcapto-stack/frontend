'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '../../hooks/useAuth'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Search, Bell, MessageSquare, User, Settings, LogOut, Menu, Building2, HelpCircle, Users, DollarSign, Package, ShoppingCart, Clock, BarChart3, TrendingUp, FileText, Calendar, CreditCard, Store, Warehouse, Moon, Sun, Shield } from 'lucide-react'
import { useGlobalTheme } from '@shared/hooks/useGlobalTheme'
import { toDeptValue } from '@/lib/dept-utils'
import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'
import { getNavTierForUser } from '@etelios/shared/lib/hrms-nav-access'
import {
  hasAnyPermission,
  TENANT_ADMIN_AREA_PERMISSION_CODES,
  canAccessTenantAdminArea,
} from '@etelios/shared'
import { useNotificationContext } from '@/context/NotificationContext'

interface AdminNavbarProps {
  onMenuToggle: () => void
}

interface SearchResult {
  id: string
  title: string
  description: string
  route: string
  icon: any
  category: string
  type: 'module' | 'employee' | 'product' | 'customer' | 'order' | 'page' | 'report'
  metadata?: any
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

export default function AdminNavbar({ onMenuToggle }: AdminNavbarProps) {
  const router = useRouter()
  const { user } = useAuth()
  const permUser = user as { permissions?: string[] | null; role?: string | null } | null | undefined
  const canOpenPermissionAdminNav =
    !!permUser &&
    hasAnyPermission(permUser, [
      'manage_permission_matrix',
      'route:/admin/permissions',
      ...TENANT_ADMIN_AREA_PERMISSION_CODES,
    ])
  const showPermissionManagement =
    canOpenPermissionAdminNav || (!!permUser && canAccessTenantAdminArea(permUser))
  const {
    notifications: inboxNotifications,
    unreadCount: inboxUnread,
    markAsRead: markInboxRead,
  } = useNotificationContext()
  const { toggleTheme, resolvedTheme, isMounted } = useGlobalTheme()
  const [userMounted, setUserMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [showNotifications, setShowNotifications] = useState(false)
  const [showMessages, setShowMessages] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showSearchResults, setShowSearchResults] = useState(false)
  const [selectedSearchIndex, setSelectedSearchIndex] = useState(0)
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null)

  // Avoid hydration mismatch: user comes from client-side auth (Zustand/localStorage)
  useEffect(() => {
    setUserMounted(true)
  }, [])

  // Static searchable modules and pages
  const staticSearchItems: SearchResult[] = [
    // Main Modules
    { id: 'hr', title: 'HR Management', description: 'Employees & Teams', route: '/hr', icon: Users, category: 'Modules', type: 'module' },
    { id: 'financial', title: 'Financial Dashboard', description: 'Accounting & Reports', route: '/financial/dashboard', icon: DollarSign, category: 'Modules', type: 'module' },
    { id: 'inventory', title: 'Inventory', description: 'Products & Stock', route: '/inventory/dashboard', icon: Package, category: 'Modules', type: 'module' },
    { id: 'sales', title: 'Sales Dashboard', description: 'Orders & Revenue', route: '/sales', icon: ShoppingCart, category: 'Modules', type: 'module' },
    { id: 'crm', title: 'CRM & Customers', description: 'Customer relationship management', route: '/crm/customers', icon: Users, category: 'Modules', type: 'module' },
    { id: 'attendance', title: 'Attendance Management', description: 'Track employee attendance', route: '/attendance', icon: Clock, category: 'HR', type: 'module' },
    { id: 'analytics', title: 'Analytics', description: 'Business intelligence', route: '/admin/analytics', icon: BarChart3, category: 'Modules', type: 'module' },
    { id: 'payroll', title: 'Payroll', description: 'Employee payroll management', route: '/hr/payroll', icon: DollarSign, category: 'HR', type: 'module' },
    { id: 'reports', title: 'Reports', description: 'View reports', route: '/financial/reports', icon: FileText, category: 'Financial', type: 'report' },
    { id: 'settings', title: 'Settings', description: 'Configure settings', route: '/admin/settings', icon: Settings, category: 'System', type: 'page' },
    { id: 'dashboard', title: 'Dashboard', description: 'Company dashboard', route: '/tenant-admin', icon: BarChart3, category: 'System', type: 'page' },
    { id: 'employees', title: 'Employees', description: 'Manage employees', route: '/hr/employees', icon: Users, category: 'HR', type: 'page' },
    { id: 'departments', title: 'Departments', description: 'Organize departments', route: '/hr/departments', icon: Building2, category: 'HR', type: 'page' },
    { id: 'products', title: 'Products', description: 'Manage products', route: '/inventory/products', icon: Package, category: 'Inventory', type: 'page' },
    { id: 'customers-list', title: 'Customers', description: 'Manage customers', route: '/crm/customers', icon: Users, category: 'CRM', type: 'page' },
    { id: 'orders-list', title: 'Orders', description: 'Manage orders', route: '/sales/orders', icon: ShoppingCart, category: 'Sales', type: 'page' },
  ]

  // Universal search function - searches across all modules and APIs
  const performUniversalSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([])
      setIsSearching(false)
      return
    }

    setIsSearching(true)
    const results: SearchResult[] = []
    const searchLower = query.toLowerCase()
    const searchFetchInit: RequestInit = {
      credentials: 'include',
      headers: { ...getBrowserApiHeaders() },
    }

    // 1. Search static modules/pages
    const staticMatches = staticSearchItems.filter(item =>
      item.title.toLowerCase().includes(searchLower) ||
      item.description.toLowerCase().includes(searchLower) ||
      item.category.toLowerCase().includes(searchLower)
    )
    results.push(...staticMatches)

    // 2. Search Employees via API
    try {
      const employeesRes = await fetch(
        `/api/payroll/employees?search=${encodeURIComponent(query)}&limit=5`,
        searchFetchInit
      )
      if (employeesRes.ok) {
        const employeesData = await employeesRes.json()
        if (employeesData.success && employeesData.data?.employees) {
          employeesData.data.employees.forEach((emp: any) => {
            results.push({
              id: `emp-${emp.id}`,
              title: emp.name,
              description: `${toDeptValue(emp.department)} • ${emp.employeeId}`,
              route: `/hr/employees/${emp.id}`,
              icon: User,
              category: 'Employees',
              type: 'employee',
              metadata: emp
            })
          })
        }
      }
    } catch (error) {
      console.error('Error searching employees:', error)
    }

    // 3. Search Customers via API
    try {
      const customersRes = await fetch(
        `/api/customers?search=${encodeURIComponent(query)}&limit=5`,
        searchFetchInit
      )
      if (customersRes.ok) {
        const customersData = await customersRes.json()
        if (customersData.success && customersData.data?.customers) {
          customersData.data.customers.forEach((cust: any) => {
            results.push({
              id: `cust-${cust.id}`,
              title: cust.name,
              description: `${cust.company || 'Individual'} • ${cust.email}`,
              route: `/crm/customers/${cust.id}`,
              icon: Users,
              category: 'Customers',
              type: 'customer',
              metadata: cust
            })
          })
        }
      }
    } catch (error) {
      console.error('Error searching customers:', error)
    }

    // 4. Search Products via API (Inventory)
    try {
      const productsRes = await fetch(
        `/api/products?search=${encodeURIComponent(query)}&limit=5`,
        searchFetchInit
      )
      if (productsRes.ok) {
        const productsData = await productsRes.json()
        if (productsData.success && productsData.data?.products) {
          productsData.data.products.forEach((prod: any) => {
            results.push({
              id: `prod-${prod.id}`,
              title: prod.name || prod.productName,
              description: `${prod.sku || prod.productCode || 'N/A'} • Stock: ${prod.stock || prod.quantity || 0}`,
              route: `/inventory/products/${prod.id}`,
              icon: Package,
              category: 'Products',
              type: 'product',
              metadata: prod
            })
          })
        }
      }
    } catch (error) {
      console.error('Error searching products:', error)
    }

    // 5. Search Orders via API
    try {
      const ordersRes = await fetch(
        `/api/orders?search=${encodeURIComponent(query)}&limit=5`,
        searchFetchInit
      )
      if (ordersRes.ok) {
        const ordersData = await ordersRes.json()
        if (ordersData.success && ordersData.data?.orders) {
          ordersData.data.orders.forEach((order: any) => {
            results.push({
              id: `order-${order.id}`,
              title: order.orderNumber || `Order #${order.id}`,
              description: `${order.customerName || 'N/A'} • ₹${order.totalAmount?.toLocaleString() || '0'}`,
              route: `/sales/orders/${order.id}`,
              icon: ShoppingCart,
              category: 'Orders',
              type: 'order',
              metadata: order
            })
          })
        }
      }
    } catch (error) {
      console.error('Error searching orders:', error)
    }

    setSearchResults(results)
    setIsSearching(false)
  }

  // Debounced search handler
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchTerm(value)
    setShowSearchResults(true)
    setSelectedSearchIndex(0)

    // Clear existing timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current)
    }

    // Debounce API calls - wait 300ms after user stops typing
    debounceTimerRef.current = setTimeout(() => {
      performUniversalSearch(value)
    }, 300)
  }

  // Filter results for display
  const filteredResults = searchResults

  // Handle search result click
  const handleSearchClick = (result: SearchResult) => {
    router.push(result.route)
    setSearchTerm('')
    setShowSearchResults(false)
    setSearchResults([])
    // Close other dropdowns
    setShowNotifications(false)
    setShowMessages(false)
    setShowUserMenu(false)
  }

  // Handle Enter key press
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && filteredResults.length > 0 && selectedSearchIndex < filteredResults.length) {
      handleSearchClick(filteredResults[selectedSearchIndex])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedSearchIndex(prev => Math.min(prev + 1, Math.max(0, filteredResults.length - 1)))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedSearchIndex(prev => Math.max(prev - 1, 0))
    } else if (e.key === 'Escape') {
      setShowSearchResults(false)
      setSearchTerm('')
      setSearchResults([])
    }
  }

  // Cleanup debounce timer on unmount
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
    }
  }, [])

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchResults(false)
      }
    }

    if (showSearchResults) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showSearchResults])

  const messages = [
    { id: 1, sender: 'Rajesh Kumar', message: 'Can you review the new module?', time: '5 min ago', unread: true },
    { id: 2, sender: 'Priya Sharma', message: 'Meeting scheduled for tomorrow', time: '1 hour ago', unread: false }
  ]

  const handleLogout = () => {
    localStorage.removeItem('user')
    router.push('/auth/login')
  }

  return (
    <nav className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50 transition-colors">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left side - Logo and Menu */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onMenuToggle}
              className="lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </Button>
            
            <div className="flex items-center space-x-3">
              <img
                src="/Etelios.png"
                alt="Etelios Logo"
                className="h-8 w-auto object-contain"
                onError={(e) => {
                  // Fallback to gradient icon if logo fails to load
                  e.currentTarget.style.display = 'none'
                  const fallback = e.currentTarget.nextElementSibling as HTMLElement
                  if (fallback) fallback.style.display = 'flex'
                }}
              />
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg hidden">
                <Building2 className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>

          {/* Center - Search */}
          <div className="flex-1 max-w-lg mx-4" ref={searchRef}>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500 dark:text-gray-400 z-10" />
              <Input
                ref={inputRef}
                type="text"
                placeholder="Search anything - modules, employees, products, customers, orders..."
                value={searchTerm}
                onChange={handleSearchChange}
                onKeyDown={handleKeyDown}
                onFocus={() => {
                  if (filteredResults.length > 0) {
                    setShowSearchResults(true)
                  }
                }}
                className="pl-10 pr-4 py-2 w-full bg-white/50 dark:bg-gray-700/50 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              
              {/* Search Results Dropdown */}
              {showSearchResults && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 max-h-96 overflow-y-auto z-50">
                  {/* Loading State */}
                  {isSearching && (
                    <div className="p-4 text-center">
                      <div className="inline-block animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Searching across all modules...</p>
                    </div>
                  )}

                  {/* Results */}
                  {!isSearching && filteredResults.length > 0 && (
                    <div className="p-2">
                      {/* Group results by category */}
                      {Object.entries(
                        filteredResults.reduce((acc, result) => {
                          if (!acc[result.category]) {
                            acc[result.category] = []
                          }
                          acc[result.category].push(result)
                          return acc
                        }, {} as Record<string, SearchResult[]>)
                      ).map(([category, categoryResults]) => (
                        <div key={category} className="mb-3 last:mb-0">
                          <div className="px-2 py-1 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                            {category} ({categoryResults.length})
                          </div>
                          {categoryResults.map((result, index) => {
                            const globalIndex = filteredResults.indexOf(result)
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
                                <div className="flex-shrink-0 flex items-center space-x-2">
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

                  {/* No Results Message */}
                  {!isSearching && searchTerm.trim().length > 0 && filteredResults.length === 0 && (
                    <div className="p-4 text-center">
                      <Search className="h-8 w-8 mx-auto mb-2 text-gray-400 opacity-50" />
                      <p className="text-sm text-gray-600 dark:text-gray-400">No results found</p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        Try searching for modules, employees, products, customers, or orders
                      </p>
                    </div>
                  )}

                  {/* Search hint when empty */}
                  {!isSearching && searchTerm.trim().length === 0 && (
                    <div className="p-4 text-center">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Start typing to search across all modules, employees, products, customers, and orders...
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right side - Actions */}
          <div className="flex items-center space-x-2">
            {/* Global Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="h-10 w-10 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 hover:scale-110 active:scale-95"
              aria-label={`Switch to ${resolvedTheme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${resolvedTheme === 'light' ? 'dark' : 'light'} mode`}
            >
              {isMounted ? (
                resolvedTheme === 'light' ? (
                  <Moon className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                ) : (
                  <Sun className="h-5 w-5 text-yellow-500 dark:text-yellow-400" />
                )
              ) : (
                <div className="h-5 w-5 animate-pulse bg-gray-300 dark:bg-gray-600 rounded" />
              )}
            </Button>

            {/* Notifications */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setShowNotifications(!showNotifications)
                  setShowSearchResults(false)
                  setShowMessages(false)
                  setShowUserMenu(false)
                }}
                className="relative"
              >
                <Bell className="h-4 w-4" />
                {inboxUnread > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[0.75rem] h-3 px-0.5 bg-red-400 rounded-full text-[10px] flex items-center justify-center text-white">
                    {inboxUnread > 9 ? '9+' : inboxUnread}
                  </span>
                )}
              </Button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50">
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Notifications</h3>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {inboxNotifications.length === 0 ? (
                      <div className="p-6 text-center text-sm text-gray-500 dark:text-gray-400">
                        No notifications yet
                      </div>
                    ) : (
                      inboxNotifications.slice(0, 20).map((notification) => (
                        <button
                          type="button"
                          key={notification.id}
                          onClick={() => markInboxRead(notification.id)}
                          className={`w-full text-left p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${
                            !notification.read ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                          }`}
                        >
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {notification.title}
                          </p>
                          {notification.message ? (
                            <p className="text-xs text-gray-600 dark:text-gray-300 mt-0.5 line-clamp-2">
                              {notification.message}
                            </p>
                          ) : null}
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {formatNotificationTime(notification.timestamp)}
                          </p>
                        </button>
                      ))
                    )}
                  </div>
                  <div className="p-4 border-t border-white/20">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      type="button"
                      onClick={() => {
                        setShowNotifications(false)
                        router.push('/notifications')
                      }}
                    >
                      View All Notifications
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Messages */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setShowMessages(!showMessages)
                  setShowSearchResults(false)
                  setShowNotifications(false)
                  setShowUserMenu(false)
                }}
                className="relative"
              >
                <MessageSquare className="h-4 w-4" />
                {messages.filter(m => m.unread).length > 0 && (
                  <span className="absolute -top-1 -right-1 h-3 w-3 bg-blue-400 rounded-full text-xs flex items-center justify-center text-white">
                    {messages.filter(m => m.unread).length}
                  </span>
                )}
              </Button>
              
              {showMessages && (
                <div className="absolute right-0 mt-2 w-80 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50">
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Messages</h3>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 ${
                          message.unread ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                        }`}
                      >
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{message.sender}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{message.message}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{message.time}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 border-t border-white/20">
                    <Button variant="outline" size="sm" className="w-full">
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
                onClick={() => {
                  setShowUserMenu(!showUserMenu)
                  setShowSearchResults(false)
                  setShowNotifications(false)
                  setShowMessages(false)
                }}
                className="flex items-center space-x-2"
              >
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {userMounted ? (user?.name || 'Admin User') : 'Admin User'}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {userMounted && user ? getNavTierForUser(user).toUpperCase() : 'USER'}
                  </p>
                </div>
              </Button>
              
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50">
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                        <User className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {userMounted ? (user?.name || 'Admin User') : 'Admin User'}
                        </p>
                        <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                          {userMounted ? (user?.email || 'admin@etelios.com') : 'admin@etelios.com'}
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
                      onClick={() => router.push('/settings')}
                    >
                      <Settings className="h-4 w-4 mr-3" />
                      Settings
                    </Button>
                    {showPermissionManagement && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full justify-start text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white"
                        onClick={() => {
                          setShowUserMenu(false)
                          router.push('/admin/permissions')
                        }}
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
    </nav>
  )
}

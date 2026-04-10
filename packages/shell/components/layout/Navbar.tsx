'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '../../hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import TimeIndicator from '@/components/ui/TimeIndicator'
import SmartNotifications from '@/components/ai/SmartNotifications'
import { Search, Bell, MessageCircle, User, Settings, LogOut, Menu, X, ChevronDown, Globe, Shield, BarChart3, Users, Building2, FileText, Calendar, CreditCard, HelpCircle, Key, Star, X as XIcon, Menu as MenuIcon, Settings as SettingsIcon, Search as SearchIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, BarChart3 as BarChartIcon, Calendar as CalendarIcon, Bell as BellIcon, Shield as ShieldIcon, Key as KeyIcon, Star as StarIcon, Globe as GlobeIcon, FileText as FileTextIcon, CreditCard as CreditCardIcon, ChevronDown as ChevronDownIcon, HelpCircle as HelpCircleIcon } from 'lucide-react'
import ThemeToggle, { SimpleThemeToggle } from '@/components/ui/ThemeToggle'
import {
  hasAnyPermission,
  PLATFORM_SUPER_ADMIN_PERMISSION_CODES,
  TENANT_ADMIN_AREA_PERMISSION_CODES,
} from '@etelios/shared'
// import { SimpleGlobalThemeToggle } from '@shared/components/GlobalThemeToggle'

interface NavbarProps {
  onMenuToggle: () => void
  sidebarOpen: boolean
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

export default function Navbar({ onMenuToggle, sidebarOpen }: NavbarProps) {
  const router = useRouter()
  const { user: authUser } = useAuth()
  const permUser = authUser as { permissions?: string[] } | null | undefined
  const isPlatformSuperNav =
    !!permUser && hasAnyPermission(permUser, [...PLATFORM_SUPER_ADMIN_PERMISSION_CODES])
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
  const [searchTerm, setSearchTerm] = useState('')
  const [showNotifications, setShowNotifications] = useState(false)
  const [showMessages, setShowMessages] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showCompanySelector, setShowCompanySelector] = useState(false)
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [companies, setCompanies] = useState<Company[]>([])
  const [currentCompany, setCurrentCompany] = useState<Company | null>(null)

  // Load user and company data (uses Zustand store)
  useEffect(() => {
    // Use Zustand store instead of localStorage
    if (authUser) {
      setCurrentUser(authUser as any)
      
      // Demo company list: platform super-admin sees all; others see current tenant only
      if (isPlatformSuperNav) {
        // Platform operators can see all companies (mock list until wired to API)
        setCompanies([
          { id: '1', name: 'ABC Corp', code: 'ABC', admin: 'John Doe', role: 'Admin' },
          { id: '2', name: 'XYZ Ltd', code: 'XYZ', admin: 'Jane Smith', role: 'Admin' },
          { id: '3', name: 'DEF Inc', code: 'DEF', admin: 'Bob Wilson', role: 'SuperAdmin' },
          { id: '4', name: 'GHI Corp', code: 'GHI', admin: 'Alice Brown', role: 'SuperAdmin' }
        ])
      } else {
        // Regular users see only their company
        setCompanies([
          { id: authUser.companyId || '1', name: authUser.companyName || 'Current Company', code: 'CURR', admin: authUser.name, role: authUser.role as 'Admin' }
        ])
      }
      
      // Set current company
      if (authUser.companyId) {
        const company = companies.find(c => c.id === authUser.companyId)
        setCurrentCompany(company || companies[0])
      } else {
        setCurrentCompany(companies[0])
      }
    }
  }, [authUser, isPlatformSuperNav])

  const handleCompanySwitch = (company: Company) => {
    setCurrentCompany(company)
    setShowCompanySelector(false)
    // Update user context and reload data
    if (currentUser) {
      const updatedUser = { ...currentUser, companyId: company.id }
      localStorage.setItem('user', JSON.stringify(updatedUser))
      setCurrentUser(updatedUser)
      // Reload page to update all components
      window.location.reload()
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      // Implement search functionality
      // You can add actual search logic here
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setSearchTerm('')
    }
    if (e.key === 'Enter' && searchTerm.trim()) {
      handleSearch(e as any)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    router.push('/auth/login')
  }

  const notifications = [
    { id: 1, title: 'New tenant registered', message: 'Acme Corp has joined the platform', time: '2 min ago', unread: true },
    { id: 2, title: 'System update', message: 'Platform updated to v2.1.0', time: '1 hour ago', unread: true },
    { id: 3, title: 'Payment received', message: 'Payment from TechStart Inc', time: '3 hours ago', unread: false },
  ]

  const messages = [
    { id: 1, sender: 'John Doe', message: 'Need help with tenant setup', time: '5 min ago', unread: true },
    { id: 2, sender: 'Sarah Wilson', message: 'Branding customization request', time: '1 hour ago', unread: false },
  ]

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

            {/* Etelios Logo - Same as AdminNavbar */}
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

                {/* Company Selector Dropdown */}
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

          {/* Center - Compact Search Bar */}
          <div className="flex-1 max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl mx-2 sm:mx-4 hidden sm:block">
            <form onSubmit={handleSearch} className="relative group">
              <div className="relative">
                {/* Search Icon */}
                <div className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 z-10">
                  <Search className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500 dark:text-gray-400 group-focus-within:text-blue-500 transition-colors duration-200" />
                </div>
                
                {/* Search Input */}
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full pl-8 sm:pl-10 pr-8 sm:pr-12 py-1.5 sm:py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-300 hover:shadow-md hover:bg-white dark:hover:bg-gray-700 text-xs sm:text-sm"
                />
                
                {/* Search Button - Hidden on mobile, shown on larger screens */}
                <button
                  type="submit"
                  className="hidden md:block absolute right-2 top-1/2 transform -translate-y-1/2 px-2 sm:px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-medium rounded-md shadow-sm hover:shadow-md hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
                >
                  Search
                </button>

                {/* Clear Button */}
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    className="absolute right-2 md:right-12 top-1/2 transform -translate-y-1/2 p-0.5 text-gray-200 hover:text-gray-200 dark:hover:text-gray-200 transition-colors duration-200"
                  >
                    <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
              
              {/* Search Suggestions Dropdown */}
              {searchTerm && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white/10 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 overflow-hidden z-50 backdrop-blur-sm">
                  <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-xs font-semibold text-blue-400 dark:text-blue-400 uppercase tracking-wider">
                        Quick Search
                      </div>
                      <div className="text-xs text-gray-200 dark:text-gray-300">
                        Press Enter to search
                      </div>
                    </div>
                    <div className="space-y-1">
                      <button 
                        onClick={() => {}}
                        className="w-full text-left px-3 py-2.5 text-sm text-gray-200 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 rounded-lg transition-all duration-200 group"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Building2 className="h-4 w-4 text-blue-400 group-hover:text-blue-400" />
                            <span>Search in "All Tenants"</span>
                          </div>
                          <kbd className="px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-400 dark:text-blue-400 rounded">⌘K</kbd>
                        </div>
                      </button>
                      <button 
                        onClick={() => {}}
                        className="w-full text-left px-3 py-2.5 text-sm text-gray-200 hover:bg-gradient-to-r hover:from-green-50 hover:to-blue-50 dark:hover:from-green-900/20 dark:hover:to-blue-900/20 rounded-lg transition-all duration-200 group"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Users className="h-4 w-4 text-green-400 group-hover:text-green-400" />
                            <span>Search in "Users"</span>
                          </div>
                          <kbd className="px-2 py-1 text-xs bg-green-100 dark:bg-green-900/30 text-green-400 dark:text-green-400 rounded">⌘U</kbd>
                        </div>
                      </button>
                      <button 
                        onClick={() => {}}
                        className="w-full text-left px-3 py-2.5 text-sm text-gray-200 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 dark:hover:from-purple-900/20 dark:hover:to-blue-900/20 rounded-lg transition-all duration-200 group"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <BarChart3 className="h-4 w-4 text-purple-500 group-hover:text-purple-400" />
                            <span>Search in "Analytics"</span>
                          </div>
                          <kbd className="px-2 py-1 text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-400 dark:text-purple-400 rounded">⌘A</kbd>
                        </div>
                      </button>
                    </div>
                    <div className="mt-3 pt-3 border-t border-white/20">
                      <div className="text-xs text-gray-200 text-center">
                        Press <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-xs">Esc</kbd> to clear
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Right side - Theme Toggle, Time Indicator, Notifications, Messages, User Menu */}
          <div className="flex items-center space-x-1 sm:space-x-2">
            {/* Theme Toggle - Always visible with enhanced styling */}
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
            
            {/* Smart Notifications */}
            <SmartNotifications />

            {/* Messages - Compact for mobile */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowMessages(!showMessages)}
                className="relative text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 p-1.5 sm:p-2"
              >
                <MessageCircle className="h-4 w-4" />
                {messages.filter(m => m.unread).length > 0 && (
                  <span className="absolute -top-1 -right-1 h-3 w-3 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center text-[10px]">
                    {messages.filter(m => m.unread).length}
                  </span>
                )}
              </Button>

              {/* Messages Dropdown */}
              {showMessages && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50">
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Messages</h3>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 transition-all duration-200 ${
                          message.unread ? 'bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20' : ''
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          <div className="flex-shrink-0">
                            <div className="h-8 w-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                              <User className="h-4 w-4 text-white" />
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`text-sm font-medium ${message.unread ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>{message.sender}</p>
                            <p className="text-sm text-gray-700 dark:text-gray-300">{message.message}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{message.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 border-t border-white/20 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                    <Button variant="outline" size="sm" className="w-full bg-white/10 backdrop-blur-sm text-blue-400 dark:text-blue-400 border-blue-200 dark:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20">
                      View All Messages
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* User Menu - Compact for mobile */}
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

              {/* User Dropdown */}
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

      {/* Click outside to close dropdowns */}
      {(showNotifications || showMessages || showUserMenu || showCompanySelector) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setShowNotifications(false)
            setShowMessages(false)
            setShowUserMenu(false)
            setShowCompanySelector(false)
          }}
        />
      )}
    </nav>
  )
}

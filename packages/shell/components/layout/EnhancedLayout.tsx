'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Command, Search, Menu, X, Bell, Settings, User, Zap, Key, X as XIcon, Menu as MenuIcon, Settings as SettingsIcon, Search as SearchIcon, User as UserIcon, Bell as BellIcon, Key as KeyIcon, Zap as ZapIcon } from 'lucide-react'
import CommandPalette from '../navigation/CommandPalette'
import GlobalSearch from '../navigation/GlobalSearch'
import SmartBreadcrumbs from '../navigation/SmartBreadcrumbs'
import QuickActionsBar from '../navigation/QuickActionsBar'
import { cn } from '../../utils/cn'

interface EnhancedLayoutProps {
  children: React.ReactNode
  title?: string
  description?: string
}

export default function EnhancedLayout({ children, title, description }: EnhancedLayoutProps) {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false)
  const [isGlobalSearchOpen, setIsGlobalSearchOpen] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [notifications, setNotifications] = useState(3)
  const router = useRouter()

  // Keyboard shortcuts for enterprise UX
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Command Palette (Cmd+K or Ctrl+K)
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsCommandPaletteOpen(true)
      }
      
      // Global Search (Cmd+Shift+F or Ctrl+Shift+F)
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === 'F') {
        e.preventDefault()
        setIsGlobalSearchOpen(true)
      }
      
      // Close modals with Escape
      if (e.key === 'Escape') {
        setIsCommandPaletteOpen(false)
        setIsGlobalSearchOpen(false)
        setIsSidebarOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Enterprise navigation items
  const navigationItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      href: '/dashboard',
      icon: '📊',
      description: 'Overview and analytics'
    },
    {
      id: 'catalog',
      label: 'Catalog',
      href: '/catalog/products',
      icon: '📦',
      description: 'Product management'
    },
    {
      id: 'orders',
      label: 'Orders',
      href: '/orders',
      icon: '📋',
      description: 'Order management'
    },
    {
      id: 'inventory',
      label: 'Inventory',
      href: '/inventory/stock',
      icon: '📦',
      description: 'Stock management'
    },
    {
      id: 'crm',
      label: 'CRM',
      href: '/crm/customers',
      icon: '👥',
      description: 'Customer management'
    },
    {
      id: 'pos',
      label: 'POS',
      href: '/pos',
      icon: '💳',
      description: 'Point of sale'
    },
    {
      id: 'analytics',
      label: 'Analytics',
      href: '/analytics/dashboard',
      icon: '📈',
      description: 'Business intelligence'
    },
    {
      id: 'finance',
      label: 'Finance',
      href: '/finance/invoices',
      icon: '💰',
      description: 'Financial management'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Enterprise Top Navigation */}
      <nav className="bg-white/10 backdrop-blur-sm border-b border-white/20 sticky top-0 z-30">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left Section */}
            <div className="flex items-center space-x-4">
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="lg:hidden p-2 rounded-md text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <Menu className="h-5 w-5" />
              </button>

              {/* Logo */}
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">Etelios</h1>
                  <p className="text-xs text-gray-200">Enterprise OS</p>
                </div>
              </div>
            </div>

            {/* Center Section - Search */}
            <div className="flex-1 max-w-2xl mx-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-200" />
                </div>
                <input
                  type="text"
                  placeholder="Search modules, actions, or data..."
                  onClick={() => setIsGlobalSearchOpen(true)}
                  className="w-full pl-10 pr-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white placeholder-gray-300 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  readOnly
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <div className="flex items-center space-x-1 text-xs text-gray-200">
                    <Command className="h-3 w-3" />
                    <span>K</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-4">
              {/* Quick Actions */}
              <button
                onClick={() => setIsCommandPaletteOpen(true)}
                className="hidden sm:flex items-center space-x-2 px-3 py-2 text-sm text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <Command className="h-4 w-4" />
                <span>Commands</span>
              </button>

              {/* Notifications */}
              <button className="relative p-2 text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                <Bell className="h-5 w-5" />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-400 text-white text-xs rounded-full flex items-center justify-center">
                    {notifications}
                  </span>
                )}
              </button>

              {/* Settings */}
              <button
                onClick={() => router.push('/my-account')}
                className="p-2 text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <Settings className="h-5 w-5" />
              </button>

              {/* User Menu */}
              <button className="flex items-center space-x-2 p-2 text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                <User className="h-5 w-5" />
                <span className="hidden sm:block text-sm font-medium">Admin</span>
              </button>
            </div>
          </div>
        </div>

        {/* Smart Breadcrumbs */}
        <SmartBreadcrumbs />
      </nav>

      {/* Main Content */}
      <div className="flex">
        {/* Sidebar */}
        <div className={cn(
          "fixed inset-y-0 left-0 z-20 w-64 bg-white/10 backdrop-blur-sm border-r border-white/20 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}>
          <div className="flex flex-col h-full">
            {/* Sidebar Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/20">
              <h2 className="text-lg font-semibold text-white">Navigation</h2>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="lg:hidden p-1 rounded-md text-gray-200 hover:text-gray-900 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Navigation Items */}
            <nav className="flex-1 px-4 py-4 space-y-2">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    router.push(item.href)
                    setIsSidebarOpen(false)
                  }}
                  className="w-full flex items-center space-x-3 px-3 py-2 text-left text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors group"
                >
                  <span className="text-lg">{item.icon}</span>
                  <div className="flex-1">
                    <div className="font-medium">{item.label}</div>
                    <div className="text-xs text-gray-200">{item.description}</div>
                  </div>
                </button>
              ))}
            </nav>

            {/* Sidebar Footer */}
            <div className="p-4 border-t border-white/20">
              <div className="text-xs text-gray-200 text-center">
                <p>Press <kbd className="px-1 py-0.5 bg-white/10 rounded">⌘K</kbd> for commands</p>
                <p>Press <kbd className="px-1 py-0.5 bg-white/10 rounded">⌘⇧F</kbd> for search</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 lg:ml-0">
          <main className="p-6">
            {title && (
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-white">{title}</h1>
                {description && (
                  <p className="mt-2 text-gray-200">{description}</p>
                )}
              </div>
            )}
            {children}
          </main>
        </div>
      </div>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-10 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Enterprise Components */}
      <CommandPalette 
        isOpen={isCommandPaletteOpen} 
        onClose={() => setIsCommandPaletteOpen(false)} 
      />
      
      <GlobalSearch 
        isOpen={isGlobalSearchOpen} 
        onClose={() => setIsGlobalSearchOpen(false)} 
      />
      
      <QuickActionsBar />
    </div>
  )
}

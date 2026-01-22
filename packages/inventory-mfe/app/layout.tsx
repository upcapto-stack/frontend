'use client'
import { Suspense } from 'react'


import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { useState } from 'react'
import './globals.css'
import { HiddenAdminAccess } from '@etelios/shared/components/HiddenAdminAccess'
import { NavigationContextHandler } from '@/components/NavigationContextHandler'
import { TenantProvider } from '@etelios/shared/contexts/TenantContext'
import { 
  Menu, 
  X, 
  Home, 
  Package, 
  BarChart3, 
  AlertTriangle, 
  Plus, 
  Search, 
  Settings, 
  User,
  Building,
  Truck,
  ShoppingCart,
  Wrench,
  FileText,
  Database,
  Smartphone,
  ChevronDown,
  ChevronRight,
  Sun,
  Moon
} from 'lucide-react'

const inter = Inter({ subsets: ['latin'] })

export default function InventoryLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    inventory: true,
    erp: false,
    logistics: false,
    purchase: false,
    assets: false,
    mobile: false
  })

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const navigationItems = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: Home,
      current: true
    },
    {
      name: 'Analytics',
      href: '/analytics',
      icon: BarChart3,
      current: false
    }
  ]

  const sidebarSections = [
    {
      name: '📦 Inventory Management',
      key: 'inventory',
      icon: Package,
      items: [
        { name: 'Main Inventory', href: '/inventory/' },
        { name: 'Add Item', href: '/inventory/add' },
        { name: 'Low Stock', href: '/inventory/low-stock' },
        { name: 'Analytics', href: '/inventory/analytics' },
        { name: 'Categories', href: '/inventory/categories' },
        { name: 'Product Master', href: '/inventory/product-master' },
        { name: 'Warehouse', href: '/inventory/warehouse' },
        { name: 'Reports', href: '/inventory/reports' },
        { name: 'Search', href: '/inventory/search' },
        { name: 'Mobile', href: '/inventory/mobile' },
        { name: 'Assembly', href: '/inventory/assembly' },
        { name: 'Barcode', href: '/inventory/barcode' },
        { name: 'Compliance', href: '/inventory/compliance' },
        { name: 'Cycle Count', href: '/inventory/cycle-count' },
        { name: 'Forecasting', href: '/inventory/forecasting' },
        { name: 'Serial Numbers', href: '/inventory/serial-numbers' },
        { name: 'Stock Movement', href: '/inventory/stock-movement' },
        { name: 'Supplier Performance', href: '/inventory/supplier-performance' },
        { name: 'Suppliers', href: '/inventory/suppliers' },
        { name: 'Transfers', href: '/inventory/transfers' },
        { name: 'Valuation', href: '/inventory/valuation' },
        { name: 'Variants', href: '/inventory/variants' },
        { name: 'Adjustments', href: '/inventory/adjustments' },
        { name: 'Disassembly', href: '/inventory/disassembly' },
        { name: 'Purchase Orders', href: '/inventory/purchase-orders' }
      ]
    },
    {
      name: '🏢 ERP System',
      key: 'erp',
      icon: Building,
      items: [
        { name: 'ERP Main', href: '/erp/' },
        { name: 'Dashboard', href: '/erp/dashboard' },
        { name: 'Stock Management', href: '/erp/stock' },
        { name: 'Brands', href: '/erp/brands' },
        { name: 'Categories', href: '/erp/categories' },
        { name: 'Sync', href: '/erp/sync' },
        { name: 'Reports', href: '/erp/reports' },
        { name: 'Mobile', href: '/erp/mobile' },
        { name: 'Aging', href: '/erp/aging' },
        { name: 'Alerts', href: '/erp/alerts' },
        { name: 'Analytics', href: '/erp/analytics' },
        { name: 'Batches', href: '/erp/batches' },
        { name: 'Config', href: '/erp/config' },
        { name: 'Logs', href: '/erp/logs' },
        { name: 'Mapping', href: '/erp/mapping' },
        { name: 'Products', href: '/erp/products' },
        { name: 'Transfers', href: '/erp/transfers' }
      ]
    },
    {
      name: '🚚 Logistics',
      key: 'logistics',
      icon: Truck,
      items: [
        { name: 'Analytics', href: '/logistics/analytics' },
        { name: 'Fleet', href: '/logistics/fleet' },
        { name: 'Routes', href: '/logistics/routes' },
        { name: 'Shipping', href: '/logistics/shipping' },
        { name: 'Tracking', href: '/logistics/tracking' },
        { name: 'Mobile', href: '/logistics/mobile' },
        { name: 'Compliance', href: '/logistics/compliance' },
        { name: 'Costs', href: '/logistics/costs' },
        { name: 'Documents', href: '/logistics/documents' },
        { name: 'Drivers', href: '/logistics/drivers' },
        { name: 'Fuel', href: '/logistics/fuel' },
        { name: 'Insurance', href: '/logistics/insurance' },
        { name: 'Inventory', href: '/logistics/inventory' },
        { name: 'Maintenance', href: '/logistics/maintenance' },
        { name: 'Service', href: '/logistics/service' },
        { name: 'Warehouse', href: '/logistics/warehouse' }
      ]
    },
    {
      name: '🛒 Purchase',
      key: 'purchase',
      icon: ShoppingCart,
      items: [
        { name: 'Orders', href: '/purchase/orders' },
        { name: 'Suppliers', href: '/purchase/suppliers' },
        { name: 'Budget', href: '/purchase/budget' },
        { name: 'Analytics', href: '/purchase/analytics' },
        { name: 'Mobile', href: '/purchase/mobile' },
        { name: 'Approvals', href: '/purchase/approvals' },
        { name: 'Catalog', href: '/purchase/catalog' },
        { name: 'Compliance', href: '/purchase/compliance' },
        { name: 'Contracts', href: '/purchase/contracts' },
        { name: 'Dashboard', href: '/purchase/dashboard' },
        { name: 'Forecasting', href: '/purchase/forecasting' },
        { name: 'Negotiations', href: '/purchase/negotiations' },
        { name: 'Performance', href: '/purchase/performance' },
        { name: 'Receipts', href: '/purchase/receipts' },
        { name: 'Returns', href: '/purchase/returns' },
        { name: 'Vendors', href: '/purchase/vendors' }
      ]
    },
    {
      name: '🏭 Assets',
      key: 'assets',
      icon: Wrench,
      items: [
        { name: 'Asset Management', href: '/assets/' },
        { name: 'Maintenance', href: '/assets/maintenance' },
        { name: 'Assign', href: '/assets/assign' },
        { name: 'Reports', href: '/assets/reports' },
        { name: 'Mobile', href: '/assets/mobile' },
        { name: 'Search', href: '/assets/search' },
        { name: 'Asset Register', href: '/asset-register/' },
        { name: 'Acknowledge', href: '/asset-register/acknowledge' },
        { name: 'Documents', href: '/asset-register/documents' },
        { name: 'Issue Asset', href: '/asset-register/issue-asset' },
        { name: 'Recovery', href: '/asset-register/recovery' },
        { name: 'Return Asset', href: '/asset-register/return-asset' }
      ]
    },
    {
      name: '📱 Mobile & Others',
      key: 'mobile',
      icon: Smartphone,
      items: [
        { name: 'Mobile Interface', href: '/mobile' },
        { name: 'Prescriptions', href: '/prescriptions' },
        { name: 'Product Master', href: '/product-master' },
        { name: 'Products', href: '/products' },
        { name: 'Reports', href: '/reports' },
        { name: 'Search Filter', href: '/search-filter' },
        { name: 'Stock', href: '/stock' },
        { name: 'Suppliers', href: '/suppliers' },
        { name: 'Variants', href: '/variants' },
        { name: 'Warehouse', href: '/warehouse' }
      ]
    }
  ]

  return (
    <html lang="en" className={darkMode ? 'dark' : ''} suppressHydrationWarning>
      <body className={`${inter.className} ${darkMode ? 'dark:bg-gray-900' : 'bg-gray-50'}`} suppressHydrationWarning>
        <Suspense fallback={null}>
          <NavigationContextHandler />
        </Suspense>
        <TenantProvider allowSuperAdminWithoutTenant={false}>
          <HiddenAdminAccess />
          <div className="min-h-screen flex">
          {/* Sidebar */}
          <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-[60] w-64 sm:w-80 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:relative lg:z-[55]`}>
            <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200 dark:border-gray-700">
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">📦 Inventory</h1>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <nav className="mt-6 px-3 space-y-1 overflow-y-auto h-[calc(100vh-4rem)]">
              {/* Quick Navigation */}
              <div className="space-y-1 mb-6">
                {navigationItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                      item.current
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white'
                    }`}
                  >
                    <item.icon className="mr-3 h-5 w-5" />
                    {item.name}
                  </a>
                ))}
              </div>

              {/* Main Navigation Sections */}
              {sidebarSections.map((section) => (
                <div key={section.key} className="mb-4">
                  <button
                    onClick={() => toggleSection(section.key)}
                    className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white rounded-md"
                  >
                    <section.icon className="mr-3 h-5 w-5" />
                    <span className="flex-1 text-left">{section.name}</span>
                    {expandedSections[section.key] ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </button>
                  
                  {expandedSections[section.key] && (
                    <div className="ml-6 mt-1 space-y-1">
                      {section.items.map((item) => (
                        <a
                          key={item.name}
                          href={item.href}
                          className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white rounded-md"
                        >
                          {item.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1 flex flex-col">
            {/* Top Navigation Bar */}
            <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
                <div className="flex items-center">
                  <button
                    onClick={() => setSidebarOpen(true)}
                    className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
                  >
                    <Menu className="h-6 w-6" />
                  </button>
                  <div className="ml-4 lg:ml-0">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Inventory Management System
                    </h2>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  {/* Search */}
                  <div className="hidden md:block">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search inventory..."
                        className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  
                  {/* Theme Toggle */}
                  <button
                    onClick={toggleDarkMode}
                    className="p-2 rounded-md text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
                  >
                    {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                  </button>
                  
                  {/* Settings */}
                  <button className="p-2 rounded-md text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
                    <Settings className="h-5 w-5" />
                  </button>
                  
                  {/* User Profile */}
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                      <User className="h-4 w-4 text-white" />
                    </div>
                    <span className="hidden md:block text-sm font-medium text-gray-700 dark:text-gray-300">User</span>
                  </div>
                </div>
              </div>
            </header>

            {/* Page Content */}
            <main className="flex-1 p-4 sm:p-6 lg:p-8">
              {children}
            </main>

            {/* Footer */}
            <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
              <div className="px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    © 2024 Etelios ERP. All rights reserved.
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                    <span>Inventory Management System</span>
                    <span>•</span>
                    <span>Version 1.0.0</span>
                  </div>
                </div>
              </div>
            </footer>
          </div>
        </div>

        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-[55] bg-gray-900 bg-opacity-50 dark:bg-gray-900 dark:bg-opacity-75 lg:hidden transition-opacity duration-300"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          />
        )}
        </TenantProvider>
      </body>
    </html>
  )
}
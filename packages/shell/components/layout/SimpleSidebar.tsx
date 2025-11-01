'use client'

import { useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { LayoutDashboard, Users, Package, ShoppingCart, DollarSign, BarChart3, Settings, Building2, Building, Heart, Target, Activity, FileText, Shield, Crown, Globe, Mail, X, ChevronRight, ChevronDown, User, X as XIcon, Settings as SettingsIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, Activity as ActivityIcon, Mail as MailIcon, Shield as ShieldIcon, Crown as CrownIcon, Target as TargetIcon, Heart as HeartIcon, Globe as GlobeIcon, FileText as FileTextIcon, ChevronRight as ChevronRightIcon, ChevronDown as ChevronDownIcon, LayoutDashboard as LayoutDashboardIcon, Clock, Calculator, UserPlus, Home, Calendar, Receipt, CreditCard, Wallet, Banknote, Store, Warehouse, Truck, Box, ShoppingBag, UserCheck, BookOpen, Award, TrendingUp, TrendingDown, BarChart, LineChart, Layers, Archive, Search, Filter, Percent, MapPin, AlertCircle, ArrowRightLeft, Stethoscope, Eye, ActivitySquare, UserCircle, UsersRound, ClipboardList, Storefront } from 'lucide-react'
import { cn } from '../../utils/cn'

interface SimpleSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export default function SimpleSidebar({ isOpen, onClose }: SimpleSidebarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [expandedSections, setExpandedSections] = useState<string[]>(['dashboard', 'hr', 'finance', 'inventory', 'sales', 'crm', 'attendance', 'medical'])

  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    )
  }

  const isActive = (path: string) => pathname === path || pathname?.startsWith(path + '/')

  // Helper function to map routes to microservice URLs
  const getMicroserviceUrl = (path: string): string | null => {
    // Microservice base URLs
    const HRMS_URL = process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:3002'
    const CRM_URL = process.env.NEXT_PUBLIC_CRM_URL || 'http://localhost:3001'
    const INVENTORY_URL = process.env.NEXT_PUBLIC_INVENTORY_URL || 'http://localhost:3003'
    const FINANCE_URL = process.env.NEXT_PUBLIC_FINANCE_URL || 'http://localhost:3004'
    const SALES_URL = process.env.NEXT_PUBLIC_SALES_URL || 'http://localhost:3005'
    const ADMIN_URL = process.env.NEXT_PUBLIC_ADMIN_URL || 'http://localhost:3006'

    // HRMS routes (port 3002)
    if (path.startsWith('/hr') || 
        path.startsWith('/attendance') || 
        path.startsWith('/leaves') ||
        path.startsWith('/payroll')) {
      return `${HRMS_URL}${path}`
    }

    // Financial routes (port 3004)
    if (path.startsWith('/financial') || path.startsWith('/finance')) {
      return `${FINANCE_URL}${path}`
    }

    // Inventory routes (port 3003)
    if (path.startsWith('/inventory') || path.startsWith('/purchase')) {
      return `${INVENTORY_URL}${path}`
    }

    // Sales/POS routes (port 3005)
    if (path.startsWith('/sales') || 
        path.startsWith('/pos') || 
        path.startsWith('/orders') ||
        path.startsWith('/storefront') ||
        path.startsWith('/prescriptions') ||
        path === '/prescriptions') {
      return `${SALES_URL}${path}`
    }

    // CRM routes (port 3001)
    if (path.startsWith('/crm') || 
        path.startsWith('/optical') ||
        path.startsWith('/medical')) {
      return `${CRM_URL}${path}`
    }

    // Admin routes (port 3006)
    if (path.startsWith('/admin') || path.startsWith('/admin-god')) {
      return `${ADMIN_URL}${path}`
    }

    // Core module redirects
    if (path === '/hr') return HRMS_URL
    if (path === '/finance' || path === '/financial') return FINANCE_URL
    if (path === '/inventory') return INVENTORY_URL
    if (path === '/sales') return SALES_URL
    if (path === '/crm') return CRM_URL

    // Shell routes - stay in shell (return null to use router.push)
    return null
  }

  const menuItems = [
    {
      id: 'dashboard',
      title: 'Dashboard',
      icon: LayoutDashboard,
      path: '/tenant-admin',
      color: 'text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      items: [
        { name: 'Overview', path: '/dashboard', icon: Home },
        { name: 'Analytics', path: '/analytics', icon: BarChart3 },
        { name: 'Reports', path: '/reports', icon: FileText },
        { name: 'Activity', path: '/activity', icon: Activity }
      ]
    },
    {
      id: 'hr',
      title: 'HR Management',
      icon: Users,
      path: '/hr',
      color: 'text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      items: [
        { name: 'HR Dashboard', path: '/hr/dashboard', icon: LayoutDashboard },
        { name: 'Employees', path: '/hr/employees', icon: Users },
        { name: 'Departments', path: '/hr/departments', icon: Building2 },
        { name: 'Attendance', path: '/attendance', icon: Clock },
        { name: 'Time Tracking', path: '/hr/time-tracking', icon: Clock },
        { name: 'Leaves', path: '/leaves', icon: Calendar },
        { name: 'Payroll', path: '/hr/payroll', icon: DollarSign },
        { name: 'Performance', path: '/hr/performance', icon: TrendingUp },
        { name: 'Recruitment', path: '/hr/recruitment', icon: UserPlus },
        { name: 'Training', path: '/hr/training', icon: BookOpen },
        { name: 'Benefits', path: '/hr/benefits', icon: Award },
        { name: 'Onboarding', path: '/hr/onboarding', icon: UserCheck },
        { name: 'Org Chart', path: '/hr/org-chart', icon: Building },
        { name: 'Assets', path: '/hr/assets', icon: Package }
      ]
    },
    {
      id: 'finance',
      title: 'Finance & Accounting',
      icon: DollarSign,
      path: '/financial',
      color: 'text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      items: [
        { name: 'Financial Dashboard', path: '/financial/dashboard', icon: LayoutDashboard },
        { name: 'Reports', path: '/financial/reports', icon: FileText },
        { name: 'Chart of Accounts', path: '/financial/accounts', icon: Layers },
        { name: 'Ledger', path: '/financial/ledger', icon: BookOpen },
        { name: 'Journal Entries', path: '/financial/journal', icon: FileText },
        { name: 'Trial Balance', path: '/financial/trial-balance', icon: Calculator },
        { name: 'Balance Sheet', path: '/financial/balance-sheet', icon: BarChart },
        { name: 'Profit & Loss', path: '/financial/profit-loss', icon: TrendingUp },
        { name: 'Cash Flow', path: '/financial/cash-flow', icon: TrendingDown },
        { name: 'Invoices', path: '/financial/invoices', icon: Receipt },
        { name: 'Payments', path: '/financial/payments', icon: CreditCard },
        { name: 'Expenses', path: '/financial/expenses', icon: Wallet },
        { name: 'Budgets', path: '/financial/budgets', icon: Target },
        { name: 'Banking', path: '/financial/banking', icon: Banknote },
        { name: 'Tax Management', path: '/financial/tax', icon: Calculator },
        { name: 'TDS Management', path: '/financial/tds', icon: Calculator }
      ]
    },
    {
      id: 'inventory',
      title: 'Inventory & WMS',
      icon: Package,
      path: '/inventory',
      color: 'text-orange-400',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      items: [
        { name: 'Inventory Dashboard', path: '/inventory/dashboard', icon: LayoutDashboard },
        { name: 'Overview', path: '/inventory/overview', icon: BarChart3 },
        { name: 'Products', path: '/inventory/products', icon: Box },
        { name: 'Stock', path: '/inventory/stock', icon: Archive },
        { name: 'Warehouse', path: '/inventory/warehouse', icon: Warehouse },
        { name: 'Transfers', path: '/inventory/transfers', icon: Truck },
        { name: 'Categories', path: '/inventory/categories', icon: FileText },
        { name: 'Brands', path: '/inventory/brands', icon: Award },
        { name: 'Purchase Orders', path: '/purchase/orders', icon: ShoppingBag },
        { name: 'Purchase Dashboard', path: '/purchase/dashboard', icon: LayoutDashboard },
        { name: 'Suppliers', path: '/purchase/vendors', icon: Users },
        { name: 'Stock Movement', path: '/inventory/stock-movement', icon: ArrowRightLeft },
        { name: 'Low Stock Alert', path: '/inventory/low-stock', icon: AlertCircle }
      ]
    },
    {
      id: 'sales',
      title: 'Sales & POS',
      icon: ShoppingCart,
      path: '/sales',
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20',
      items: [
        { name: 'Sales Dashboard', path: '/sales', icon: LayoutDashboard },
        { name: 'Orders', path: '/orders', icon: ShoppingCart },
        { name: 'POS', path: '/pos', icon: Store },
        { name: 'Customers', path: '/sales/customers', icon: Users },
        { name: 'Products', path: '/sales/products', icon: Package },
        { name: 'Invoices', path: '/sales/invoices', icon: Receipt },
        { name: 'Quotes', path: '/sales/quotes', icon: FileText },
        { name: 'Returns', path: '/sales/returns', icon: ArrowRightLeft },
        { name: 'Promotions', path: '/sales/promotions', icon: Award },
        { name: 'Discounts', path: '/sales/discounts', icon: Percent },
        { name: 'Commissions', path: '/sales/commissions', icon: DollarSign },
        { name: 'Analytics', path: '/sales/analytics', icon: BarChart3 },
        { name: 'Storefront', path: '/storefront', icon: Storefront },
        { name: 'Territories', path: '/sales/territories', icon: MapPin },
        { name: 'Opportunities', path: '/sales/opportunities', icon: Target }
      ]
    },
    {
      id: 'crm',
      title: 'CRM & Marketing',
      icon: Heart,
      path: '/crm',
      color: 'text-pink-400',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20',
      items: [
        { name: 'CRM Dashboard', path: '/crm', icon: LayoutDashboard },
        { name: 'Customers', path: '/crm/customers', icon: Users },
        { name: 'Families', path: '/crm/families', icon: UsersRound },
        { name: 'Loyalty Program', path: '/crm/loyalty', icon: Award },
        { name: 'Appointments', path: '/crm/appointments', icon: Calendar },
        { name: 'Campaigns', path: '/crm/campaigns', icon: Target },
        { name: 'Communications', path: '/crm/communications', icon: Mail },
        { name: 'Tasks', path: '/crm/tasks', icon: ClipboardList },
        { name: 'Segments', path: '/crm/segments', icon: Filter },
        { name: 'Wallet', path: '/crm/wallet', icon: Wallet },
        { name: 'Analytics', path: '/crm/analytics', icon: BarChart3 }
      ]
    },
    {
      id: 'attendance',
      title: 'Attendance & Time',
      icon: Clock,
      path: '/attendance',
      color: 'text-teal-400',
      bgColor: 'bg-teal-50 dark:bg-teal-900/20',
      items: [
        { name: 'Attendance Dashboard', path: '/attendance', icon: LayoutDashboard },
        { name: 'Check In/Out', path: '/hr/attendance/check-in', icon: Clock },
        { name: 'Time Tracking', path: '/hr/time-tracking', icon: Clock },
        { name: 'Attendance Reports', path: '/hr/attendance/reports', icon: FileText },
        { name: 'Shift Management', path: '/attendance/shifts', icon: Calendar }
      ]
    },
    {
      id: 'medical',
      title: 'Medical & Optical',
      icon: Stethoscope,
      path: '/medical',
      color: 'text-violet-400',
      bgColor: 'bg-violet-50 dark:bg-violet-900/20',
      items: [
        { name: 'Prescription Management', path: '/sales/prescriptions', icon: FileText },
        { name: 'Prescriptions', path: '/prescriptions', icon: FileText },
        { name: 'RX Capture', path: '/optical/rx-capture', icon: Eye },
        { name: 'Doctor Appointments', path: '/crm/appointments', icon: Calendar },
        { name: 'Appointment Calendar', path: '/crm/appointments/calendar', icon: Calendar },
        { name: 'Optical Dashboard', path: '/optical', icon: Eye },
        { name: 'Lens Wizard', path: '/optical/lens-wizard', icon: Eye },
        { name: 'LIMS Integration', path: '/optical/lims', icon: ActivitySquare },
        { name: 'Doctor Management', path: '/medical/doctors', icon: UserCircle },
        { name: 'Patient Records', path: '/medical/patients', icon: Users }
      ]
    },
    {
      id: 'projects',
      title: 'Projects',
      icon: Target,
      path: '/projects',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20'
    },
    {
      id: 'settings',
      title: 'Settings',
      icon: Settings,
      path: '/admin/settings',
      color: 'text-slate-600',
      bgColor: 'bg-slate-50 dark:bg-slate-900/20',
      items: [
        { name: 'System Settings', path: '/admin/settings', icon: Settings },
        { name: 'User Management', path: '/admin/users', icon: UserCheck },
        { name: 'Module Management', path: '/admin/modules', icon: Package },
        { name: 'Audit Logs', path: '/admin/audit', icon: Shield },
        { name: 'Backup & Recovery', path: '/admin/backup', icon: FileText }
      ]
    }
  ]

  const handleNavigation = (path: string) => {
    const microserviceUrl = getMicroserviceUrl(path)
    if (microserviceUrl) {
      // Store referrer for back navigation (for HRMS specifically)
      if (microserviceUrl.includes('localhost:3002')) {
        sessionStorage.setItem('hrms_referrer', window.location.href)
      }
      window.location.href = microserviceUrl
    } else {
      // Navigate within shell
      router.push(path)
    }
    onClose()
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 h-screen bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border-r border-gray-200/50 dark:border-gray-700/50 transform transition-transform duration-300 ease-in-out flex flex-col lg:translate-x-0 lg:static lg:inset-0",
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        {/* Header */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200/50 dark:border-gray-700/50 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 flex-shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 dark:text-white">Etelios</h1>
              <p className="text-xs text-gray-600 dark:text-gray-300">ERP System</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <X className="h-5 w-5 text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto overflow-x-hidden min-h-0">
          {menuItems.map((item) => {
            const IconComponent = item.icon
            const isItemActive = isActive(item.path)
            const hasChildren = item.items && item.items.length > 0
            const isExpanded = expandedSections.includes(item.id)
            
            return (
              <div key={item.id} className="space-y-1">
                <button
                  onClick={() => {
                    if (hasChildren) {
                      toggleSection(item.id)
                    } else {
                      handleNavigation(item.path)
                    }
                  }}
                  className={cn(
                    "w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-left transition-all duration-200 group",
                    isItemActive
                      ? `${item.bgColor} ${item.color} shadow-sm border-l-4 border-blue-500`
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  )}
                >
                  <div className={cn(
                    "p-2 rounded-lg transition-colors",
                    isItemActive 
                      ? item.bgColor 
                      : "group-hover:bg-gray-100 dark:group-hover:bg-gray-700"
                  )}>
                    <IconComponent className={cn(
                      "h-5 w-5",
                      isItemActive ? item.color : "text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-200"
                    )} />
                  </div>
                  <div className="flex-1">
                    <span className="font-medium text-sm">{item.title}</span>
                  </div>
                  {hasChildren && (
                    <div onClick={(e) => { e.stopPropagation(); toggleSection(item.id); }}>
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4 text-gray-400" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      )}
                    </div>
                  )}
                  {!hasChildren && isItemActive && (
                    <ChevronRight className="h-4 w-4 text-gray-200" />
                  )}
                </button>
                
                {hasChildren && isExpanded && (
                  <div className="ml-6 space-y-1 border-l-2 border-gray-200 dark:border-gray-700 pl-4">
                    {item.items.map((subItem: any, subIndex: number) => {
                      const SubIcon = subItem.icon || FileText // Fallback to FileText if icon is undefined
                      const isSubActive = isActive(subItem.path)
                      
                      if (!subItem.icon) {
                        console.warn(`Missing icon for menu item: ${subItem.name} (${subItem.path})`)
                      }
                      
                      return (
                        <button
                          key={subIndex}
                          onClick={() => handleNavigation(subItem.path)}
                          className={cn(
                            "w-full flex items-center space-x-2 px-2 py-2 rounded-md text-left transition-all duration-200 text-sm",
                            isSubActive
                              ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium"
                              : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                          )}
                        >
                          <SubIcon className="h-4 w-4" />
                          <span>{subItem.name}</span>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200/50 dark:border-gray-700/50 flex-shrink-0">
          <div className="flex items-center space-x-3 p-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg hover:from-blue-100 hover:to-purple-100 dark:hover:from-blue-900/30 dark:hover:to-purple-900/30 transition-all duration-200">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-sm font-bold text-white">TA</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Admin Dashboard</p>
              <p className="text-xs text-gray-600 dark:text-gray-300">admin@etelios.com</p>
            </div>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </>
  )
}

'use client'

import { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Building2, Users, BarChart3, FileText, Calendar, CreditCard, Settings, Shield, Globe, Database, Mail, Bell, HelpCircle, ChevronDown, ChevronRight, Home, UserCheck, TrendingUp, DollarSign, Activity, AlertTriangle, CheckCircle, Clock, X, User, Menu, Check, Target, UserPlus, GraduationCap, Heart, Package, ShoppingCart, Folder, TrendingDown, Receipt, Banknote, Calculator, MinusCircle, Store, X as XIcon, Menu as MenuIcon, Settings as SettingsIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, Activity as ActivityIcon, Clock as ClockIcon, Calendar as CalendarIcon, Bell as BellIcon, Mail as MailIcon, Shield as ShieldIcon, Database as DatabaseIcon, Globe as GlobeIcon, FileText as FileTextIcon, CreditCard as CreditCardIcon, ChevronRight as ChevronRightIcon, ChevronDown as ChevronDownIcon, Home as HomeIcon, HelpCircle as HelpCircleIcon, Check as CheckIcon } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { canAccessRoute, filterMenuItems } from '../../utils/routeAccess'
import { getHRMSUrl, getCRMUrl, getInventoryUrl, getFinancialUrl, getSalesUrl, getAdminUrl, buildMicroserviceUrl } from '../../lib/microservice-urls'
import { buildHRMSUrlWithToken } from '../../lib/microservice-urls-with-token'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

interface MenuItem {
  id: string
  label: string
  icon: React.ComponentType<any>
  href?: string
  children?: MenuItem[]
  badge?: string
  badgeColor?: string
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { user } = useAuth()
  const [expandedItems, setExpandedItems] = useState<string[]>(['dashboard'])
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])

  // Get microservice URLs using helper functions
  const HRMS_URL = getHRMSUrl()
  const CRM_URL = getCRMUrl()
  const INVENTORY_URL = getInventoryUrl()
  const FINANCIAL_URL = getFinancialUrl()
  const SALES_URL = getSalesUrl()
  const ADMIN_URL = getAdminUrl()
  
  // Update menu items client-side to add tokens to HRMS URLs
  useEffect(() => {
    if (typeof window === 'undefined') return
    
    const updateMenuItemsWithTokens = (items: MenuItem[]): MenuItem[] => {
      return items.map(item => {
        const updatedItem = { ...item }
        
        // Update href if it's an HRMS URL
        if (item.href && (item.href.startsWith('http://') || item.href.startsWith('https://'))) {
          try {
            const urlObj = new URL(item.href)
            const hrmsUrl = getHRMSUrl()
            if (hrmsUrl) {
              const hrmsUrlObj = new URL(hrmsUrl)
              // If target is HRMS (different origin), add token
              if (urlObj.origin === hrmsUrlObj.origin) {
                // Get token from localStorage
                const token = localStorage.getItem('access_token') || 
                              localStorage.getItem('accessToken') ||
                              localStorage.getItem('token')
                
                if (token && token.length > 20 && !token.includes('mock') && !token.startsWith('mock-')) {
                  // SECURITY: Use secure code instead of token
                  try {
                    const { storeTokenWithCode } = require('@etelios/shared/lib/secure-token-transfer')
                    const userData = localStorage.getItem('user_data') || localStorage.getItem('userData')
                    const refreshToken = localStorage.getItem('refresh_token')
                    
                    let user: any = null
                    if (userData) {
                      try {
                        user = JSON.parse(userData)
                      } catch (e) {
                        // Ignore parse errors
                      }
                    }
                    
                    const code = storeTokenWithCode(
                      token,
                      user,
                      refreshToken && !refreshToken.includes('mock') && !refreshToken.startsWith('mock-') ? refreshToken : undefined
                    )
                    
                    if (!urlObj.searchParams.has('code')) {
                      urlObj.searchParams.set('code', code)
                      updatedItem.href = urlObj.toString()
                      console.log('🔐 [Sidebar] Secure code added to URL (token not exposed)')
                    }
                  } catch (error) {
                    console.error('❌ [Sidebar] Failed to use secure code:', error)
                    // Don't add token to URL for security
                  }
                }
              }
            }
          } catch (e) {
            // URL parsing failed - keep original href
            console.warn('[Sidebar] Failed to parse URL:', e)
          }
        }
        
        // Recursively update children
        if (item.children) {
          updatedItem.children = updateMenuItemsWithTokens(item.children)
        }
        
        return updatedItem
      })
    }
    
    const updateMenuItems = () => {
      // Get base menu items
      const baseMenuItems = user?.role === 'store-staff' || user?.role === 'store-manager'
        ? getStoreMenuItems()
        : user?.role === 'admin' || user?.role === 'tenant-admin' || user?.role === 'super-admin' || user?.role === 'superadmin'
        ? getAdminMenuItems()
        : getEmployeeMenuItems()
      
      // Update with tokens
      const updatedMenuItems = updateMenuItemsWithTokens(baseMenuItems)
      setMenuItems(updatedMenuItems)
      console.log('✅ [Shell Sidebar] Menu items updated with tokens:', {
        menuItemsCount: updatedMenuItems.length,
        hasToken: !!localStorage.getItem('access_token'),
        userRole: user?.role
      })
    }
    
    // Initial update
    updateMenuItems()
    
    // Listen for storage changes (for cross-tab sync)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'access_token' || e.key === 'accessToken' || e.key === 'token' || 
          e.key === 'user_data' || e.key === 'userData' || e.key === 'refresh_token') {
        console.log('🔄 [Shell Sidebar] Token changed in localStorage, updating menu items')
        updateMenuItems()
      }
    }
    
    window.addEventListener('storage', handleStorageChange)
    
    // Also listen for custom event for same-tab updates
    const handleTokenUpdate = () => {
      console.log('🔄 [Shell Sidebar] Token update event received, updating menu items')
      updateMenuItems()
    }
    
    window.addEventListener('tokenUpdated', handleTokenUpdate)
    
    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('tokenUpdated', handleTokenUpdate)
    }
  }, [user?.role])

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isOpen) {
        const sidebar = document.getElementById('sidebar')
        const menuButton = document.getElementById('menu-button')
        
        if (sidebar && !sidebar.contains(event.target as Node) && 
            menuButton && !menuButton.contains(event.target as Node)) {
          onClose()
        }
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      // Prevent body scroll when sidebar is open on mobile
      if (window.innerWidth < 1024) {
        document.body.style.overflow = 'hidden'
      }
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  // Get store menu items for store roles
  const getStoreMenuItems = (): MenuItem[] => [
    {
      id: 'store-dashboard',
      label: 'Store Dashboard',
      icon: Store,
      href: '/store-dashboard'
    },
    {
      id: 'attendance',
      label: 'Attendance',
      icon: Clock,
      href: buildHRMSUrlWithToken('/attendance')
    },
    {
      id: 'leaves',
      label: 'Leaves',
      icon: Calendar,
      href: buildHRMSUrlWithToken('/leaves')
    },
    {
      id: 'store',
      label: 'Store Management',
      icon: Store,
      children: [
        { id: 'store-dashboard', label: 'Store Dashboard', icon: BarChart3, href: '/store-dashboard' },
        { id: 'store-management', label: 'Store Management', icon: Building2, href: '/store-management' },
        { id: 'store-details', label: 'Store Details', icon: Store, href: '/store-details' },
        { id: 'store-inventory', label: 'Store Inventory', icon: Package, href: buildMicroserviceUrl(INVENTORY_URL, '/inventory') },
        { id: 'store-staff', label: 'Store Staff', icon: Users, href: buildHRMSUrlWithToken( '/stores') }
      ]
    }
  ]

  // Get employee-specific menu items
  const getEmployeeMenuItems = (): MenuItem[] => [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: Home,
      href: '/dashboard'
    },
    {
      id: 'attendance',
      label: 'Attendance',
      icon: Clock,
      href: buildHRMSUrlWithToken('/attendance?view=employee')
    },
    {
      id: 'leaves',
      label: 'Leaves',
      icon: Calendar,
      href: buildHRMSUrlWithToken('/leaves?view=employee')
    },
    {
      id: 'jts',
      label: 'JTS - Jobs & Performance',
      icon: Target,
      children: [
        { id: 'jts-tasks', label: 'My Tasks', icon: CheckCircle, href: buildHRMSUrlWithToken('/tasks?view=employee') },
        { id: 'jts-tasks-board', label: 'Task Board', icon: Activity, href: buildHRMSUrlWithToken('/tasks/board?view=employee') },
        { id: 'jts-performance', label: 'My Performance', icon: TrendingUp, href: buildHRMSUrlWithToken('/performance/me') },
        { id: 'jts-reviews', label: 'Performance Reviews', icon: FileText, href: buildHRMSUrlWithToken('/tasks/reviews?view=employee') },
        { id: 'jts-sla-alerts', label: 'SLA Alerts', icon: AlertTriangle, href: buildHRMSUrlWithToken('/sla/alerts?view=employee') },
        { id: 'jts-analytics', label: 'Performance Analytics', icon: BarChart3, href: buildHRMSUrlWithToken('/tasks/analytics?view=employee') }
      ]
    },
    {
      id: 'payroll',
      label: 'Payroll',
      icon: DollarSign,
      children: [
        { id: 'payroll-dashboard', label: 'Payroll Dashboard', icon: BarChart3, href: buildHRMSUrlWithToken('/payroll?view=employee') },
        { id: 'payslips', label: 'My Payslips', icon: FileText, href: buildHRMSUrlWithToken('/payroll/payslips?view=employee') },
        { id: 'expenses', label: 'Expenses', icon: Receipt, href: buildMicroserviceUrl(FINANCIAL_URL, '/expenses?view=employee') }
      ]
    },
    {
      id: 'training',
      label: 'Training',
      icon: GraduationCap,
      href: buildHRMSUrlWithToken('/training?view=employee')
    },
    {
      id: 'documents',
      label: 'Documents',
      icon: FileText,
      href: '/documents?view=employee'
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: Bell,
      href: '/notifications'
    }
  ]

  // Get admin/manager menu items (existing full menu)
  const getAdminMenuItems = (): MenuItem[] => [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: Home,
      href: '/admin/super-admin'
    },
    {
      id: 'hr',
      label: 'HR Management',
      icon: Users,
      children: [
        { id: 'hr-dashboard', label: 'HR Dashboard', icon: BarChart3, href: buildHRMSUrlWithToken( '/') },
        { id: 'employees', label: 'Employees', icon: Users, href: buildHRMSUrlWithToken( '/employees') },
        { id: 'stores', label: 'Stores', icon: Building2, href: buildHRMSUrlWithToken( '/stores') },
        { id: 'store-dashboard', label: 'Store Dashboard', icon: Store, href: '/store-dashboard' },
        { id: 'attendance', label: 'Attendance', icon: Clock, href: buildHRMSUrlWithToken( '/attendance') },
        { id: 'geofencing', label: 'Geofencing', icon: Target, href: buildHRMSUrlWithToken( '/geofencing') },
        { id: 'payroll', label: 'Payroll', icon: DollarSign, href: buildHRMSUrlWithToken( '/payroll') },
        { id: 'deductions', label: 'Deductions', icon: MinusCircle, href: buildHRMSUrlWithToken( '/payroll/deductions/manage') },
        { id: 'payslips', label: 'Payslips', icon: FileText, href: buildHRMSUrlWithToken( '/payslips') },
        { id: 'performance', label: 'Performance', icon: Target, href: buildHRMSUrlWithToken( '/performance') },
        { id: 'recruitment', label: 'Recruitment', icon: UserPlus, href: buildHRMSUrlWithToken( '/recruitment') },
        { id: 'training', label: 'Training', icon: GraduationCap, href: buildHRMSUrlWithToken( '/training') },
        { id: 'benefits', label: 'Benefits', icon: Heart, href: buildHRMSUrlWithToken( '/benefits') },
        { id: 'compliance', label: 'Compliance', icon: Shield, href: buildHRMSUrlWithToken( '/compliance') }
      ]
    },
    {
      id: 'jts',
      label: 'JTS - Jobs & Performance',
      icon: Target,
      children: [
        { id: 'jts-tasks', label: 'My Tasks', icon: CheckCircle, href: buildHRMSUrlWithToken( '/tasks') },
        { id: 'jts-tasks-board', label: 'Task Board', icon: Activity, href: buildHRMSUrlWithToken( '/tasks/board') },
        { id: 'jts-approvals', label: 'Task Approvals', icon: CheckCircle, href: buildHRMSUrlWithToken( '/tasks/approvals') },
        { id: 'jts-performance', label: 'My Performance', icon: TrendingUp, href: buildHRMSUrlWithToken( '/performance/employee') },
        { id: 'jts-team-performance', label: 'Team Performance', icon: Users, href: buildHRMSUrlWithToken( '/performance/team') },
        { id: 'jts-reviews', label: 'Performance Reviews', icon: FileText, href: buildHRMSUrlWithToken( '/reviews') },
        { id: 'jts-sla-alerts', label: 'SLA Alerts', icon: AlertTriangle, href: buildHRMSUrlWithToken( '/sla/alerts') },
        { id: 'jts-sla-config', label: 'SLA Configuration', icon: Settings, href: buildHRMSUrlWithToken( '/sla/config') },
        { id: 'jts-workforce', label: 'Unified Workforce', icon: Activity, href: buildHRMSUrlWithToken( '/workforce/workday') },
        { id: 'jts-analytics', label: 'Performance Analytics', icon: BarChart3, href: buildHRMSUrlWithToken( '/performance/analytics') }
      ]
    },
    {
      id: 'crm',
      label: 'CRM & Sales',
      icon: Users,
      children: [
        { id: 'customers', label: 'Customers', icon: Users, href: buildMicroserviceUrl(CRM_URL, '/customers') },
        { id: 'loyalty', label: 'Loyalty Program', icon: Heart, href: buildMicroserviceUrl(CRM_URL, '/loyalty') },
        { id: 'orders', label: 'Sales Orders', icon: ShoppingCart, href: buildMicroserviceUrl(SALES_URL, '/orders') },
        { id: 'prescriptions', label: 'Prescriptions', icon: FileText, href: buildMicroserviceUrl(SALES_URL, '/prescriptions') }
      ]
    },
    {
      id: 'inventory',
      label: 'Inventory',
      icon: Package,
      children: [
        { id: 'products', label: 'Products', icon: Package, href: buildMicroserviceUrl(INVENTORY_URL, '/products') },
        { id: 'stock', label: 'Stock Management', icon: Database, href: buildMicroserviceUrl(INVENTORY_URL, '/stock') },
        { id: 'categories', label: 'Categories', icon: Folder, href: buildMicroserviceUrl(INVENTORY_URL, '/categories') },
        { id: 'suppliers', label: 'Suppliers', icon: Building2, href: buildMicroserviceUrl(INVENTORY_URL, '/suppliers') }
      ]
    },
    {
      id: 'financial',
      label: 'Financial',
      icon: DollarSign,
      children: [
        { id: 'financial-dashboard', label: 'Financial Dashboard', icon: BarChart3, href: buildMicroserviceUrl(FINANCIAL_URL, '/') },
        { id: 'income', label: 'Income Management', icon: TrendingUp, href: buildMicroserviceUrl(FINANCIAL_URL, '/income') },
        { id: 'expenses', label: 'Expense Management', icon: TrendingDown, href: buildMicroserviceUrl(FINANCIAL_URL, '/expenses') },
        { id: 'accounts-receivable', label: 'Accounts Receivable', icon: Receipt, href: buildMicroserviceUrl(FINANCIAL_URL, '/accounts-receivable') },
        { id: 'accounts-payable', label: 'Accounts Payable', icon: Banknote, href: buildMicroserviceUrl(FINANCIAL_URL, '/accounts-payable') },
        { id: 'bank-reconciliation', label: 'Bank Reconciliation', icon: Building2, href: buildMicroserviceUrl(FINANCIAL_URL, '/bank-reconciliation') },
        { id: 'tax-management', label: 'Tax Management', icon: Shield, href: buildMicroserviceUrl(FINANCIAL_URL, '/tax-management') },
        { id: 'budget-management', label: 'Budget Management', icon: Target, href: buildMicroserviceUrl(FINANCIAL_URL, '/budget-management') },
        { id: 'reports', label: 'Financial Reports', icon: BarChart3, href: buildMicroserviceUrl(FINANCIAL_URL, '/reports') },
        { id: 'settings', label: 'Financial Settings', icon: Settings, href: buildMicroserviceUrl(FINANCIAL_URL, '/settings') },
        { id: 'forecasting', label: 'Financial Forecasting', icon: TrendingUp, href: buildMicroserviceUrl(FINANCIAL_URL, '/forecasting') },
        { id: 'treasury', label: 'Treasury Management', icon: CreditCard, href: buildMicroserviceUrl(FINANCIAL_URL, '/treasury') },
        { id: 'banking', label: 'Banking Management', icon: Building2, href: buildMicroserviceUrl(FINANCIAL_URL, '/banking') },
        { id: 'risk', label: 'Risk Management', icon: AlertTriangle, href: buildMicroserviceUrl(FINANCIAL_URL, '/risk') },
        { id: 'compliance', label: 'Compliance', icon: Shield, href: buildMicroserviceUrl(FINANCIAL_URL, '/compliance') },
        { id: 'chart-of-accounts', label: 'Chart of Accounts', icon: Calculator, href: buildMicroserviceUrl(FINANCIAL_URL, '/chart-of-accounts') },
        { id: 'ledger', label: 'General Ledger', icon: FileText, href: buildMicroserviceUrl(FINANCIAL_URL, '/ledger') },
        { id: 'journal-entries', label: 'Journal Entries', icon: FileText, href: buildMicroserviceUrl(FINANCIAL_URL, '/journal-entries') },
        { id: 'trial-balance', label: 'Trial Balance', icon: Calculator, href: buildMicroserviceUrl(FINANCIAL_URL, '/trial-balance') },
        { id: 'budgets', label: 'Budgets', icon: Target, href: buildMicroserviceUrl(FINANCIAL_URL, '/budgets') },
        { id: 'tds', label: 'TDS Management', icon: Shield, href: buildMicroserviceUrl(FINANCIAL_URL, '/tds') },
        { id: 'pl-statements', label: 'P&L Statements', icon: FileText, href: buildMicroserviceUrl(FINANCIAL_URL, '/pl-statements') },
        { id: 'profit-loss', label: 'Profit & Loss', icon: FileText, href: buildMicroserviceUrl(FINANCIAL_URL, '/profit-loss') }
      ]
    },
    {
      id: 'sales',
      label: 'Sales & POS',
      icon: ShoppingCart,
      children: [
        { id: 'sales-dashboard', label: 'Sales Dashboard', icon: BarChart3, href: `${SALES_URL}` },
        { id: 'orders', label: 'Orders', icon: ShoppingCart, href: `${SALES_URL}/orders` },
        { id: 'customers', label: 'Customers', icon: Users, href: `${SALES_URL}/customers` },
        { id: 'products', label: 'Products', icon: Package, href: `${SALES_URL}/products` },
        { id: 'pos', label: 'POS System', icon: CreditCard, href: `${SALES_URL}/pos` },
        { id: 'reports', label: 'Sales Reports', icon: FileText, href: `${SALES_URL}/reports` }
      ]
    },
    {
      id: 'store',
      label: 'Store Management',
      icon: Store,
      children: [
        { id: 'store-dashboard', label: 'Store Dashboard', icon: BarChart3, href: '/store-dashboard' },
        { id: 'store-management', label: 'Store Management', icon: Building2, href: '/store-management' },
        { id: 'store-details', label: 'Store Details', icon: Store, href: '/store-details' },
        { id: 'store-inventory', label: 'Store Inventory', icon: Package, href: buildMicroserviceUrl(INVENTORY_URL, '/inventory') },
        { id: 'store-staff', label: 'Store Staff', icon: Users, href: buildHRMSUrlWithToken( '/stores') }
      ]
    },
    {
      id: 'admin',
      label: 'Admin Panel',
      icon: Settings,
      children: [
        { id: 'admin-dashboard', label: 'Admin Dashboard', icon: BarChart3, href: `${ADMIN_URL}` },
        { id: 'users', label: 'User Management', icon: Users, href: `${ADMIN_URL}/users` },
        { id: 'roles', label: 'Role Management', icon: Shield, href: `${ADMIN_URL}/roles` },
        { id: 'settings', label: 'System Settings', icon: Settings, href: `${ADMIN_URL}/settings` },
        { id: 'security', label: 'Security', icon: Shield, href: `${ADMIN_URL}/security` },
        { id: 'logs', label: 'System Logs', icon: FileText, href: `${ADMIN_URL}/logs` }
      ]
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: BarChart3,
      children: [
        { id: 'analytics-dashboard', label: 'Analytics Dashboard', icon: BarChart3, href: '/analytics/dashboard' },
        { id: 'reports', label: 'Reports', icon: FileText, href: '/analytics/reports' },
        { id: 'insights', label: 'Insights', icon: TrendingUp, href: '/analytics/insights' }
      ]
    },
    {
      id: 'documents',
      label: 'Documents',
      icon: FileText,
      href: '/documents'
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: Bell,
      href: '/notifications'
    },
    {
      id: 'monitoring',
      label: 'System Monitoring',
      icon: Activity,
      children: [
        { id: 'monitoring-dashboard', label: 'Monitoring Dashboard', icon: Activity, href: '/monitoring/dashboard' },
        { id: 'alerts', label: 'Alerts', icon: AlertTriangle, href: '/monitoring/alerts' },
        { id: 'logs', label: 'System Logs', icon: FileText, href: '/monitoring/logs' }
      ]
    },
    {
      id: 'tenants',
      label: 'Tenant Management',
      icon: Building2,
      children: [
        { id: 'all-tenants', label: 'All Tenants', icon: Building2, href: '/admin/super-admin' },
        { id: 'add-tenant', label: 'Add New Tenant', icon: Building2, href: '/admin/tenants/new' },
        { id: 'tenant-analytics', label: 'Tenant Analytics', icon: BarChart3, href: '/admin/tenants/analytics' }
      ]
    },
    {
      id: 'users',
      label: 'User Management',
      icon: Users,
      children: [
        { id: 'all-users', label: 'All Users', icon: Users, href: '/admin/users' },
        { id: 'user-roles', label: 'User Roles', icon: UserCheck, href: '/admin/users/roles' },
        { id: 'user-permissions', label: 'Permissions', icon: Shield, href: '/admin/users/permissions' }
      ]
    },
    {
      id: 'system',
      label: 'System Settings',
      icon: Settings,
      children: [
        { id: 'general', label: 'General Settings', icon: Settings, href: '/admin/system/general' },
        { id: 'security', label: 'Security', icon: Shield, href: '/admin/system/security' },
        { id: 'integrations', label: 'Integrations', icon: Globe, href: '/admin/system/integrations' },
        { id: 'backups', label: 'Backups', icon: Database, href: '/admin/system/backups' }
      ]
    },
    {
      id: 'billing',
      label: 'Billing & Payments',
      icon: CreditCard,
      children: [
        { id: 'invoices', label: 'Invoices', icon: FileText, href: '/admin/billing/invoices' },
        { id: 'payments', label: 'Payments', icon: CreditCard, href: '/admin/billing/payments' },
        { id: 'plans', label: 'Subscription Plans', icon: CreditCard, href: '/admin/billing/plans' }
      ]
    },
    {
      id: 'calendar',
      label: 'Calendar & Events',
      icon: Calendar,
      href: '/admin/calendar'
    },
    {
      id: 'help',
      label: 'Help & Support',
      icon: HelpCircle,
      children: [
        { id: 'documentation', label: 'Documentation', icon: FileText, href: '/admin/help/documentation' },
        { id: 'support-tickets', label: 'Support Tickets', icon: HelpCircle, href: '/admin/help/tickets' },
        { id: 'faq', label: 'FAQ', icon: HelpCircle, href: '/admin/help/faq' }
      ]
    }
  ]

  // Menu items are now set via useEffect (with tokens added client-side)
  // Fallback to base menu items if not yet updated
  const displayMenuItems = menuItems.length > 0 ? menuItems : (
    user?.role === 'employee' 
      ? getEmployeeMenuItems() 
      : user?.role === 'store-manager' || user?.role === 'store-staff'
      ? getStoreMenuItems()
      : getAdminMenuItems()
  )

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    )
  }

  const isActive = (href: string) => {
    return pathname === href
  }

  const renderMenuItem = (item: MenuItem, level = 0) => {
    // Check if user has access to this item
    if (item.href && !canAccessRoute(user?.role || null, item.href)) {
      return null
    }
    
    const hasChildren = item.children && item.children.length > 0
    const isExpanded = expandedItems.includes(item.id)
    const isActiveItem = item.href ? isActive(item.href) : false

    // Filter children based on access
    const accessibleChildren = hasChildren 
      ? item.children?.filter(child => !child.href || canAccessRoute(user?.role || null, child.href))
      : []

    // Don't render if no accessible children and no direct access
    if (hasChildren && accessibleChildren?.length === 0 && !item.href) {
      return null
    }

    return (
      <div key={item.id}>
        <div
          className={`flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg cursor-pointer transition-all duration-200 ${
            level === 0 ? 'mx-2' : 'mx-4'
          } ${
            isActiveItem
              ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white hover:shadow-md'
          }`}
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            if (hasChildren && accessibleChildren && accessibleChildren.length > 0) {
              toggleExpanded(item.id)
            } else if (item.href) {
              // Check if it's an external URL (starts with http:// or https://)
              if (item.href.startsWith('http://') || item.href.startsWith('https://')) {
                // For employee view pages, navigate in same window
                // Store shell dashboard URL as referrer (not current URL)
                if (typeof window !== 'undefined') {
                  // Get shell URL and user role to determine correct dashboard
                  const SHELL_URL = process.env.NEXT_PUBLIC_SHELL_URL || window.location.origin.replace(/:\d+$/, ':3000')
                  let userRole = 'employee'
                  try {
                    const userStr = localStorage.getItem('user') || sessionStorage.getItem('user')
                    if (userStr) {
                      const user = JSON.parse(userStr)
                      userRole = user.role || 'employee'
                    } else {
                      userRole = localStorage.getItem('userRole') || sessionStorage.getItem('userRole') || 'employee'
                    }
                  } catch {}
                  const role = userRole.toLowerCase()
                  let dashboardUrl = `${SHELL_URL}/dashboard`
                  if (role === 'super-admin' || role === 'superadmin') {
                    const adminMfeUrl = process.env.NEXT_PUBLIC_ADMIN_MFE_URL
                    dashboardUrl = adminMfeUrl ? `${adminMfeUrl}/super-admin` : `${SHELL_URL}/tenant-admin`
                  } else if (role === 'admin' || role === 'tenant-admin') {
                    dashboardUrl = `${SHELL_URL}/tenant-admin`
                  }
                  sessionStorage.setItem('hrms_referrer', dashboardUrl)
                  sessionStorage.setItem('financial_referrer', dashboardUrl)
                  // Don't log URLs to prevent exposing sensitive environment variables
                  
                  // CRITICAL: Add token to HRMS URLs dynamically
                  let finalUrl = item.href
                  try {
                    const urlObj = new URL(item.href)
                    const hrmsUrl = getHRMSUrl()
                    if (hrmsUrl) {
                      const hrmsUrlObj = new URL(hrmsUrl)
                      // If target is HRMS (different origin), add token
                      if (urlObj.origin === hrmsUrlObj.origin) {
                        // Get token from localStorage
                        const token = localStorage.getItem('access_token') || 
                                      localStorage.getItem('accessToken') ||
                                      localStorage.getItem('token')
                        
                        if (token && token.length > 20 && !token.includes('mock') && !token.startsWith('mock-')) {
                          // SECURITY: Use secure code instead of token
                          try {
                            const { storeTokenWithCode } = require('@etelios/shared/lib/secure-token-transfer')
                            const userData = localStorage.getItem('user_data') || localStorage.getItem('userData')
                            const refreshToken = localStorage.getItem('refresh_token')
                            
                            let user: any = null
                            if (userData) {
                              try {
                                user = JSON.parse(userData)
                              } catch (e) {
                                // Ignore parse errors
                              }
                            }
                            
                            const code = storeTokenWithCode(
                              token,
                              user,
                              refreshToken && !refreshToken.includes('mock') && !refreshToken.startsWith('mock-') ? refreshToken : undefined
                            )
                            
                            const separator = urlObj.search ? '&' : '?'
                            urlObj.search += `${separator}code=${encodeURIComponent(code)}`
                            finalUrl = urlObj.toString()
                            console.log('🔐 [Sidebar] Secure code added to HRMS URL (token not exposed)')
                          } catch (error) {
                            console.error('❌ [Sidebar] Failed to use secure code:', error)
                            // Don't add token to URL for security
                          }
                        }
                      }
                    }
                  } catch (e) {
                    console.warn('[Sidebar] Failed to add token to URL:', e)
                  }
                  
                  // Navigate in same window - window.location.href always navigates in same window
                  // This will NOT open a new tab unless user is holding Ctrl/Cmd or middle-clicking
                  window.location.href = finalUrl
                }
              } else {
                // Navigate within shell
                router.push(item.href)
              }
              onClose()
            }
          }}
        >
          <div className="flex items-center space-x-3">
            <item.icon className="h-4 w-4" />
            <span>{item.label}</span>
            {item.badge && (
              <span className={`px-2 py-1 text-xs rounded-full ${
                item.badgeColor || 'bg-blue-100 text-blue-700'
              }`}>
                {item.badge}
              </span>
            )}
          </div>
          {hasChildren && accessibleChildren && accessibleChildren.length > 0 && (
            <div className="flex items-center">
              {isExpanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </div>
          )}
        </div>

        {/* Children */}
        {hasChildren && isExpanded && accessibleChildren && accessibleChildren.length > 0 && (
          <div className="ml-4 space-y-1">
            {accessibleChildren.map(child => renderMenuItem(child, level + 1))}
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

            {/* Sidebar */}
            <div 
              id="sidebar"
              className={`
                fixed top-0 left-0 h-screen w-72 sm:w-80 bg-white dark:bg-gray-900 shadow-xl transform transition-transform duration-300 ease-in-out z-50 border-r border-gray-200 dark:border-gray-700 flex flex-col
                ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                lg:translate-x-0 lg:static lg:shadow-none lg:z-auto lg:block lg:w-72 lg:flex-shrink-0 lg:h-screen
              `}
            >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 flex-shrink-0">
          <div className="flex items-center space-x-3">
            <img
              src="/Etelios.png"
              alt="Etelios Logo"
              className="h-12 w-auto lg:h-14 lg:w-auto object-contain"
              onError={(e) => {
                // Fallback to gradient icon if logo fails to load
                e.currentTarget.style.display = 'none'
                const fallback = e.currentTarget.nextElementSibling as HTMLElement
                if (fallback) fallback.style.display = 'flex'
              }}
            />
            <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg hidden">
              <Building2 className="w-6 h-6 lg:w-7 lg:h-7 text-white" />
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="lg:hidden text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden min-h-0 py-4 bg-gradient-to-b from-transparent to-blue-50/30 dark:to-blue-900/10">
          <nav className="space-y-1 px-2">
            {displayMenuItems.map(item => renderMenuItem(item))}
          </nav>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 flex-shrink-0">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
              <User className="h-4 w-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {user?.name || 'User'}
              </p>
              <p className="text-xs text-blue-600 dark:text-blue-400 font-medium truncate">
                {user?.email || 'user@example.com'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

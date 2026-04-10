'use client'

import { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAuth } from '../../hooks/useAuth'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { canAccessRouteForUser, filterMenuItems } from '../../utils/routeAccess'
import { buildMicroserviceUrl, getHRMSUrl, getCRMUrl, getInventoryUrl, getFinancialUrl, getSalesUrl, getAdminUrl } from '../../lib/microservice-urls'
import { LayoutDashboard, Users, Package, ShoppingCart, DollarSign, Calendar, FileText, Building2, Settings, BarChart3, TrendingUp, Shield, UserCheck, Clock, Mail, Phone, Globe, Heart, Briefcase, Database, Zap, Target, PieChart, Activity, ChevronDown, ChevronRight, Home, LogOut, Bell, MessageSquare, User, Crown, Server, Info, Check, Settings as SettingsIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, PieChart as PieChartIcon, Activity as ActivityIcon, Clock as ClockIcon, Calendar as CalendarIcon, Bell as BellIcon, Mail as MailIcon, Phone as PhoneIcon, Shield as ShieldIcon, Database as DatabaseIcon, Server as ServerIcon, Crown as CrownIcon, Target as TargetIcon, Zap as ZapIcon, Heart as HeartIcon, Globe as GlobeIcon, FileText as FileTextIcon, ChevronRight as ChevronRightIcon, ChevronDown as ChevronDownIcon, Home as HomeIcon, LayoutDashboard as LayoutDashboardIcon, MessageSquare as MessageSquareIcon, Info as InfoIcon, Check as CheckIcon, Receipt, CreditCard, Wallet, Banknote, Store, Warehouse, Truck, Box, ShoppingBag, UserPlus, UsersRound, Building, TrendingDown, ArrowUp, ArrowDown, Award, BookOpen, ClipboardList, FolderOpen, BarChart, LineChart, Calculator, Layers, Grid, Archive, Search, Filter, Percent, MapPin, AlertCircle, ArrowRightLeft, Stethoscope, Eye, ActivitySquare, ClipboardCheck, UserCircle, Star, Gift, CalendarDays, UtensilsCrossed, ShoppingBasket, Grid3x3, ClipboardCheck as ClipboardCheckIcon, Monitor, ScanLine, FileCheck } from 'lucide-react'
import { clearTokens } from '@etelios/shared/lib/auth/tokenManager'
import { coalesceEffectivePermissionStrings } from '@etelios/shared'
import { getNavTier } from '@etelios/shared/lib/hrms-nav-access'

interface AdminSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export default function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { user } = useAuth()
  const [expandedSections, setExpandedSections] = useState<string[]>(['dashboard', 'modules', 'hr', 'finance', 'inventory', 'sales', 'crm', 'attendance', 'medical'])
  const [tenantData, setTenantData] = useState<{ name: string | null; logo: string | null }>({ name: null, logo: null })

  useEffect(() => {
    setTenantData({
      name: (user as any)?.companyName || (typeof window !== 'undefined' ? localStorage.getItem('tenantCompanyName') : null),
      logo: (user as any)?.companyLogo || (typeof window !== 'undefined' ? localStorage.getItem('tenantCompanyLogo') : null)
    })
  }, [user])

  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    )
  }

  const isActive = (path: string) => pathname === path

  // Define shell-only routes (exceptions that should NOT go to microservices)
  // NOTE: /settings is NOT in this list because it can be HRMS route (/settings in HRMS)
  // The routing logic checks microservice patterns FIRST, so HRMS /settings will route correctly
  const SHELL_ONLY_ROUTES = [
    '/tenant-admin',
    '/company-overview',
    '/analytics',
    '/activity',
    '/reports', // Shell reports page (not HRMS /reports)
    '/dashboard',
    '/dashboard-overview',
    '/modules',
    '/notifications',
    '/monitoring',
    '/qsr',
    '/grocery',
    '/catalog',
    '/procurement',
    '/storefront',
    '/medical',
    '/optical',
    '/prescriptions',
    '/admin/activities',
    '/admin/analytics',
    '/admin/settings',
    '/admin/users',
    '/admin/modules',
    '/admin/audit',
    '/admin/backup',
    '/admin/companies',
    '/admin/permissions',
    '/admin/super-admin',
  ]

  // Helper function to check if a route should stay in shell
  const isShellRoute = (path: string): boolean => {
    return SHELL_ONLY_ROUTES.some(route => path === route || path.startsWith(route + '/'))
  }

  // Helper function to map routes to microservice URLs
  // For separate app services, always return full URLs (no same origin checks)
  // This function is dynamic and pattern-based, not hardcoded
  // IMPORTANT: Check microservice patterns FIRST, then shell routes
  // This ensures HRMS routes like /settings go to HRMS, not shell
  const getMicroserviceUrl = (path: string): string | null => {
    // Microservice base URLs - use helper functions to handle relative paths correctly
    const HRMS_URL = getHRMSUrl()
    const CRM_URL = getCRMUrl()
    const INVENTORY_URL = getInventoryUrl()
    const FINANCE_URL = getFinancialUrl()
    const SALES_URL = getSalesUrl()
    const ADMIN_URL = getAdminUrl()

    // FIRST: Check microservice patterns (HRMS, Financial, Inventory, etc.)
    // This must come before shell route check to prioritize microservice routing
    
    // HRMS routes - all HR-related paths go to HRMS
    // This includes: /hr/*, /attendance/*, /leaves/*, /payroll/*, /employees/*, etc.
    // Also includes /settings and /reports (HRMS has these routes)
    // IMPORTANT: Strip leading /hr so we never get .../hrms/hr/... (double segment); HRMS base is already /hrms
    if (path.startsWith('/hr') || 
        path.startsWith('/attendance') || 
        path.startsWith('/leaves') ||
        path.startsWith('/payroll') ||
        path.startsWith('/employees') ||
        path.startsWith('/tasks') ||
        path.startsWith('/my-workday') ||
        path.startsWith('/workforce') ||
        path.startsWith('/sla') ||
        path.startsWith('/performance') ||
        path.startsWith('/recruitment') ||
        path.startsWith('/training') ||
        path.startsWith('/benefits') ||
        path.startsWith('/compliance') ||
        path.startsWith('/transfers') ||
        path.startsWith('/stores') ||
        path.startsWith('/roster') ||
        path.startsWith('/fnf') ||
        path.startsWith('/incentive') ||
        path.startsWith('/statutory') ||
        path.startsWith('/letters') ||
        path.startsWith('/audit') ||
        path === '/settings' ||  // HRMS settings page
        path === '/reports') {   // HRMS reports page
      let hrPath = path
      if (path === '/hr' || path === '/hr/dashboard') {
        return buildMicroserviceUrl(HRMS_URL, '/')
      }
      // Strip /hrms so we never get .../hrms/hrms (base URL already has /hrms)
      if (hrPath.startsWith('/hrms/')) hrPath = hrPath.slice(5) || '/'
      else if (hrPath === '/hrms') hrPath = '/'
      return buildMicroserviceUrl(HRMS_URL, hrPath)
    }

    // SECOND: Check shell-only routes (exceptions that should NOT go to microservices)
    // Only check this AFTER microservice patterns to avoid conflicts
    if (isShellRoute(path)) {
      return null
    }

    // Financial routes - ALL /financial/* and /finance/* routes go to Financial MFE
    if (path.startsWith('/financial') || path.startsWith('/finance')) {
      if (path.startsWith('/financial/')) {
        const remainingPath = path.replace('/financial', '')
        return buildMicroserviceUrl(FINANCE_URL, remainingPath)
      }
      if (path === '/financial' || path === '/finance') {
        return buildMicroserviceUrl(FINANCE_URL, '/')
      }
      return buildMicroserviceUrl(FINANCE_URL, path)
    }

    // Inventory routes - ALL /inventory/* and /purchase/* routes go to Inventory MFE
    if (path.startsWith('/inventory') || path.startsWith('/purchase')) {
      if (path.startsWith('/inventory/')) {
        const remainingPath = path.replace('/inventory', '')
        return buildMicroserviceUrl(INVENTORY_URL, remainingPath)
      }
      if (path.startsWith('/purchase/')) {
        const remainingPath = path.replace('/purchase', '')
        return buildMicroserviceUrl(INVENTORY_URL, remainingPath)
      }
      if (path === '/inventory' || path === '/purchase') {
        return buildMicroserviceUrl(INVENTORY_URL, '/')
      }
      return buildMicroserviceUrl(INVENTORY_URL, path)
    }

    // Sales/POS routes - ALL /sales/*, /pos/*, /orders/* routes go to Sales MFE
    if (path.startsWith('/sales') || 
        path.startsWith('/pos') || 
        path.startsWith('/orders')) {
      if (path.startsWith('/sales/')) {
        const remainingPath = path.replace('/sales', '')
        return buildMicroserviceUrl(SALES_URL, remainingPath)
      }
      if (path.startsWith('/pos/')) {
        const remainingPath = path.replace('/pos', '')
        return buildMicroserviceUrl(SALES_URL, remainingPath)
      }
      if (path.startsWith('/orders/')) {
        const remainingPath = path.replace('/orders', '')
        return buildMicroserviceUrl(SALES_URL, remainingPath)
      }
      if (path === '/sales' || path === '/pos' || path === '/orders') {
        return buildMicroserviceUrl(SALES_URL, '/')
      }
      return buildMicroserviceUrl(SALES_URL, path)
    }

    // CRM routes - ALL /crm/* routes go to CRM MFE
    if (path.startsWith('/crm')) {
      if (path.startsWith('/crm/')) {
        const remainingPath = path.replace('/crm', '')
        return buildMicroserviceUrl(CRM_URL, remainingPath)
      }
      if (path === '/crm') {
        return buildMicroserviceUrl(CRM_URL, '/')
      }
      return buildMicroserviceUrl(CRM_URL, path)
    }

    // Admin routes - Only specific admin routes go to Admin MFE
    if (path.startsWith('/admin')) {
      return buildMicroserviceUrl(ADMIN_URL, path)
    }

    // Default: stay in shell
    return null
  }

  // Helper function to determine which microservice a route belongs to (for referrer tracking)
  const getMicroserviceType = (path: string): string | null => {
    if (path.startsWith('/hr') || 
        path.startsWith('/attendance') || 
        path.startsWith('/leaves') || 
        path.startsWith('/payroll') ||
        path.startsWith('/employees') ||
        path.startsWith('/tasks') ||
        path.startsWith('/my-workday') ||
        path.startsWith('/workforce') ||
        path.startsWith('/sla') ||
        path.startsWith('/performance') ||
        path.startsWith('/recruitment') ||
        path.startsWith('/training') ||
        path.startsWith('/benefits') ||
        path.startsWith('/compliance') ||
        path.startsWith('/stores') ||
        path.startsWith('/transfers') ||
        path.startsWith('/roster') ||
        path.startsWith('/fnf') ||
        path.startsWith('/incentive') ||
        path.startsWith('/statutory') ||
        path.startsWith('/letters') ||
        path.startsWith('/audit')) {
      return 'hrms'
    }
    if (path.startsWith('/financial') || path.startsWith('/finance')) {
      return 'financial'
    }
    if (path.startsWith('/inventory') || path.startsWith('/purchase')) {
      return 'inventory'
    }
    if (path.startsWith('/sales') || path.startsWith('/pos') || path.startsWith('/orders')) {
      return 'sales'
    }
    if (path.startsWith('/crm')) {
      return 'crm'
    }
    if (path.startsWith('/admin')) {
      return 'admin'
    }
    return null
  }

  const handleNavigation = (path: string, event?: React.MouseEvent) => {
    // Prevent default navigation if event is provided
    if (event) {
      event.preventDefault()
      event.stopPropagation()
    }
    
    // If path is already a full URL (starts with http:// or https://), use it directly
    if (path.startsWith('http://') || path.startsWith('https://')) {
      window.location.href = path
      onClose()
      return
    }
    
    const microserviceUrl = getMicroserviceUrl(path)
    const microserviceType = getMicroserviceType(path)
    
    // Debug logging
    if (process.env.NODE_ENV === 'development') {
      console.log('🔍 Navigation Debug:', {
        path,
        microserviceUrl,
        microserviceType,
        currentOrigin: typeof window !== 'undefined' ? window.location.origin : 'server'
      })
    }
    
    if (microserviceUrl) {
      // Microservice route - redirect to full URL (separate app services)
      // Store referrer for back button navigation
      if (microserviceType) {
        const referrerKey = `${microserviceType}_referrer`
        sessionStorage.setItem(referrerKey, window.location.href)
      }
      
      // Always use window.location.href for microservice routes (full page navigation)
      // This ensures we navigate to the correct microservice domain/port
      window.location.href = microserviceUrl
      onClose()
      return
    }
    
    // Shell route - use router.push (stays in shell)
    router.push(path)
    onClose()
  }

  const modules = [
    {
      id: 'dashboard',
      title: 'Dashboard',
      icon: LayoutDashboard,
      color: 'text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      items: [
        { name: 'Overview', path: '/company-overview', icon: Home },
        { name: 'Analytics', path: '/analytics', icon: BarChart3, badge: 'NEW' },
        { name: 'Reports', path: '/reports', icon: FileText },
        { name: 'Activity', path: '/activity', icon: Activity }
      ]
    },
    {
      id: 'modules',
      title: 'Core Modules',
      icon: Package,
      color: 'text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      items: [
        { name: 'HR Management', path: '/hr', icon: Users, badge: 'HR' },
        { name: 'Finance & Accounting', path: '/finance', icon: DollarSign, badge: 'FIN' },
        { name: 'Inventory & WMS', path: '/inventory', icon: Package, badge: 'INV' },
        { name: 'Sales & POS', path: '/sales', icon: ShoppingCart, badge: 'SALES' },
        { name: 'CRM & Marketing', path: '/crm', icon: Heart, badge: 'CRM' },
        { name: 'Project Management', path: '/projects', icon: Target, badge: 'PROJ' }
      ]
    },
    {
      id: 'hr',
      title: 'HR Management',
      icon: Users,
      color: 'text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      items: [
        { name: 'HR Dashboard', path: '/hr/dashboard', icon: LayoutDashboard },
        { name: 'Employees', path: '/hr/employees', icon: Users },
        { name: 'Departments', path: '/hr/departments', icon: Building2 },
        { name: 'Attendance', path: '/attendance', icon: Clock },
        { name: 'Time Tracking', path: '/hr/time-tracking', icon: Clock },
        { name: 'Leaves', path: '/leaves', icon: Calendar },
        { name: 'Payroll', path: '/hr/payroll', icon: DollarSign },
        { name: 'Performance', path: '/performance', icon: TrendingUp },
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
      color: 'text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      items: [
        { name: 'Financial Dashboard', path: '/financial', icon: LayoutDashboard },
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
      color: 'text-orange-400',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      items: [
        { name: 'Inventory Dashboard', path: '/inventory/dashboard', icon: LayoutDashboard },
        { name: 'Overview', path: '/inventory/overview', icon: BarChart3 },
        { name: 'Products', path: '/inventory/products', icon: Box },
        { name: 'Stock', path: '/inventory/stock', icon: Archive },
        { name: 'Warehouse', path: '/inventory/warehouse', icon: Warehouse },
        { name: 'Transfers', path: '/inventory/transfers', icon: Truck },
        { name: 'Categories', path: '/inventory/categories', icon: FolderOpen },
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
      color: 'text-teal-400',
      bgColor: 'bg-teal-50 dark:bg-teal-900/20',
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
        { name: 'Storefront', path: '/storefront', icon: Store },
        { name: 'Territories', path: '/sales/territories', icon: MapPin },
        { name: 'Opportunities', path: '/sales/opportunities', icon: Target }
      ]
    },
    {
      id: 'crm',
      title: 'CRM & Marketing',
      icon: Heart,
      color: 'text-pink-400',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20',
      items: [
        { name: 'CRM Dashboard', path: '/crm', icon: LayoutDashboard }
      ]
    },
    {
      id: 'attendance',
      title: 'Attendance & Time',
      icon: Clock,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20',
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
      color: 'text-violet-400',
      bgColor: 'bg-violet-50 dark:bg-violet-900/20',
      items: [
        { name: 'Medical Dashboard', path: '/medical', icon: LayoutDashboard },
        { name: 'Doctor Management', path: '/medical/doctors', icon: UserCircle },
        { name: 'Patient Records', path: '/medical/patients', icon: Users },
        { name: 'Prescription Management', path: '/sales/prescriptions', icon: FileText },
        { name: 'Prescriptions', path: '/prescriptions', icon: FileText },
        { name: 'RX Capture', path: '/optical/rx-capture', icon: Eye },
        { name: 'Optical Dashboard', path: '/optical', icon: Eye },
        { name: 'Lens Wizard', path: '/optical/lens-wizard', icon: Eye },
        { name: 'LIMS Integration', path: '/optical/lims', icon: ActivitySquare },
        { name: 'Doctor Appointments', path: '/crm/appointments', icon: Calendar },
        { name: 'Appointment Calendar', path: '/crm/appointments/calendar', icon: Calendar }
      ]
    },
    {
      id: 'qsr',
      title: 'QSR & Restaurant',
      icon: UtensilsCrossed,
      color: 'text-amber-400',
      bgColor: 'bg-amber-50 dark:bg-amber-900/20',
      items: [
        { name: 'Table Service', path: '/qsr/table-service', icon: Store },
        { name: 'Kitchen Display', path: '/qsr/kitchen-display', icon: Monitor },
        { name: 'Combos', path: '/qsr/combos', icon: Package }
      ]
    },
    {
      id: 'grocery',
      title: 'Grocery Management',
      icon: ShoppingBasket,
      color: 'text-lime-400',
      bgColor: 'bg-lime-50 dark:bg-lime-900/20',
      items: [
        { name: 'Batch Expiry', path: '/grocery/batch-expiry', icon: Calendar },
        { name: 'Weighted Items', path: '/grocery/weighted-items', icon: Package }
      ]
    },
    {
      id: 'catalog',
      title: 'Catalog Management',
      icon: Grid3x3,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
      items: [
        { name: 'Products', path: '/catalog/products', icon: Package }
      ]
    },
    {
      id: 'procurement',
      title: 'Procurement',
      icon: ClipboardCheck,
      color: 'text-teal-400',
      bgColor: 'bg-teal-50 dark:bg-teal-900/20',
      items: [
        { name: 'Purchase Orders', path: '/procurement/purchase-orders', icon: ShoppingBag }
      ]
    },
    {
      id: 'notifications',
      title: 'Notifications',
      icon: Bell,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
      items: [
        { name: 'Notifications', path: '/notifications', icon: Bell },
        { name: 'History', path: '/notifications/history', icon: FileText },
        { name: 'Templates', path: '/notifications/templates', icon: FileText },
        { name: 'Scheduling', path: '/notifications/scheduling', icon: Calendar },
        { name: 'Settings', path: '/notifications/settings', icon: Settings },
        { name: 'Analytics', path: '/notifications/analytics', icon: BarChart3 }
      ]
    },
    {
      id: 'monitoring',
      title: 'System Monitoring',
      icon: Monitor,
      color: 'text-red-400',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      items: [
        { name: 'Dashboard', path: '/monitoring/dashboard', icon: LayoutDashboard },
        { name: 'Applications', path: '/monitoring/applications', icon: Activity },
        { name: 'Database', path: '/monitoring/database', icon: Database },
        { name: 'Infrastructure', path: '/monitoring/infrastructure', icon: Server },
        { name: 'Logs', path: '/monitoring/logs', icon: FileText },
        { name: 'Metrics', path: '/monitoring/metrics', icon: BarChart3 },
        { name: 'Performance', path: '/monitoring/performance', icon: TrendingUp },
        { name: 'Alerts', path: '/monitoring/alerts', icon: AlertCircle },
        { name: 'Reports', path: '/monitoring/reports', icon: FileText },
        { name: 'Settings', path: '/monitoring/settings', icon: Settings }
      ]
    },
    {
      id: 'storefront',
      title: 'Storefront',
      icon: Store,
      color: 'text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      items: [
        { name: 'Storefront', path: '/storefront', icon: Store },
        { name: 'Products', path: '/storefront/products', icon: Package },
        { name: 'Cart', path: '/storefront/cart', icon: ShoppingCart }
      ]
    },
    {
      id: 'admin',
      title: 'Administration',
      icon: Settings,
      color: 'text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      items: [
        { name: 'User Management', path: '/admin/users', icon: UserCheck },
        { name: 'Module Management', path: '/admin/modules', icon: Package },
        { name: 'System Settings', path: '/admin/settings', icon: Settings },
        { name: 'Audit Logs', path: '/admin/audit', icon: Shield },
        { name: 'Backup & Recovery', path: '/admin/backup', icon: Database }
      ]
    },
    {
      id: 'god-mode',
      title: 'GOD MODE',
      icon: Crown,
      color: 'text-red-400',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      items: [
        { name: 'God Dashboard', path: '/admin-god', icon: Crown, badge: 'GOD' },
        { name: 'All Companies', path: '/admin-god?tab=companies', icon: Building2 },
        { name: 'All Users', path: '/admin-god?tab=users', icon: Users },
        { name: 'System Control', path: '/admin-god?tab=system', icon: Server },
        { name: 'Security Center', path: '/admin-god?tab=security', icon: Shield },
        { name: 'Global Analytics', path: '/admin-god?tab=analytics', icon: BarChart3 }
      ]
    },
    {
      id: 'tenant',
      title: 'Tenant Management',
      icon: Building2,
      color: 'text-orange-400',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      items: [
        { name: 'Company Dashboard', path: '/tenant-admin', icon: Building2 },
        { name: 'Settings', path: '/tenant-admin/settings', icon: Settings },
        { name: 'User Management', path: '/tenant-admin/settings/users', icon: Users },
        { name: 'Role Management', path: '/tenant-admin/settings/roles', icon: Shield },
        { name: 'Branch Management', path: '/tenant-admin/settings/branches', icon: Store },
        { name: 'Branding', path: '/tenant-admin/settings/branding', icon: Heart },
        { name: 'Billing', path: '/tenant-admin/settings/billing', icon: DollarSign },
        { name: 'Analytics', path: '/tenant-admin/settings/analytics', icon: BarChart3 },
        { name: 'Security', path: '/tenant-admin/settings/security', icon: Shield },
        { name: 'Compliance', path: '/tenant-admin/settings/compliance', icon: FileCheck },
        { name: 'Usage & Limits', path: '/tenant-admin/settings/usage', icon: TrendingUp }
      ]
    },
    {
      id: 'communication',
      title: 'Communication',
      icon: Mail,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50 dark:bg-pink-900/20',
      items: [
        { name: 'Messages', path: '/messages', icon: MessageSquare },
        { name: 'Notifications', path: '/notifications', icon: Bell },
        { name: 'Email Campaigns', path: '/email', icon: Mail },
        { name: 'Calendar', path: '/calendar', icon: Calendar }
      ]
    },
    {
      id: 'tools',
      title: 'Tools & Utilities',
      icon: Zap,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
      items: [
        { name: 'Data Import/Export', path: '/tools/import', icon: Database },
        { name: 'API Management', path: '/tools/api', icon: Zap },
        { name: 'Integrations', path: '/tools/integrations', icon: Globe },
        { name: 'Automation', path: '/tools/automation', icon: Activity }
      ]
    }
  ]

  const quickActions = [
    { name: 'Add User', path: '/admin/users/new', icon: UserCheck, color: 'text-blue-400' },
    { name: 'Create Invoice', path: '/finance/invoices/new', icon: FileText, color: 'text-green-400' },
    { name: 'New Project', path: '/projects/new', icon: Target, color: 'text-purple-400' },
    { name: 'Schedule Meeting', path: '/calendar/new', icon: Calendar, color: 'text-orange-400' }
  ]

  const handleLogout = () => {
    localStorage.removeItem('user')
    clearTokens()
    localStorage.removeItem('tenantCompanyName')
    localStorage.removeItem('tenantCompanyLogo')
    sessionStorage.clear()
    router.push('/auth/login')
  }

  // Filter modules and items by effective `route:*` permissions
  const filteredModules = filterMenuItems(
    modules as unknown as Parameters<typeof filterMenuItems>[0],
    user ?? null
  ) as typeof modules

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
      <div className={`
        fixed top-0 left-0 h-screen w-80 bg-white/10 backdrop-blur-sm border-r border-white/20 z-50 transform transition-transform duration-300 ease-in-out flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:inset-0 lg:h-full
      `}>
        <div className="flex flex-col h-full min-h-0">
          {/* Header */}
          <div className="p-6 border-b border-white/20 flex-shrink-0">
            <div className="flex items-center space-x-3">
              {/* Tenant Company Logo - uses client-only state to avoid hydration mismatch */}
              {tenantData.logo ? (
                <img
                  src={tenantData.logo}
                  alt={tenantData.name || 'Company Logo'}
                  className="h-12 w-12 object-contain rounded-xl bg-white/10 p-1"
                  onError={(e) => {
                    e.currentTarget.src = '/Etelios.png'
                  }}
                />
              ) : (
                <img
                  src="/Etelios.png"
                  alt="Etelios Logo"
                  className="h-12 w-12 object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                    const fallback = e.currentTarget.nextElementSibling as HTMLElement
                    if (fallback) fallback.style.display = 'flex'
                  }}
                />
              )}
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center hidden">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              {(tenantData.name || (user as any)?.companyName) && (
                <div className="flex-1 min-w-0">
                  <h2 className="text-lg font-bold text-white truncate">{tenantData.name || (user as any)?.companyName}</h2>
                </div>
              )}
            </div>
          </div>

          {/* User Info */}
          <div className="p-4 border-b border-white/20 flex-shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {user?.name || 'Admin User'}
                </p>
                <p className="text-xs text-gray-200 truncate">
                  {user?.email || 'admin@etelios.com'}
                </p>
                <Badge className="mt-1 bg-gradient-to-r from-green-500 to-green-600 text-white text-xs">
                  {user
                    ? getNavTier({
                        role: user.role,
                        permissions: coalesceEffectivePermissionStrings(user),
                      }).toUpperCase()
                    : 'USER'}
                </Badge>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden min-h-0">
            <div className="p-4 space-y-2">
              {/* Quick Actions */}
              <div className="mb-6">
                <h3 className="text-xs font-semibold text-gray-200 uppercase tracking-wider mb-3">
                  Quick Actions
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {quickActions
                    .filter(action => canAccessRouteForUser(user ?? null, action.path))
                    .map((action, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={(e) => handleNavigation(action.path, e)}
                      className="h-16 flex flex-col items-center justify-center space-y-1 hover:bg-white/10"
                    >
                      <action.icon className={`h-4 w-4 ${action.color}`} />
                      <span className="text-xs font-medium text-gray-200">{action.name}</span>
                    </Button>
                  ))}
                </div>
              </div>

              {/* Main Navigation */}
              {filteredModules.map((module) => (
                <div key={module.id} className="mb-4">
                  <Button
                    variant="ghost"
                    onClick={() => toggleSection(module.id)}
                    className="w-full justify-between p-3 h-auto hover:bg-white/10"
                  >
                    <div className="flex items-center space-x-3">
                      <module.icon className={`h-5 w-5 ${module.color}`} />
                      <span className="font-medium text-white">{module.title}</span>
                    </div>
                    {expandedSections.includes(module.id) ? (
                      <ChevronDown className="h-4 w-4 text-gray-300" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-gray-300" />
                    )}
                  </Button>

                  {expandedSections.includes(module.id) && (
                    <div className="ml-6 mt-2 space-y-1">
                      {module.items
                        .filter(item => canAccessRouteForUser(user ?? null, item.path))
                        .map((item, index) => (
                        <Button
                          key={index}
                          variant={isActive(item.path) ? 'default' : 'ghost'}
                          size="sm"
                          onClick={(e) => handleNavigation(item.path, e)}
                          className={`w-full justify-start h-10 ${
                            isActive(item.path) 
                              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md' 
                              : 'hover:bg-white/10'
                          }`}
                        >
                          <item.icon className="h-4 w-4 mr-3" />
                          <span className="flex-1 text-left">{item.name}</span>
                          {item.badge && (
                            <Badge variant="secondary" className="ml-2 text-xs">
                              {item.badge}
                            </Badge>
                          )}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-white/20 flex-shrink-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="w-full justify-start text-red-400 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <LogOut className="h-4 w-4 mr-3" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}

'use client'

import { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { LayoutDashboard, Users, Package, ShoppingCart, DollarSign, BarChart3, Settings, Building2, Building, Heart, Target, Activity, FileText, Shield, Crown, Globe, Mail, X, ChevronRight, ChevronDown, User, X as XIcon, Settings as SettingsIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, Activity as ActivityIcon, Mail as MailIcon, Shield as ShieldIcon, Crown as CrownIcon, Target as TargetIcon, Heart as HeartIcon, Globe as GlobeIcon, FileText as FileTextIcon, ChevronRight as ChevronRightIcon, ChevronDown as ChevronDownIcon, LayoutDashboard as LayoutDashboardIcon, Clock, Calculator, UserPlus, Home, Calendar, Receipt, CreditCard, Wallet, Banknote, Store, Warehouse, Truck, Box, ShoppingBag, UserCheck, BookOpen, Award, TrendingUp, TrendingDown, BarChart, LineChart, Layers, Archive, Search, Filter, Percent, MapPin, AlertCircle, ArrowRightLeft, Stethoscope, Eye, ActivitySquare, UserCircle, UsersRound, ClipboardList, UtensilsCrossed, ShoppingBasket, Grid3x3, ClipboardCheck, Bell, Monitor, ScanLine, Database, Server, Briefcase } from 'lucide-react'
import { cn } from '../../utils/cn'
import { useAuth } from '../../hooks/useAuth'
import { canAccessRoute, filterMenuItems } from '../../utils/routeAccess'
import { buildMicroserviceUrl, getHRMSUrl, getCRMUrl, getInventoryUrl, getFinancialUrl, getSalesUrl, getAdminUrl } from '../../lib/microservice-urls'

interface SimpleSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export default function SimpleSidebar({ isOpen, onClose }: SimpleSidebarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { user } = useAuth()
  
  // Microservice base URLs - use helper functions to handle relative paths correctly
  // These functions convert relative paths like /hrms to full URLs like http://localhost:3002
  const HRMS_URL = getHRMSUrl()
  const CRM_URL = getCRMUrl()
  const INVENTORY_URL = getInventoryUrl()
  const FINANCE_URL = getFinancialUrl()
  const SALES_URL = getSalesUrl()
  const ADMIN_URL = getAdminUrl()
  
  // Auto-detect which section should be expanded based on current pathname
  const getActiveSectionId = (): string | null => {
    if (pathname?.startsWith('/hr') || pathname?.startsWith('/attendance') || pathname?.startsWith('/leaves') || pathname?.startsWith('/payroll')) {
      return 'hr'
    }
    if (pathname?.startsWith('/financial') || pathname?.startsWith('/finance')) {
      return 'finance'
    }
    if (pathname?.startsWith('/inventory') || pathname?.startsWith('/purchase')) {
      return 'inventory'
    }
    if (pathname?.startsWith('/sales') || pathname?.startsWith('/pos') || pathname?.startsWith('/orders')) {
      return 'sales'
    }
    if (pathname?.startsWith('/crm') || pathname?.startsWith('/optical') || pathname?.startsWith('/medical')) {
      return 'crm'
    }
    if (pathname?.startsWith('/attendance')) {
      return 'attendance'
    }
    if (pathname?.startsWith('/medical') || pathname?.startsWith('/optical')) {
      return 'medical'
    }
    if (pathname?.startsWith('/tenant-admin') || pathname === '/dashboard' || pathname === '/') {
      return 'dashboard'
    }
    return null
  }

  // Initialize expanded sections with active section
  const [expandedSections, setExpandedSections] = useState<string[]>(() => {
    const activeSection = getActiveSectionId()
    return activeSection ? [activeSection] : ['dashboard']
  })

  // Update expanded sections when pathname changes
  useEffect(() => {
    const activeSection = getActiveSectionId()
    if (activeSection) {
      setExpandedSections([activeSection])
    }
  }, [pathname])

  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    )
  }

  const isActive = (path: string) => pathname === path || pathname?.startsWith(path + '/')

  // Define shell-only routes (exceptions that should NOT go to microservices)
  // These routes are explicitly handled in the shell app
  // NOTE: /settings and /reports are NOT in this list because they exist in HRMS
  // The routing logic checks microservice patterns FIRST, so HRMS routes will route correctly
  const SHELL_ONLY_ROUTES = [
    '/tenant-admin',
    '/company-overview',
    '/analytics',
    '/activity',
    '/dashboard',
    '/dashboard-overview',
    '/modules',
    '/notifications',
    '/monitoring',
    '/qsr',
    '/grocery',
    '/catalog',
    '/procurement',
    '/storefront', // Shell storefront (not sales storefront)
    '/medical',
    '/optical',
    '/prescriptions', // Shell prescriptions (not sales prescriptions)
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
    // FIRST: Check microservice patterns (HRMS, Financial, Inventory, etc.)
    // This must come before shell route check to prioritize microservice routing
    
    // HRMS routes - all HR-related paths go to HRMS
    // This includes: /hr/*, /attendance/*, /leaves/*, /payroll/*, /employees/*, etc.
    // Also includes /settings and /reports (HRMS has these routes)
    if (path.startsWith('/hr') || 
        path.startsWith('/attendance') || 
        path.startsWith('/leaves') ||
        path.startsWith('/payroll') ||
        path.startsWith('/employees') ||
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
      // Special handling: /hr or /hr/dashboard should go to HRMS root
      if (path === '/hr' || path === '/hr/dashboard') {
        return buildMicroserviceUrl(HRMS_URL, '/')
      }
      return buildMicroserviceUrl(HRMS_URL, path)
    }

    // SECOND: Check shell-only routes (exceptions that should NOT go to microservices)
    // Only check this AFTER microservice patterns to avoid conflicts
    if (isShellRoute(path)) {
      return null
    }

    // Financial routes - ALL /financial/* and /finance/* routes go to Financial MFE
    if (path.startsWith('/financial') || path.startsWith('/finance')) {
      // For /financial/* routes, remove /financial prefix and send to Financial MFE
      if (path.startsWith('/financial/')) {
        const remainingPath = path.replace('/financial', '')
        return buildMicroserviceUrl(FINANCE_URL, remainingPath)
      }
      // For /financial or /finance root, go to Financial MFE root
      if (path === '/financial' || path === '/finance') {
        return buildMicroserviceUrl(FINANCE_URL, '/')
      }
      return buildMicroserviceUrl(FINANCE_URL, path)
    }

    // Inventory routes - ALL /inventory/* and /purchase/* routes go to Inventory MFE
    if (path.startsWith('/inventory') || path.startsWith('/purchase')) {
      // For /inventory/* routes, remove /inventory prefix and send to Inventory MFE
      if (path.startsWith('/inventory/')) {
        const remainingPath = path.replace('/inventory', '')
        return buildMicroserviceUrl(INVENTORY_URL, remainingPath)
      }
      // For /purchase/* routes, remove /purchase prefix and send to Inventory MFE
      if (path.startsWith('/purchase/')) {
        const remainingPath = path.replace('/purchase', '')
        return buildMicroserviceUrl(INVENTORY_URL, remainingPath)
      }
      // For /inventory root, go to Inventory MFE root
      if (path === '/inventory') {
        return buildMicroserviceUrl(INVENTORY_URL, '/')
      }
      // For /purchase root, go to Inventory MFE root
      if (path === '/purchase') {
        return buildMicroserviceUrl(INVENTORY_URL, '/')
      }
      return buildMicroserviceUrl(INVENTORY_URL, path)
    }

    // Sales/POS routes - ALL /sales/*, /pos/*, /orders/* routes go to Sales MFE
    // Note: /storefront is shell route (already checked above)
    if (path.startsWith('/sales') || 
        path.startsWith('/pos') || 
        path.startsWith('/orders')) {
      // For /sales/* routes, remove /sales prefix and send to Sales MFE
      if (path.startsWith('/sales/')) {
        const remainingPath = path.replace('/sales', '')
        return buildMicroserviceUrl(SALES_URL, remainingPath)
      }
      // For /pos/* routes, remove /pos prefix and send to Sales MFE
      if (path.startsWith('/pos/')) {
        const remainingPath = path.replace('/pos', '')
        return buildMicroserviceUrl(SALES_URL, remainingPath)
      }
      // For /orders/* routes, remove /orders prefix and send to Sales MFE
      if (path.startsWith('/orders/')) {
        const remainingPath = path.replace('/orders', '')
        return buildMicroserviceUrl(SALES_URL, remainingPath)
      }
      // For root routes, go to Sales MFE root
      if (path === '/sales' || path === '/pos' || path === '/orders') {
        return buildMicroserviceUrl(SALES_URL, '/')
      }
      return buildMicroserviceUrl(SALES_URL, path)
    }

    // CRM routes - ALL /crm/* routes go to CRM MFE
    if (path.startsWith('/crm')) {
      // For /crm/* routes, remove /crm prefix and send to CRM MFE
      if (path.startsWith('/crm/')) {
        const remainingPath = path.replace('/crm', '')
        return buildMicroserviceUrl(CRM_URL, remainingPath)
      }
      // For /crm root, go to CRM MFE root
      if (path === '/crm') {
        return buildMicroserviceUrl(CRM_URL, '/')
      }
      return buildMicroserviceUrl(CRM_URL, path)
    }

    // Admin routes - Only specific admin routes go to Admin MFE
    // Shell admin routes are already filtered above
    if (path.startsWith('/admin')) {
      return buildMicroserviceUrl(ADMIN_URL, path)
    }

    // Default: stay in shell (return null to use router.push)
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
        { name: 'Overview', path: '/company-overview', icon: Home },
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
        { name: 'HR Dashboard', path: '/hr', icon: LayoutDashboard },
        { name: 'Employees', path: '/employees', icon: Users },
        { name: 'Employee Onboarding', path: '/employees/onboarding', icon: UserCheck },
        { name: 'Departments', path: '/hr/departments', icon: Building2 },
        { name: 'Org Chart', path: '/hr/org-chart', icon: Building },
        { name: 'Attendance', path: '/attendance', icon: Clock },
        { name: 'Attendance List', path: '/attendance/list', icon: Clock },
        { name: 'Attendance Reports', path: '/attendance/reports', icon: FileText },
        { name: 'Time Tracking', path: '/hr/time-tracking', icon: Clock },
        { name: 'Leaves', path: '/leaves', icon: Calendar },
        { name: 'Leave Dashboard', path: '/leaves/dashboard', icon: LayoutDashboard },
        { name: 'Leave Calendar', path: '/leaves/calendar', icon: Calendar },
        { name: 'Leave Applications', path: '/leaves/applications', icon: FileText },
        { name: 'Payroll', path: '/payroll', icon: DollarSign },
        { name: 'Payroll Salaries', path: '/payroll/salaries', icon: DollarSign },
        { name: 'Payroll Payslips', path: '/payroll/payslips', icon: Receipt },
        { name: 'Payroll Process', path: '/payroll/process', icon: Calculator },
        { name: 'Payroll Reports', path: '/payroll/reports', icon: FileText },
        { name: 'Performance', path: '/performance', icon: TrendingUp },
        { name: 'Performance Admin', path: '/performance/admin', icon: Crown },
        { name: 'Performance HR', path: '/performance/hr', icon: UserCheck },
        { name: 'Performance Reviews', path: '/performance/reviews', icon: FileText },
        { name: 'Performance Goals', path: '/performance/goals', icon: Target },
        { name: 'Recruitment', path: '/recruitment', icon: UserPlus },
        { name: 'Recruitment Jobs', path: '/recruitment/jobs', icon: Briefcase },
        { name: 'Recruitment Applications', path: '/recruitment/applications', icon: FileText },
        { name: 'Recruitment Interviews', path: '/recruitment/interviews', icon: Calendar },
        { name: 'Training', path: '/training', icon: BookOpen },
        { name: 'Training Programs', path: '/training/programs', icon: BookOpen },
        { name: 'Training Progress', path: '/training/progress', icon: TrendingUp },
        { name: 'Training Reports', path: '/training/reports', icon: FileText },
        { name: 'Benefits', path: '/benefits', icon: Award },
        { name: 'Benefits List', path: '/benefits/list', icon: Award },
        { name: 'Compliance', path: '/compliance', icon: Shield },
        { name: 'Compliance Policies', path: '/compliance/policies', icon: FileText },
        { name: 'Compliance Reports', path: '/compliance/reports', icon: FileText },
        { name: 'Stores', path: '/stores', icon: Store },
        { name: 'Transfers', path: '/transfers', icon: ArrowRightLeft },
        { name: 'Roster', path: '/roster', icon: Calendar },
        { name: 'FNF (Full & Final)', path: '/fnf', icon: FileText },
        { name: 'Incentive', path: '/incentive', icon: Award },
        { name: 'Statutory', path: '/statutory', icon: Shield },
        { name: 'Letters', path: '/letters', icon: FileText },
        { name: 'Audit', path: '/audit', icon: Shield },
        { name: 'Reports', path: '/reports', icon: BarChart3 },
        { name: 'Settings', path: '/settings', icon: Settings }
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
        { name: 'Storefront', path: '/storefront', icon: Store },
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
        { name: 'CRM Dashboard', path: '/crm', icon: LayoutDashboard }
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
      path: '/qsr',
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
      path: '/grocery',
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
      path: '/catalog',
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
      path: '/procurement',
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
      path: '/notifications',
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
      path: '/monitoring',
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
      path: '/storefront',
      color: 'text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      items: [
        { name: 'Storefront', path: '/storefront', icon: Store },
        { name: 'Products', path: '/storefront/products', icon: Package },
        { name: 'Cart', path: '/storefront/cart', icon: ShoppingCart }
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
        { name: 'Backup & Recovery', path: '/admin/backup', icon: FileText },
        { name: 'General Settings', path: '/settings', icon: Settings }
      ]
    }
  ]

  // Helper function to determine which microservice a route belongs to (for referrer tracking)
  const getMicroserviceType = (path: string): string | null => {
    if (path.startsWith('/hr') || 
        path.startsWith('/attendance') || 
        path.startsWith('/leaves') || 
        path.startsWith('/payroll') ||
        path.startsWith('/employees') ||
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
    
    // Check if this is a microservice route FIRST (before checking shell routes)
    const microserviceType = getMicroserviceType(path)
    const microserviceUrl = getMicroserviceUrl(path)
    
    // Debug logging
    console.log('🔍 Navigation Debug:', {
      path,
      microserviceUrl,
      microserviceType,
      HRMS_URL,
      CRM_URL,
      INVENTORY_URL,
      FINANCE_URL,
      SALES_URL,
      currentOrigin: typeof window !== 'undefined' ? window.location.origin : 'server'
    })
    
    if (microserviceUrl) {
      // Microservice route - redirect to full URL (separate app services)
      // Store referrer for back button navigation (if we know the type)
      // IMPORTANT: Always store the SHELL dashboard URL, not the current page URL
      // This ensures back navigation always goes to a valid shell dashboard
      if (microserviceType) {
        const referrerKey = `${microserviceType}_referrer`
        
        // Get user role to determine correct dashboard URL (uses Zustand store)
        const { useAuthStore } = require('@etelios/shared/stores')
        const store = useAuthStore.getState()
        const userRole = store.user?.role || 'employee'
        
        // Determine correct dashboard URL based on role
        const role = userRole.toLowerCase()
        let dashboardUrl: string
        
        if (role === 'super-admin' || role === 'superadmin') {
          const adminMfeUrl = process.env.NEXT_PUBLIC_ADMIN_MFE_URL
          if (adminMfeUrl && !adminMfeUrl.includes('$(') && !adminMfeUrl.includes('${')) {
            dashboardUrl = `${adminMfeUrl}/super-admin`
          } else {
            dashboardUrl = `${window.location.origin}/tenant-admin`
          }
        } else if (role === 'admin' || role === 'tenant-admin') {
          dashboardUrl = `${window.location.origin}/tenant-admin`
        } else {
          // All employees go to unified dashboard
          dashboardUrl = `${window.location.origin}/dashboard`
        }
        
        // Store the shell dashboard URL (not current page URL)
        sessionStorage.setItem(referrerKey, dashboardUrl)
        
        console.log('✅ Storing shell dashboard URL as referrer:', {
          referrerKey,
          dashboardUrl,
          role,
          microserviceType
        })
      }
      
      console.log('✅ Redirecting to microservice:', {
        path,
        microserviceType,
        microserviceUrl,
        referrerKey: microserviceType ? `${microserviceType}_referrer` : 'none'
      })
      
      // CRITICAL: Add token to HRMS URLs dynamically
      let finalUrl = microserviceUrl
      try {
        const urlObj = new URL(microserviceUrl)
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
              // Token exists - add to URL params if not already present
              if (!urlObj.searchParams.has('token')) {
                urlObj.searchParams.set('token', token)
                
                // Also add user data if available
                const userData = localStorage.getItem('user_data') || localStorage.getItem('userData')
                if (userData && !urlObj.searchParams.has('user')) {
                  try {
                    const user = JSON.parse(userData)
                    const userDataEncoded = btoa(JSON.stringify(user))
                    urlObj.searchParams.set('user', userDataEncoded)
                  } catch (e) {
                    console.warn('[SimpleSidebar] Failed to encode user data:', e)
                  }
                }
                
                // Also add refresh token if available
                const refreshToken = localStorage.getItem('refresh_token')
                if (refreshToken && !refreshToken.includes('mock') && !refreshToken.startsWith('mock-') && !urlObj.searchParams.has('refreshToken')) {
                  urlObj.searchParams.set('refreshToken', refreshToken)
                }
                
                finalUrl = urlObj.toString()
                console.log('✅ [SimpleSidebar] Token added to HRMS URL dynamically')
              }
            } else {
              console.warn('⚠️ [SimpleSidebar] No valid token found in localStorage')
            }
          }
        }
      } catch (e) {
        console.warn('[SimpleSidebar] Failed to add token to URL:', e)
      }
      
      // Always use window.location.href for microservice routes (full page navigation)
      // This ensures we navigate to the correct microservice domain/port
      window.location.href = finalUrl
      onClose()
      return
    }
    
    // Shell route - use router.push (stays in shell)
    console.log('📍 Shell route - staying in shell:', path)
    router.push(path)
    onClose()
  }

  // Filter menu items based on user role - only show items user has access to
  const filteredMenuItems = filterMenuItems(menuItems, user?.role || null)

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
          <div className="flex items-center space-x-3 flex-1 min-w-0">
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
          {filteredMenuItems.map((item) => {
            const IconComponent = item.icon
            const isItemActive = isActive(item.path)
            const hasChildren = item.items && item.items.length > 0
            const isExpanded = expandedSections.includes(item.id)
            
            // Check if any child item is active
            const hasActiveChild = hasChildren && item.items?.some(subItem => isActive(subItem.path))
            const isSectionActive = isItemActive || hasActiveChild
            
            return (
              <div key={item.id} className="space-y-1">
                <button
                  onClick={(e) => {
                    if (hasChildren) {
                      toggleSection(item.id)
                    } else {
                      handleNavigation(item.path, e)
                    }
                  }}
                  className={cn(
                    "w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-left transition-all duration-200 group",
                    isSectionActive
                      ? `${item.bgColor} ${item.color} shadow-sm border-l-4 border-blue-500 dark:border-blue-400 font-semibold`
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  )}
                >
                  <div className={cn(
                    "p-2 rounded-lg transition-colors",
                    isSectionActive 
                      ? item.bgColor 
                      : "group-hover:bg-gray-100 dark:group-hover:bg-gray-700"
                  )}>
                    <IconComponent className={cn(
                      "h-5 w-5",
                      isSectionActive ? item.color : "text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-200"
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
                    {item.items
                      .filter((subItem: any) => {
                        // Filter sub-items based on user role access
                        if (!subItem.path) return false
                        return canAccessRoute(user?.role || null, subItem.path)
                      })
                      .map((subItem: any, subIndex: number) => {
                      const SubIcon = subItem.icon || FileText // Fallback to FileText if icon is undefined
                      const isSubActive = isActive(subItem.path)
                      
                      return (
                        <button
                          key={subIndex}
                          onClick={(e) => handleNavigation(subItem.path, e)}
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

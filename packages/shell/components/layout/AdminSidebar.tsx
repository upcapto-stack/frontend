'use client'

import { useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAuth } from '../../hooks/useAuth'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { LayoutDashboard, Users, Package, ShoppingCart, DollarSign, Calendar, FileText, Building2, Settings, BarChart3, TrendingUp, Shield, UserCheck, Clock, Mail, Phone, Globe, Heart, Briefcase, Database, Zap, Target, PieChart, Activity, ChevronDown, ChevronRight, Home, LogOut, Bell, MessageSquare, User, Crown, Server, Info, Check, Settings as SettingsIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, PieChart as PieChartIcon, Activity as ActivityIcon, Clock as ClockIcon, Calendar as CalendarIcon, Bell as BellIcon, Mail as MailIcon, Phone as PhoneIcon, Shield as ShieldIcon, Database as DatabaseIcon, Server as ServerIcon, Crown as CrownIcon, Target as TargetIcon, Zap as ZapIcon, Heart as HeartIcon, Globe as GlobeIcon, FileText as FileTextIcon, ChevronRight as ChevronRightIcon, ChevronDown as ChevronDownIcon, Home as HomeIcon, LayoutDashboard as LayoutDashboardIcon, MessageSquare as MessageSquareIcon, Info as InfoIcon, Check as CheckIcon, Receipt, CreditCard, Wallet, Banknote, Store, Warehouse, Truck, Box, ShoppingBag, UserPlus, UsersRound, Building, Storefront, TrendingDown, ArrowUp, ArrowDown, Award, BookOpen, ClipboardList, FolderOpen, BarChart, LineChart, Calculator, Layers, Grid, Archive, Search, Filter, Percent, MapPin, AlertCircle, ArrowRightLeft, Stethoscope, Eye, ActivitySquare, ClipboardCheck, UserCircle, Star, Gift, CalendarDays } from 'lucide-react'

interface AdminSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export default function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { user } = useAuth()
  const [expandedSections, setExpandedSections] = useState<string[]>(['dashboard', 'modules', 'hr', 'finance', 'inventory', 'sales', 'crm', 'attendance', 'medical'])

  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    )
  }

  const isActive = (path: string) => pathname === path

  const modules = [
    {
      id: 'dashboard',
      title: 'Dashboard',
      icon: LayoutDashboard,
      color: 'text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      items: [
        { name: 'Overview', path: '/dashboard', icon: Home },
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
        { name: 'Storefront', path: '/storefront', icon: Storefront },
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
        { name: 'CRM Dashboard', path: '/crm', icon: LayoutDashboard },
        { name: 'Customers', path: '/crm/customers', icon: Users },
        { name: 'Leads', path: '/crm/leads', icon: UserPlus },
        { name: 'Opportunities', path: '/crm/opportunities', icon: Target },
        { name: 'Families', path: '/crm/families', icon: UsersRound },
        { name: 'Loyalty Program', path: '/crm/loyalty', icon: Award },
        { name: 'Loyalty Tiers', path: '/crm/loyalty/tiers', icon: Award },
        { name: 'Loyalty Rewards', path: '/crm/loyalty/rewards', icon: Gift },
        { name: 'Loyalty Transactions', path: '/crm/loyalty/transactions', icon: Receipt },
        { name: 'Appointments', path: '/crm/appointments', icon: Calendar },
        { name: 'Appointment Calendar', path: '/crm/appointments/calendar', icon: CalendarDays },
        { name: 'Campaigns', path: '/crm/campaigns', icon: Target },
        { name: 'Communications', path: '/crm/communications', icon: Mail },
        { name: 'Interactions', path: '/crm/interactions', icon: MessageSquare },
        { name: 'Tasks', path: '/crm/tasks', icon: ClipboardList },
        { name: 'Segments', path: '/crm/segments', icon: Filter },
        { name: 'Feedback', path: '/crm/feedback', icon: Star },
        { name: 'Surveys', path: '/crm/surveys', icon: ClipboardCheck },
        { name: 'Events', path: '/crm/events', icon: Calendar },
        { name: 'Referrals', path: '/crm/referrals', icon: Gift },
        { name: 'Wallet', path: '/crm/wallet', icon: Wallet },
        { name: 'Analytics', path: '/crm/analytics', icon: BarChart3 }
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
        { name: 'All Tenants', path: '/tenant-admin', icon: Building2 },
        { name: 'Tenant Details', path: '/tenant-admin/details', icon: Globe },
        { name: 'Branding', path: '/tenant-admin/branding', icon: Heart },
        { name: 'Billing', path: '/tenant-admin/billing', icon: DollarSign }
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
    router.push('/login')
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
      <div className={`
        fixed top-0 left-0 h-screen w-80 bg-white/10 backdrop-blur-sm border-r border-white/20 z-50 transform transition-transform duration-300 ease-in-out flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:inset-0 lg:h-full
      `}>
        <div className="flex flex-col h-full min-h-0">
          {/* Header */}
          <div className="p-6 border-b border-white/20 flex-shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Etelios ERP</h2>
                <p className="text-sm text-gray-200">Multi-Tenant System</p>
              </div>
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
                  {user?.role?.replace('_', ' ').toUpperCase() || 'ADMIN'}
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
                  {quickActions.map((action, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => router.push(action.path)}
                      className="h-16 flex flex-col items-center justify-center space-y-1 hover:bg-white/10"
                    >
                      <action.icon className={`h-4 w-4 ${action.color}`} />
                      <span className="text-xs font-medium text-gray-200">{action.name}</span>
                    </Button>
                  ))}
                </div>
              </div>

              {/* Main Navigation */}
              {modules.map((module) => (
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
                      {module.items.map((item, index) => (
                        <Button
                          key={index}
                          variant={isActive(item.path) ? 'default' : 'ghost'}
                          size="sm"
                          onClick={() => {
                            router.push(item.path)
                            onClose()
                          }}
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

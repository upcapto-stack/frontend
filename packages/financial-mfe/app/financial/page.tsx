'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Wallet,
  Building2,
  Users,
  CreditCard,
  BarChart3,
  Settings,
  FileText,
  FileBarChart,
  Clock,
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Download,
  RefreshCw,
  Receipt,
  PieChart,
  Banknote,
  Menu,
  X,
  Sun,
  Moon,
  Bell,
  Search,
  Home,
  Calculator,
  Shield,
  Target,
  Calendar,
  User,
  LogOut,
  ChevronDown,
  ChevronRight,
  ArrowLeft,
  BookOpen,
  Plus,
  Edit,
  Trash2,
  Filter,
  Upload,
  Landmark,
  Coins,
  PiggyBank,
  ShoppingCart,
  Wrench,
  Truck,
  IndianRupee,
  Laptop,
  Briefcase,
  Car,
  FileSpreadsheet,
  Mail,
  Tag,
  Hash,
  Percent,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Copy,
  Move,
  RotateCcw,
  CheckSquare,
  Square,
  PlusCircle,
  MinusCircle,
  Building,
  Database,
  Layers,
  AlertTriangle,
  BarChart,
  Smartphone,
  Save,
  Activity,
  LineChart,
  Zap,
  TrendingUp as TrendingUpIcon,
  Target as TargetIcon,
  Package,
  Award,
  Globe,
  BriefcaseIcon,
  MapPin,
  Phone,
  Mail as MailIcon
} from 'lucide-react'
import ProtectedComponent from '@/components/auth/ProtectedComponent'
import { useGlobalTheme } from '@/components/GlobalThemeProvider'

interface FinancialMetric {
  title: string
  value: string
  change: string
  trend: 'up' | 'down'
  icon: any
  color: string
  bgColor: string
}

interface QuickAction {
  title: string
  href: string
  icon: any
  color: string
  description: string
}

interface NavSection {
  title: string
  icon: any
  items: NavItem[]
}

interface NavItem {
  name: string
  href: string
  icon: any
  badge?: string
  /** When true, `href` is ignored and the link opens Shell `/reports` in a new tab. */
  openInShell?: boolean
  children?: NavItem[]
}

// Helper function to get shell URL with proper fallback
const getShellUrl = (): string => {
  if (typeof window === 'undefined') {
    // Production: require environment variable
    if (process.env.NODE_ENV === 'production') {
      if (!process.env.NEXT_PUBLIC_SHELL_URL) {
        console.error('❌ NEXT_PUBLIC_SHELL_URL is not set. This is required for production.')
      }
      return process.env.NEXT_PUBLIC_SHELL_URL || ''
    }
    // Development fallback
    return process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'
  }

  // Check if env variable is set and valid (not a literal string like $(NEXT_PUBLIC_SHELL_URL))
  const envShellUrl = process.env.NEXT_PUBLIC_SHELL_URL
  if (envShellUrl && !envShellUrl.includes('$(') && !envShellUrl.includes('${')) {
    return envShellUrl
  }

  // Try to get shell URL from document.referrer if available
  if (document.referrer) {
    try {
      const referrerUrl = new URL(document.referrer)
      if (referrerUrl.hostname.includes('shell') || referrerUrl.pathname.includes('tenant-admin')) {
        return referrerUrl.origin
      }
    } catch {
      // Invalid referrer, continue
    }
  }

  const envShell = process.env.NEXT_PUBLIC_SHELL_URL
  if (envShell && (envShell.startsWith('http://') || envShell.startsWith('https://'))) {
    return envShell.replace(/\/$/, '')
  }
  const currentHost = window.location.hostname
  if (currentHost.includes('localhost') || currentHost.includes('127.0.0.1')) {
    return window.location.origin.replace(/:\d+$/, ':3000')
  }

  return window.location.origin
}

export default function FinancialDashboard() {
  const router = useRouter()
  const { isDarkMode, toggleTheme } = useGlobalTheme()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['dashboard', 'core-financial', 'accounting']))

  // Mock financial data
  const financialMetrics: FinancialMetric[] = [
    {
      title: 'Total Revenue',
      value: '₹15,200,000',
      change: '+12.5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Total Expenses',
      value: '₹12,500,000',
      change: '+8.2%',
      trend: 'up',
      icon: TrendingDown,
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      title: 'Net Profit',
      value: '₹2,700,000',
      change: '+18.3%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Cash Flow',
      value: '₹1,800,000',
      change: '+5.7%',
      trend: 'up',
      icon: CreditCard,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Accounts Receivable',
      value: '₹3,500,000',
      change: '-2.1%',
      trend: 'down',
      icon: Receipt,
      color: 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      title: 'Accounts Payable',
      value: '₹2,200,000',
      change: '+5.3%',
      trend: 'up',
      icon: Banknote,
      color: 'text-amber-600 dark:text-amber-400',
      bgColor: 'bg-amber-50 dark:bg-amber-900/20'
    },
    {
      title: 'Bank Balance',
      value: '₹5,800,000',
      change: '+3.8%',
      trend: 'up',
      icon: Wallet,
      color: 'text-emerald-600 dark:text-emerald-400',
      bgColor: 'bg-emerald-50 dark:bg-emerald-900/20'
    },
    {
      title: 'Investments',
      value: '₹1,200,000',
      change: '+15.2%',
      trend: 'up',
      icon: PieChart,
      color: 'text-cyan-600 dark:text-cyan-400',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20'
    }
  ]

  const quickActions: QuickAction[] = [
    {
      title: 'Create Journal Entry',
      href: '/financial/journal-entries/create',
      icon: PlusCircle,
      color: 'text-blue-600 dark:text-blue-400',
      description: 'Manual journal entry'
    },
    {
      title: 'Add Expense',
      href: '/expenses/submit',
      icon: Receipt,
      color: 'text-red-600 dark:text-red-400',
      description: 'Submit expense claim'
    },
    {
      title: 'Create Invoice',
      href: '/billing/invoices/create',
      icon: FileText,
      color: 'text-green-600 dark:text-green-400',
      description: 'Generate invoice'
    },
    {
      title: 'Record Payment',
      href: '/financial/payments',
      icon: CreditCard,
      color: 'text-purple-600 dark:text-purple-400',
      description: 'Record payment'
    },
    {
      title: 'P&L Statement',
      href: '/financial/profit-loss',
      icon: TrendingUp,
      color: 'text-orange-600 dark:text-orange-400',
      description: 'View P&L report'
    },
    {
      title: 'Balance Sheet',
      href: '/financial/balance-sheet',
      icon: BarChart3,
      color: 'text-indigo-600 dark:text-indigo-400',
      description: 'View balance sheet'
    },
    {
      title: 'Trial Balance',
      href: '/financial/trial-balance',
      icon: Calculator,
      color: 'text-pink-600 dark:text-pink-400',
      description: 'View trial balance'
    },
    {
      title: 'Budget Planning',
      href: '/financial/budget-creation',
      icon: Target,
      color: 'text-teal-600 dark:text-teal-400',
      description: 'Create budget'
    }
  ]

  // Chart data for revenue vs expenses
  const monthlyData = [
    { month: 'Jan', revenue: 1250000, expenses: 980000 },
    { month: 'Feb', revenue: 1380000, expenses: 1050000 },
    { month: 'Mar', revenue: 1520000, expenses: 1150000 },
    { month: 'Apr', revenue: 1480000, expenses: 1120000 },
    { month: 'May', revenue: 1650000, expenses: 1250000 },
    { month: 'Jun', revenue: 1720000, expenses: 1300000 }
  ]

  // Expense category breakdown
  const expenseBreakdown = [
    { category: 'Salaries', amount: 6500000, percentage: 52, color: 'bg-blue-500' },
    { category: 'Office Rent', amount: 1500000, percentage: 12, color: 'bg-green-500' },
    { category: 'Marketing', amount: 1200000, percentage: 9.6, color: 'bg-yellow-500' },
    { category: 'Operations', amount: 1800000, percentage: 14.4, color: 'bg-purple-500' },
    { category: 'Tax & Compliance', amount: 800000, percentage: 6.4, color: 'bg-red-500' },
    { category: 'Others', amount: 700000, percentage: 5.6, color: 'bg-gray-500' }
  ]

  // Navigation structure with all routes
  const navigationSections: NavSection[] = [
    {
      title: 'Dashboard',
      icon: Home,
      items: [
        { name: 'Financial Dashboard', href: '/financial', icon: BarChart3 }
      ]
    },
    {
      title: 'Core Financial',
      icon: DollarSign,
      items: [
        { name: 'Chart of Accounts', href: '/financial/chart-of-accounts', icon: BookOpen },
        { name: 'General Ledger', href: '/financial/ledger', icon: FileText },
        { name: 'Journal Entries', href: '/financial/journal-entries', icon: Edit, children: [
          { name: 'Create Entry', href: '/financial/journal-entries/create', icon: Plus },
          { name: 'Recurring', href: '/financial/journal-entries/recurring', icon: RefreshCw },
          { name: 'Approvals', href: '/financial/journal-entries/approvals', icon: CheckCircle },
          { name: 'Reports', href: '/financial/journal-entries/reports', icon: FileBarChart }
        ]},
        { name: 'Trial Balance', href: '/financial/trial-balance', icon: Calculator },
        { name: 'Balance Sheet', href: '/financial/balance-sheet', icon: BarChart3 },
        { name: 'Profit & Loss', href: '/financial/profit-loss', icon: TrendingUp },
        { name: 'Cash Flow', href: '/financial/cash-flow', icon: ArrowUpDown }
      ]
    },
    {
      title: 'Accounting',
      icon: Calculator,
      items: [
        { name: 'Accounts Receivable', href: '/financial/accounts-receivable', icon: Receipt },
        { name: 'Accounts Payable', href: '/financial/accounts-payable', icon: Banknote },
        { name: 'Aged Receivables', href: '/financial/aged-receivables', icon: Clock },
        { name: 'Aged Payables', href: '/financial/aged-payables', icon: AlertTriangle },
        { name: 'Banking', href: '/financial/banking', icon: Landmark },
        { name: 'Bank Reconciliation', href: '/financial/bank-reconciliation', icon: RefreshCw },
        { name: 'Petty Cash', href: '/financial/petty-cash', icon: Coins }
      ]
    },
    {
      title: 'Budget Management',
      icon: Target,
      items: [
        { name: 'Budget Dashboard', href: '/financial/budget-dashboard', icon: BarChart3 },
        { name: 'Create Budget', href: '/financial/budget-creation', icon: Plus },
        { name: 'Budget Management', href: '/financial/budget-management', icon: Settings },
        { name: 'Budget vs Actual', href: '/financial/budget-vs-actual', icon: TrendingUp },
        { name: 'Variance Analysis', href: '/financial/variance-analysis', icon: Activity }
      ]
    },
    {
      title: 'Expenses',
      icon: Receipt,
      items: [
        { name: 'Expense Dashboard', href: '/expenses', icon: Home },
        { name: 'Submit Expense', href: '/expenses/submit', icon: Plus },
        { name: 'Approvals', href: '/expenses/approvals', icon: CheckCircle },
        { name: 'Payments', href: '/expenses/payments', icon: CreditCard },
        { name: 'Vendors', href: '/expenses/vendors', icon: Building2 },
        { name: 'Tax', href: '/expenses/tax', icon: Percent },
        { name: 'Analytics', href: '/expenses/analytics', icon: BarChart3 },
        { name: 'Reports', href: '/expenses/reports', icon: FileBarChart }
      ]
    },
    {
      title: 'Billing & Invoicing',
      icon: FileText,
      items: [
        { name: 'Invoices', href: '/billing/invoices', icon: FileText },
        { name: 'Payments', href: '/billing/payments', icon: CreditCard },
        { name: 'Receipts', href: '/billing/receipts', icon: Receipt },
        { name: 'Reports', href: '/billing/reports', icon: FileBarChart }
      ]
    },
    {
      title: 'Tax Management',
      icon: Percent,
      items: [
        { name: 'Tax Management', href: '/financial/tax-management', icon: Calculator },
        { name: 'GST', href: '/financial/tax-management/gst', icon: Hash },
        { name: 'Income Tax', href: '/financial/tax-management/income-tax', icon: DollarSign },
        { name: 'TDS', href: '/financial/tax-management/tds', icon: Percent },
        { name: 'Tax Settings', href: '/tax-management', icon: Settings },
        { name: 'GST Rates', href: '/tax-management/gst-rates', icon: Tag },
        { name: 'HSN Codes', href: '/tax-management/hsn-codes', icon: Hash }
      ]
    },
    {
      title: 'TDS Management',
      icon: Shield,
      items: [
        { name: 'TDS Dashboard', href: '/financial/tds', icon: Home },
        { name: 'TDS Entry', href: '/financial/tds/entry', icon: Plus },
        { name: 'Section 194C', href: '/financial/tds/entry/194c', icon: FileText },
        { name: 'Vendors', href: '/financial/tds/vendors', icon: Building2 },
        { name: 'Challans', href: '/financial/tds/challans', icon: Receipt },
        { name: 'Returns', href: '/financial/tds/returns', icon: FileText },
        { name: 'Reports', href: '/financial/tds/reports', icon: FileBarChart }
      ]
    },
    {
      title: 'P&L Management',
      icon: TrendingUp,
      items: [
        { name: 'P&L Dashboard', href: '/profit-loss', icon: BarChart3 },
        { name: 'P&L Statements', href: '/profit-loss/pl-statements', icon: FileText },
        { name: 'Revenue Tracking', href: '/profit-loss/revenue-tracking', icon: TrendingUp },
        { name: 'COGS Calculation', href: '/profit-loss/cogs-calculation', icon: Calculator },
        { name: 'Operating Expenses', href: '/profit-loss/operating-expenses', icon: TrendingDown },
        { name: 'Margin Calculations', href: '/profit-loss/margin-calculations', icon: PieChart },
        { name: 'P&L Analytics', href: '/profit-loss/pl-analytics', icon: BarChart3 }
      ]
    },
    {
      title: 'Reports & Analytics',
      icon: FileBarChart,
      items: [
        { name: 'Tenant reports hub (Shell)', href: '#', openInShell: true, icon: Globe },
        { name: 'Operational reports (this app)', href: '/reports', icon: BarChart3 },
        { name: 'Financial Reports', href: '/financial/reports', icon: FileBarChart },
        { name: 'Balance Sheet', href: '/financial/reports/balance-sheet', icon: BarChart3 },
        { name: 'Income Statement', href: '/financial/reports/income-statement', icon: TrendingUp },
        { name: 'Cash Flow Report', href: '/financial/reports/cash-flow', icon: ArrowUpDown },
        { name: 'Trial Balance', href: '/financial/reports/trial-balance', icon: Calculator },
        { name: 'P&L Reports', href: '/financial/reports/profit-loss', icon: FileBarChart },
        { name: 'Management Reports', href: '/management-reports', icon: Briefcase }
      ]
    },
    {
      title: 'Advanced Features',
      icon: Zap,
      items: [
        { name: 'Forecasting', href: '/financial/forecasting', icon: TrendingUp },
        { name: 'Consolidation', href: '/financial/consolidation', icon: Layers },
        { name: 'Treasury', href: '/financial/treasury', icon: Wallet },
        { name: 'Risk Management', href: '/financial/risk', icon: Shield },
        { name: 'Compliance', href: '/financial/compliance', icon: CheckCircle },
        { name: 'Asset Management', href: '/financial/asset-management', icon: Building },
        { name: 'Payroll', href: '/financial/payroll', icon: Users }
      ]
    },
    {
      title: 'Settings',
      icon: Settings,
      items: [
        { name: 'Financial Settings', href: '/financial/settings', icon: Settings },
        { name: 'GST Configuration', href: '/financial/settings/gst-configuration', icon: Tag },
        { name: 'Bulk Operations', href: '/financial/settings/bulk-operations', icon: Upload },
        { name: 'Account Hierarchy', href: '/financial/account-hierarchy', icon: Layers },
        { name: 'Account Validation', href: '/financial/account-validation', icon: CheckCircle },
        { name: 'Cost Center', href: '/financial/cost-center', icon: Target }
      ]
    },
    {
      title: 'Finance Module',
      icon: Database,
      items: [
        { name: 'Ledger', href: '/finance/ledger', icon: BookOpen },
        { name: 'Journal Entry', href: '/finance/journal-entry', icon: Edit },
        { name: 'Account Heads', href: '/finance/account-heads', icon: Layers },
        { name: 'Transaction Types', href: '/finance/transaction-types', icon: Settings },
        { name: 'Tax Tracking', href: '/finance/tax-tracking', icon: Percent },
        { name: 'Customer/Vendor', href: '/finance/customer-vendor', icon: Users },
        { name: 'Product Integration', href: '/finance/product-integration', icon: Package }
      ]
    }
  ]


  const toggleSection = (sectionTitle: string) => {
    const newExpanded = new Set(expandedSections)
    if (newExpanded.has(sectionTitle)) {
      newExpanded.delete(sectionTitle)
    } else {
      newExpanded.add(sectionTitle)
    }
    setExpandedSections(newExpanded)
  }

  const maxRevenue = Math.max(...monthlyData.map(d => d.revenue))
  const maxExpenses = Math.max(...monthlyData.map(d => d.expenses))
  const maxValue = Math.max(maxRevenue, maxExpenses)

  return (
    <ProtectedComponent requiredPermissions={['view_financial', 'manage_financial', 'view_finance', 'manage_finance']}>
      <div className={`min-h-screen transition-colors ${isDarkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
        {/* Sidebar */}
        <aside className={`fixed left-0 top-0 h-full w-80 ${isDarkMode ? 'bg-gray-800 border-r border-gray-700' : 'bg-white border-r border-gray-200'} shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 overflow-y-auto`}>
          <div className="p-4">
            {/* Logo & Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center`}>
                  <DollarSign className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Finance</h2>
                  <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Complete Financial System</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Search */}
            <div className="mb-4">
              <div className="relative">
                <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                <input
                  type="text"
                  placeholder="Search routes..."
                  className={`w-full pl-10 pr-4 py-2 rounded-lg text-sm ${
                    isDarkMode 
                      ? 'bg-gray-700 text-white placeholder-gray-400 border border-gray-600' 
                      : 'bg-gray-50 text-gray-900 placeholder-gray-500 border border-gray-200'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
              </div>
            </div>

            {/* Navigation Sections */}
            <nav className="space-y-2">
              {navigationSections.map((section, sectionIdx) => {
                const isExpanded = expandedSections.has(section.title)
                const SectionIcon = section.icon

                return (
                  <div key={sectionIdx} className="space-y-1">
                    <button
                      onClick={() => toggleSection(section.title)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isDarkMode
                          ? 'text-gray-300 hover:bg-gray-700'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <SectionIcon className="h-4 w-4" />
                        <span>{section.title}</span>
                      </div>
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="ml-4 space-y-1 border-l-2 border-gray-300 dark:border-gray-600 pl-3">
                        {section.items.map((item, itemIdx) => {
                          const ItemIcon = item.icon
                          const resolvedHref = item.openInShell
                            ? `${getShellUrl().replace(/\/$/, '')}/reports`
                            : item.href
                          const isActive =
                            typeof window !== 'undefined' &&
                            !item.openInShell &&
                            window.location.pathname === item.href

                          const rowClass = `flex items-center space-x-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                            isActive
                              ? isDarkMode
                                ? 'bg-blue-600 text-white'
                                : 'bg-blue-50 text-blue-700'
                              : isDarkMode
                                ? 'text-gray-400 hover:bg-gray-700 hover:text-white'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                          }`

                          return (
                            <div key={itemIdx}>
                              {item.openInShell ? (
                                <a href={resolvedHref} target="_blank" rel="noreferrer">
                                  <div className={rowClass}>
                                    <ItemIcon className="h-4 w-4" />
                                    <span className="flex-1">{item.name}</span>
                                    {item.badge && (
                                      <Badge variant="secondary" className="text-xs">
                                        {item.badge}
                                      </Badge>
                                    )}
                                  </div>
                                </a>
                              ) : (
                                <Link href={item.href}>
                                  <div className={rowClass}>
                                    <ItemIcon className="h-4 w-4" />
                                    <span className="flex-1">{item.name}</span>
                                    {item.badge && (
                                      <Badge variant="secondary" className="text-xs">
                                        {item.badge}
                                      </Badge>
                                    )}
                                  </div>
                                </Link>
                              )}
                              {item.children && (
                                <div className="ml-4 mt-1 space-y-1 border-l-2 border-gray-200 dark:border-gray-700 pl-3">
                                  {item.children.map((child, childIdx) => {
                                    const ChildIcon = child.icon
                                    return (
                                      <Link key={childIdx} href={child.href}>
                                        <div className={`flex items-center space-x-2 px-2 py-1.5 rounded text-xs transition-colors ${
                                          isDarkMode
                                            ? 'text-gray-400 hover:bg-gray-700 hover:text-white'
                                            : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                                        }`}>
                                          <ChildIcon className="h-3 w-3" />
                                          <span>{child.name}</span>
                                        </div>
                                      </Link>
                                    )
                                  })}
                                </div>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )
              })}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:ml-80">
          {/* Header */}
          <header className={`${isDarkMode ? 'bg-gray-800 border-b border-gray-700' : 'bg-white border-b border-gray-200'} shadow-sm sticky top-0 z-40`}>
            <div className="px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="lg:hidden"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      // Check sessionStorage for stored referrer
                      const storedReferrer = sessionStorage.getItem('financial_referrer')
                      if (storedReferrer) {
                        sessionStorage.removeItem('financial_referrer')
                        window.location.href = storedReferrer
                        return
                      }
                      
                      // Check document.referrer
                      if (document.referrer) {
                        try {
                          const referrerUrl = new URL(document.referrer)
                          if (referrerUrl.hostname.includes('shell') || referrerUrl.pathname.includes('tenant-admin')) {
                            window.location.href = document.referrer
                            return
                          }
                        } catch {
                          // Invalid referrer, continue
                        }
                      }
                      
                      // Fallback to tenant-admin dashboard
                      try {
                        const SHELL_URL = getShellUrl()
                        if (SHELL_URL && !SHELL_URL.includes('$(') && !SHELL_URL.includes('${')) {
                          const shellUrlObj = new URL(SHELL_URL)
                          window.location.href = `${shellUrlObj.origin}/tenant-admin`
                          return
                        }
                      } catch (error) {
                        console.error('Error constructing shell URL:', error)
                      }

                      // Last resort
                      try {
                        window.location.href = '/tenant-admin'
                      } catch (error) {
                        console.error('Error navigating back to dashboard:', error)
                      }
                    }}
                    className="flex items-center gap-2 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </Button>
                  <div>
                    <h1 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      Financial Dashboard
                    </h1>
                    <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      Complete overview of your company&apos;s financial health
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleTheme}
                    className="flex items-center gap-2"
                  >
                    {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Bell className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <User className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </header>

          {/* Dashboard Content */}
          <main className="p-6 space-y-6">
            {/* Financial Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {financialMetrics.map((metric, idx) => {
                const MetricIcon = metric.icon
                return (
                  <Card key={idx} className={`${metric.bgColor} ${isDarkMode ? 'border-gray-700' : ''} hover:shadow-lg transition-all`}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        {metric.title}
                      </CardTitle>
                      <MetricIcon className={`h-5 w-5 ${metric.color}`} />
                    </CardHeader>
                    <CardContent>
                      <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-1`}>
                        {metric.value}
                      </div>
                      <div className="flex items-center gap-1">
                        {metric.trend === 'up' ? (
                          <ArrowUpRight className={`h-4 w-4 ${metric.color}`} />
                        ) : (
                          <ArrowDownRight className={`h-4 w-4 ${metric.color}`} />
                        )}
                        <span className={`text-sm font-medium ${metric.color}`}>
                          {metric.change}
                        </span>
                        <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          vs last month
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Quick Actions */}
            <Card className={isDarkMode ? 'bg-gray-800 border-gray-700' : ''}>
              <CardHeader>
                <CardTitle className={isDarkMode ? 'text-white' : ''}>Quick Actions</CardTitle>
                <CardDescription className={isDarkMode ? 'text-gray-400' : ''}>
                  Frequently used financial operations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
                  {quickActions.map((action, idx) => {
                    const ActionIcon = action.icon
                    return (
                      <Link key={idx} href={action.href}>
                        <Card className={`${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50'} hover:shadow-md transition-all cursor-pointer h-full`}>
                          <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                            <ActionIcon className={`h-8 w-8 ${action.color} mb-2`} />
                            <h3 className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-1`}>
                              {action.title}
                            </h3>
                            <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                              {action.description}
                            </p>
                          </CardContent>
                        </Card>
                      </Link>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Revenue vs Expenses Chart */}
              <Card className={isDarkMode ? 'bg-gray-800 border-gray-700' : ''}>
                <CardHeader>
                  <CardTitle className={isDarkMode ? 'text-white' : ''}>Revenue vs Expenses</CardTitle>
                  <CardDescription className={isDarkMode ? 'text-gray-400' : ''}>
                    Monthly trend analysis
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {monthlyData.map((data, idx) => (
                      <div key={idx} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className={isDarkMode ? 'text-gray-300' : 'text-gray-600 font-medium'}>
                            {data.month}
                          </span>
                          <div className="flex items-center gap-4 text-xs">
                            <span className={isDarkMode ? 'text-green-400' : 'text-green-600'}>
                              Rev: ₹{(data.revenue / 1000).toFixed(0)}K
                            </span>
                            <span className={isDarkMode ? 'text-red-400' : 'text-red-600'}>
                              Exp: ₹{(data.expenses / 1000).toFixed(0)}K
                            </span>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <div className={`w-20 text-xs ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>Revenue</div>
                            <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                              <div
                                className="bg-green-500 h-full rounded-full flex items-center justify-end pr-2"
                                style={{ width: `${(data.revenue / maxValue) * 100}%` }}
                              >
                                <span className="text-[10px] text-white font-bold">
                                  {((data.revenue / maxValue) * 100).toFixed(0)}%
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className={`w-20 text-xs ${isDarkMode ? 'text-red-400' : 'text-red-600'}`}>Expenses</div>
                            <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                              <div
                                className="bg-red-500 h-full rounded-full flex items-center justify-end pr-2"
                                style={{ width: `${(data.expenses / maxValue) * 100}%` }}
                              >
                                <span className="text-[10px] text-white font-bold">
                                  {((data.expenses / maxValue) * 100).toFixed(0)}%
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Expense Breakdown */}
              <Card className={isDarkMode ? 'bg-gray-800 border-gray-700' : ''}>
                <CardHeader>
                  <CardTitle className={isDarkMode ? 'text-white' : ''}>Expense Breakdown</CardTitle>
                  <CardDescription className={isDarkMode ? 'text-gray-400' : ''}>
                    Category-wise expense distribution
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {expenseBreakdown.map((item, idx) => (
                      <div key={idx} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className={isDarkMode ? 'text-gray-300' : 'text-gray-600 font-medium'}>
                            {item.category}
                          </span>
                          <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
                            ₹{(item.amount / 100000).toFixed(1)}L ({item.percentage}%)
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                          <div
                            className={`${item.color} h-full rounded-full flex items-center justify-end pr-2`}
                            style={{ width: `${item.percentage}%` }}
                          >
                            <span className="text-[10px] text-white font-bold">
                              {item.percentage}%
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card className={isDarkMode ? 'bg-gray-800 border-gray-700' : ''}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className={isDarkMode ? 'text-white' : ''}>Recent Transactions</CardTitle>
                    <CardDescription className={isDarkMode ? 'text-gray-400' : ''}>
                      Latest financial activities
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { type: 'income', desc: 'Payment received: Invoice #INV-001', amount: '+₹50,000', time: '2 hours ago', status: 'completed' },
                    { type: 'expense', desc: 'Office supplies purchase', amount: '-₹5,000', time: '5 hours ago', status: 'completed' },
                    { type: 'expense', desc: 'Salary payment', amount: '-₹125,000', time: '1 day ago', status: 'completed' },
                    { type: 'income', desc: 'Service revenue', amount: '+₹25,000', time: '2 days ago', status: 'completed' },
                    { type: 'expense', desc: 'Tax payment - GST', amount: '-₹15,000', time: '3 days ago', status: 'completed' }
                  ].map((txn, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center justify-between p-4 rounded-lg ${
                        isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:bg-gray-100'
                      } transition-colors`}
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div className={`p-2 rounded-lg ${
                          txn.type === 'income' 
                            ? isDarkMode ? 'bg-green-900/30' : 'bg-green-100'
                            : isDarkMode ? 'bg-red-900/30' : 'bg-red-100'
                        }`}>
                          {txn.type === 'income' ? (
                            <ArrowUpRight className={`h-5 w-5 ${
                              isDarkMode ? 'text-green-400' : 'text-green-600'
                            }`} />
                          ) : (
                            <ArrowDownRight className={`h-5 w-5 ${
                              isDarkMode ? 'text-red-400' : 'text-red-600'
                            }`} />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            {txn.desc}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Clock className={`h-3 w-3 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                            <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                              {txn.time}
                            </span>
                            <Badge variant="outline" className="text-xs">
                              {txn.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className={`text-lg font-semibold ${
                        txn.type === 'income'
                          ? isDarkMode ? 'text-green-400' : 'text-green-600'
                          : isDarkMode ? 'text-red-400' : 'text-red-600'
                      }`}>
                        {txn.amount}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </main>
        </div>
      </div>
    </ProtectedComponent>
  )
}

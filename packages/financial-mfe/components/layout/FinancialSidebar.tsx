'use client'

import { useState, type ComponentType } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  BarChart3,
  FileText,
  Calculator,
  CreditCard,
  Receipt,
  Banknote,
  Building2,
  Shield,
  Target,
  AlertTriangle,
  Settings,
  Home,
  X,
  Menu,
  ChevronDown,
  ChevronRight,
  Search,
  Package,
  Users,
  Calendar,
  LayoutDashboard
} from 'lucide-react'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  isDarkMode?: boolean
}

interface NavItem {
  name: string
  href: string
  icon: ComponentType<{ className?: string }>
  badge?: string
  children?: NavItem[]
}

export default function FinancialSidebar({ isOpen, onClose, isDarkMode = false }: SidebarProps) {
  const pathname = usePathname() ?? ''
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(['dashboard', 'core-financial', 'accounting'])
  )
  const [searchQuery, setSearchQuery] = useState('')

  const navigationSections: Array<{
    title: string
    icon: ComponentType<{ className?: string }>
    items: NavItem[]
  }> = [
    {
      title: 'Dashboard',
      icon: Home,
      items: [
        { name: 'Financial Dashboard', href: '/financial', icon: BarChart3 },
        { name: 'Overview', href: '/financial/dashboard', icon: Home }
      ]
    },
    {
      title: 'Core Financial',
      icon: DollarSign,
      items: [
        { name: 'Income Management', href: '/financial/income', icon: TrendingUp },
        { name: 'Expense Management', href: '/financial/expenses', icon: TrendingDown },
        { name: 'Cash Flow', href: '/financial/cash-flow', icon: CreditCard },
        { name: 'Profit & Loss', href: '/financial/profit-loss', icon: BarChart3 }
      ]
    },
    {
      title: 'Accounting',
      icon: Calculator,
      items: [
        { name: 'Chart of Accounts', href: '/financial/chart-of-accounts', icon: FileText },
        { name: 'General Ledger', href: '/financial/ledger', icon: FileText },
        { name: 'Journal Entries', href: '/financial/journal-entries', icon: FileText },
        { name: 'Trial Balance', href: '/financial/trial-balance', icon: Calculator }
      ]
    },
    {
      title: 'Accounts Receivable',
      icon: Receipt,
      items: [
        { name: 'AR Overview', href: '/financial/accounts-receivable', icon: Receipt },
        { name: 'Aged Receivables', href: '/financial/aged-receivables', icon: BarChart3 },
        { name: 'Invoicing', href: '/financial/invoicing', icon: FileText }
      ]
    },
    {
      title: 'Accounts Payable',
      icon: Banknote,
      items: [
        { name: 'AP Overview', href: '/financial/accounts-payable', icon: Banknote },
        { name: 'Aged Payables', href: '/financial/aged-payables', icon: BarChart3 },
        { name: 'Payments', href: '/financial/payments', icon: CreditCard }
      ]
    },
    {
      title: 'Banking',
      icon: Building2,
      items: [
        { name: 'Bank Accounts', href: '/financial/banking', icon: Building2 },
        { name: 'Bank Reconciliation', href: '/financial/bank-reconciliation', icon: Calculator },
        { name: 'Treasury Management', href: '/financial/treasury', icon: CreditCard }
      ]
    },
    {
      title: 'Tax & Compliance',
      icon: Shield,
      items: [
        { name: 'Tax Management', href: '/financial/tax-management', icon: Shield },
        { name: 'TDS Management', href: '/financial/tds', icon: Shield },
        { name: 'Compliance', href: '/financial/compliance', icon: Shield }
      ]
    },
    {
      title: 'Budgeting',
      icon: Target,
      items: [
        { name: 'Budget Management', href: '/financial/budget-management', icon: Target },
        { name: 'Budget Dashboard', href: '/financial/budget-dashboard', icon: BarChart3 },
        { name: 'Budget vs Actual', href: '/financial/budget-vs-actual', icon: TrendingUp }
      ]
    },
    {
      title: 'Reports & Analytics',
      icon: BarChart3,
      items: [
        { name: 'Reports hub', href: '/reports', icon: LayoutDashboard },
        { name: 'Financial Reports', href: '/financial/reports', icon: FileText },
        { name: 'Balance Sheet', href: '/financial/balance-sheet', icon: BarChart3 },
        { name: 'P&L Statements', href: '/financial/pl-statements', icon: FileText }
      ]
    },
    {
      title: 'Advanced',
      icon: Settings,
      items: [
        { name: 'Forecasting', href: '/financial/forecasting', icon: TrendingUp },
        { name: 'Risk Management', href: '/financial/risk', icon: AlertTriangle },
        { name: 'Asset Management', href: '/financial/asset-management', icon: Package }
      ]
    },
    {
      title: 'Settings',
      icon: Settings,
      items: [
        { name: 'Financial Settings', href: '/financial/settings', icon: Settings },
        { name: 'Account Validation', href: '/financial/account-validation', icon: Shield }
      ]
    }
  ]

  const toggleSection = (sectionTitle: string) => {
    setExpandedSections(prev => {
      const newSet = new Set(prev)
      if (newSet.has(sectionTitle)) {
        newSet.delete(sectionTitle)
      } else {
        newSet.add(sectionTitle)
      }
      return newSet
    })
  }

  const isActive = (href: string) => {
    if (href === '/financial') {
      return pathname === '/financial' || pathname === '/financial/'
    }
    return pathname.startsWith(href)
  }

  // Filter navigation based on search query
  const filteredSections = navigationSections.map(section => ({
    ...section,
    items: section.items.filter(item =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.href.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(section => section.items.length > 0)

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
      <aside
        className={`fixed left-0 top-0 h-full w-80 ${
          isDarkMode
            ? 'bg-gray-800 border-r border-gray-700'
            : 'bg-white border-r border-gray-200'
        } shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 overflow-y-auto`}
      >
        <div className="p-4">
          {/* Logo & Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2
                  className={`text-lg font-bold ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  Finance
                </h2>
                <p
                  className={`text-xs ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}
                >
                  Complete Financial System
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="lg:hidden"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Search */}
          <div className="mb-4">
            <div className="relative">
              <Search
                className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-500'
                }`}
              />
              <input
                type="text"
                placeholder="Search routes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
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
            {filteredSections.map((section, sectionIdx) => {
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
                    <div
                      className={`ml-4 space-y-1 border-l-2 ${
                        isDarkMode ? 'border-gray-600' : 'border-gray-300'
                      } pl-3`}
                    >
                      {section.items.map((item, itemIdx) => {
                        const ItemIcon = item.icon
                        const itemIsActive = isActive(item.href)

                        return (
                          <div key={itemIdx}>
                            <Link href={item.href} onClick={onClose}>
                              <div
                                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                                  itemIsActive
                                    ? isDarkMode
                                      ? 'bg-blue-600 text-white'
                                      : 'bg-blue-50 text-blue-700'
                                    : isDarkMode
                                    ? 'text-gray-400 hover:bg-gray-700 hover:text-white'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                              >
                                <ItemIcon className="h-4 w-4" />
                                <span className="flex-1">{item.name}</span>
                                {item.badge && (
                                  <Badge variant="secondary" className="text-xs">
                                    {item.badge}
                                  </Badge>
                                )}
                              </div>
                            </Link>
                            {item.children && (
                              <div
                                className={`ml-4 mt-1 space-y-1 border-l-2 ${
                                  isDarkMode
                                    ? 'border-gray-700'
                                    : 'border-gray-200'
                                } pl-3`}
                              >
                                {item.children.map((child, childIdx) => {
                                  const ChildIcon = child.icon
                                  return (
                                    <Link
                                      key={childIdx}
                                      href={child.href}
                                      onClick={onClose}
                                    >
                                      <div
                                        className={`flex items-center space-x-2 px-2 py-1.5 rounded text-xs transition-colors ${
                                          isDarkMode
                                            ? 'text-gray-400 hover:bg-gray-700 hover:text-white'
                                            : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                                        }`}
                                      >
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
    </>
  )
}


'use client'

import React, { useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { POS_ROUTES } from '@/lib/pos-routes'
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  Package,
  FileText,
  Receipt,
  BarChart3,
  CreditCard,
  ClipboardCheck,
  TrendingUp,
  Target,
  Wallet,
  Star,
  Gift,
  RefreshCw,
  Quote,
  Truck,
  DollarSign,
  Building,
  Store,
  ShoppingBag,
  Archive,
  Calendar,
  PieChart,
  Settings,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  MapPin,
  Glasses
} from 'lucide-react'

interface SidebarItem {
  id: string
  label: string
  icon: React.ElementType
  href?: string
  badge?: string
  children?: SidebarItem[]
}

interface SalesSidebarProps {
  isMobileOpen?: boolean
  onMobileClose?: () => void
}

export default function SalesSidebar({ isMobileOpen = false, onMobileClose }: SalesSidebarProps) {
  const router = useRouter()
  const pathname = usePathname() ?? ''
  const [expandedSections, setExpandedSections] = useState<string[]>(['sales', 'retail'])

  const menuItems: SidebarItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      href: '/sales'
    },
    {
      id: 'sales',
      label: 'Sales Management',
      icon: TrendingUp,
      children: [
        { id: 'orders', label: 'Orders', icon: ShoppingCart, href: '/orders' },
        { id: 'sales-orders', label: 'Sales Orders', icon: ShoppingCart, href: '/sales/orders' },
        { id: 'quotes', label: 'Quotes', icon: Quote, href: '/sales/quotes' },
        { id: 'invoices', label: 'Invoices', icon: FileText, href: '/sales/invoices' },
        { id: 'customers', label: 'Customers', icon: Users, href: '/sales/customers' },
        { id: 'products', label: 'Products', icon: Package, href: '/sales/products' },
        { id: 'opportunities', label: 'Opportunities', icon: Target, href: '/sales/opportunities' },
        { id: 'leads', label: 'Leads', icon: Star, href: '/sales/leads' },
        { id: 'contracts', label: 'Contracts', icon: ClipboardCheck, href: '/sales/contracts' },
        { id: 'territories', label: 'Territories', icon: MapPin, href: '/sales/territories' },
        { id: 'team', label: 'Team', icon: Users, href: '/sales/team' },
        { id: 'optical-orders', label: 'Optical orders', icon: Glasses, href: POS_ROUTES.optical.orders }
      ]
    },
    {
      id: 'pos',
      label: 'POS System',
      icon: CreditCard,
      href: '/pos'
    },
    {
      id: 'retail',
      label: 'Retail Management',
      icon: Store,
      children: [
        { id: 'retail-pos', label: 'POS', icon: CreditCard, href: '/retail/pos' },
        { id: 'retail-stores', label: 'Stores', icon: Building, href: '/retail/stores' },
        { id: 'retail-inventory', label: 'Inventory', icon: Archive, href: '/retail/inventory' },
        { id: 'retail-catalog', label: 'Catalog', icon: Package, href: '/retail/catalog' },
        { id: 'retail-ecommerce', label: 'E-Commerce', icon: ShoppingBag, href: '/retail/ecommerce' },
        { id: 'retail-vendors', label: 'Vendors', icon: Building, href: '/retail/vendors' },
        { id: 'retail-loyalty', label: 'Loyalty', icon: Star, href: '/retail/loyalty' },
        { id: 'retail-gift-cards', label: 'Gift Cards', icon: Gift, href: '/retail/gift-cards' },
        { id: 'retail-returns', label: 'Returns', icon: RefreshCw, href: '/retail/returns' },
        { id: 'retail-service', label: 'Service', icon: Settings, href: '/retail/service' },
        { id: 'retail-multi-channel', label: 'Multi-Channel', icon: ShoppingBag, href: '/retail/multi-channel' },
        { id: 'retail-seasonal', label: 'Seasonal', icon: Calendar, href: '/retail/seasonal' }
      ]
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: BarChart3,
      children: [
        { id: 'sales-analytics', label: 'Sales Forecast', icon: TrendingUp, href: '/sales/analytics' },
        { id: 'retail-analytics', label: 'Retail Analytics', icon: PieChart, href: '/retail/analytics' },
        { id: 'analytics-main', label: 'Analytics Dashboard', icon: BarChart3, href: '/analytics' }
      ]
    },
    {
      id: 'financial',
      label: 'Financial',
      icon: DollarSign,
      children: [
        { id: 'payments', label: 'Payments', icon: CreditCard, href: '/sales/payments' },
        { id: 'commissions', label: 'Commissions', icon: Wallet, href: '/sales/commissions' },
        { id: 'purchase-orders', label: 'Purchase Orders', icon: ShoppingCart, href: '/sales/purchase-orders' }
      ]
    },
    {
      id: 'operations',
      label: 'Operations',
      icon: Settings,
      children: [
        { id: 'fulfillment', label: 'Fulfillment', icon: Truck, href: '/sales/fulfillment' },
        { id: 'returns', label: 'Returns', icon: RefreshCw, href: '/returns' },
        { id: 'approvals', label: 'Approvals', icon: ClipboardCheck, href: '/sales/approvals' },
        { id: 'forecasting', label: 'Forecasting', icon: TrendingUp, href: '/sales/forecasting' }
      ]
    },
    {
      id: 'marketing',
      label: 'Marketing',
      icon: Gift,
      children: [
        { id: 'promotions', label: 'Promotions', icon: Gift, href: '/sales/promotions' },
        { id: 'promotions-main', label: 'All Promotions', icon: Gift, href: '/promotions' },
        { id: 'discounts', label: 'Discounts', icon: DollarSign, href: '/sales/discounts' }
      ]
    },
    {
      id: 'incentive',
      label: 'Incentive Management',
      icon: Star,
      children: [
        { id: 'incentive-dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/incentive/dashboard' },
        { id: 'incentive-leaderboard', label: 'Leaderboard', icon: TrendingUp, href: '/incentive/leaderboard' },
        { id: 'incentive-payouts', label: 'Payouts', icon: Wallet, href: '/incentive/payouts' },
        { id: 'incentive-performance', label: 'Performance', icon: BarChart3, href: '/incentive/performance' },
        { id: 'incentive-rules', label: 'Rules', icon: Settings, href: '/incentive/rules' }
      ]
    },
    {
      id: 'reports',
      label: 'Reports',
      icon: FileText,
      href: '/reports'
    },
    {
      id: 'prescriptions',
      label: 'Prescriptions',
      icon: FileText,
      href: '/sales/prescriptions'
    },
    {
      id: 'quotations-main',
      label: 'Quotations',
      icon: Quote,
      href: '/quotations'
    }
  ]

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    )
  }

  const isActive = (href?: string) => {
    if (!href) return false
    return pathname === href || pathname.startsWith(href + '/')
  }

  const renderMenuItem = (item: SidebarItem, level = 0) => {
    const hasChildren = item.children && item.children.length > 0
    const isExpanded = expandedSections.includes(item.id)
    const isItemActive = isActive(item.href)

    if (hasChildren) {
      return (
        <div key={item.id}>
          <button
            onClick={() => toggleSection(item.id)}
            className={cn(
              'w-full flex items-center justify-between px-2 sm:px-3 py-2 sm:py-2.5 rounded-lg text-left transition-all duration-200 group',
              'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700',
              level === 0 && 'mb-1'
            )}
          >
            <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
              <item.icon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-200 flex-shrink-0" />
              <span className="font-medium text-xs sm:text-sm truncate">{item.label}</span>
            </div>
            {isExpanded ? (
              <ChevronDown className="h-4 w-4 text-gray-500 dark:text-gray-400 flex-shrink-0" />
            ) : (
              <ChevronRight className="h-4 w-4 text-gray-500 dark:text-gray-400 flex-shrink-0" />
            )}
          </button>
          {isExpanded && (
            <div className="ml-3 sm:ml-4 mt-1 space-y-1">
              {item.children!.map(child => renderMenuItem(child, level + 1))}
            </div>
          )}
        </div>
      )
    }

    return (
      <Link
        key={item.id}
        href={item.href || '#'}
        onClick={() => {
          if (onMobileClose) {
            onMobileClose()
          }
        }}
        className={cn(
          'flex items-center space-x-2 sm:space-x-3 px-2 sm:px-3 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200',
          isItemActive
            ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-l-4 border-blue-500 shadow-sm'
            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700',
          level > 0 && 'ml-3 sm:ml-4'
        )}
      >
        <item.icon className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
        <span className="flex-1 truncate">{item.label}</span>
        {item.badge && (
          <span className="px-1.5 sm:px-2 py-0.5 text-xs rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 flex-shrink-0">
            {item.badge}
          </span>
        )}
      </Link>
    )
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 lg:z-auto',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-3 sm:p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-8 h-8 sm:w-9 sm:h-9 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
                <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div>
                <span className="font-bold text-sm sm:text-base text-gray-900 dark:text-white block">Sales & POS</span>
                <span className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">Management</span>
              </div>
            </div>
            <button
              onClick={onMobileClose}
              className="lg:hidden p-1.5 rounded-md text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto px-2 sm:px-3 py-3 sm:py-4 space-y-1 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent">
            {menuItems.map(item => renderMenuItem(item))}
          </nav>

          {/* Sidebar Footer */}
          <div className="p-3 sm:p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
              Sales & POS System v1.0
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}


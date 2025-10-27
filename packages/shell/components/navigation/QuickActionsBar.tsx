'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, ShoppingCart, Package, Users, BarChart3, Zap, Eye, Star, Clock, DollarSign, Settings, Search, User, Settings as SettingsIcon, Eye as EyeIcon, Plus as PlusIcon, Search as SearchIcon, User as UserIcon, Users as UsersIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, Clock as ClockIcon, Zap as ZapIcon, Star as StarIcon } from 'lucide-react'
import { cn } from '../../utils/cn'

interface QuickAction {
  id: string
  label: string
  icon: React.ComponentType<any>
  href: string
  color: string
  description: string
  shortcut?: string
}

export default function QuickActionsBar() {
  const [isExpanded, setIsExpanded] = useState(false)
  const router = useRouter()

  // Enterprise quick actions
  const quickActions: QuickAction[] = [
    {
      id: 'create-order',
      label: 'New Order',
      icon: ShoppingCart,
      href: '/pos',
      color: 'bg-blue-400 hover:bg-blue-600',
      description: 'Create a new customer order',
      shortcut: 'O'
    },
    {
      id: 'add-product',
      label: 'Add Product',
      icon: Package,
      href: '/catalog/products',
      color: 'bg-green-400 hover:bg-green-600',
      description: 'Add product to catalog',
      shortcut: 'P'
    },
    {
      id: 'new-customer',
      label: 'New Customer',
      icon: Users,
      href: '/crm/customers',
      color: 'bg-purple-500 hover:bg-purple-600',
      description: 'Register new customer',
      shortcut: 'C'
    },
    {
      id: 'generate-report',
      label: 'Generate Report',
      icon: BarChart3,
      href: '/analytics/reports',
      color: 'bg-orange-400 hover:bg-orange-600',
      description: 'Create business report',
      shortcut: 'R'
    },
    {
      id: 'open-shift',
      label: 'Open Shift',
      icon: Clock,
      href: '/pos/shift-management',
      color: 'bg-indigo-500 hover:bg-indigo-600',
      description: 'Start POS shift',
      shortcut: 'S'
    },
    {
      id: 'view-analytics',
      label: 'Analytics',
      icon: Eye,
      href: '/analytics/dashboard',
      color: 'bg-cyan-500 hover:bg-cyan-600',
      description: 'View business analytics',
      shortcut: 'A'
    },
    {
      id: 'loyalty-program',
      label: 'Loyalty',
      icon: Star,
      href: '/crm/loyalty',
      color: 'bg-yellow-500 hover:bg-yellow-600',
      description: 'Manage loyalty program',
      shortcut: 'L'
    },
    {
      id: 'finance-overview',
      label: 'Finance',
      icon: DollarSign,
      href: '/finance/invoices',
      color: 'bg-emerald-500 hover:bg-emerald-600',
      description: 'Financial management',
      shortcut: 'F'
    }
  ]

  const handleActionClick = (action: QuickAction) => {
    router.push(action.href)
  }

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Expanded Actions */}
      {isExpanded && (
        <div className="mb-4 space-y-2">
          {quickActions.map((action, index) => (
            <div
              key={action.id}
              className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-lg shadow-lg border border-white/20 p-3 min-w-[200px] animate-in slide-in-from-bottom-2 duration-200"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <button
                onClick={() => handleActionClick(action)}
                className={cn(
                  "flex items-center justify-center w-10 h-10 rounded-lg text-white transition-all duration-200 hover:scale-105",
                  action.color
                )}
              >
                <action.icon className="h-5 w-5" />
              </button>
              <div className="flex-1">
                <div className="font-medium text-white">
                  {action.label}
                </div>
                <div className="text-sm text-gray-200">
                  {action.description}
                </div>
              </div>
              {action.shortcut && (
                <div className="text-xs text-gray-200 bg-white/10 px-2 py-1 rounded">
                  {action.shortcut}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Main Action Button */}
      <div className="relative">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={cn(
            "flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-all duration-300 hover:scale-105",
            isExpanded 
              ? "bg-gray-600 hover:bg-gray-700" 
              : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          )}
        >
          {isExpanded ? (
            <Search className="h-6 w-6 text-white" />
          ) : (
            <Plus className="h-6 w-6 text-white" />
          )}
        </button>
        
        {/* Pulse animation for main button */}
        {!isExpanded && (
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 animate-ping opacity-20"></div>
        )}
      </div>

      {/* Tooltip */}
      {!isExpanded && (
        <div className="absolute bottom-full right-0 mb-2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 hover:opacity-100 transition-opacity">
          Quick Actions
        </div>
      )}
    </div>
  )
}

'use client'

import { useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { LayoutDashboard, Users, Package, ShoppingCart, DollarSign, BarChart3, Settings, Building2, Heart, Target, Activity, FileText, Shield, Crown, Globe, Mail, X, ChevronRight, ChevronDown, User, X as XIcon, Settings as SettingsIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, Activity as ActivityIcon, Mail as MailIcon, Shield as ShieldIcon, Crown as CrownIcon, Target as TargetIcon, Heart as HeartIcon, Globe as GlobeIcon, FileText as FileTextIcon, ChevronRight as ChevronRightIcon, ChevronDown as ChevronDownIcon, LayoutDashboard as LayoutDashboardIcon, Clock, Calculator, UserPlus } from 'lucide-react'
import { cn } from '../../utils/cn'

interface SimpleSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export default function SimpleSidebar({ isOpen, onClose }: SimpleSidebarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [expandedSections, setExpandedSections] = useState<string[]>(['dashboard'])

  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    )
  }

  const isActive = (path: string) => pathname === path

  const menuItems = [
    {
      id: 'dashboard',
      title: 'Dashboard',
      icon: LayoutDashboard,
      path: '/tenant-admin',
      color: 'text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 'analytics',
      title: 'Analytics',
      icon: BarChart3,
      path: '/analytics',
      color: 'text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'hr',
      title: 'HR Management',
      icon: Users,
      path: '/hr',
      color: 'text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 'attendance',
      title: 'Attendance',
      icon: Clock,
      path: '/attendance',
      color: 'text-teal-400',
      bgColor: 'bg-teal-50 dark:bg-teal-900/20'
    },
    {
      id: 'payroll',
      title: 'Payroll',
      icon: Calculator,
      path: '/payroll',
      color: 'text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'crm',
      title: 'CRM',
      icon: UserPlus,
      path: '/crm',
      color: 'text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 'finance',
      title: 'Finance',
      icon: DollarSign,
      path: '/finance',
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-50 dark:bg-emerald-900/20'
    },
    {
      id: 'inventory',
      title: 'Inventory',
      icon: Package,
      path: '/inventory',
      color: 'text-orange-400',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      id: 'sales',
      title: 'Sales & POS',
      icon: ShoppingCart,
      path: '/sales',
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20'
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
      id: 'reports',
      title: 'Reports',
      icon: FileText,
      path: '/reports',
      color: 'text-gray-200',
      bgColor: 'bg-gray-50 dark:bg-gray-900/20'
    },
    {
      id: 'activity',
      title: 'Activity',
      icon: Activity,
      path: '/activity',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20'
    },
    {
      id: 'settings',
      title: 'Settings',
      icon: Settings,
      path: '/tenant-admin/settings',
      color: 'text-slate-600',
      bgColor: 'bg-slate-50 dark:bg-slate-900/20'
    }
  ]

  const handleNavigation = (path: string) => {
    router.push(path)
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
        "fixed inset-y-0 left-0 z-50 w-64 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border-r border-gray-200/50 dark:border-gray-700/50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 lg:flex lg:flex-col",
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        {/* Header */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200/50 dark:border-gray-700/50 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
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
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto lg:flex lg:flex-col">
          {menuItems.map((item) => {
            const IconComponent = item.icon
            const isItemActive = isActive(item.path)
            
            return (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.path)}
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
                {isItemActive && (
                  <ChevronRight className="h-4 w-4 text-gray-200" />
                )}
              </button>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200/50 dark:border-gray-700/50 lg:flex-shrink-0">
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

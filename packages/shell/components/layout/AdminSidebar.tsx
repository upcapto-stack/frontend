'use client'

import { useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAuth } from '../../hooks/useAuth'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { LayoutDashboard, Users, Package, ShoppingCart, DollarSign, Calendar, FileText, Building2, Settings, BarChart3, TrendingUp, Shield, UserCheck, Clock, Mail, Phone, Globe, Heart, Briefcase, Database, Zap, Target, PieChart, Activity, ChevronDown, ChevronRight, Home, LogOut, Bell, MessageSquare, User, Crown, Server, Info, Check, Settings as SettingsIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, PieChart as PieChartIcon, Activity as ActivityIcon, Clock as ClockIcon, Calendar as CalendarIcon, Bell as BellIcon, Mail as MailIcon, Phone as PhoneIcon, Shield as ShieldIcon, Database as DatabaseIcon, Server as ServerIcon, Crown as CrownIcon, Target as TargetIcon, Zap as ZapIcon, Heart as HeartIcon, Globe as GlobeIcon, FileText as FileTextIcon, ChevronRight as ChevronRightIcon, ChevronDown as ChevronDownIcon, Home as HomeIcon, LayoutDashboard as LayoutDashboardIcon, MessageSquare as MessageSquareIcon, Info as InfoIcon, Check as CheckIcon } from 'lucide-react'

interface AdminSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export default function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { user } = useAuth()
  const [expandedSections, setExpandedSections] = useState<string[]>(['dashboard', 'modules'])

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
        fixed top-0 left-0 h-full w-80 bg-white/10 backdrop-blur-sm border-r border-white/20 z-50 transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:inset-0
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-white/20">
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
          <div className="p-4 border-b border-white/20">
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
          <div className="flex-1 overflow-y-auto">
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
          <div className="p-4 border-t border-white/20">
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

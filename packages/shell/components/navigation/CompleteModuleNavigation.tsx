'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { LayoutDashboard, Users, Package, ShoppingCart, DollarSign, BarChart3, Settings, Building2, Heart, Briefcase, Target, Calendar, FileText, Activity, Shield, Crown, Globe, Database, UserCheck, Server, Zap, TrendingUp, Eye, Plus, ChevronRight, ChevronDown, User, Check, Settings as SettingsIcon, Eye as EyeIcon, Plus as PlusIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, Activity as ActivityIcon, Calendar as CalendarIcon, Shield as ShieldIcon, Database as DatabaseIcon, Server as ServerIcon, Crown as CrownIcon, Target as TargetIcon, Zap as ZapIcon, Heart as HeartIcon, Globe as GlobeIcon, FileText as FileTextIcon, ChevronRight as ChevronRightIcon, ChevronDown as ChevronDownIcon, LayoutDashboard as LayoutDashboardIcon, Check as CheckIcon } from 'lucide-react'
import { cn } from '../../utils/cn'

interface ModuleItem {
  name: string
  path: string
  icon: React.ComponentType<any>
  badge?: string
  description?: string
  isNew?: boolean
  isPopular?: boolean
}

interface ModuleSection {
  id: string
  title: string
  icon: React.ComponentType<any>
  color: string
  bgColor: string
  items: ModuleItem[]
}

export default function CompleteModuleNavigation() {
  const [expandedSections, setExpandedSections] = useState<string[]>(['dashboard', 'core-modules'])
  const router = useRouter()

  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    )
  }

  const handleModuleClick = (path: string) => {
    router.push(path)
  }

  const moduleSections: ModuleSection[] = [
    {
      id: 'dashboard',
      title: 'Dashboard & Analytics',
      icon: LayoutDashboard,
      color: 'text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      items: [
        { 
          name: 'Main Dashboard', 
          path: '/dashboard', 
          icon: LayoutDashboard, 
          description: 'Overview and key metrics',
          isPopular: true
        },
        { 
          name: 'Analytics', 
          path: '/analytics', 
          icon: BarChart3, 
          badge: 'NEW',
          description: 'Business intelligence and reports',
          isNew: true
        },
        { 
          name: 'Reports', 
          path: '/reports', 
          icon: FileText, 
          description: 'Generate and view reports'
        },
        { 
          name: 'Activity Feed', 
          path: '/activity', 
          icon: Activity, 
          description: 'System activity and logs'
        }
      ]
    },
    {
      id: 'core-modules',
      title: 'Core Business Modules',
      icon: Package,
      color: 'text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      items: [
        { 
          name: 'HR Management', 
          path: '/hr', 
          icon: Users, 
          badge: 'HR',
          description: 'Employee management and HR operations',
          isPopular: true
        },
        { 
          name: 'Finance & Accounting', 
          path: '/finance', 
          icon: DollarSign, 
          badge: 'FIN',
          description: 'Financial management and accounting',
          isPopular: true
        },
        { 
          name: 'Inventory & WMS', 
          path: '/inventory', 
          icon: Package, 
          badge: 'INV',
          description: 'Stock management and warehouse operations',
          isPopular: true
        },
        { 
          name: 'Sales & POS', 
          path: '/sales', 
          icon: ShoppingCart, 
          badge: 'SALES',
          description: 'Point of sale and sales management',
          isPopular: true
        },
        { 
          name: 'CRM & Marketing', 
          path: '/crm', 
          icon: Heart, 
          badge: 'CRM',
          description: 'Customer relationship management',
          isPopular: true
        },
        { 
          name: 'Project Management', 
          path: '/projects', 
          icon: Target, 
          badge: 'PROJ',
          description: 'Project tracking and management'
        }
      ]
    },
    {
      id: 'catalog',
      title: 'Catalog & Products',
      icon: Package,
      color: 'text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      items: [
        { 
          name: 'Product Catalog', 
          path: '/catalog/products', 
          icon: Package, 
          description: 'Manage products and SKUs',
          isNew: true
        },
        { 
          name: 'Categories', 
          path: '/catalog/categories', 
          icon: Target, 
          description: 'Product categories and classification'
        },
        { 
          name: 'Brands', 
          path: '/catalog/brands', 
          icon: Heart, 
          description: 'Brand management'
        },
        { 
          name: 'Suppliers', 
          path: '/catalog/suppliers', 
          icon: Building2, 
          description: 'Supplier management'
        }
      ]
    },
    {
      id: 'orders',
      title: 'Orders & Transactions',
      icon: ShoppingCart,
      color: 'text-orange-400',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      items: [
        { 
          name: 'Order Management', 
          path: '/orders', 
          icon: ShoppingCart, 
          description: 'Track and manage orders',
          isPopular: true
        },
        { 
          name: 'POS Terminal', 
          path: '/pos', 
          icon: ShoppingCart, 
          badge: 'POS',
          description: 'Point of sale system',
          isPopular: true
        },
        { 
          name: 'Invoices', 
          path: '/finance/invoices', 
          icon: FileText, 
          description: 'Invoice management'
        },
        { 
          name: 'Payments', 
          path: '/finance/payments', 
          icon: DollarSign, 
          description: 'Payment processing'
        }
      ]
    },
    {
      id: 'admin',
      title: 'Administration',
      icon: Settings,
      color: 'text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      items: [
        { 
          name: 'User Management', 
          path: '/tenant-admin/users', 
          icon: UserCheck, 
          description: 'Manage users and permissions'
        },
        { 
          name: 'Module Management', 
          path: '/tenant-admin/modules', 
          icon: Package, 
          description: 'Configure system modules'
        },
        { 
          name: 'System Settings', 
          path: '/tenant-admin/settings', 
          icon: Settings, 
          description: 'System configuration'
        },
        { 
          name: 'Audit Logs', 
          path: '/tenant-admin/audit', 
          icon: Shield, 
          description: 'System audit and logs'
        },
        { 
          name: 'Backup & Recovery', 
          path: '/tenant-admin/backup', 
          icon: Database, 
          description: 'Data backup and recovery'
        }
      ]
    },
    {
      id: 'god-mode',
      title: 'GOD MODE',
      icon: Crown,
      color: 'text-red-400',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      items: [
        { 
          name: 'God Dashboard', 
          path: '/admin-god', 
          icon: Crown, 
          badge: 'GOD',
          description: 'Super admin control panel'
        },
        { 
          name: 'All Companies', 
          path: '/admin-god?tab=companies', 
          icon: Building2, 
          description: 'Manage all companies'
        },
        { 
          name: 'All Users', 
          path: '/admin-god?tab=users', 
          icon: Users, 
          description: 'Global user management'
        },
        { 
          name: 'System Control', 
          path: '/admin-god?tab=system', 
          icon: Server, 
          description: 'System-wide control'
        },
        { 
          name: 'Security Center', 
          path: '/admin-god?tab=security', 
          icon: Shield, 
          description: 'Global security management'
        },
        { 
          name: 'Global Analytics', 
          path: '/admin-god?tab=analytics', 
          icon: BarChart3, 
          description: 'System-wide analytics'
        }
      ]
    },
    {
      id: 'tenant',
      title: 'Tenant Management',
      icon: Building2,
      color: 'text-orange-400',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      items: [
        { 
          name: 'All Tenants', 
          path: '/tenant-admin', 
          icon: Building2, 
          description: 'Manage all tenants'
        },
        { 
          name: 'Tenant Details', 
          path: '/tenant-admin/details', 
          icon: Globe, 
          description: 'Tenant information'
        },
        { 
          name: 'Branding', 
          path: '/tenant-admin/branding', 
          icon: Heart, 
          description: 'Tenant branding'
        },
        { 
          name: 'Billing', 
          path: '/tenant-admin/billing', 
          icon: DollarSign, 
          description: 'Tenant billing'
        }
      ]
    },
    {
      id: 'communication',
      title: 'Communication',
      icon: Globe,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-900/20',
      items: [
        { 
          name: 'Notifications', 
          path: '/notifications', 
          icon: Activity, 
          description: 'System notifications'
        },
        { 
          name: 'Messages', 
          path: '/messages', 
          icon: FileText, 
          description: 'Internal messaging'
        },
        { 
          name: 'Email Templates', 
          path: '/email-templates', 
          icon: FileText, 
          description: 'Email template management'
        }
      ]
    }
  ]

  return (
    <div className="space-y-2">
      {moduleSections.map((section) => {
        const IconComponent = section.icon
        const isExpanded = expandedSections.includes(section.id)
        
        return (
          <div key={section.id} className="border border-white/20 rounded-lg">
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${section.bgColor}`}>
                  <IconComponent className={`h-5 w-5 ${section.color}`} />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-white">
                    {section.title}
                  </h3>
                  <p className="text-sm text-gray-200">
                    {section.items.length} modules
                  </p>
                </div>
              </div>
              {isExpanded ? (
                <ChevronDown className="h-5 w-5 text-gray-200" />
              ) : (
                <ChevronRight className="h-5 w-5 text-gray-200" />
              )}
            </button>
            
            {isExpanded && (
              <div className="border-t border-white/20 p-4 space-y-2">
                {section.items.map((item, index) => {
                  const ItemIcon = item.icon
                  return (
                    <button
                      key={index}
                      onClick={() => handleModuleClick(item.path)}
                      className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-white/10 transition-colors group"
                    >
                      <div className="flex items-center space-x-3">
                        <ItemIcon className="h-4 w-4 text-gray-300 group-hover:text-blue-400" />
                        <div className="text-left">
                          <div className="flex items-center space-x-2">
                            <span className="font-medium text-white group-hover:text-blue-400">
                              {item.name}
                            </span>
                            {item.badge && (
                              <span className={cn(
                                "text-xs px-2 py-1 rounded-full font-medium",
                                item.badge === 'NEW' && "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
                                item.badge === 'GOD' && "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400",
                                item.badge === 'HR' && "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400",
                                item.badge === 'FIN' && "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
                                item.badge === 'INV' && "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400",
                                item.badge === 'SALES' && "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400",
                                item.badge === 'CRM' && "bg-pink-100 text-pink-800 dark:bg-pink-900/20 dark:text-pink-400",
                                item.badge === 'PROJ' && "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-400",
                                item.badge === 'POS' && "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/20 dark:text-cyan-400",
                                "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                              )}>
                                {item.badge}
                              </span>
                            )}
                            {item.isNew && (
                              <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400 font-medium">
                                NEW
                              </span>
                            )}
                            {item.isPopular && (
                              <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400 font-medium">
                                POPULAR
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-200">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-gray-200 group-hover:text-blue-400" />
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

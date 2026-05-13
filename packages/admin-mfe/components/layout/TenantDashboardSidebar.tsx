'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Building2,
  BarChart3,
  Settings,
  Shield,
  Palette,
  CreditCard,
  Database,
  Users,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Lock,
  Scale,
  Upload,
  Download,
  Activity,
  Home,
  X,
  Menu,
  ChevronDown,
  ChevronRight,
  Search,
  Globe,
  FileText,
  Zap,
  Target,
  Clock,
  Server,
  Store,
  Plus,
} from 'lucide-react'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  isDarkMode?: boolean
}

interface NavItem {
  name: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  badge?: string
  description?: string
}

export default function TenantDashboardSidebar({ isOpen, onClose, isDarkMode = false }: SidebarProps) {
  const pathname = usePathname() ?? ''
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(['overview', 'management'])
  )
  const [searchQuery, setSearchQuery] = useState('')

  const navigationSections: Array<{
    title: string
    icon: React.ComponentType<{ className?: string }>
    items: NavItem[]
  }> = [
    {
      title: 'Overview',
      icon: Home,
      items: [
        { 
          name: 'Dashboard', 
          href: '/tenant-admin',
          icon: Home,
          description: 'Tenant overview and statistics'
        },
        { 
          name: 'Analytics', 
          href: '/tenant-admin/settings/analytics',
          icon: BarChart3,
          description: 'Tenant analytics and insights'
        },
        { 
          name: 'Usage', 
          href: '/tenant-admin/settings/usage',
          icon: Activity,
          description: 'Resource usage and metrics'
        }
      ]
    },
    {
      title: 'Management',
      icon: Settings,
      items: [
        {
          name: 'Settings',
          href: '/tenant-admin/settings',
          icon: Settings,
          description: 'Tenant configuration'
        },
        {
          name: 'Branch Management',
          href: '/tenant-admin/settings/branches',
          icon: Building2,
          description: 'Manage stores, warehouses, and offices'
        },
        {
          name: 'Branding',
          href: '/tenant-admin/settings/branding',
          icon: Palette,
          description: 'Customize tenant branding'
        },
        {
          name: 'Scaling',
          href: '/tenant-admin/settings/scaling',
          icon: TrendingUp,
          description: 'Scale tenant resources'
        }
      ]
    },
    {
      title: 'Stores',
      icon: Store,
      items: [
        {
          name: 'All Stores',
          href: '/tenant-admin/stores',
          icon: Building2,
          description: 'Manage your store locations'
        },
        {
          name: 'Add New Store',
          href: '/tenant-admin/stores/new',
          icon: Plus,
          description: 'Create a new store location'
        }
      ]
    },
    {
      title: 'Security & Compliance',
      icon: Shield,
      items: [
        { 
          name: 'Security', 
          href: '/tenant-admin/settings/security',
          icon: Shield,
          description: 'Security settings and policies'
        },
        { 
          name: 'Compliance', 
          href: '/tenant-admin/settings/compliance',
          icon: CheckCircle,
          description: 'Compliance and regulations'
        },
        { 
          name: 'Isolation', 
          href: '/tenant-admin/settings/isolation',
          icon: Lock,
          description: 'Data isolation settings'
        }
      ]
    },
    {
      title: 'Billing & Operations',
      icon: CreditCard,
      items: [
        { 
          name: 'Billing', 
          href: '/tenant-admin/settings/billing',
          icon: CreditCard,
          description: 'Billing and subscriptions'
        },
        { 
          name: 'Onboarding', 
          href: '/tenant-admin/settings/onboarding',
          icon: Users,
          description: 'Tenant onboarding process'
        },
        { 
          name: 'Migration', 
          href: '/tenant-admin/settings/migration',
          icon: Upload,
          description: 'Data migration tools'
        }
      ]
    },
    {
      title: 'Backup & Recovery',
      icon: Database,
      items: [
        { 
          name: 'Backup', 
          href: '/tenant-admin/settings/backup',
          icon: Database,
          description: 'Backup configuration'
        },
        { 
          name: 'Restore', 
          href: '/tenant-admin/settings/restore',
          icon: Download,
          description: 'Restore from backup'
        }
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
    if (href === '/tenant-admin') {
      return pathname === '/tenant-admin' || pathname === '/tenant-admin/'
    }
    return pathname === href || pathname.startsWith(href + '/')
  }

  // Filter navigation based on search query
  const filteredSections = navigationSections.map(section => ({
    ...section,
    items: section.items.filter(item =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.href.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()))
    )
  })).filter(section => section.items.length > 0)

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden transition-opacity ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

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
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2
                  className={`text-lg font-bold ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  Tenant Admin
                </h2>
                <p
                  className={`text-xs ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}
                >
                  Multi-Tenant Management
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
                placeholder="Search tenant pages..."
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
                                className={`flex flex-col px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                                  itemIsActive
                                    ? isDarkMode
                                      ? 'bg-blue-600 text-white'
                                      : 'bg-blue-50 text-blue-700 border-l-2 border-blue-600'
                                    : isDarkMode
                                    ? 'text-gray-400 hover:bg-gray-700 hover:text-white'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                              >
                                <div className="flex items-center space-x-2">
                                  <ItemIcon className="h-4 w-4 flex-shrink-0" />
                                  <span className="flex-1 font-medium">{item.name}</span>
                                  {item.badge && (
                                    <Badge variant="secondary" className="text-xs">
                                      {item.badge}
                                    </Badge>
                                  )}
                                </div>
                                {item.description && (
                                  <p
                                    className={`text-xs mt-1 ml-6 ${
                                      itemIsActive
                                        ? isDarkMode
                                          ? 'text-blue-100'
                                          : 'text-blue-600'
                                        : isDarkMode
                                        ? 'text-gray-500'
                                        : 'text-gray-500'
                                    }`}
                                  >
                                    {item.description}
                                  </p>
                                )}
                              </div>
                            </Link>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </nav>

          {/* Quick Actions */}
          <div className={`mt-6 p-4 rounded-lg ${
            isDarkMode ? 'bg-gray-700' : 'bg-gray-50'
          }`}>
            <h3 className={`text-xs font-semibold mb-2 ${
              isDarkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Quick Actions
            </h3>
            <div className="space-y-2">
              <Link href="/tenant-admin/settings/onboarding">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start"
                  onClick={onClose}
                >
                  <Users className="h-4 w-4 mr-2" />
                  New Tenant
                </Button>
              </Link>
              <Link href="/tenant-admin/settings/analytics">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start"
                  onClick={onClose}
                >
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}


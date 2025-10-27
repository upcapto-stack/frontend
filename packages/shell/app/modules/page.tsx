'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '../../components/layout/AdminLayout'
import CompleteModuleNavigation from '../../components/navigation/CompleteModuleNavigation'
import CompleteAnalytics from '../../components/analytics/CompleteAnalytics'
import { Search,
  Filter,
  Grid,
  List,
  BarChart3,
  Package,
  Users,
  DollarSign,
  ShoppingCart,
  Heart,
  Target,
  Settings,
  Building2,
  Crown,
  Globe,
  Activity,
  TrendingUp,
  Eye,
  ArrowRight,
  User,
  Settings as SettingsIcon,
  Eye as EyeIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  User as UserIcon,
  Users as UsersIcon,
  Building2 as BuildingIcon,
  Package as PackageIcon,
  ShoppingCart as ShoppingCartIcon,
  DollarSign as DollarIcon,
  BarChart3 as BarChartIcon,
  Activity as ActivityIcon,
  Crown as CrownIcon,
  Target as TargetIcon,
  Heart as HeartIcon,
  Globe as GlobeIcon,
  Building} from 'lucide-react'
import { cn } from '../../utils/cn'

export default function ModulesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const router = useRouter()

  const categories = [
    { id: 'all', name: 'All Modules', count: 45, icon: Package },
    { id: 'business', name: 'Business', count: 12, icon: Building2 },
    { id: 'analytics', name: 'Analytics', count: 8, icon: BarChart3 },
    { id: 'admin', name: 'Administration', count: 10, icon: Settings },
    { id: 'communication', name: 'Communication', count: 5, icon: Globe },
    { id: 'security', name: 'Security', count: 10, icon: Activity }
  ]

  const allModules = [
    // Dashboard & Analytics
    { 
      name: 'Main Dashboard', 
      path: '/dashboard', 
      icon: BarChart3, 
      category: 'analytics',
      description: 'Overview and key metrics',
      status: 'active',
      users: 1247,
      rating: 4.8,
      isPopular: true,
      isNew: false
    },
    { 
      name: 'Analytics', 
      path: '/analytics', 
      icon: TrendingUp, 
      category: 'analytics',
      description: 'Business intelligence and reports',
      status: 'active',
      users: 892,
      rating: 4.7,
      isPopular: true,
      isNew: true
    },
    { 
      name: 'Reports', 
      path: '/reports', 
      icon: BarChart3, 
      category: 'analytics',
      description: 'Generate and view reports',
      status: 'active',
      users: 567,
      rating: 4.5,
      isPopular: false,
      isNew: false
    },
    { 
      name: 'Activity Feed', 
      path: '/activity', 
      icon: Activity, 
      category: 'analytics',
      description: 'System activity and logs',
      status: 'active',
      users: 445,
      rating: 4.3,
      isPopular: false,
      isNew: false
    },

    // Core Business Modules
    { 
      name: 'HR Management', 
      path: '/hr', 
      icon: Users, 
      category: 'business',
      description: 'Employee management and HR operations',
      status: 'active',
      users: 1156,
      rating: 4.8,
      isPopular: true,
      isNew: false
    },
    { 
      name: 'Finance & Accounting', 
      path: '/finance', 
      icon: DollarSign, 
      category: 'business',
      description: 'Financial management and accounting',
      status: 'active',
      users: 892,
      rating: 4.7,
      isPopular: true,
      isNew: false
    },
    { 
      name: 'Inventory & WMS', 
      path: '/inventory', 
      icon: Package, 
      category: 'business',
      description: 'Stock management and warehouse operations',
      status: 'active',
      users: 567,
      rating: 4.6,
      isPopular: true,
      isNew: false
    },
    { 
      name: 'Sales & POS', 
      path: '/sales', 
      icon: ShoppingCart, 
      category: 'business',
      description: 'Point of sale and sales management',
      status: 'active',
      users: 723,
      rating: 4.5,
      isPopular: true,
      isNew: false
    },
    { 
      name: 'CRM & Marketing', 
      path: '/crm', 
      icon: Heart, 
      category: 'business',
      description: 'Customer relationship management',
      status: 'active',
      users: 445,
      rating: 4.4,
      isPopular: true,
      isNew: false
    },
    { 
      name: 'Project Management', 
      path: '/projects', 
      icon: Target, 
      category: 'business',
      description: 'Project tracking and management',
      status: 'active',
      users: 334,
      rating: 4.3,
      isPopular: false,
      isNew: false
    },

    // Administration
    { 
      name: 'User Management', 
      path: '/tenant-admin/users', 
      icon: Users, 
      category: 'admin',
      description: 'Manage users and permissions',
      status: 'active',
      users: 156,
      rating: 4.6,
      isPopular: false,
      isNew: false
    },
    { 
      name: 'Module Management', 
      path: '/tenant-admin/modules', 
      icon: Package, 
      category: 'admin',
      description: 'Configure system modules',
      status: 'active',
      users: 89,
      rating: 4.4,
      isPopular: false,
      isNew: false
    },
    { 
      name: 'System Settings', 
      path: '/tenant-admin/settings', 
      icon: Settings, 
      category: 'admin',
      description: 'System configuration',
      status: 'active',
      users: 67,
      rating: 4.5,
      isPopular: false,
      isNew: false
    },
    { 
      name: 'Audit Logs', 
      path: '/tenant-admin/audit', 
      icon: Activity, 
      category: 'admin',
      description: 'System audit and logs',
      status: 'active',
      users: 45,
      rating: 4.2,
      isPopular: false,
      isNew: false
    },
    { 
      name: 'Backup & Recovery', 
      path: '/tenant-admin/backup', 
      icon: Package, 
      category: 'admin',
      description: 'Data backup and recovery',
      status: 'active',
      users: 34,
      rating: 4.1,
      isPopular: false,
      isNew: false
    },

    // Communication
    { 
      name: 'Notifications', 
      path: '/notifications', 
      icon: Activity, 
      category: 'communication',
      description: 'System notifications',
      status: 'active',
      users: 1234,
      rating: 4.5,
      isPopular: true,
      isNew: false
    },
    { 
      name: 'Messages', 
      path: '/messages', 
      icon: Globe, 
      category: 'communication',
      description: 'Internal messaging',
      status: 'active',
      users: 567,
      rating: 4.3,
      isPopular: false,
      isNew: false
    },
    { 
      name: 'Email Templates', 
      path: '/email-templates', 
      icon: Globe, 
      category: 'communication',
      description: 'Email template management',
      status: 'active',
      users: 234,
      rating: 4.2,
      isPopular: false,
      isNew: false
    },

    // Security
    { 
      name: 'Security Center', 
      path: '/security', 
      icon: Activity, 
      category: 'security',
      description: 'Security management',
      status: 'active',
      users: 89,
      rating: 4.7,
      isPopular: false,
      isNew: false
    },
    { 
      name: 'Access Control', 
      path: '/security/access', 
      icon: Activity, 
      category: 'security',
      description: 'Access permissions',
      status: 'active',
      users: 67,
      rating: 4.4,
      isPopular: false,
      isNew: false
    }
  ]

  const filteredModules = allModules.filter(module => {
    const matchesSearch = module.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         module.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || module.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleModuleClick = (path: string) => {
    router.push(path)
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">All Modules</h1>
            <p className="text-gray-200">Access and manage all system modules</p>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                "p-2 rounded-lg transition-colors",
                viewMode === 'grid' 
                  ? "bg-blue-100 text-blue-400 dark:bg-blue-900/20 dark:text-blue-400" 
                  : "text-gray-200 hover:text-gray-200 dark:hover:text-gray-200"
              )}
            >
              <Grid className="h-5 w-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                "p-2 rounded-lg transition-colors",
                viewMode === 'list' 
                  ? "bg-blue-100 text-blue-400 dark:bg-blue-900/20 dark:text-blue-400" 
                  : "text-gray-200 hover:text-gray-200 dark:hover:text-gray-200"
              )}
            >
              <List className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-200" />
            <input
              type="text"
              placeholder="Search modules..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white focus:ring-2 focus:ring-blue-500"
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name} ({category.count})
              </option>
            ))}
          </select>
        </div>

        {/* Categories */}
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {categories.map((category) => {
            const IconComponent = category.icon
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  "flex items-center space-x-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors",
                  selectedCategory === category.id
                    ? "bg-blue-100 text-blue-400 dark:bg-blue-900/20 dark:text-blue-400"
                    : "bg-gray-100 text-gray-200 dark:bg-gray-700 dark:text-gray-200 hover:bg-white/20"
                )}
              >
                <IconComponent className="h-4 w-4" />
                <span className="font-medium">{category.name}</span>
                <span className="text-xs bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded-full">
                  {category.count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Modules Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredModules.map((module, index) => {
              const IconComponent = module.icon
              return (
                <div
                  key={index}
                  onClick={() => handleModuleClick(module.path)}
                  className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <IconComponent className="h-6 w-6 text-blue-400" />
                    </div>
                    <div className="flex items-center space-x-2">
                      {module.isNew && (
                        <span className="text-xs px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400 rounded-full font-medium">
                          NEW
                        </span>
                      )}
                      {module.isPopular && (
                        <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400 rounded-full font-medium">
                          POPULAR
                        </span>
                      )}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 dark:group-hover:text-blue-400 transition-colors">
                    {module.name}
                  </h3>
                  <p className="text-sm text-gray-200 mb-4">
                    {module.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-200">
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{module.users}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span>★</span>
                        <span>{module.rating}</span>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-gray-200 group-hover:text-blue-400 transition-colors" />
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredModules.map((module, index) => {
              const IconComponent = module.icon
              return (
                <div
                  key={index}
                  onClick={() => handleModuleClick(module.path)}
                  className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <IconComponent className="h-6 w-6 text-blue-400" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 dark:group-hover:text-blue-400 transition-colors">
                            {module.name}
                          </h3>
                          {module.isNew && (
                            <span className="text-xs px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400 rounded-full font-medium">
                              NEW
                            </span>
                          )}
                          {module.isPopular && (
                            <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400 rounded-full font-medium">
                              POPULAR
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-200 mb-2">
                          {module.description}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-200">
                          <div className="flex items-center space-x-1">
                            <Users className="h-4 w-4" />
                            <span>{module.users} users</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <span>★</span>
                            <span>{module.rating} rating</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-gray-200 group-hover:text-blue-400 transition-colors" />
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Quick Access */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Quick Access</h3>
            <Eye className="h-5 w-5" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button
              onClick={() => router.push('/analytics')}
              className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors"
            >
              <BarChart3 className="h-6 w-6 mb-2" />
              <p className="font-medium">Analytics</p>
              <p className="text-sm opacity-80">View detailed analytics</p>
            </button>
            <button
              onClick={() => router.push('/tenant-admin')}
              className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors"
            >
              <Settings className="h-6 w-6 mb-2" />
              <p className="font-medium">Admin Dashboard</p>
              <p className="text-sm opacity-80">System administration</p>
            </button>
            <button
              onClick={() => router.push('/dashboard')}
              className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors"
            >
              <BarChart3 className="h-6 w-6 mb-2" />
              <p className="font-medium">Dashboard</p>
              <p className="text-sm opacity-80">Main dashboard</p>
            </button>
            <button
              onClick={() => router.push('/admin-god')}
              className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors"
            >
              <Crown className="h-6 w-6 mb-2" />
              <p className="font-medium">God Mode</p>
              <p className="text-sm opacity-80">Super admin access</p>
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

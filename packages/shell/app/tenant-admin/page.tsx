'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import AdminLayout from '@/components/layout/AdminLayout'
import { Building2,
  Users,
  Settings,
  Plus,
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  BarChart3,
  Globe,
  Shield,
  Activity,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign,
  User,
  Star,
  Check,
  Settings as SettingsIcon,
  Eye as EyeIcon,
  Edit as EditIcon,
  Trash2 as TrashIcon,
  Plus as PlusIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  User as UserIcon,
  Users as UsersIcon,
  Building2 as BuildingIcon,
  DollarSign as DollarIcon,
  BarChart3 as BarChartIcon,
  Activity as ActivityIcon,
  Clock as ClockIcon,
  Shield as ShieldIcon,
  Star as StarIcon,
  Globe as GlobeIcon,
  AlertCircle as AlertCircleIcon,
  Check as CheckIcon,
  FileText,
  Calendar,
  CreditCard,
  Package,
  ShoppingCart,
  TrendingDown,
  ArrowUp,
  ArrowDown,
  Target,
  Award,
  Briefcase,
  Home,
  Phone,
  Mail,
  MapPin,
  Clock as ClockIcon2,
  UserCheck,
  UserX,
  Building,
  Store,
  Warehouse,
  Truck,
  Box,
  ShoppingBag,
  Receipt,
  CreditCard as CreditCardIcon,
  Banknote,
  PieChart,
  LineChart,
  BarChart,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Calculator,
  X} from 'lucide-react'

interface CompanyStats {
  totalEmployees: number
  activeEmployees: number
  departments: number
  locations: number
  monthlyRevenue: number
  monthlyExpenses: number
  profitMargin: number
  growthRate: number
}

interface RecentActivity {
  id: string
  type: 'employee' | 'department' | 'location' | 'financial' | 'system'
  action: string
  user: string
  timestamp: string
  status: 'success' | 'warning' | 'error' | 'info'
}

interface QuickAction {
  id: string
  title: string
  description: string
  icon: any
  route: string
  color: string
}

export default function TenantAdminDashboard() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPeriod, setSelectedPeriod] = useState('monthly')

  // Demo data
  const [companyStats] = useState<CompanyStats>({
    totalEmployees: 156,
    activeEmployees: 148,
    departments: 8,
    locations: 3,
    monthlyRevenue: 245000,
    monthlyExpenses: 180000,
    profitMargin: 26.5,
    growthRate: 12.3
  })

  const [recentActivities] = useState<RecentActivity[]>([
    {
      id: '1',
      type: 'employee',
      action: 'New employee added',
      user: 'John Smith',
      timestamp: '2 hours ago',
      status: 'success'
    },
    {
      id: '2',
      type: 'financial',
      action: 'Monthly report generated',
      user: 'System',
      timestamp: '4 hours ago',
      status: 'info'
    },
    {
      id: '3',
      type: 'department',
      action: 'Department restructured',
      user: 'Sarah Wilson',
      timestamp: '1 day ago',
      status: 'warning'
    },
    {
      id: '4',
      type: 'location',
      action: 'New branch opened',
      user: 'Mike Johnson',
      timestamp: '2 days ago',
      status: 'success'
    },
    {
      id: '5',
      type: 'system',
      action: 'System backup completed',
      user: 'System',
      timestamp: '3 days ago',
      status: 'info'
    }
  ])

  const quickActions: QuickAction[] = [
    {
      id: '1',
      title: 'Employee Management',
      description: 'Manage employees, roles, and permissions',
      icon: Users,
      route: '/hr/employees',
      color: 'blue'
    },
    {
      id: '2',
      title: 'Department Setup',
      description: 'Organize departments and teams',
      icon: Building2,
      route: '/hr/departments',
      color: 'green'
    },
    {
      id: '3',
      title: 'Financial Reports',
      description: 'View financial analytics and reports',
      icon: BarChart3,
      route: '/financial/reports',
      color: 'purple'
    },
    {
      id: '4',
      title: 'Inventory Management',
      description: 'Track products and stock levels',
      icon: Package,
      route: '/inventory/overview',
      color: 'orange'
    },
    {
      id: '5',
      title: 'Sales Dashboard',
      description: 'Monitor sales performance',
      icon: ShoppingCart,
      route: '/sales/dashboard',
      color: 'teal'
    },
    {
      id: '6',
      title: 'System Settings',
      description: 'Configure company settings',
      icon: Settings,
      route: '/admin/settings',
      color: 'gray'
    },
    {
      id: '7',
      title: 'Attendance Management',
      description: 'Track employee attendance and location',
      icon: Clock,
      route: '/attendance',
      color: 'teal'
    }
  ]

  useEffect(() => {
    setTimeout(() => {
      setLoading(false)
    }, 1000)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/20'
      case 'warning': return 'text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/20'
      case 'error': return 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/20'
      case 'info': return 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/20'
      default: return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/20'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle className="h-4 w-4" />
      case 'warning': return <AlertCircle className="h-4 w-4" />
      case 'error': return <AlertCircle className="h-4 w-4" />
      case 'info': return <Activity className="h-4 w-4" />
      default: return <Activity className="h-4 w-4" />
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'employee': return <User className="h-4 w-4" />
      case 'department': return <Building2 className="h-4 w-4" />
      case 'location': return <MapPin className="h-4 w-4" />
      case 'financial': return <DollarSign className="h-4 w-4" />
      case 'system': return <Settings className="h-4 w-4" />
      default: return <Activity className="h-4 w-4" />
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-300">Loading Tenant Dashboard...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="p-3 sm:p-4 lg:p-6 xl:p-8 min-h-screen w-full">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Company Dashboard
              </h1>
              <p className="text-gray-600 dark:text-gray-300 mt-1 sm:mt-2">
                Welcome back! Here's what's happening in your company today.
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="px-3 py-1 bg-transparent text-sm text-gray-700 dark:text-gray-300 border-0 focus:outline-none"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                </select>
              </div>
              <Button
                onClick={() => router.push('/admin/settings')}
                className="bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Settings className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Settings</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Company Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 lg:mb-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-5 lg:p-6 transition-all hover:shadow-xl transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-gray-600 dark:text-gray-300">Total Employees</div>
              <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">{companyStats.totalEmployees}</div>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {companyStats.activeEmployees} active
            </p>
          </div>

          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-5 lg:p-6 transition-all hover:shadow-xl transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-gray-600 dark:text-gray-300">Departments</div>
              <Building2 className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">{companyStats.departments}</div>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {companyStats.locations} locations
            </p>
          </div>

          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-5 lg:p-6 transition-all hover:shadow-xl transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-gray-600 dark:text-gray-300">Monthly Revenue</div>
              <DollarSign className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
              ${companyStats.monthlyRevenue.toLocaleString()}
            </div>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              <span className="text-green-600 dark:text-green-400">+{companyStats.growthRate}%</span> growth
            </p>
          </div>

          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-5 lg:p-6 transition-all hover:shadow-xl transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-gray-600 dark:text-gray-300">Profit Margin</div>
              <TrendingUp className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">{companyStats.profitMargin}%</div>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Net: ${(companyStats.monthlyRevenue - companyStats.monthlyExpenses).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 mb-6 lg:mb-8 transition-colors p-4 sm:p-6 hover:shadow-xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickActions.map((action) => (
              <Button
                key={action.id}
                onClick={() => router.push(action.route)}
                variant="outline"
                className="flex flex-col items-center p-6 h-auto border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:border-gray-400 dark:hover:border-gray-500 text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-all transform hover:scale-105"
              >
                <action.icon className={`h-8 w-8 mb-3 text-${action.color}-600 dark:text-${action.color}-400`} />
                <span className="text-sm font-medium mb-1">{action.title}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400 text-center">{action.description}</span>
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Recent Activities */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 transition-colors hover:shadow-xl">
            <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Activities</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Latest company activities and updates</p>
            </div>
            <div className="p-4 sm:p-6">
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${getStatusColor(activity.status)}`}>
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.action}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {activity.user} • {activity.timestamp}
                      </p>
                    </div>
                    <div className={`flex-shrink-0 ${getStatusColor(activity.status)} px-2 py-1 rounded-full text-xs`}>
                      {getStatusIcon(activity.status)}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
                  onClick={() => router.push('/admin/activities')}
                >
                  View All Activities
                </Button>
              </div>
            </div>
          </div>

          {/* Company Performance */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 transition-colors hover:shadow-xl">
            <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Performance Overview</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Key performance indicators</p>
            </div>
            <div className="p-4 sm:p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                      <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">Employee Satisfaction</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Based on recent surveys</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900 dark:text-white">87%</p>
                    <p className="text-xs text-green-600 dark:text-green-400">+5% from last month</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">Productivity</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Tasks completed this month</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900 dark:text-white">94%</p>
                    <p className="text-xs text-green-600 dark:text-green-400">+3% from last month</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
                      <Target className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">Goal Achievement</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Monthly targets met</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900 dark:text-white">78%</p>
                    <p className="text-xs text-yellow-600 dark:text-yellow-400">-2% from last month</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
                      <Award className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">Team Performance</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Overall team efficiency</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900 dark:text-white">91%</p>
                    <p className="text-xs text-green-600 dark:text-green-400">+4% from last month</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
                  onClick={() => router.push('/admin/analytics')}
                >
                  View Detailed Analytics
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Company Modules Overview */}
        <div className="mt-6 lg:mt-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 transition-colors hover:shadow-xl">
            <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Company Modules</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Access all your business modules</p>
            </div>
            <div className="p-4 sm:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Button
                  onClick={() => router.push('/hr')}
                  variant="outline"
                  className="flex flex-col items-center p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-600 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all transform hover:scale-105"
                >
                  <Users className="h-6 w-6 mb-2" />
                  <span className="text-sm font-medium">HR Management</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">Employees & Teams</span>
                </Button>

                <Button
                  onClick={() => router.push('/financial/dashboard')}
                  variant="outline"
                  className="flex flex-col items-center p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-300 dark:hover:border-green-600 text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400 transition-all transform hover:scale-105"
                >
                  <DollarSign className="h-6 w-6 mb-2" />
                  <span className="text-sm font-medium">Financial</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">Accounting & Reports</span>
                </Button>

                <Button
                  onClick={() => router.push('/inventory/dashboard')}
                  variant="outline"
                  className="flex flex-col items-center p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-orange-50 dark:hover:bg-orange-900/20 hover:border-orange-300 dark:hover:border-orange-600 text-gray-700 dark:text-gray-200 hover:text-orange-600 dark:hover:text-orange-400 transition-all transform hover:scale-105"
                >
                  <Package className="h-6 w-6 mb-2" />
                  <span className="text-sm font-medium">Inventory</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">Products & Stock</span>
                </Button>

                <Button
                  onClick={() => router.push('/sales/dashboard')}
                  variant="outline"
                  className="flex flex-col items-center p-4 h-auto border-gray-300 dark:border-gray-600 hover:bg-teal-50 dark:hover:bg-teal-900/20 hover:border-teal-300 dark:hover:border-teal-600 text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-400 transition-all transform hover:scale-105"
                >
                  <ShoppingCart className="h-6 w-6 mb-2" />
                  <span className="text-sm font-medium">Sales</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">Orders & Revenue</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
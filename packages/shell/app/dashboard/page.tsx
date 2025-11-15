'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  BarChart3,
  Users,
  DollarSign,
  ShoppingCart,
  TrendingUp,
  TrendingDown,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Clock,
  AlertTriangle,
  CheckCircle,
  Activity,
  PieChart,
  LineChart,
  Target,
  Zap,
  Star,
  MessageSquare,
  Bell,
  Settings,
  Plus,
  Download,
  Loader2,
  Shield,
  Building2,
  Package
} from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import Link from 'next/link'
import { getHRMSUrl, getCRMUrl, getInventoryUrl, getFinancialUrl, getSalesUrl, getAdminUrl, buildMicroserviceUrl } from '@/lib/microservice-urls'

export default function DashboardPage() {
  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()
  const [selectedTimeRange, setSelectedTimeRange] = useState('7 days')
  const [isExporting, setIsExporting] = useState(false)
  const [redirecting, setRedirecting] = useState(false)

  // Redirect to role-based dashboard if authenticated
  useEffect(() => {
    if (!loading && isAuthenticated && user?.role) {
      const role = user.role.toLowerCase()
      let redirectPath = '/dashboard-overview' // default fallback

      switch (role) {
        case 'super-admin':
        case 'superadmin':
          redirectPath = '/dashboard/superadmin'
          break
        case 'admin':
        case 'tenant-admin':
          redirectPath = '/dashboard/admin'
          break
        case 'hr':
        case 'hr_manager':
        case 'hr-manager':
          redirectPath = '/dashboard/hr'
          break
        case 'finance':
        case 'finance-manager':
          redirectPath = '/dashboard/finance'
          break
        case 'manager':
          redirectPath = '/dashboard/manager'
          break
        case 'employee':
          redirectPath = '/dashboard/employee'
          break
        default:
          redirectPath = '/dashboard-overview'
      }

      setRedirecting(true)
      router.push(redirectPath)
    } else if (!loading && !isAuthenticated) {
      // Redirect to login if not authenticated
      router.push('/auth/login')
    }
  }, [user, isAuthenticated, loading, router])

  // Show loading state while checking auth or redirecting
  if (loading || redirecting) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  // If not authenticated, show a general dashboard preview
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Please login to access your dashboard
            </p>
          </div>
          <div className="flex justify-center">
            <Button onClick={() => router.push('/auth/login')}>
              Login to Continue
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // Default dashboard view (shouldn't reach here due to redirect, but just in case)
  const stats = [
    {
      title: 'Total Revenue',
      value: '$125,430',
      change: '+12.5%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Total Orders',
      value: '2,847',
      change: '+8.2%',
      changeType: 'positive',
      icon: ShoppingCart,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Active Users',
      value: '1,234',
      change: '+15.3%',
      changeType: 'positive',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Conversion Rate',
      value: '3.2%',
      change: '-2.1%',
      changeType: 'negative',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  const quickActions = [
    {
      title: 'View All Dashboards',
      description: 'Access dashboard overview',
      icon: BarChart3,
      href: '/dashboard-overview',
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      title: 'CRM Dashboard',
      description: 'Customer relationship management',
      icon: Users,
      href: '/crm', // Will route to CRM microservice root (http://localhost:3001/)
      color: 'bg-green-600 hover:bg-green-700'
    },
    {
      title: 'Finance Dashboard',
      description: 'Financial management',
      icon: DollarSign,
      href: '/financial', // Will route to Financial microservice /financial (http://localhost:3004/financial)
      color: 'bg-purple-600 hover:bg-purple-700'
    },
    {
      title: 'Sales Dashboard',
      description: 'Sales management',
      icon: ShoppingCart,
      href: '/sales', // Will route to Sales microservice /sales (http://localhost:3005/sales)
      color: 'bg-teal-600 hover:bg-teal-700'
    },
    {
      title: 'Inventory',
      description: 'Inventory management',
      icon: Package,
      href: '/inventory/dashboard', // Will route to Inventory microservice dashboard
      color: 'bg-orange-600 hover:bg-orange-700'
    }
  ]

  const recentActivities = [
    {
      icon: CheckCircle,
      title: 'System operational',
      time: 'Just now',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      icon: Users,
      title: 'Welcome to Etelios ERP',
      time: 'Just now',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      icon: Activity,
      title: 'Dashboard ready',
      time: 'Just now',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ]

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">Welcome back! Here's what's happening today.</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button 
              variant="outline" 
              onClick={() => router.push('/dashboard-overview')}
            >
              <Eye className="h-4 w-4 mr-2" />
              View All Dashboards
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-3 rounded-full ${stat.bgColor}`}>
                        <Icon className={`h-6 w-6 ${stat.color}`} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-xs font-medium flex items-center ${
                        stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {stat.changeType === 'positive' ? (
                          <ArrowUpRight className="h-3 w-3 mr-1" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3 mr-1" />
                        )}
                        {stat.change}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Zap className="h-5 w-5 mr-2" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon
                // Helper function to get microservice URL
                const getMicroserviceUrl = (path: string): string => {
                  const HRMS_URL = getHRMSUrl()
                  const CRM_URL = getCRMUrl()
                  const INVENTORY_URL = getInventoryUrl()
                  const FINANCE_URL = getFinancialUrl()
                  const SALES_URL = getSalesUrl()
                  const ADMIN_URL = getAdminUrl()

                  if (path.startsWith('/crm')) {
                    // CRM dashboard is at root: http://localhost:3001/
                    return buildMicroserviceUrl(CRM_URL, path === '/crm' ? '/' : path.replace('/crm', ''))
                  }
                  if (path.startsWith('/financial') || path.startsWith('/finance')) {
                    // Financial dashboard is at /financial: http://localhost:3004/financial
                    return buildMicroserviceUrl(FINANCE_URL, path)
                  }
                  if (path.startsWith('/sales')) {
                    // Sales dashboard is at /sales: http://localhost:3005/sales
                    if (path === '/sales') {
                      return buildMicroserviceUrl(SALES_URL, '/sales')
                    }
                    return buildMicroserviceUrl(SALES_URL, path)
                  }
                  if (path.startsWith('/inventory')) {
                    // Special handling: /inventory/dashboard should go to /dashboard in inventory microservice
                    if (path === '/inventory/dashboard' || path === '/inventory/overview') {
                      return buildMicroserviceUrl(INVENTORY_URL, '/dashboard')
                    }
                    // Remove /inventory prefix for other routes
                    const remainingPath = path.replace('/inventory', '') || '/dashboard'
                    return buildMicroserviceUrl(INVENTORY_URL, remainingPath)
                  }
                  // Shell routes - use as is
                  return path
                }
                
                const finalHref = getMicroserviceUrl(action.href)
                const isExternal = finalHref.startsWith('http')
                
                if (isExternal) {
                  return (
                    <Button 
                      key={index} 
                      className={`w-full ${action.color} text-white`}
                      onClick={() => window.location.href = finalHref}
                    >
                      <Icon className="h-4 w-4 mr-2" />
                      {action.title}
                    </Button>
                  )
                }
                
                return (
                  <Link key={index} href={finalHref}>
                    <Button className={`w-full ${action.color} text-white`}>
                      <Icon className="h-4 w-4 mr-2" />
                      {action.title}
                    </Button>
                  </Link>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <LineChart className="h-5 w-5 mr-2" />
                Revenue Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <LineChart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400">Revenue trend chart</p>
                  <p className="text-sm text-gray-400 dark:text-gray-500">Integration with analytics service required</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sales Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <PieChart className="h-5 w-5 mr-2" />
                Sales Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <PieChart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400">Sales distribution chart</p>
                  <p className="text-sm text-gray-400 dark:text-gray-500">Integration with analytics service required</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="h-5 w-5 mr-2" />
              Recent Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivities.map((activity, index) => {
                const Icon = activity.icon
                return (
                  <div key={index} className={`flex items-center space-x-3 p-3 rounded-lg ${activity.bgColor} hover:opacity-80 transition-opacity`}>
                    <Icon className={`h-5 w-5 ${activity.color}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {activity.title}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}







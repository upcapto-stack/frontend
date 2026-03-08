'use client'

// Force dynamic rendering to avoid SSR issues with auth
export const dynamic = 'force-dynamic'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { toDeptValue } from '@/lib/dept-utils'
import { useAuthClient as useAuth } from '@etelios/shared'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  ArrowLeft,
  Building2,
  Users,
  DollarSign,
  ShoppingCart,
  TrendingUp,
  TrendingDown,
  Package,
  BarChart3,
  PieChart,
  LineChart,
  Target,
  Activity,
  Clock,
  CheckCircle,
  AlertTriangle,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Globe,
  Award,
  Briefcase
} from 'lucide-react'

export default function CompanyOverviewPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [selectedTimeRange, setSelectedTimeRange] = useState('30 days')

  // Company Stats
  const companyStats = [
    {
      title: 'Total Employees',
      value: '1,247',
      change: '+5.2%',
      changeType: 'positive',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Active Departments',
      value: '12',
      change: '+2',
      changeType: 'positive',
      icon: Building2,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Monthly Revenue',
      value: '$2.5M',
      change: '+18.3%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Growth Rate',
      value: '12.5%',
      change: '+2.1%',
      changeType: 'positive',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Department Performance
  const departments = [
    { name: 'Sales', employees: 45, revenue: '$850K', growth: '+15%', color: 'bg-blue-500' },
    { name: 'Marketing', employees: 23, revenue: '$320K', growth: '+8%', color: 'bg-green-500' },
    { name: 'Operations', employees: 67, revenue: '$1.2M', growth: '+12%', color: 'bg-purple-500' },
    { name: 'HR', employees: 18, revenue: 'N/A', growth: '+5%', color: 'bg-orange-500' },
    { name: 'Finance', employees: 15, revenue: 'N/A', growth: '+3%', color: 'bg-pink-500' },
    { name: 'IT', employees: 32, revenue: 'N/A', growth: '+10%', color: 'bg-indigo-500' }
  ]

  // Recent Activities
  const recentActivities = [
    {
      icon: CheckCircle,
      title: 'New employee onboarding completed',
      department: 'HR',
      time: '2 hours ago',
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      icon: TrendingUp,
      title: 'Sales target exceeded this month',
      department: 'Sales',
      time: '5 hours ago',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      icon: Package,
      title: 'New inventory shipment received',
      department: 'Operations',
      time: '1 day ago',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      icon: AlertTriangle,
      title: 'Monthly review meeting scheduled',
      department: 'Management',
      time: '2 days ago',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Company Info
  const companyInfo = {
    name: 'Etelios Corporation',
    industry: 'Technology & Services',
    founded: '2015',
    locations: 5,
    employees: 1247,
    website: 'www.etelios.com',
    email: 'contact@etelios.com',
    phone: '+1 (555) 123-4567',
    address: '123 Business Park, Suite 100, San Francisco, CA 94105'
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header with Back Button */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push('/dashboard')}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Dashboard</span>
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Company Overview</h1>
              <p className="text-gray-600 dark:text-gray-400">Complete company insights and performance metrics</p>
            </div>
          </div>
        </div>

        {/* Company Info Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Building2 className="h-5 w-5 mr-2" />
              Company Information
            </CardTitle>
            <CardDescription>Overview of company details and contact information</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Building2 className="h-4 w-4" />
                  <span>Company Name</span>
                </div>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{companyInfo.name}</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Briefcase className="h-4 w-4" />
                  <span>Industry</span>
                </div>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{companyInfo.industry}</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Calendar className="h-4 w-4" />
                  <span>Founded</span>
                </div>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{companyInfo.founded}</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <MapPin className="h-4 w-4" />
                  <span>Locations</span>
                </div>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{companyInfo.locations} Offices</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Mail className="h-4 w-4" />
                  <span>Email</span>
                </div>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{companyInfo.email}</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Phone className="h-4 w-4" />
                  <span>Phone</span>
                </div>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{companyInfo.phone}</p>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <MapPin className="h-4 w-4" />
                <span>Address</span>
              </div>
              <p className="text-base font-medium text-gray-900 dark:text-white mt-1">{companyInfo.address}</p>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {companyStats.map((stat, index) => {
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
                          <TrendingUp className="h-3 w-3 mr-1" />
                        ) : (
                          <TrendingDown className="h-3 w-3 mr-1" />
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

        {/* Department Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Department Performance
            </CardTitle>
            <CardDescription>Overview of all departments and their performance metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {departments.map((dept, index) => (
                <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-gray-900 dark:text-white">{dept.name}</h3>
                    <div className={`w-3 h-3 rounded-full ${dept.color}`} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Employees</span>
                      <span className="font-medium text-gray-900 dark:text-white">{dept.employees}</span>
                    </div>
                    {dept.revenue !== 'N/A' && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Revenue</span>
                        <span className="font-medium text-gray-900 dark:text-white">{dept.revenue}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Growth</span>
                      <span className="font-medium text-green-600">{dept.growth}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Trend */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <LineChart className="h-5 w-5 mr-2" />
                Revenue Trend (Last 12 Months)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <LineChart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400">Revenue trend visualization</p>
                  <p className="text-sm text-gray-400 dark:text-gray-500">Integration with analytics service required</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Department Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <PieChart className="h-5 w-5 mr-2" />
                Employee Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <PieChart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400">Department distribution chart</p>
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
              Recent Company Activities
            </CardTitle>
            <CardDescription>Latest updates and events across the company</CardDescription>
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
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {toDeptValue(activity.department as string | { id?: string; name?: string; code?: string } | null)}
                        </span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {activity.time}
                        </span>
                      </div>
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


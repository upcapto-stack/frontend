'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { BarChart3, TrendingUp, Users, DollarSign, Package, ShoppingCart, Activity, Target, PieChart, LineChart, BarChart, Download, RefreshCw, Filter, Calendar, Eye, ArrowUpRight, ArrowDownRight, ArrowLeft, User, Eye as EyeIcon, Filter as FilterIcon, Download as DownloadIcon, User as UserIcon, Users as UsersIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, PieChart as PieChartIcon, LineChart as LineChartIcon, Activity as ActivityIcon, Calendar as CalendarIcon, Target as TargetIcon, RefreshCw as RefreshIcon } from 'lucide-react'
import { cn } from '../../utils/cn'
import { Button } from '@/components/ui/button'

export default function CompleteAnalytics() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('overview')
  const [dateRange, setDateRange] = useState('30d')

  // System metrics
  const systemMetrics = [
    {
      title: 'Total Revenue',
      value: '₹12.5 Cr',
      change: '+18.2%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Active Users',
      value: '1,247',
      change: '+12.5%',
      changeType: 'positive',
      icon: Users,
      color: 'text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Orders Processed',
      value: '2,847',
      change: '+8.2%',
      changeType: 'positive',
      icon: ShoppingCart,
      color: 'text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Products in Catalog',
      value: '968',
      change: '+5.7%',
      changeType: 'positive',
      icon: Package,
      color: 'text-orange-400',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ]

  // Revenue chart data
  const revenueData = [
    { month: 'Jan', revenue: 1200000, orders: 450, users: 1200 },
    { month: 'Feb', revenue: 1350000, orders: 520, users: 1250 },
    { month: 'Mar', revenue: 1180000, orders: 480, users: 1220 },
    { month: 'Apr', revenue: 1420000, orders: 580, users: 1280 },
    { month: 'May', revenue: 1580000, orders: 620, users: 1320 },
    { month: 'Jun', revenue: 1650000, orders: 680, users: 1350 },
    { month: 'Jul', revenue: 1720000, orders: 720, users: 1380 },
    { month: 'Aug', revenue: 1890000, orders: 780, users: 1420 },
    { month: 'Sep', revenue: 2010000, orders: 820, users: 1450 },
    { month: 'Oct', revenue: 2180000, orders: 880, users: 1480 },
    { month: 'Nov', revenue: 2350000, orders: 920, users: 1520 },
    { month: 'Dec', revenue: 2400000, orders: 950, users: 1550 }
  ]

  // Module performance data
  const modulePerformance = [
    { name: 'HR Management', usage: 95, revenue: 32000, users: 1156, growth: 25, color: 'bg-blue-400' },
    { name: 'Finance & Accounting', usage: 88, revenue: 25000, users: 892, growth: 12, color: 'bg-green-400' },
    { name: 'Sales & POS', usage: 92, revenue: 22000, users: 723, growth: 22, color: 'bg-orange-400' },
    { name: 'Inventory & WMS', usage: 85, revenue: 18000, users: 567, growth: 15, color: 'bg-purple-500' },
    { name: 'CRM & Marketing', usage: 78, revenue: 15000, users: 445, growth: 8, color: 'bg-pink-500' },
    { name: 'Project Management', usage: 72, revenue: 12000, users: 334, growth: 18, color: 'bg-indigo-500' }
  ]

  // User activity data
  const userActivity = [
    { hour: '00:00', users: 45, sessions: 120 },
    { hour: '02:00', users: 32, sessions: 85 },
    { hour: '04:00', users: 28, sessions: 70 },
    { hour: '06:00', users: 35, sessions: 95 },
    { hour: '08:00', users: 180, sessions: 450 },
    { hour: '10:00', users: 220, sessions: 580 },
    { hour: '12:00', users: 195, sessions: 520 },
    { hour: '14:00', users: 210, sessions: 560 },
    { hour: '16:00', users: 185, sessions: 490 },
    { hour: '18:00', users: 165, sessions: 420 },
    { hour: '20:00', users: 140, sessions: 380 },
    { hour: '22:00', users: 95, sessions: 250 }
  ]

  // Top performing features
  const topFeatures = [
    { name: 'Dashboard Analytics', usage: 98, satisfaction: 4.8, users: 1247 },
    { name: 'User Management', usage: 95, satisfaction: 4.7, users: 1156 },
    { name: 'Financial Reports', usage: 92, satisfaction: 4.6, users: 892 },
    { name: 'Inventory Tracking', usage: 88, satisfaction: 4.5, users: 567 },
    { name: 'POS System', usage: 85, satisfaction: 4.4, users: 723 }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push('/tenant-admin')}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </Button>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h2>
            <p className="text-gray-600 dark:text-gray-200">Comprehensive business intelligence and insights</p>
          </div>
        </div>
        <div className="flex items-center space-x-4 w-full sm:w-auto">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white rounded-lg transition-colors shadow-sm hover:shadow-md">
            <Download className="h-4 w-4" />
            <span>Export</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-lg transition-colors border border-gray-300 dark:border-gray-600">
            <Filter className="h-4 w-4" />
            <span className="hidden sm:inline">Filter</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-lg transition-colors border border-gray-300 dark:border-gray-600">
            <RefreshCw className="h-4 w-4" />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {systemMetrics.map((metric, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                <metric.icon className={`h-6 w-6 ${metric.color}`} />
              </div>
              <div className="flex items-center space-x-1">
                {metric.changeType === 'positive' ? (
                  <ArrowUpRight className="h-4 w-4 text-green-500 dark:text-green-400" />
                ) : (
                  <ArrowDownRight className="h-4 w-4 text-red-500 dark:text-red-400" />
                )}
                <span className={cn(
                  "text-sm font-medium",
                  metric.changeType === 'positive' ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                )}>
                  {metric.change}
                </span>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {metric.value}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-200">
                {metric.title}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg w-fit border border-gray-200 dark:border-gray-700">
        {[
          { id: 'overview', label: 'Overview', icon: BarChart3 },
          { id: 'revenue', label: 'Revenue', icon: DollarSign },
          { id: 'modules', label: 'Modules', icon: Package },
          { id: 'users', label: 'Users', icon: Users }
        ].map((tab) => {
          const IconComponent = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-200",
                activeTab === tab.id
                  ? "bg-white dark:bg-gray-700 shadow-sm text-blue-600 dark:text-blue-400 font-medium"
                  : "text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-white"
              )}
            >
              <IconComponent className="h-4 w-4" />
              <span className="font-medium">{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Revenue Trend</h3>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-500 dark:text-green-400" />
                <button className="px-3 py-1.5 text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors">
                  View Details
                </button>
              </div>
            </div>
            <div className="space-y-4">
              {revenueData.slice(-6).map((item, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-16 text-sm text-gray-600 dark:text-gray-300 font-medium">{item.month}</div>
                  <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(item.revenue / 2400000) * 100}%` }}
                    ></div>
                  </div>
                  <div className="w-20 text-sm font-medium text-gray-900 dark:text-white text-right">
                    ₹{(item.revenue / 100000).toFixed(1)}L
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Module Performance */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Module Performance</h3>
              <div className="flex items-center gap-2">
                <Package className="h-5 w-5 text-blue-500 dark:text-blue-400" />
                <button className="px-3 py-1.5 text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors">
                  View All
                </button>
              </div>
            </div>
            <div className="space-y-4">
              {modulePerformance.slice(0, 5).map((module, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${module.color}`}></div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{module.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">{module.users} users</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{module.usage}%</p>
                    <p className="text-xs text-green-600 dark:text-green-400">+{module.growth}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'revenue' && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Revenue Analytics</h3>
            <div className="flex items-center gap-3">
              <DollarSign className="h-5 w-5 text-green-500 dark:text-green-400" />
              <button className="px-3 py-1.5 text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors">
                Export Report
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {revenueData.slice(-6).map((item, index) => (
              <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{item.month}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-300">{item.orders} orders</span>
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  ₹{(item.revenue / 100000).toFixed(1)}L
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(item.revenue / 2400000) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'modules' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Module Usage Statistics</h3>
              <div className="flex items-center gap-3">
                <BarChart3 className="h-5 w-5 text-blue-500 dark:text-blue-400" />
                <button className="px-3 py-1.5 text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors">
                  Compare
                </button>
              </div>
            </div>
            <div className="space-y-4">
              {modulePerformance.map((module, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${module.color} text-white shadow-sm`}>
                      <Package className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">{module.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">{module.users} users • ₹{(module.revenue / 1000).toFixed(0)}K revenue</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{module.usage}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Usage</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-green-600 dark:text-green-400">+{module.growth}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Growth</p>
                    </div>
                    <div className="w-20 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div
                        className={`${module.color} h-2 rounded-full transition-all duration-500`}
                        style={{ width: `${module.usage}%` }}
                      ></div>
                    </div>
                    <button className="px-3 py-1.5 text-xs font-medium bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors">
                      Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">User Activity</h3>
              <div className="flex items-center gap-3">
                <Activity className="h-5 w-5 text-blue-500 dark:text-blue-400" />
                <button className="px-3 py-1.5 text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors">
                  Export Data
                </button>
              </div>
            </div>
            <div className="space-y-4">
              {userActivity.slice(0, 8).map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 dark:bg-blue-400 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{activity.hour}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.users}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Users</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.sessions}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Sessions</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Top Features</h3>
              <div className="flex items-center gap-3">
                <Target className="h-5 w-5 text-green-500 dark:text-green-400" />
                <button className="px-3 py-1.5 text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors">
                  View Report
                </button>
              </div>
            </div>
            <div className="space-y-4">
              {topFeatures.map((feature, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center border border-blue-200 dark:border-blue-800">
                      <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{index + 1}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{feature.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">{feature.users} users • {feature.satisfaction}/5 rating</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{feature.usage}%</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Usage</p>
                    </div>
                    <button className="px-3 py-1.5 text-xs font-medium bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors">
                      View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

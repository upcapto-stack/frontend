'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { BarChart3, TrendingUp, TrendingDown, Users, DollarSign, Activity, Package, ShoppingCart, Heart, Target, Shield, Database, Globe, Zap, PieChart, LineChart, BarChart, User, User as UserIcon, Users as UsersIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, PieChart as PieChartIcon, LineChart as LineChartIcon, Activity as ActivityIcon, Shield as ShieldIcon, Database as DatabaseIcon, Target as TargetIcon, Zap as ZapIcon, Heart as HeartIcon, Globe as GlobeIcon } from 'lucide-react'

export default function ModuleAnalytics() {
  // Module usage data
  const moduleUsageData = [
    { name: 'HR Management', usage: 95, revenue: 25000, users: 1247, growth: 12, color: 'bg-blue-400' },
    { name: 'Finance & Accounting', usage: 87, revenue: 18000, users: 892, growth: 8, color: 'bg-green-400' },
    { name: 'Inventory & WMS', usage: 78, revenue: 15000, users: 567, growth: 15, color: 'bg-purple-500' },
    { name: 'Sales & POS', usage: 82, revenue: 22000, users: 723, growth: 22, color: 'bg-orange-400' },
    { name: 'CRM & Marketing', usage: 73, revenue: 12000, users: 445, growth: 18, color: 'bg-pink-500' },
    { name: 'Project Management', usage: 68, revenue: 8500, users: 334, growth: 5, color: 'bg-indigo-500' },
    { name: 'Analytics & Reporting', usage: 91, revenue: 32000, users: 1156, growth: 25, color: 'bg-cyan-500' },
    { name: 'Communication', usage: 85, revenue: 14000, users: 678, growth: 10, color: 'bg-teal-500' }
  ]

  // Revenue trends over time
  const revenueTrends = [
    { month: 'Jan', revenue: 45000, users: 800 },
    { month: 'Feb', revenue: 52000, users: 920 },
    { month: 'Mar', revenue: 48000, users: 880 },
    { month: 'Apr', revenue: 61000, users: 1100 },
    { month: 'May', revenue: 58000, users: 1050 },
    { month: 'Jun', revenue: 67000, users: 1200 },
    { month: 'Jul', revenue: 72000, users: 1300 },
    { month: 'Aug', revenue: 68000, users: 1250 },
    { month: 'Sep', revenue: 75000, users: 1350 },
    { month: 'Oct', revenue: 82000, users: 1450 },
    { month: 'Nov', revenue: 78000, users: 1400 },
    { month: 'Dec', revenue: 85000, users: 1500 }
  ]

  // User activity by module
  const userActivityData = [
    { module: 'HR Management', dailyActive: 1156, weeklyActive: 1247, monthlyActive: 1247 },
    { module: 'Finance', dailyActive: 892, weeklyActive: 945, monthlyActive: 1000 },
    { module: 'Inventory', dailyActive: 567, weeklyActive: 623, monthlyActive: 700 },
    { module: 'Sales', dailyActive: 723, weeklyActive: 789, monthlyActive: 850 },
    { module: 'CRM', dailyActive: 445, weeklyActive: 512, monthlyActive: 600 },
    { module: 'Projects', dailyActive: 334, weeklyActive: 378, monthlyActive: 450 },
    { module: 'Analytics', dailyActive: 1156, weeklyActive: 1200, monthlyActive: 1247 },
    { module: 'Communication', dailyActive: 678, weeklyActive: 745, monthlyActive: 800 }
  ]

  // Performance metrics
  const performanceMetrics = [
    { metric: 'Average Response Time', value: '245ms', trend: 'down', change: '-12%' },
    { metric: 'Uptime', value: '99.9%', trend: 'up', change: '+0.1%' },
    { metric: 'Error Rate', value: '0.02%', trend: 'down', change: '-0.01%' },
    { metric: 'Throughput', value: '2.4M req/min', trend: 'up', change: '+15%' }
  ]

  return (
    <div className="space-y-6">
      {/* Module Usage Overview */}
      <Card className="bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-xl border-0">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
          <CardTitle className="text-xl font-bold text-white flex items-center">
            <BarChart3 className="w-6 h-6 mr-2 text-blue-400" />
            Module Usage Analytics
          </CardTitle>
          <CardDescription className="text-gray-200">
            Comprehensive analytics across all modules and companies
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Module Usage Chart */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Module Usage Percentage</h3>
              <div className="space-y-4">
                {moduleUsageData.map((module, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-200">{module.name}</span>
                      <span className="text-sm font-bold text-white">{module.usage}%</span>
                    </div>
                    <div className="w-full bg-gray-600 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full ${module.color} transition-all duration-1000 ease-out`}
                        style={{ width: `${module.usage}%` }}
                      ></div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-200">
                      <span>{module.users} users</span>
                      <span className="flex items-center">
                        <TrendingUp className="w-3 h-3 mr-1 text-green-400" />
                        +{module.growth}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Revenue by Module */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Revenue by Module</h3>
              <div className="space-y-4">
                {moduleUsageData.map((module, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full ${module.color}`}></div>
                      <span className="text-sm font-medium text-gray-200">{module.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-white">
                        ${module.revenue.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-200">
                        {module.users} users
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Revenue Trends */}
      <Card className="bg-gradient-to-br from-white to-green-50/30 dark:from-gray-800 dark:to-green-900/10 shadow-xl border-0">
        <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
          <CardTitle className="text-xl font-bold text-white flex items-center">
            <TrendingUp className="w-6 h-6 mr-2 text-green-400" />
            Revenue Trends
          </CardTitle>
          <CardDescription className="text-gray-200">
            Monthly revenue and user growth trends
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Revenue Chart */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Monthly Revenue</h3>
              <div className="space-y-3">
                {revenueTrends.slice(-6).map((month, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-gray-200 w-12">{month.month}</span>
                    <div className="flex-1 mx-4">
                      <div className="w-full bg-gray-600 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full bg-gradient-to-r from-green-500 to-blue-500 transition-all duration-1000 ease-out"
                          style={{ width: `${(month.revenue / 85000) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-white">
                      ${month.revenue.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* User Growth Chart */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">User Growth</h3>
              <div className="space-y-3">
                {revenueTrends.slice(-6).map((month, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-gray-200 w-12">{month.month}</span>
                    <div className="flex-1 mx-4">
                      <div className="w-full bg-gray-600 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000 ease-out"
                          style={{ width: `${(month.users / 1500) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-white">
                      {month.users.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* User Activity Analytics */}
      <Card className="bg-gradient-to-br from-white to-purple-50/30 dark:from-gray-800 dark:to-purple-900/10 shadow-xl border-0">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
          <CardTitle className="text-xl font-bold text-white flex items-center">
            <Users className="w-6 h-6 mr-2 text-purple-400" />
            User Activity by Module
          </CardTitle>
          <CardDescription className="text-gray-200">
            Daily, weekly, and monthly active users across all modules
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-200">Module</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-200">Daily Active</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-200">Weekly Active</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-200">Monthly Active</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-200">Engagement</th>
                </tr>
              </thead>
              <tbody>
                {userActivityData.map((module, index) => {
                  const engagement = ((module.dailyActive / module.monthlyActive) * 100).toFixed(1)
                  return (
                    <tr key={index} className="border-b border-gray-100 dark:border-gray-700 hover:bg-white/10/50">
                      <td className="py-3 px-4 text-sm font-medium text-white">{module.module}</td>
                      <td className="py-3 px-4 text-sm text-gray-200 text-right">{module.dailyActive.toLocaleString()}</td>
                      <td className="py-3 px-4 text-sm text-gray-200 text-right">{module.weeklyActive.toLocaleString()}</td>
                      <td className="py-3 px-4 text-sm text-gray-200 text-right">{module.monthlyActive.toLocaleString()}</td>
                      <td className="py-3 px-4 text-sm text-right">
                        <Badge className={`${
                          parseFloat(engagement) > 80 ? 'bg-green-400' :
                          parseFloat(engagement) > 60 ? 'bg-yellow-500' : 'bg-red-400'
                        } text-white`}>
                          {engagement}%
                        </Badge>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <Card className="bg-gradient-to-br from-white to-orange-50/30 dark:from-gray-800 dark:to-orange-900/10 shadow-xl border-0">
        <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
          <CardTitle className="text-xl font-bold text-white flex items-center">
            <Activity className="w-6 h-6 mr-2 text-orange-400" />
            System Performance Metrics
          </CardTitle>
          <CardDescription className="text-gray-200">
            Real-time performance indicators across all modules
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {performanceMetrics.map((metric, index) => (
              <div key={index} className="p-4 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-200">{metric.metric}</h4>
                  <div className={`flex items-center text-xs ${
                    metric.trend === 'up' ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {metric.trend === 'up' ? (
                      <TrendingUp className="w-3 h-3 mr-1" />
                    ) : (
                      <TrendingDown className="w-3 h-3 mr-1" />
                    )}
                    {metric.change}
                  </div>
                </div>
                <div className="text-2xl font-bold text-white">{metric.value}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Module Comparison */}
      <Card className="bg-gradient-to-br from-white to-indigo-50/30 dark:from-gray-800 dark:to-indigo-900/10 shadow-xl border-0">
        <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20">
          <CardTitle className="text-xl font-bold text-white flex items-center">
            <PieChart className="w-6 h-6 mr-2 text-indigo-600" />
            Module Performance Comparison
          </CardTitle>
          <CardDescription className="text-gray-200">
            Side-by-side comparison of all modules
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {moduleUsageData.map((module, index) => (
              <div key={index} className="p-4 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 shadow-sm hover:shadow-md transition-all duration-200">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-white">{module.name}</h4>
                  <div className={`w-3 h-3 rounded-full ${module.color}`}></div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-200">Usage</span>
                    <span className="font-medium text-white">{module.usage}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-200">Revenue</span>
                    <span className="font-medium text-white">${module.revenue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-200">Users</span>
                    <span className="font-medium text-white">{module.users.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-200">Growth</span>
                    <span className="font-medium text-green-400 dark:text-green-400">+{module.growth}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  )
}

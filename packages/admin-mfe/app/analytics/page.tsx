'use client'

import { useState, useEffect } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { BarChart3, TrendingUp, Users, Building2, DollarSign, Activity, Calendar, Download, Filter, RefreshCw, User, Star, Filter as FilterIcon, Download as DownloadIcon, User as UserIcon, Users as UsersIcon, Building2 as BuildingIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, Activity as ActivityIcon, Calendar as CalendarIcon, Star as StarIcon, RefreshCw as RefreshIcon } from 'lucide-react'

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('30d')

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setLoading(false), 1000)
  }, [])

  const stats = [
    { label: 'Total Revenue', value: '$125,430', change: '+12.5%', icon: DollarSign, color: 'text-green-400' },
    { label: 'Active Tenants', value: '47', change: '+8.2%', icon: Building2, color: 'text-blue-400' },
    { label: 'Total Users', value: '1,234', change: '+15.3%', icon: Users, color: 'text-purple-400' },
    { label: 'System Uptime', value: '99.9%', change: '+0.1%', icon: Activity, color: 'text-green-400' }
  ]

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-200">Loading Analytics...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                Analytics & Reports
              </h1>
              <p className="text-gray-200 mt-2">
                System performance and business metrics
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-3 py-2 border border-white/30 rounded-md bg-white/20 text-white"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
              <Button variant="outline" className="flex items-center space-x-2">
                <Download className="h-4 w-4" />
                <span className="hidden sm:inline">Export</span>
              </Button>
              <Button variant="outline" className="flex items-center space-x-2">
                <RefreshCw className="h-4 w-4" />
                <span className="hidden sm:inline">Refresh</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 lg:mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-4 sm:p-6 transition-colors">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <stat.icon className={`h-6 w-6 sm:h-8 sm:w-8 ${stat.color}`} />
                </div>
                <div className="ml-3 sm:ml-4">
                  <p className="text-sm font-medium text-gray-200">{stat.label}</p>
                  <p className="text-xl sm:text-2xl font-semibold text-white">{stat.value}</p>
                  <p className={`text-sm ${stat.color}`}>{stat.change}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6 lg:mb-8">
          {/* Revenue Chart */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-6 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Revenue Trend</h3>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
            <div className="h-64 flex items-center justify-center bg-white/5 rounded-lg">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-gray-200 mx-auto mb-2" />
                <p className="text-gray-200">Revenue chart will be displayed here</p>
              </div>
            </div>
          </div>

          {/* User Growth Chart */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow p-6 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">User Growth</h3>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
            <div className="h-64 flex items-center justify-center bg-white/5 rounded-lg">
              <div className="text-center">
                <TrendingUp className="h-12 w-12 text-gray-200 mx-auto mb-2" />
                <p className="text-gray-200">User growth chart will be displayed here</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow transition-colors">
          <div className="px-4 sm:px-6 py-4 border-b border-white/20">
            <h3 className="text-lg font-medium text-white">Recent Activity</h3>
            <p className="text-sm text-gray-200">Latest system events and user actions</p>
          </div>
          <div className="p-4 sm:p-6">
            <div className="space-y-4">
              {[
                { action: 'New tenant registered', time: '2 minutes ago', type: 'success' },
                { action: 'Payment received from Acme Corp', time: '15 minutes ago', type: 'info' },
                { action: 'User login from TechStart Inc', time: '1 hour ago', type: 'info' },
                { action: 'System backup completed', time: '2 hours ago', type: 'success' },
                { action: 'Tenant suspended: Global Solutions', time: '3 hours ago', type: 'warning' }
              ].map((activity, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.type === 'success' ? 'bg-green-400' :
                    activity.type === 'warning' ? 'bg-yellow-500' :
                    'bg-blue-400'
                  }`}></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{activity.action}</p>
                    <p className="text-xs text-gray-200">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

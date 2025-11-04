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
              <Button variant="outline" className="border-white/30 text-white">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-300 mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className={`text-sm mt-1 ${stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                      {stat.change}
                    </p>
                  </div>
                  <Icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </div>
            )
          })}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-4">Revenue Trend</h2>
            <div className="h-64 flex items-center justify-center text-gray-400">
              <BarChart3 className="h-16 w-16 opacity-50" />
              <p className="ml-4">Chart visualization would go here</p>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-4">User Growth</h2>
            <div className="h-64 flex items-center justify-center text-gray-400">
              <TrendingUp className="h-16 w-16 opacity-50" />
              <p className="ml-4">Chart visualization would go here</p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
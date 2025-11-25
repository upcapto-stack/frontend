'use client'

import { useState } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { BarChart3, TrendingUp, Users, Building2, DollarSign, Activity, Download, AlertTriangle } from 'lucide-react'
import { usePlatformMetrics, useAnalytics } from '@/hooks/useApi'

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('30d')
  const { data: platformMetrics, loading: metricsLoading, error: metricsError } = usePlatformMetrics()
  const { data: analyticsData, loading: analyticsLoading, error: analyticsError } = useAnalytics(timeRange)
  
  const loading = metricsLoading || analyticsLoading
  const error = metricsError || analyticsError
  
  // Format stats from real data
  const stats = platformMetrics ? [
    { 
      label: 'Total Revenue', 
      value: `$${((platformMetrics.totalRevenue || 0) / 1000).toLocaleString()}K`, 
      change: '+12.5%', 
      icon: DollarSign, 
      color: 'text-green-400' 
    },
    { 
      label: 'Active Tenants', 
      value: (platformMetrics.activeTenants || 0).toString(), 
      change: '+8.2%', 
      icon: Building2, 
      color: 'text-blue-400' 
    },
    { 
      label: 'Total Users', 
      value: (platformMetrics.totalUsers || 0).toLocaleString(), 
      change: '+15.3%', 
      icon: Users, 
      color: 'text-purple-400' 
    },
    { 
      label: 'System Uptime', 
      value: `${platformMetrics.systemUptime || 0}%`, 
      change: '+0.1%', 
      icon: Activity, 
      color: 'text-green-400' 
    }
  ] : []

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-900 dark:text-gray-200">Loading Analytics...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
                <BarChart3 className="h-8 w-8 mr-3 text-blue-600" />
                Analytics & Reports
              </h1>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                System performance and business metrics
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-lg animate-pulse">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24 mb-2"></div>
                <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-32 mb-2"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 mb-6">
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400 mr-2" />
              <p className="text-red-800 dark:text-red-200">Failed to load analytics: {error}</p>
            </div>
          </div>
        ) : stats.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">{stat.label}</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                      <p className={`text-sm mt-1 ${stat.change.startsWith('+') ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                        {stat.change}
                      </p>
                    </div>
                    <Icon className={`h-8 w-8 ${stat.color}`} />
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl p-6 mb-6">
            <p className="text-gray-600 dark:text-gray-400">No analytics data available</p>
          </div>
        )}

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-lg">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Revenue Trend</h2>
            <div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
              <BarChart3 className="h-16 w-16 opacity-50" />
              <p className="ml-4">Chart visualization would go here</p>
            </div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-lg">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">User Growth</h2>
            <div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
              <TrendingUp className="h-16 w-16 opacity-50" />
              <p className="ml-4">Chart visualization would go here</p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
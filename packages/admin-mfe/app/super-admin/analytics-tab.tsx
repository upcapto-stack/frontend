'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BarChart3, PieChart, LineChart, TrendingUp, TrendingDown,
  DollarSign, Users, Building2, Activity, RefreshCw, Loader2,
  AlertCircle, Download
} from 'lucide-react'
import { useAnalytics } from '@/hooks/useApi'

export default function AnalyticsTab() {
  const [timeRange, setTimeRange] = useState('7d')
  
  // Fetch analytics from API - NO MOCK DATA
  const { data: analyticsData, loading: analyticsLoading, error: analyticsError, refetch: refetchAnalytics } = useAnalytics(timeRange)

  if (analyticsLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading analytics...</p>
        </div>
      </div>
    )
  }

  if (analyticsError) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
          <p className="text-gray-900 dark:text-white font-semibold mb-2">Failed to load analytics</p>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{analyticsError}</p>
          <Button onClick={() => refetchAnalytics()}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Platform Analytics & Insights</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Real-time metrics, revenue tracking, and business intelligence
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {['24h', '7d', '30d', '90d'].map((range) => (
            <Button
              key={range}
              variant={timeRange === range ? 'default' : 'outline'}
              size="sm"
              onClick={() => setTimeRange(range)}
            >
              {range}
            </Button>
          ))}
          <Button variant="outline" onClick={() => refetchAnalytics()}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Analytics Data */}
      {!analyticsData ? (
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
          <CardContent className="p-12">
            <div className="text-center">
              <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No Analytics Data Available
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Analytics data will appear here once available from the backend.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                ${analyticsData.revenue?.toLocaleString() || '0'}
              </div>
              {analyticsData.revenueChange && (
                <div className="flex items-center text-sm mt-2">
                  {analyticsData.revenueChange > 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={analyticsData.revenueChange > 0 ? 'text-green-600' : 'text-red-600'}>
                    {Math.abs(analyticsData.revenueChange).toFixed(1)}%
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {analyticsData.activeUsers?.toLocaleString() || '0'}
              </div>
              {analyticsData.usersChange && (
                <div className="flex items-center text-sm mt-2">
                  {analyticsData.usersChange > 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={analyticsData.usersChange > 0 ? 'text-green-600' : 'text-red-600'}>
                    {Math.abs(analyticsData.usersChange).toFixed(1)}%
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">New Tenants</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {analyticsData.newTenants?.toLocaleString() || '0'}
              </div>
              {analyticsData.tenantsChange && (
                <div className="flex items-center text-sm mt-2">
                  {analyticsData.tenantsChange > 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={analyticsData.tenantsChange > 0 ? 'text-green-600' : 'text-red-600'}>
                    {Math.abs(analyticsData.tenantsChange).toFixed(1)}%
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">API Calls</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {analyticsData.apiCalls?.toLocaleString() || '0'}
              </div>
              {analyticsData.apiCallsChange && (
                <div className="flex items-center text-sm mt-2">
                  {analyticsData.apiCallsChange > 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={analyticsData.apiCallsChange > 0 ? 'text-green-600' : 'text-red-600'}>
                    {Math.abs(analyticsData.apiCallsChange).toFixed(1)}%
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Charts Placeholder - Will be implemented with real chart library */}
      <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle>Analytics Charts</CardTitle>
          <CardDescription>Revenue trends, user growth, and usage patterns</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            Charts will be displayed here when analytics data is available from the backend API.
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

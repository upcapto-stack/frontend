'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, TrendingUp, Database, Users, FileText, Activity } from 'lucide-react'
import { apiUtils } from '@/lib/api-client'

interface UsageData {
  storage: {
    used: number
    limit: number
    unit: 'GB'
  }
  apiCalls: {
    current: number
    limit: number
    period: 'month'
  }
  users: {
    active: number
    total: number
    limit: number
  }
  documents: {
    count: number
    limit: number
  }
}

export default function TenantUsagePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [usage, setUsage] = useState<UsageData | null>(null)

  useEffect(() => {
    fetchUsage()
  }, [])

  const fetchUsage = async () => {
    try {
      setLoading(true)
      const response = await apiUtils.get<{ data: UsageData }>('/api/tenant/usage')
      if (response.data) {
        setUsage(response.data)
      }
    } catch (error) {
      console.error('Error fetching usage:', error)
    } finally {
      setLoading(false)
    }
  }

  const getPercentage = (used: number, limit: number) => {
    return Math.min((used / limit) * 100, 100)
  }

  const getUsageColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-red-500'
    if (percentage >= 70) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading usage data...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  if (!usage) {
    return (
      <AdminLayout>
        <div className="p-4 sm:p-6 lg:p-8">
          <p className="text-gray-600 dark:text-gray-400">No usage data available</p>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-8 min-h-screen">
        <div className="mb-6 flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push('/tenant-admin/settings')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Usage & Limits
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Monitor your resource usage and limits
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="h-5 w-5 mr-2 text-blue-400" />
                Storage Usage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-300">Used</span>
                    <span className="text-white font-semibold">
                      {usage.storage.used} {usage.storage.unit} / {usage.storage.limit} {usage.storage.unit}
                    </span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2.5">
                    <div
                      className={`h-2.5 rounded-full ${getUsageColor(getPercentage(usage.storage.used, usage.storage.limit))}`}
                      style={{ width: `${getPercentage(usage.storage.used, usage.storage.limit)}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    {getPercentage(usage.storage.used, usage.storage.limit).toFixed(1)}% used
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="h-5 w-5 mr-2 text-green-400" />
                API Calls ({usage.apiCalls.period})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-300">Current</span>
                    <span className="text-white font-semibold">
                      {usage.apiCalls.current.toLocaleString()} / {usage.apiCalls.limit.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2.5">
                    <div
                      className={`h-2.5 rounded-full ${getUsageColor(getPercentage(usage.apiCalls.current, usage.apiCalls.limit))}`}
                      style={{ width: `${getPercentage(usage.apiCalls.current, usage.apiCalls.limit)}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    {getPercentage(usage.apiCalls.current, usage.apiCalls.limit).toFixed(1)}% used
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-5 w-5 mr-2 text-purple-400" />
                Users
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-300">Active / Total</span>
                    <span className="text-white font-semibold">
                      {usage.users.active} / {usage.users.total} (Limit: {usage.users.limit})
                    </span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2.5">
                    <div
                      className={`h-2.5 rounded-full ${getUsageColor(getPercentage(usage.users.total, usage.users.limit))}`}
                      style={{ width: `${getPercentage(usage.users.total, usage.users.limit)}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    {getPercentage(usage.users.total, usage.users.limit).toFixed(1)}% of limit used
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2 text-orange-400" />
                Documents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-300">Count</span>
                    <span className="text-white font-semibold">
                      {usage.documents.count.toLocaleString()} / {usage.documents.limit.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2.5">
                    <div
                      className={`h-2.5 rounded-full ${getUsageColor(getPercentage(usage.documents.count, usage.documents.limit))}`}
                      style={{ width: `${getPercentage(usage.documents.count, usage.documents.limit)}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    {getPercentage(usage.documents.count, usage.documents.limit).toFixed(1)}% used
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}

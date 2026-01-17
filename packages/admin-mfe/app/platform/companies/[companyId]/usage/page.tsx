'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import AdminLayout from '@/components/layout/AdminLayout'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Building2, ArrowLeft, BarChart3, Database, Users, FileText, Activity, TrendingUp, Eye } from 'lucide-react'
import Link from 'next/link'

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

interface CompanyUsagePageProps {
  params: Promise<{ companyId: string }>
}

export default function CompanyUsagePage({ params }: CompanyUsagePageProps) {
  const router = useRouter()
  const resolvedParams = use(params)
  const [usage, setUsage] = useState<UsageData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUsage = async () => {
      setLoading(true)
      try {
        // TODO: Replace with actual API call using service layer
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        const demoUsage: UsageData = {
          storage: {
            used: 45.2,
            limit: 100,
            unit: 'GB'
          },
          apiCalls: {
            current: 125000,
            limit: 200000,
            period: 'month'
          },
          users: {
            active: 142,
            total: 150,
            limit: 150
          },
          documents: {
            count: 8500,
            limit: 10000
          }
        }
        
        setUsage(demoUsage)
      } catch (error) {
        console.error('Error fetching usage:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchUsage()
  }, [resolvedParams.companyId])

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
            <p className="mt-4 text-gray-200">Loading usage data...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  if (!usage) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <BarChart3 className="mx-auto h-12 w-12 text-gray-200" />
            <h3 className="mt-2 text-sm font-medium text-white">Usage data not found</h3>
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
          <div className="flex items-center space-x-4 mb-4">
            <Button
              variant="outline"
              onClick={() => router.push(`/platform/companies/${resolvedParams.companyId}/overview`)}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Overview</span>
            </Button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                Usage Tracking
              </h1>
              <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/50">
                READ-ONLY
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Link href={`/platform/companies/${resolvedParams.companyId}/overview`}>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  Overview
                </Button>
              </Link>
              <Link href={`/platform/companies/${resolvedParams.companyId}/limits`}>
                <Button variant="outline" size="sm">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Limits
                </Button>
              </Link>
            </div>
          </div>
          <p className="text-gray-200 mt-2">
            Platform Admin - READ-ONLY Usage Data. Resource management is tenant-operational.
          </p>
        </div>

        {/* Usage Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Storage Usage */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center text-white">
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

          {/* API Calls */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center text-white">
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

          {/* Users */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center text-white">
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

          {/* Documents */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center text-white">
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

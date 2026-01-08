'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  TrendingUp,
  Award,
  Target,
  Users,
  BarChart3,
  ArrowLeft
} from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import Link from 'next/link'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

// NO MOCK DATA - Real API functions
const fetchPerformanceMetrics = async (period: string) => {
  try {
    const { apiClient } = await import('@etelios/shared/lib/api-client')
    const response = await apiClient.get('/api/hr/performance/me/metrics', {
      params: { period }
    })
    const result = response.data
    if (result) {
      return result
    }
    // Return empty/default structure if API fails
    return {
      overallScore: 0,
      breakdown: {
        completion: 0,
        sla: 0,
        quality: 0,
        efficiency: 0,
        reliability: 0,
      },
      period,
    }
  } catch (error) {
    console.error('Error fetching performance metrics:', error)
    return {
      overallScore: 0,
      breakdown: {
        completion: 0,
        sla: 0,
        quality: 0,
        efficiency: 0,
        reliability: 0,
      },
      period,
    }
  }
}

const fetchTrends = async (period: string) => {
  try {
    const { apiClient } = await import('@etelios/shared/lib/api-client')
    const response = await apiClient.get('/api/hr/performance/me/trends', {
      params: { period }
    })
    const result = response.data
    if (Array.isArray(result)) {
      return result
    }
    return Array.isArray(result?.data) ? result.data : []
  } catch (error) {
    console.error('Error fetching trends:', error)
    return []
  }
}

const fetchPeerComparison = async (period: string) => {
  try {
    const { apiClient } = await import('@etelios/shared/lib/api-client')
    const response = await apiClient.get('/api/hr/performance/me/peers', {
      params: { period }
    })
    const result = response.data
    if (result) {
      return result
    }
    return {
      percentile: 0,
      rank: 0,
      totalPeers: 0,
      averageScore: 0,
    }
  } catch (error) {
    console.error('Error fetching peer comparison:', error)
    return {
      percentile: 0,
      rank: 0,
      totalPeers: 0,
      averageScore: 0,
    }
  }
}

const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6']

export default function MyPerformancePage() {
  const router = useRouter()
  const [period, setPeriod] = useState<'weekly' | 'monthly' | 'quarterly'>('weekly')

  // React Query hooks
  const { data: metrics, isLoading: metricsLoading } = useQuery({
    queryKey: ['/performance/me', { period_type: period }],
    queryFn: () => fetchPerformanceMetrics(period),
    staleTime: 5 * 60 * 1000,
  })

  const { data: trends = [], isLoading: trendsLoading } = useQuery({
    queryKey: ['/performance/me/trends', { period: period === 'weekly' ? 'month' : period }],
    queryFn: () => fetchTrends(period),
    staleTime: 5 * 60 * 1000,
  })

  const { data: peerData, isLoading: peerLoading } = useQuery({
    queryKey: ['/performance/peers', { period }],
    queryFn: () => fetchPeerComparison(period),
    staleTime: 5 * 60 * 1000,
  })

  const isLoading = metricsLoading || trendsLoading || peerLoading

  // Prepare data for pie chart
  const breakdownData = metrics ? [
    { name: 'Completion', value: metrics.breakdown.completion },
    { name: 'SLA', value: metrics.breakdown.sla },
    { name: 'Quality', value: metrics.breakdown.quality },
    { name: 'Efficiency', value: metrics.breakdown.efficiency },
    { name: 'Reliability', value: metrics.breakdown.reliability },
  ] : []

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-6">
          <div className="flex items-center gap-4 mb-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/dashboard">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-gray-900 dark:text-white mb-2">
                My Performance
              </h1>
              <p className="text-sm md:text-base text-gray-700 dark:text-gray-400">
                Track your performance metrics and progress
              </p>
            </div>
          </div>

          {/* Period Selector Tabs */}
          <Tabs value={period} onValueChange={(v) => setPeriod(v as any)}>
            <TabsList>
              <TabsTrigger value="weekly">Weekly</TabsTrigger>
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
              <TabsTrigger value="quarterly">Quarterly</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {isLoading ? (
          <div className="space-y-6">
            <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"></div>
            <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"></div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Performance Score Circle & Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Performance Score Circle */}
              <Card>
                <CardHeader>
                  <CardTitle>Overall Performance Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col items-center justify-center py-8">
                    <div className="relative w-48 h-48">
                      <svg className="transform -rotate-90 w-48 h-48">
                        <circle
                          cx="96"
                          cy="96"
                          r="88"
                          stroke="currentColor"
                          strokeWidth="16"
                          fill="none"
                          className="text-gray-200 dark:text-gray-700"
                        />
                        <circle
                          cx="96"
                          cy="96"
                          r="88"
                          stroke="currentColor"
                          strokeWidth="16"
                          fill="none"
                          strokeDasharray={`${(metrics?.overallScore || 0) * 5.52} 552`}
                          className="text-etelios-primary transition-all duration-500"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-5xl font-bold text-gray-900 dark:text-white">
                            {metrics?.overallScore || 0}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">out of 100</div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 text-center">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {metrics?.overallScore && metrics.overallScore >= 80
                          ? 'Excellent Performance'
                          : metrics?.overallScore && metrics.overallScore >= 70
                          ? 'Good Performance'
                          : 'Needs Improvement'}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Score Breakdown List */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Score Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {metrics && Object.entries(metrics.breakdown).map(([key, value], index) => (
                      <div key={key} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">
                            {key}
                          </span>
                          <span className="text-sm font-semibold text-gray-900 dark:text-white">
                            {value}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div
                            className="h-2 rounded-full transition-all duration-500"
                            style={{
                              width: `${value}%`,
                              backgroundColor: COLORS[index % COLORS.length],
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Trends Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Performance Trends
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={trends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="#2563EB"
                      strokeWidth={2}
                      name="Overall Score"
                    />
                    <Line
                      type="monotone"
                      dataKey="completion"
                      stroke="#10B981"
                      strokeWidth={2}
                      name="Completion"
                    />
                    <Line
                      type="monotone"
                      dataKey="sla"
                      stroke="#F59E0B"
                      strokeWidth={2}
                      name="SLA"
                    />
                    <Line
                      type="monotone"
                      dataKey="quality"
                      stroke="#8B5CF6"
                      strokeWidth={2}
                      name="Quality"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Peer Comparison & Key Metrics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Peer Comparison Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Peer Comparison
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {peerData && (
                    <div className="space-y-6">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-etelios-primary mb-2">
                          {peerData.percentile}th
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Percentile</p>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Your Rank</span>
                          <span className="text-lg font-semibold text-gray-900 dark:text-white">
                            #{peerData.rank} of {peerData.totalPeers}
                          </span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Your Score</span>
                          <span className="text-lg font-semibold text-gray-900 dark:text-white">
                            {metrics?.overallScore || 0}%
                          </span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <span className="text-sm text-gray-600 dark:text-gray-400">Average Score</span>
                          <span className="text-lg font-semibold text-gray-900 dark:text-white">
                            {peerData.averageScore}%
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Key Metrics Grid */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Key Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                        {metrics?.breakdown.completion || 0}%
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">Task Completion</div>
                    </div>
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-1">
                        {metrics?.breakdown.sla || 0}%
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">SLA Adherence</div>
                    </div>
                    <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-1">
                        {metrics?.breakdown.quality || 0}%
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">Quality Score</div>
                    </div>
                    <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-1">
                        {metrics?.breakdown.efficiency || 0}%
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">Efficiency</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  )
}


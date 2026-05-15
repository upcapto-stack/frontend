'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Label } from '@/components/ui/label'
import { 
  ArrowLeft, 
  TrendingUp,
  Target,
  Award,
  DollarSign,
  Loader2,
  AlertTriangle,
  BarChart3,
  User
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'
import { fetchPayrollSalaryPreview } from '@/core/api'


interface PerformanceData {
  employeeCode: string
  employeeName: string
  department: string
  month: number
  year: number
  period: string
  salesTarget: number
  salesAchieved: number
  achievementPercentage: number
  performanceStatus: string
  incentive: number
  deductions: number
  netAdjustment: number
  performanceMetrics: {
    attendance: number
    productivity: number
    quality: number
    overallScore: number
  }
}

function PerformancePreviewContent() {
  const searchParams = useSearchParams() ?? new URLSearchParams()
  const [loading, setLoading] = useState(true)
  const [performanceData, setPerformanceData] = useState<PerformanceData | null>(null)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  const employeeCode = searchParams.get('employeeCode') || searchParams.get('code')
  const month = searchParams.get('month') || new Date().getMonth() + 1
  const year = searchParams.get('year') || new Date().getFullYear()

  useEffect(() => {
    fetchPerformanceData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [employeeCode, month, year])

  const fetchPerformanceData = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (employeeCode) params.append('employeeCode', employeeCode)
      if (month) params.append('month', month.toString())
      if (year) params.append('year', year.toString())

      // Try to fetch from API first
      const { apiClient } = await import('@etelios/shared/lib/api-client')
      const response = ({ data: await fetchPayrollSalaryPreview(Object.fromEntries(params) as any) } as any)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      const data = result

      if (result.success && result.data) {
        // Transform backend response to performance format (backend should return these fields)
        const preview = result.data as any
        const performance: PerformanceData = {
          employeeCode: preview.employeeCode || employeeCode || '',
          employeeName: preview.employeeName || preview.employee_name || '',
          department: toDeptValue(preview.department),
          month: preview.month ?? parseInt(month.toString()),
          year: preview.year ?? parseInt(year.toString()),
          period: preview.period || `${month}/${year}`,
          salesTarget: preview.salesTarget ?? preview.sales_target ?? 0,
          salesAchieved: preview.salesAchieved ?? preview.sales_achieved ?? 0,
          achievementPercentage: preview.achievementPercentage ?? preview.achievement_percentage ?? 0,
          performanceStatus: preview.performanceStatus ?? preview.performance_status ?? '—',
          incentive: preview.incentive ?? 0,
          deductions: preview.deductions ?? 0,
          netAdjustment: preview.netAdjustment ?? preview.net_adjustment ?? 0,
          performanceMetrics: {
            attendance: preview.performanceMetrics?.attendance ?? preview.attendance ?? 0,
            productivity: preview.performanceMetrics?.productivity ?? preview.productivity ?? 0,
            quality: preview.performanceMetrics?.quality ?? preview.quality ?? 0,
            overallScore: preview.performanceMetrics?.overallScore ?? preview.overall_score ?? 0
          }
        }
        setPerformanceData(performance)
      } else {
        setPerformanceData(null)
        setMessage({ type: 'error', text: 'No performance data from backend. Ensure GET /api/payroll/salary/preview returns data for this employee and period.' })
      }
    } catch (error) {
      console.error('Error fetching performance data:', error)
      setPerformanceData(null)
      setMessage({ type: 'error', text: 'Failed to load performance data. Check backend GET /api/payroll/salary/preview and try again.' })
      setTimeout(() => setMessage(null), 6000)
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (status: string) => {
    switch (status.toUpperCase()) {
      case 'EXCELLENT':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Excellent</Badge>
      case 'GOOD':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Good</Badge>
      case 'AVERAGE':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Average</Badge>
      case 'POOR':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Poor</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <div className="mb-6 pt-4">
          <div className="flex items-center gap-3 mb-4">
            <Link href={`/payroll/salaries${employeeCode ? `?employeeCode=${employeeCode}` : ''}`}>
              <Button variant="ghost" size="sm" className="p-2">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Performance Preview
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {performanceData ? `${performanceData.employeeName} - ${performanceData.period}` : 'View performance metrics and adjustments'}
              </p>
            </div>
          </div>
        </div>

        {/* Messages */}
        {message && (
          <Card className={`mb-6 ${
            message.type === 'success' 
              ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' 
              : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
          }`}>
            <CardContent className="p-4">
              <div className={`flex items-center gap-2 ${
                message.type === 'success' 
                  ? 'text-green-800 dark:text-green-200' 
                  : 'text-red-800 dark:text-red-200'
              }`}>
                <AlertTriangle className="h-5 w-5" />
                <p>{message.text}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {loading ? (
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-4" />
                <p className="text-gray-600 dark:text-gray-300">Loading performance data...</p>
              </div>
            </CardContent>
          </Card>
        ) : performanceData ? (
          <>
            {/* Employee Info */}
            <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                  Employee Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <Label className="text-gray-500 dark:text-gray-400">Employee Code</Label>
                    <p className="font-medium text-gray-900 dark:text-white">{performanceData.employeeCode}</p>
                  </div>
                  <div>
                    <Label className="text-gray-500 dark:text-gray-400">Department</Label>
                    <p className="font-medium text-gray-900 dark:text-white">{toDeptValue(performanceData.department)}</p>
                  </div>
                  <div>
                    <Label className="text-gray-500 dark:text-gray-400">Period</Label>
                    <p className="font-medium text-gray-900 dark:text-white">{performanceData.period}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Sales Performance */}
            <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Target className="h-5 w-5 text-blue-600" />
                  Sales Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label className="text-sm text-gray-600 dark:text-gray-400">Sales Target</Label>
                    <p className="text-xl font-bold text-gray-900 dark:text-white">
                      {formatCurrency(performanceData.salesTarget)}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 dark:text-gray-400">Sales Achieved</Label>
                    <p className="text-xl font-bold text-green-600 dark:text-green-400">
                      {formatCurrency(performanceData.salesAchieved)}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 dark:text-gray-400">Achievement %</Label>
                    <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
                      {performanceData.achievementPercentage}%
                    </p>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Label className="text-sm text-gray-600 dark:text-gray-400">Achievement Progress</Label>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {performanceData.achievementPercentage}%
                    </span>
                  </div>
                  <Progress 
                    value={Math.min(performanceData.achievementPercentage, 100)} 
                    className="h-3"
                  />
                </div>
                <div className="pt-2">
                  {getStatusBadge(performanceData.performanceStatus)}
                </div>
              </CardContent>
            </Card>

            {/* Performance Metrics */}
            <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-blue-600" />
                  Performance Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <Label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">Attendance</Label>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-gray-900 dark:text-white">
                          {performanceData.performanceMetrics.attendance}%
                        </span>
                      </div>
                      <Progress value={performanceData.performanceMetrics.attendance} className="h-2" />
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">Productivity</Label>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-gray-900 dark:text-white">
                          {performanceData.performanceMetrics.productivity}%
                        </span>
                      </div>
                      <Progress value={performanceData.performanceMetrics.productivity} className="h-2" />
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">Quality</Label>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-gray-900 dark:text-white">
                          {performanceData.performanceMetrics.quality}%
                        </span>
                      </div>
                      <Progress value={performanceData.performanceMetrics.quality} className="h-2" />
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">Overall Score</Label>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                          {performanceData.performanceMetrics.overallScore}%
                        </span>
                      </div>
                      <Progress value={performanceData.performanceMetrics.overallScore} className="h-2" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Financial Impact */}
            <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-blue-600" />
                  Financial Impact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label className="text-sm text-gray-600 dark:text-gray-400">Incentive</Label>
                    <p className="text-xl font-bold text-green-600 dark:text-green-400">
                      {formatCurrency(performanceData.incentive)}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 dark:text-gray-400">Deductions</Label>
                    <p className="text-xl font-bold text-red-600 dark:text-red-400">
                      {formatCurrency(performanceData.deductions)}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 dark:text-gray-400">Net Adjustment</Label>
                    <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
                      {formatCurrency(performanceData.netAdjustment)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <CardContent className="pt-6">
                <div className="flex flex-wrap gap-3">
                  <Link href={`/payroll/salaries/preview/edit?employeeCode=${performanceData.employeeCode}&month=${performanceData.month}&year=${performanceData.year}`}>
                    <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Back to Salary Preview
                    </Button>
                  </Link>
                  <Link href={`/payroll/salaries${employeeCode ? `?employeeCode=${employeeCode}` : ''}`}>
                    <Button variant="outline" className="border-gray-300 dark:border-gray-700">
                      <User className="h-4 w-4 mr-2" />
                      View All Salaries
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </>
        ) : (
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center text-center">
                <TrendingUp className="h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-600 dark:text-gray-300 text-lg font-medium mb-2">
                  Performance data not found
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Please select an employee to view performance data
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  )
}

export default function PerformancePreviewPage() {
  return (
    <Suspense fallback={
      <AppLayout>
        <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6">
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-4" />
                <p className="text-gray-600 dark:text-gray-300">Loading...</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </AppLayout>
    }>
      <PerformancePreviewContent />
    </Suspense>
  )
}


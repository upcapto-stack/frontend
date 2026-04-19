'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { 
  Download, 
  Settings, 
  FileText, 
  BarChart3,
  TrendingUp,
  DollarSign,
  Building,
  CheckCircle,
  Eye,
  Mail,
  Loader2,
  AlertTriangle,
  CheckCircle2,
  ArrowLeft
} from 'lucide-react'
import { toDeptValue } from '@/lib/dept-utils'
import { getAuthHeaders } from '@/lib/api-auth'
import { apiClient } from '@etelios/shared'

function PayrollReportsContent() {
  const searchParams = useSearchParams() ?? new URLSearchParams()
  const urlMonth = searchParams.get('month')
  const urlYear = searchParams.get('year')

  // Initialize month/year from URL or use current month/year
  const getInitialMonth = () => {
    if (urlMonth) return parseInt(urlMonth)
    return new Date().getMonth() + 1
  }

  const getInitialYear = () => {
    if (urlYear) return parseInt(urlYear)
    return new Date().getFullYear()
  }

  const initialMonth = getInitialMonth()
  const initialYear = getInitialYear()

  // Calculate date range for the selected month
  const getDateRangeForMonth = (month: number, year: number) => {
    const firstDay = new Date(year, month - 1, 1)
    const lastDay = new Date(year, month, 0)
    return {
      from: firstDay.toISOString().split('T')[0],
      to: lastDay.toISOString().split('T')[0]
    }
  }

  const [period, setPeriod] = useState(getDateRangeForMonth(initialMonth, initialYear))
  const [month, setMonth] = useState(initialMonth)
  const [year, setYear] = useState(initialYear)
  const [department, setDepartment] = useState('All')
  const [category, setCategory] = useState('All')
  const [store, setStore] = useState('All')
  const [status, setStatus] = useState('all')
  const [loading, setLoading] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [reportData, setReportData] = useState<any>(null)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  // Update period when month/year changes
  useEffect(() => {
    setPeriod(getDateRangeForMonth(month, year))
  }, [month, year])

  // Fetch payroll summary on mount or when month/year changes
  useEffect(() => {
    const fetchPayrollSummary = async () => {
      try {
        setLoading(true)
        const params = new URLSearchParams({
          reportType: 'payroll-summary',
          month: month.toString(),
          year: year.toString()
        })
        
        const { safeFetch } = await import('@/lib/api-utils')
      const response = await apiClient.get('/api/payroll/reports', {
        params: Object.fromEntries(params)
      })
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      const data = result
        
        if (result.success && result.data) {
          setReportData(result.data)
        }
      } catch (error) {
        console.error('Error fetching payroll summary:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPayrollSummary()
  }, [month, year])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getMonthName = (monthNum: number) => {
    const date = new Date(2000, monthNum - 1, 1)
    return date.toLocaleString('en-US', { month: 'long' })
  }

  const handleGenerateReport = async () => {
    try {
      setGenerating(true)
      setMessage(null)
      
      const params = new URLSearchParams({
        reportType: 'payroll-summary',
        month: month.toString(),
        year: year.toString(),
        department: department !== 'All' ? department : '',
        category: category !== 'All' ? category : '',
        store: store !== 'All' ? store : '',
        status: status !== 'all' ? status : '',
        dateFrom: period.from,
        dateTo: period.to
      })
      
      const { safeFetch } = await import('@/lib/api-utils')
      const response = await apiClient.get('/api/payroll/reports', {
        params: Object.fromEntries(params)
      })
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      const data = result
      
      if (result.success) {
        setReportData(result.data)
        setMessage({ type: 'success', text: 'Report generated successfully!' })
        setTimeout(() => setMessage(null), 3000)
      } else {
        setMessage({ type: 'error', text: result.error || 'Failed to generate report' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      console.error('Error generating report:', error)
      setMessage({ type: 'error', text: 'An error occurred while generating the report' })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setGenerating(false)
    }
  }

  const handleResetFilters = () => {
    setDepartment('All')
    setCategory('All')
    setStore('All')
    setStatus('all')
    setPeriod(getDateRangeForMonth(month, year))
    setMessage({ type: 'success', text: 'Filters reset successfully' })
    setTimeout(() => setMessage(null), 2000)
  }

  const handleExport = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        reportType: 'payroll-summary',
        month: month.toString(),
        year: year.toString(),
        format: 'csv'
      })
      
      const response = await fetch(`/api/payroll/reports?${params}`, {
        headers: getAuthHeaders(),
        credentials: 'include',
      })
      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `payroll-report-${month}-${year}.csv`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
        setMessage({ type: 'success', text: 'Report exported successfully!' })
        setTimeout(() => setMessage(null), 3000)
      }
    } catch (error) {
      console.error('Error exporting report:', error)
      setMessage({ type: 'error', text: 'Failed to export report' })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadPDF = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        reportType: 'payroll-summary',
        month: month.toString(),
        year: year.toString(),
        format: 'pdf'
      })
      
      const response = await fetch(`/api/payroll/reports?${params}`, {
        headers: getAuthHeaders(),
        credentials: 'include',
      })
      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `payroll-report-${month}-${year}.pdf`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
        setMessage({ type: 'success', text: 'PDF downloaded successfully!' })
        setTimeout(() => setMessage(null), 3000)
      } else {
        // If PDF generation not implemented, show message
        setMessage({ type: 'error', text: 'PDF generation is not yet available' })
        setTimeout(() => setMessage(null), 3000)
      }
    } catch (error) {
      console.error('Error downloading PDF:', error)
      setMessage({ type: 'error', text: 'Failed to download PDF' })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadExcel = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        reportType: 'payroll-summary',
        month: month.toString(),
        year: year.toString(),
        format: 'excel'
      })
      
      const response = await fetch(`/api/payroll/reports?${params}`, {
        headers: getAuthHeaders(),
        credentials: 'include',
      })
      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `payroll-report-${month}-${year}.xlsx`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
        setMessage({ type: 'success', text: 'Excel file downloaded successfully!' })
        setTimeout(() => setMessage(null), 3000)
      } else {
        setMessage({ type: 'error', text: 'Excel generation is not yet available' })
        setTimeout(() => setMessage(null), 3000)
      }
    } catch (error) {
      console.error('Error downloading Excel:', error)
      setMessage({ type: 'error', text: 'Failed to download Excel file' })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setLoading(false)
    }
  }

  const handleEmailReport = async () => {
    const email = prompt('Enter email address to send the report to:')
    if (!email) return

    try {
      setLoading(true)
      const { apiClient } = await import('@etelios/shared/lib/api-client')
      const response = await apiClient.post('/api/payroll/reports', {
        reportType: 'payroll-summary'
      })
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      const data = result
      if (result.success) {
        setMessage({ type: 'success', text: result.message || 'Report sent successfully!' })
        setTimeout(() => setMessage(null), 5000)
      } else {
        setMessage({ type: 'error', text: result.error || 'Failed to send report' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      console.error('Error emailing report:', error)
      setMessage({ type: 'error', text: 'Failed to send report' })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setLoading(false)
    }
  }

  const handleGenerateReportType = async (reportTypeId: string) => {
    try {
      setGenerating(true)
      setMessage(null)
      
      const params = new URLSearchParams({
        reportType: reportTypeId,
        month: month.toString(),
        year: year.toString(),
        department: department !== 'All' ? department : '',
        category: category !== 'All' ? category : '',
        store: store !== 'All' ? store : '',
        status: status !== 'all' ? status : ''
      })
      
      const { safeFetch } = await import('@/lib/api-utils')
      const response = await apiClient.get('/api/payroll/reports', {
        params: Object.fromEntries(params)
      })
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      const data = result
      
      if (result.success) {
        setReportData(result.data)
        setMessage({ type: 'success', text: `${reportTypeId} report generated successfully!` })
        setTimeout(() => setMessage(null), 3000)
      } else {
        setMessage({ type: 'error', text: result.error || 'Failed to generate report' })
        setTimeout(() => setMessage(null), 5000)
      }
    } catch (error) {
      console.error('Error generating report:', error)
      setMessage({ type: 'error', text: 'An error occurred while generating the report' })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setGenerating(false)
    }
  }

  const reportTypes = [
    {
      id: 'payroll-summary',
      title: 'Payroll Summary',
      description: '• Total payroll summary\n• Employee count\n• Cost analysis',
      icon: DollarSign
    },
    {
      id: 'salary-register',
      title: 'Salary Register',
      description: '• Detailed salary break\n• All components\n• Department-wise',
      icon: BarChart3
    },
    {
      id: 'performance-report',
      title: 'Performance Report',
      description: '• Sales performance\n• Achievement %\n• Incentive analysis',
      icon: TrendingUp
    },
    {
      id: 'deductions-register',
      title: 'Deductions Register',
      description: '• EPF deductions\n• ESIC deductions\n• PT, TDS details',
      icon: FileText
    },
    {
      id: 'employer-cost',
      title: 'Employer Cost Report',
      description: '• Employer contributions\n• CTC breakdown\n• Cost by department',
      icon: Building
    },
    {
      id: 'compliance-report',
      title: 'Compliance Report',
      description: '• PF compliance\n• ESIC compliance\n• Tax compliance',
      icon: CheckCircle
    }
  ]

  // Normalize API payload so partial responses never crash UI sections.
  const defaultPayrollSummaryData = {
    overview: {
      totalEmployees: 150,
      processed: 150,
      approved: 135,
      pending: 15,
    },
    financial: {
      totalGross: 4520000,
      totalNetPay: 3850000,
      totalDeductions: 670000,
      totalEmployerCost: 875000,
      totalCTC: 5445000,
    },
    departmentBreakdown: [
      { department: 'Sales', employees: 45, netPay: 1245000, employerCost: 285000 },
      { department: 'Backend', employees: 105, netPay: 2605000, employerCost: 590000 },
    ],
  }

  const rawSummary = (reportData && reportData['payroll-summary'] ? reportData['payroll-summary'] : reportData) ?? {}
  const payrollSummaryData = {
    ...defaultPayrollSummaryData,
    ...(rawSummary && typeof rawSummary === 'object' ? rawSummary : {}),
    overview: {
      ...defaultPayrollSummaryData.overview,
      ...((rawSummary as any)?.overview ?? {}),
    },
    financial: {
      ...defaultPayrollSummaryData.financial,
      ...((rawSummary as any)?.financial ?? {}),
    },
    departmentBreakdown: Array.isArray((rawSummary as any)?.departmentBreakdown)
      ? (rawSummary as any).departmentBreakdown
      : defaultPayrollSummaryData.departmentBreakdown,
  }

  return (
    <AppLayout>
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
        {/* Header */}
        <div className="mb-6 pt-4">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/payroll">
              <Button variant="ghost" size="sm" className="p-2">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Payroll Reports
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Generate and view payroll reports
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-end gap-4">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button 
                variant="outline" 
                onClick={handleExport}
                disabled={loading}
                className="w-full sm:w-auto border-gray-300 dark:border-gray-700"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Download className="h-4 w-4 mr-2" />
                )}
                <span className="hidden sm:inline">Export</span>
              </Button>
              <Link href="/payroll/settings">
                <Button variant="outline" className="w-full sm:w-auto border-gray-300 dark:border-gray-700">
                  <Settings className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Settings</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Report Filters */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              Report Filters
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Month/Year Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Month:
                </Label>
                <Select value={month.toString()} onValueChange={(val) => setMonth(parseInt(val))}>
                  <SelectTrigger className="w-full border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                      <SelectItem key={m} value={m.toString()}>
                        {getMonthName(m)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Year:
                </Label>
                <Select value={year.toString()} onValueChange={(val) => setYear(parseInt(val))}>
                  <SelectTrigger className="w-full border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - 2 + i).map((y) => (
                      <SelectItem key={y} value={y.toString()}>
                        {y}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                Period:
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs text-gray-600 dark:text-gray-400 mb-1 block">From:</Label>
                  <Input
                    type="date"
                    value={period.from}
                    onChange={(e) => setPeriod({ ...period, from: e.target.value })}
                    className="border-gray-300 dark:border-gray-700"
                  />
                </div>
                <div>
                  <Label className="text-xs text-gray-600 dark:text-gray-400 mb-1 block">To:</Label>
                  <Input
                    type="date"
                    value={period.to}
                    onChange={(e) => setPeriod({ ...period, to: e.target.value })}
                    className="border-gray-300 dark:border-gray-700"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Department:
                </Label>
                <Select value={department} onValueChange={setDepartment}>
                  <SelectTrigger className="w-full border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All</SelectItem>
                    <SelectItem value="Sales">Sales</SelectItem>
                    <SelectItem value="Backend">Backend</SelectItem>
                    <SelectItem value="HR">HR</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Category:
                </Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="w-full border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All</SelectItem>
                    <SelectItem value="SALES">Sales</SelectItem>
                    <SelectItem value="Backend">Backend</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Store:
                </Label>
                <Select value={store} onValueChange={setStore}>
                  <SelectTrigger className="w-full border-gray-300 dark:border-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All</SelectItem>
                    <SelectItem value="Mumbai Central">Mumbai Central</SelectItem>
                    <SelectItem value="Andheri">Andheri</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 block">
                Status:
              </Label>
              <div className="flex gap-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="all-status"
                    name="status"
                    value="all"
                    checked={status === 'all'}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <Label htmlFor="all-status" className="cursor-pointer">● All</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="approved"
                    name="status"
                    value="approved"
                    checked={status === 'approved'}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <Label htmlFor="approved" className="cursor-pointer">○ Approved</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="pending"
                    name="status"
                    value="pending"
                    checked={status === 'pending'}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <Label htmlFor="pending" className="cursor-pointer">○ Pending</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="locked"
                    name="status"
                    value="locked"
                    checked={status === 'locked'}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <Label htmlFor="locked" className="cursor-pointer">○ Locked</Label>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <Button 
                onClick={handleGenerateReport}
                disabled={generating || loading}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {generating ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Generate Report
                  </>
                )}
              </Button>
              <Button 
                onClick={handleResetFilters}
                variant="outline" 
                className="border-gray-300 dark:border-gray-700"
              >
                Reset Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Available Reports */}
        <Card className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-600" />
              Report Types
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {reportTypes.map((report) => {
                const Icon = report.icon
                return (
                  <Card key={report.id} className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-base font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                        <Icon className="h-5 w-5 text-blue-600" />
                        {report.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 whitespace-pre-line">
                        {report.description}
                      </p>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          onClick={() => handleGenerateReportType(report.id)}
                          disabled={generating}
                          className="bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          {generating ? (
                            <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                          ) : null}
                          Generate
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => handleGenerateReportType(report.id)}
                          disabled={generating}
                          className="border-gray-300 dark:border-gray-700"
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          Preview
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </CardContent>
        </Card>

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
                {message.type === 'success' ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  <AlertTriangle className="h-5 w-5" />
                )}
                <p>{message.text}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Payroll Summary Report Example */}
        {!loading && payrollSummaryData && (
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-blue-600" />
                Payroll Summary Report - {getMonthName(month)} {year}
              </CardTitle>
            </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Overview:</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-600 dark:text-gray-400">• Total Employees:</span>
                  <span className="ml-2 font-semibold text-gray-900 dark:text-white">
                    {payrollSummaryData.overview.totalEmployees}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">• Processed:</span>
                  <span className="ml-2 font-semibold text-gray-900 dark:text-white">
                    {payrollSummaryData.overview.processed}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">• Approved:</span>
                  <span className="ml-2 font-semibold text-green-600 dark:text-green-400">
                    {payrollSummaryData.overview.approved}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">• Pending:</span>
                  <span className="ml-2 font-semibold text-yellow-600 dark:text-yellow-400">
                    {payrollSummaryData.overview.pending}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Financial Summary:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">• Total Gross:</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(payrollSummaryData.financial.totalGross)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">• Total Net Pay:</span>
                    <span className="font-semibold text-green-600 dark:text-green-400">
                      {formatCurrency(payrollSummaryData.financial.totalNetPay)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">• Total Deductions:</span>
                    <span className="font-semibold text-red-600 dark:text-red-400">
                      {formatCurrency(payrollSummaryData.financial.totalDeductions)}
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">• Total Employer Cost:</span>
                    <span className="font-semibold text-orange-600 dark:text-orange-400">
                      {formatCurrency(payrollSummaryData.financial.totalEmployerCost)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">• Total CTC:</span>
                    <span className="font-semibold text-blue-600 dark:text-blue-400">
                      {formatCurrency(payrollSummaryData.financial.totalCTC)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Department Breakdown:</h3>
              <div className="overflow-x-auto">
                <table className="w-full border border-gray-200 dark:border-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-900/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase border-b border-gray-200 dark:border-gray-700">
                        Department
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase border-b border-gray-200 dark:border-gray-700">
                        Employees
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase border-b border-gray-200 dark:border-gray-700">
                        Net Pay
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase border-b border-gray-200 dark:border-gray-700">
                        Employer Cost
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {payrollSummaryData.departmentBreakdown.map(
                      (
                        dept: {
                          department: unknown
                          employees: number
                          netPay: number
                          employerCost: number
                        },
                        index: number
                      ) => (
                      <tr key={index} className="border-b border-gray-200 dark:border-gray-700">
                        <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                          {toDeptValue(
                            dept.department as
                              | string
                              | { id?: string; _id?: string; name?: string; code?: string }
                              | null
                              | undefined
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                          {dept.employees}
                        </td>
                        <td className="px-4 py-3 text-sm font-semibold text-gray-900 dark:text-white">
                          {formatCurrency(dept.netPay)}
                        </td>
                        <td className="px-4 py-3 text-sm font-semibold text-gray-900 dark:text-white">
                          {formatCurrency(dept.employerCost)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
              <Button 
                onClick={handleDownloadPDF}
                disabled={loading}
                variant="outline" 
                className="border-gray-300 dark:border-gray-700"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Download className="h-4 w-4 mr-2" />
                )}
                Download PDF
              </Button>
              <Button 
                onClick={handleDownloadExcel}
                disabled={loading}
                variant="outline" 
                className="border-gray-300 dark:border-gray-700"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Download className="h-4 w-4 mr-2" />
                )}
                Download Excel
              </Button>
              <Button 
                onClick={handleEmailReport}
                disabled={loading}
                variant="outline" 
                className="border-gray-300 dark:border-gray-700"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Mail className="h-4 w-4 mr-2" />
                )}
                Email Report
              </Button>
            </div>
          </CardContent>
        </Card>
        )}

        {loading && (
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-4" />
                <p className="text-gray-600 dark:text-gray-300">Loading payroll data...</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  )
}

export default function PayrollReportsPage() {
  return (
    <Suspense fallback={
      <AppLayout>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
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
      <PayrollReportsContent />
    </Suspense>
  )
}






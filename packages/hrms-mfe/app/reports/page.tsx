'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, BarChart3, Download, Mail, Calendar, Users, TrendingUp, PieChart, FileText, Filter, RefreshCw } from 'lucide-react'
import Link from 'next/link'
import { apiClient } from '@etelios/shared'
import { getAuthHeaders } from '@/lib/api-auth'

interface Report {
  id: string
  name: string
  type: string
  generatedBy: string
  date: string
  status: string
  size: string
}

export default function HRReportsPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [isDownloading, setIsDownloading] = useState<string | null>(null)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  const [filters, setFilters] = useState({
    dateRange: '',
    department: '',
    reportType: ''
  })
  const [recentReports, setRecentReports] = useState<Report[]>([
    {
      id: 'RPT-001',
      name: 'Monthly Employee Report',
      type: 'Employee Report',
      generatedBy: 'John Doe',
      date: '2024-01-15',
      status: 'Completed',
      size: '2.5 MB'
    },
    {
      id: 'RPT-002',
      name: 'Q4 Performance Report',
      type: 'Performance Report',
      generatedBy: 'Jane Smith',
      date: '2024-01-14',
      status: 'Completed',
      size: '1.8 MB'
    },
    {
      id: 'RPT-003',
      name: 'Training Completion Report',
      type: 'Training Report',
      generatedBy: 'Bob Wilson',
      date: '2024-01-13',
      status: 'In Progress',
      size: '1.2 MB'
    },
    {
      id: 'RPT-004',
      name: 'Attendance Summary',
      type: 'Attendance Report',
      generatedBy: 'Alice M.',
      date: '2024-01-12',
      status: 'Completed',
      size: '3.1 MB'
    },
    {
      id: 'RPT-005',
      name: 'Payroll Report',
      type: 'Payroll Report',
      generatedBy: 'Mike R.',
      date: '2024-01-11',
      status: 'Completed',
      size: '4.2 MB'
    }
  ])

  const reportStats = [
    { title: 'Total Employees', value: '1,250', change: '+5.2%', color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900/20' },
    { title: 'Active Employees', value: '1,180', change: '+2.1%', color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900/20' },
    { title: 'New Hires', value: '45', change: '+12.5%', color: 'text-purple-600', bgColor: 'bg-purple-100 dark:bg-purple-900/20' },
    { title: 'Departures', value: '15', change: '-8.3%', color: 'text-orange-600', bgColor: 'bg-orange-100 dark:bg-orange-900/20' }
  ]

  const departments = [
    'All Departments',
    'Sales',
    'HR',
    'Finance',
    'IT',
    'Marketing',
    'Operations'
  ]

  const reportTypes = [
    'Employee Report',
    'Attendance Report',
    'Payroll Report',
    'Performance Report',
    'Training Report',
    'Leave Report',
    'Recruitment Report'
  ]

  const dateRanges = [
    'Last 7 days',
    'Last 30 days',
    'Last 3 months',
    'Last 6 months',
    'Last year',
    'Custom range'
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Completed</Badge>
      case 'In Progress':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">In Progress</Badge>
      case 'Failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  const handleFilterChange = (field: string, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }))
  }

  const handleGenerateReport = async () => {
    // Validate filters
    if (!filters.reportType) {
      setMessage({ type: 'error', text: 'Please select a report type' })
      setTimeout(() => setMessage(null), 3000)
      return
    }

    setIsLoading(true)
    setMessage(null)

    try {
      const params = new URLSearchParams({
        reportType: filters.reportType,
        ...(filters.dateRange && { dateRange: filters.dateRange }),
        ...(filters.department && filters.department !== 'All Departments' && { department: filters.department })
      })

      const response = await apiClient.get('/api/reports', {
        params: Object.fromEntries(params)
      })
      const result = response.data

      if (result) {
        // Generate report ID and add to recent reports
        const newReportId = `RPT-${String(recentReports.length + 1).padStart(3, '0')}`
        const today = new Date().toISOString().split('T')[0]
        const reportSize = `${(Math.random() * 3 + 1).toFixed(1)} MB`
        
        const newReport: Report = {
          id: newReportId,
          name: `${filters.reportType} - ${filters.dateRange || 'Recent'}`,
          type: filters.reportType,
          generatedBy: 'You',
          date: today,
          status: 'Completed',
          size: reportSize
        }

        setRecentReports(prev => [newReport, ...prev])
        setMessage({ type: 'success', text: 'Report generated successfully!' })
        setTimeout(() => setMessage(null), 3000)
      } else {
        setMessage({ type: 'error', text: 'Failed to generate report' })
        setTimeout(() => setMessage(null), 3000)
      }
    } catch (error: any) {
      console.error('Error generating report:', error)
      setMessage({ type: 'error', text: error.response?.data?.error || error.response?.data?.message || error.message || 'Error generating report. Please try again.' })
      setTimeout(() => setMessage(null), 3000)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDownloadReport = async (report: Report) => {
    setIsDownloading(report.id)
    setMessage(null)

    try {
      const params = new URLSearchParams({
        reportType: report.type,
        format: 'csv'
      })

      const response = await fetch(`/api/reports?${params.toString()}`, {
        headers: getAuthHeaders(),
        credentials: 'include',
      })
      
      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${report.name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_${report.date}.csv`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
        setMessage({ type: 'success', text: 'Report downloaded successfully!' })
        setTimeout(() => setMessage(null), 3000)
      } else {
        setMessage({ type: 'error', text: 'Failed to download report' })
        setTimeout(() => setMessage(null), 3000)
      }
    } catch (error) {
      console.error('Error downloading report:', error)
      setMessage({ type: 'error', text: 'Error downloading report. Please try again.' })
      setTimeout(() => setMessage(null), 3000)
    } finally {
      setIsDownloading(null)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Message Notification */}
        {message && (
          <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg ${
            message.type === 'success' 
              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
              : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
          }`}>
            <div className="flex items-center gap-2">
              {message.type === 'success' ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              )}
              <span>{message.text}</span>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
            </Link>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">HR Reports</h1>
              <p className="text-gray-600 dark:text-gray-400">Generate and manage HR reports</p>
            </div>
            <Button onClick={handleGenerateReport} disabled={isLoading} className="gap-2">
              {isLoading ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <FileText className="h-4 w-4" />
                  Generate Report
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {reportStats.map((stat, index) => (
            <Card key={index} className="border-0 shadow-lg">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {stat.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  {stat.value}
                </div>
                <p className={`text-xs font-medium ${stat.color}`}>
                  {stat.change}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="mb-8 border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filters
            </CardTitle>
            <CardDescription>Select criteria for your report</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="dateRange">Date Range</Label>
                <Select value={filters.dateRange} onValueChange={(value) => handleFilterChange('dateRange', value)}>
                  <SelectTrigger id="dateRange">
                    <SelectValue placeholder="Select date range" />
                  </SelectTrigger>
                  <SelectContent>
                    {dateRanges.map((range) => (
                      <SelectItem key={range} value={range}>
                        {range}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="department">Department</Label>
                <Select value={filters.department} onValueChange={(value) => handleFilterChange('department', value)}>
                  <SelectTrigger id="department">
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((dept) => (
                      <SelectItem key={dept} value={dept}>
                        {dept}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="reportType">Report Type</Label>
                <Select value={filters.reportType} onValueChange={(value) => handleFilterChange('reportType', value)}>
                  <SelectTrigger id="reportType">
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    {reportTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Recent Reports
            </CardTitle>
            <CardDescription>Your recently generated reports</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                      <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{report.name}</h3>
                      <div className="flex items-center gap-3 mt-1 text-sm text-gray-600 dark:text-gray-400">
                        <span>{report.type}</span>
                        <span>•</span>
                        <span>Generated by {report.generatedBy}</span>
                        <span>•</span>
                        <span>{report.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {getStatusBadge(report.status)}
                    <span className="text-sm text-gray-600 dark:text-gray-400">{report.size}</span>
                    {report.status === 'Completed' && (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleDownloadReport(report)}
                        disabled={isDownloading === report.id}
                        className="gap-2"
                      >
                        {isDownloading === report.id ? (
                          <>
                            <RefreshCw className="h-4 w-4 animate-spin" />
                            Downloading...
                          </>
                        ) : (
                          <>
                            <Download className="h-4 w-4" />
                            Download
                          </>
                        )}
                      </Button>
                    )}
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
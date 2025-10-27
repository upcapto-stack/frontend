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

export default function HRReportsPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [filters, setFilters] = useState({
    dateRange: '',
    department: '',
    reportType: ''
  })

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

  const recentReports = [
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
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      console.log('Generating report with filters:', filters)
    } catch (error) {
      console.error('Error generating report:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-teal-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Link href="/">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to HR Dashboard</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-3">
              <BarChart3 className="h-8 w-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                📊 HR Reports Dashboard
              </h1>
            </div>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Generate and analyze HR reports and analytics
          </p>
        </div>

        {/* Report Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {reportStats.map((stat, index) => (
            <Card key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <BarChart3 className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
                <div className={`text-sm ${stat.color} flex items-center`}>
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {stat.change}
                </div>
                <Button variant="outline" size="sm" className={`text-xs ${stat.color} border-current hover:bg-current/10 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 mt-2`}>
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Report Filters */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-8 transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              🔍 Report Filters
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Configure report parameters and filters
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="transform hover:scale-105 transition-all duration-300">
                <Label htmlFor="dateRange" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Date Range
                </Label>
                <Select value={filters.dateRange} onValueChange={(value) => handleFilterChange('dateRange', value)}>
                  <SelectTrigger className="mt-1 h-12 text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">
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

              <div className="transform hover:scale-105 transition-all duration-300">
                <Label htmlFor="department" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Department
                </Label>
                <Select value={filters.department} onValueChange={(value) => handleFilterChange('department', value)}>
                  <SelectTrigger className="mt-1 h-12 text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">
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

              <div className="transform hover:scale-105 transition-all duration-300">
                <Label htmlFor="reportType" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Report Type
                </Label>
                <Select value={filters.reportType} onValueChange={(value) => handleFilterChange('reportType', value)}>
                  <SelectTrigger className="mt-1 h-12 text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">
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

            <div className="flex justify-center mt-6 space-x-4">
              <Button
                onClick={handleGenerateReport}
                disabled={isLoading}
                className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 px-8 py-3"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Generating Report...
                  </>
                ) : (
                  <>
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Generate Report
                  </>
                )}
              </Button>

              <Button
                variant="outline"
                className="border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 px-8 py-3"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Reset Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-8 transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              📋 Recent Reports
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              View and manage generated reports
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Report ID</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Type</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Generated By</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Size</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentReports.map((report) => (
                    <tr key={report.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transform hover:scale-105 transition-all duration-300">
                      <td className="py-4 px-4">
                        <span className="font-medium text-gray-700 dark:text-gray-300">{report.id}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-900 dark:text-white">{report.name}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-600 dark:text-gray-400">{report.type}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-600 dark:text-gray-400">{report.generatedBy}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-600 dark:text-gray-400">{report.date}</span>
                      </td>
                      <td className="py-4 px-4">
                        {getStatusBadge(report.status)}
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-gray-600 dark:text-gray-400">{report.size}</span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                            <Mail className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Analytics Dashboard */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
              📈 Analytics Dashboard
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              Visual analytics and insights
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg transform hover:scale-105 transition-all duration-300">
                  <BarChart3 className="h-6 w-6 text-blue-600" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Employee Growth</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">+5.2% this quarter</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg transform hover:scale-105 transition-all duration-300">
                  <Users className="h-6 w-6 text-green-600" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Department Distribution</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Sales: 35%, HR: 15%, IT: 25%</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg transform hover:scale-105 transition-all duration-300">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Performance Trends</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Average rating: 4.2/5</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg transform hover:scale-105 transition-all duration-300">
                  <Calendar className="h-6 w-6 text-orange-600" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Attendance Rate</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">94.5% this month</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg transform hover:scale-105 transition-all duration-300">
                  <PieChart className="h-6 w-6 text-teal-600" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Training Completion</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">87% completion rate</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-pink-50 dark:bg-pink-900/20 rounded-lg transform hover:scale-105 transition-all duration-300">
                  <FileText className="h-6 w-6 text-pink-600" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Report Generation</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">45 reports this month</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-center space-x-4">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Full Analytics
              </Button>
              <Button className="bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95">
                <Download className="h-4 w-4 mr-2" />
                Export Analytics
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
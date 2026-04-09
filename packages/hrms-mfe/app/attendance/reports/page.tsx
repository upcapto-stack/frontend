'use client'

import { useState } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { getErrorMessage } from '@/lib/api-utils'
import { getAuthHeaders } from '@/lib/api-auth'
import { apiUtils } from '@etelios/shared'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, BarChart3, Download, Mail, Printer, Calendar, Users, TrendingUp, TrendingDown, Clock, CheckCircle, XCircle, AlertTriangle } from 'lucide-react'

export default function AttendanceReportsPage() {
  const [reportType, setReportType] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('')
  const [selectedStore, setSelectedStore] = useState('')
  const [selectedEmployee, setSelectedEmployee] = useState('')

  const reportTypes = ['Daily', 'Weekly', 'Monthly', 'Custom', 'Department-wise', 'Store-wise', 'Employee-wise']
  const departments = ['All Departments', 'Sales', 'HR', 'Finance', 'IT', 'Marketing', 'Operations']
  const stores = ['All Stores', 'Store A - Mumbai', 'Store B - Delhi', 'Store C - Bangalore', 'Store D - Chennai', 'Store E - Kolkata']
  const employees = ['All Employees', 'John Doe', 'Jane Smith', 'Bob Wilson', 'Alice M.', 'Mike R.']

  const overallStats = {
    totalEmployees: 1250,
    presentDays: 1180,
    absentDays: 45,
    lateArrivals: 25,
    earlyDepartures: 8,
    overtimeHours: 15,
    averageWorkingHours: 8.5
  }

  const departmentBreakdown = [
    { name: 'Sales', employees: 450, percentage: 36.0, attendance: 95.2 },
    { name: 'HR', employees: 50, percentage: 4.0, attendance: 98.0 },
    { name: 'IT', employees: 200, percentage: 16.0, attendance: 92.5 },
    { name: 'Finance', employees: 150, percentage: 12.0, attendance: 96.8 },
    { name: 'Marketing', employees: 100, percentage: 8.0, attendance: 94.0 },
    { name: 'Operations', employees: 300, percentage: 24.0, attendance: 93.5 }
  ]

  const storeBreakdown = [
    { name: 'Store A', employees: 300, percentage: 24.0, attendance: 96.0 },
    { name: 'Store B', employees: 250, percentage: 20.0, attendance: 94.5 },
    { name: 'Store C', employees: 200, percentage: 16.0, attendance: 93.0 },
    { name: 'Store D', employees: 150, percentage: 12.0, attendance: 95.5 },
    { name: 'Store E', employees: 100, percentage: 8.0, attendance: 92.0 },
    { name: 'Store F', employees: 100, percentage: 8.0, attendance: 94.0 },
    { name: 'Store G', employees: 100, percentage: 8.0, attendance: 96.5 },
    { name: 'Store H', employees: 50, percentage: 4.0, attendance: 98.0 }
  ]

  const [reportData, setReportData] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleGenerateReport = async () => {
    try {
      setLoading(true)
      
      const params = new URLSearchParams({
        reportType,
        dateFrom,
        dateTo,
        department: selectedDepartment,
        store: selectedStore,
        employeeId: selectedEmployee
      })

      const response = (await apiUtils.get('/api/attendance/reports', {
        params: Object.fromEntries(new URLSearchParams(params))
      })) as { data: unknown }
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      
      if (result.success && result.data) {
        setReportData(result.data)
        alert('Report generated successfully!')
      } else {
        alert('Failed to generate report')
      }
    } catch (error) {
      console.error('Error generating report:', error)
      alert('Error generating report')
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadReport = async () => {
    try {
      const params = new URLSearchParams({
        reportType,
        dateFrom,
        dateTo,
        department: selectedDepartment,
        store: selectedStore,
        employeeId: selectedEmployee,
        format: 'csv'
      })

      const response = await fetch(`/api/attendance/reports?${params}`, {
        headers: getAuthHeaders(),
        credentials: 'include',
      })
      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `attendance-report-${new Date().toISOString().split('T')[0]}.csv`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
      }
    } catch (error) {
      console.error('Error downloading report:', error)
      alert('Error downloading report')
    }
  }

  const handleEmailReport = async () => {
    const email = prompt('Enter email address:')
    if (!email) return

    try {
      const response = (await apiUtils.post('/api/attendance/reports', {
        email,
        reportType,
        dateFrom,
        dateTo,
        department: selectedDepartment,
        store: selectedStore,
        employeeId: selectedEmployee
      })) as { data: unknown }
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      
      if (result.success) {
        alert('Report emailed successfully!')
      } else {
        alert(result.error || result.message || 'Error emailing report')
      }
    } catch (error) {
      console.error('Error emailing report:', error)
      alert(getErrorMessage(error))
    }
  }

  const handlePrintReport = () => {
    window.print()
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/attendance">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Attendance Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📊 HR Attendance Reports - Complete Analytics</span>
                <span className="sm:hidden">📊 Reports</span>
              </h1>
            </div>
            <div className="hidden sm:block w-32"></div> {/* Spacer for centering */}
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Generate comprehensive attendance reports and analytics
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Report Generation */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📈 Report Generation
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure and generate attendance reports
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Report Type</Label>
                  <Select value={reportType} onValueChange={setReportType}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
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
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Date From</Label>
                  <Input
                    type="date"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Date To</Label>
                  <Input
                    type="date"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                    className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Departments" />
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
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Store</Label>
                  <Select value={selectedStore} onValueChange={setSelectedStore}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Stores" />
                    </SelectTrigger>
                    <SelectContent>
                      {stores.map((store) => (
                        <SelectItem key={store} value={store}>
                          {store}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Employee</Label>
                  <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Employees" />
                    </SelectTrigger>
                    <SelectContent>
                      {employees.map((employee) => (
                        <SelectItem key={employee} value={employee}>
                          {employee}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="text-center">
                <Button 
                  onClick={handleGenerateReport}
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 px-6 sm:px-8 py-2 sm:py-3 text-sm sm:text-base"
                >
                  <BarChart3 className="h-4 w-4 mr-2" />
                  {loading ? 'Generating...' : 'Generate Report'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Attendance Summary Report */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Attendance Summary Report
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Comprehensive attendance analytics and statistics
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              {/* Overall Statistics */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 sm:p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Overall Statistics</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Users className="w-6 h-6 text-blue-600 mr-2" />
                      <span className="text-2xl font-bold text-gray-900 dark:text-white">{overallStats.totalEmployees.toLocaleString()}</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Employees</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <CheckCircle className="w-6 h-6 text-green-600 mr-2" />
                      <span className="text-2xl font-bold text-gray-900 dark:text-white">{overallStats.presentDays.toLocaleString()}</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Present Days (94.4%)</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <XCircle className="w-6 h-6 text-red-600 mr-2" />
                      <span className="text-2xl font-bold text-gray-900 dark:text-white">{overallStats.absentDays}</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Absent Days (3.6%)</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Clock className="w-6 h-6 text-yellow-600 mr-2" />
                      <span className="text-2xl font-bold text-gray-900 dark:text-white">{overallStats.averageWorkingHours}</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Avg Working Hours</p>
                  </div>
                </div>
              </div>

              {/* Department Breakdown */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Department Breakdown</h3>
                <div className="space-y-3">
                  {departmentBreakdown.map((dept, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <span className="font-medium text-gray-900 dark:text-white">{dept.name}</span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">{dept.employees} employees ({dept.percentage}%)</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">{dept.attendance}%</span>
                        <div className="w-20 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                          <div 
                            className="bg-blue-500 h-2 rounded-full" 
                            style={{ width: `${dept.attendance}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Store Breakdown */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Store Breakdown</h3>
                <div className="space-y-3">
                  {storeBreakdown.map((store, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="font-medium text-gray-900 dark:text-white">{store.name}</span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">{store.employees} employees ({store.percentage}%)</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">{store.attendance}%</span>
                        <div className="w-20 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                          <div 
                            className="bg-green-500 h-2 rounded-full" 
                            style={{ width: `${store.attendance}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 pt-4">
                <Button 
                  onClick={handleDownloadReport}
                  className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Report
                </Button>
                <Button 
                  onClick={handleEmailReport}
                  variant="outline"
                  className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Report
                </Button>
                <Button 
                  onClick={handlePrintReport}
                  variant="outline"
                  className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 dark:hover:bg-purple-900/20 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
                >
                  <Printer className="w-4 h-4 mr-2" />
                  Print Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}

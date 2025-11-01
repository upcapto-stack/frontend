'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, BarChart3, Download, Mail, Printer, Calendar, Users, Award, TrendingUp, Target, Clock, AlertTriangle, BookOpen } from 'lucide-react'

export default function TrainingReportsPage() {
  const [reportType, setReportType] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [program, setProgram] = useState('')
  const [department, setDepartment] = useState('')
  const [employee, setEmployee] = useState('')
  const [loading, setLoading] = useState(false)
  const [reportData, setReportData] = useState(null)

  const reportTypes = [
    'Program Performance',
    'Employee Progress',
    'Completion Rate',
    'Department Analysis',
    'Instructor Performance',
    'Training ROI',
    'Compliance Report',
    'Custom Report'
  ]

  const programs = ['All Programs', 'Sales Excellence', 'Customer Service', 'Leadership Skills', 'Safety Training', 'Technical Skills']
  const departments = ['All Departments', 'Sales', 'HR', 'IT', 'Finance', 'Marketing', 'Operations']
  const employees = ['All Employees', 'John Doe', 'Jane Smith', 'Bob Wilson', 'Alice M.', 'Mike R.']

  const handleGenerateReport = async () => {
    setLoading(true)
    
    try {
      const params = new URLSearchParams({
        type: reportType,
        dateFrom,
        dateTo,
        program,
        department,
        employee
      })

      const result = await safeFetch(`/api/training/reports?${params}`)
      
      if (result.success) {
        setReportData(result.data)
      } else {
        alert(result.error || result.message || 'Error generating report')
      }
    } catch (error) {
      console.error('Error generating report:', error)
      alert('Error generating report')
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = () => {
    alert('Downloading report...')
  }

  const handleEmail = () => {
    alert('Emailing report...')
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, BarChart3, Download, Mail, Printer, Calendar, Users, Award, TrendingUp, Target, Clock, AlertTriangle, BookOpen } from 'lucide-react'

export default function TrainingReportsPage() {
  const [reportType, setReportType] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [program, setProgram] = useState('')
  const [department, setDepartment] = useState('')
  const [employee, setEmployee] = useState('')
  const [loading, setLoading] = useState(false)
  const [reportData, setReportData] = useState(null)

  const reportTypes = [
    'Program Performance',
    'Employee Progress',
    'Completion Rate',
    'Department Analysis',
    'Instructor Performance',
    'Training ROI',
    'Compliance Report',
    'Custom Report'
  ]

  const programs = ['All Programs', 'Sales Excellence', 'Customer Service', 'Leadership Skills', 'Safety Training', 'Technical Skills']
  const departments = ['All Departments', 'Sales', 'HR', 'IT', 'Finance', 'Marketing', 'Operations']
  const employees = ['All Employees', 'John Doe', 'Jane Smith', 'Bob Wilson', 'Alice M.', 'Mike R.']

  const handleGenerateReport = async () => {
    setLoading(true)
    
    try {
      const params = new URLSearchParams({
        type: reportType,
        dateFrom,
        dateTo,
        program,
        department,
        employee
      })

      const result = await safeFetch(`/api/training/reports?${params}`)
      
      if (result.success) {
        setReportData(result.data)
      } else {
        alert(result.error || result.message || 'Error generating report')
      }
    } catch (error) {
      console.error('Error generating report:', error)
      alert('Error generating report')
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = () => {
    alert('Downloading report...')
  }

  const handleEmail = () => {
    alert('Emailing report...')
  }

  const handlePrint = () => {
    window.print()
  }

  
  const handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan = () => {
    console.log('<ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span> functionality
  };
return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Buttonvariant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base" onClick={handleArrowLeftclassNamew4h4spanclassNamehiddensminlineBacktoTrainingDashboardspanspanclassNamesmhiddenBackspan}>
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📊 Training Reports & Analytics</span>
                <span className="sm:hidden">📊 Reports</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Generate comprehensive training reports and analytics
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Report Generation */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Report Generation
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure and generate training reports
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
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

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program</Label>
                  <Select value={program} onValueChange={setProgram}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Programs" />
                    </SelectTrigger>
                    <SelectContent>
                      {programs.map((prog) => (
                        <SelectItem key={prog} value={prog}>
                          {prog}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={department} onValueChange={setDepartment}>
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
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Employee</Label>
                  <Select value={employee} onValueChange={setEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Employees" />
                    </SelectTrigger>
                    <SelectContent>
                      {employees.map((emp) => (
                        <SelectItem key={emp} value={emp}>
                          {emp}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-center">
                <Button 
                  onClick={handleGenerateReport}
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  {loading ? 'Generating...' : 'Generate Report'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Training Summary Report */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Training Summary Report
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Comprehensive training performance overview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Overall Statistics */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Overall Statistics</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                  <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                    <CardContent className="p-4 text-center">
                      <BookOpen className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                      <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">25</h3>
                      <p className="text-sm text-blue-700 dark:text-blue-300">Total Programs</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                    <CardContent className="p-4 text-center">
                      <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
                      <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">1,250</h3>
                      <p className="text-sm text-green-700 dark:text-green-300">Total Participants</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                    <CardContent className="p-4 text-center">
                      <Award className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                      <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">650</h3>
                      <p className="text-sm text-purple-700 dark:text-purple-300">Completed</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                    <CardContent className="p-4 text-center">
                      <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                      <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">52.0%</h3>
                      <p className="text-sm text-orange-700 dark:text-orange-300">Completion Rate</p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Program Performance */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Program Performance</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Sales Excellence</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">75%</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Customer Service</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">60%</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Leadership Skills</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">100%</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Safety Training</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '40%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">40%</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Technical Skills</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div className="bg-indigo-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">80%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Department Breakdown */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Department Breakdown</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h5 className="font-semibold text-blue-900 dark:text-blue-100">Sales</h5>
                          <p className="text-sm text-blue-700 dark:text-blue-300">450 participants</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">75%</p>
                          <p className="text-xs text-blue-700 dark:text-blue-300">avg progress</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h5 className="font-semibold text-green-900 dark:text-green-100">HR</h5>
                          <p className="text-sm text-green-700 dark:text-green-300">50 participants</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-green-900 dark:text-green-100">85%</p>
                          <p className="text-xs text-green-700 dark:text-green-300">avg progress</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h5 className="font-semibold text-purple-900 dark:text-purple-100">IT</h5>
                          <p className="text-sm text-purple-700 dark:text-purple-300">200 participants</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">70%</p>
                          <p className="text-xs text-purple-700 dark:text-purple-300">avg progress</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h5 className="font-semibold text-orange-900 dark:text-orange-100">Finance</h5>
                          <p className="text-sm text-orange-700 dark:text-orange-300">150 participants</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-orange-900 dark:text-orange-100">80%</p>
                          <p className="text-xs text-orange-700 dark:text-orange-300">avg progress</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-900/20 dark:to-teal-800/20 border border-teal-200 dark:border-teal-700">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h5 className="font-semibold text-teal-900 dark:text-teal-100">Marketing</h5>
                          <p className="text-sm text-teal-700 dark:text-teal-300">100 participants</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-teal-900 dark:text-teal-100">65%</p>
                          <p className="text-xs text-teal-700 dark:text-teal-300">avg progress</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 border border-pink-200 dark:border-pink-700">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h5 className="font-semibold text-pink-900 dark:text-pink-100">Operations</h5>
                          <p className="text-sm text-pink-700 dark:text-pink-300">300 participants</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-pink-900 dark:text-pink-100">72%</p>
                          <p className="text-xs text-pink-700 dark:text-pink-300">avg progress</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
                <Button 
                  onClick={handleDownload}
                  className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Report
                </Button>
                <Button 
                  onClick={handleEmail}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Report
                </Button>
                <Button 
                  onClick={handlePrint}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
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

            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📊 Training Reports & Analytics</span>
                <span className="sm:hidden">📊 Reports</span>
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Generate comprehensive training reports and analytics
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Report Generation */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📋 Report Generation
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Configure and generate training reports
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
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

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program</Label>
                  <Select value={program} onValueChange={setProgram}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Programs" />
                    </SelectTrigger>
                    <SelectContent>
                      {programs.map((prog) => (
                        <SelectItem key={prog} value={prog}>
                          {prog}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Department</Label>
                  <Select value={department} onValueChange={setDepartment}>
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
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Employee</Label>
                  <Select value={employee} onValueChange={setEmployee}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Employees" />
                    </SelectTrigger>
                    <SelectContent>
                      {employees.map((emp) => (
                        <SelectItem key={emp} value={emp}>
                          {emp}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-center">
                <Button 
                  onClick={handleGenerateReport}
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  {loading ? 'Generating...' : 'Generate Report'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Training Summary Report */}
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                📊 Training Summary Report
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
                Comprehensive training performance overview
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              {/* Overall Statistics */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Overall Statistics</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                  <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                    <CardContent className="p-4 text-center">
                      <BookOpen className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                      <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">25</h3>
                      <p className="text-sm text-blue-700 dark:text-blue-300">Total Programs</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                    <CardContent className="p-4 text-center">
                      <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
                      <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">1,250</h3>
                      <p className="text-sm text-green-700 dark:text-green-300">Total Participants</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                    <CardContent className="p-4 text-center">
                      <Award className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                      <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">650</h3>
                      <p className="text-sm text-purple-700 dark:text-purple-300">Completed</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                    <CardContent className="p-4 text-center">
                      <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                      <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">52.0%</h3>
                      <p className="text-sm text-orange-700 dark:text-orange-300">Completion Rate</p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Program Performance */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Program Performance</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Sales Excellence</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">75%</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Customer Service</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">60%</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Leadership Skills</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">100%</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Safety Training</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '40%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">40%</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Technical Skills</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div className="bg-indigo-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">80%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Department Breakdown */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Department Breakdown</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h5 className="font-semibold text-blue-900 dark:text-blue-100">Sales</h5>
                          <p className="text-sm text-blue-700 dark:text-blue-300">450 participants</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">75%</p>
                          <p className="text-xs text-blue-700 dark:text-blue-300">avg progress</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h5 className="font-semibold text-green-900 dark:text-green-100">HR</h5>
                          <p className="text-sm text-green-700 dark:text-green-300">50 participants</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-green-900 dark:text-green-100">85%</p>
                          <p className="text-xs text-green-700 dark:text-green-300">avg progress</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h5 className="font-semibold text-purple-900 dark:text-purple-100">IT</h5>
                          <p className="text-sm text-purple-700 dark:text-purple-300">200 participants</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">70%</p>
                          <p className="text-xs text-purple-700 dark:text-purple-300">avg progress</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h5 className="font-semibold text-orange-900 dark:text-orange-100">Finance</h5>
                          <p className="text-sm text-orange-700 dark:text-orange-300">150 participants</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-orange-900 dark:text-orange-100">80%</p>
                          <p className="text-xs text-orange-700 dark:text-orange-300">avg progress</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-900/20 dark:to-teal-800/20 border border-teal-200 dark:border-teal-700">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h5 className="font-semibold text-teal-900 dark:text-teal-100">Marketing</h5>
                          <p className="text-sm text-teal-700 dark:text-teal-300">100 participants</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-teal-900 dark:text-teal-100">65%</p>
                          <p className="text-xs text-teal-700 dark:text-teal-300">avg progress</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 border border-pink-200 dark:border-pink-700">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h5 className="font-semibold text-pink-900 dark:text-pink-100">Operations</h5>
                          <p className="text-sm text-pink-700 dark:text-pink-300">300 participants</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-pink-900 dark:text-pink-100">72%</p>
                          <p className="text-xs text-pink-700 dark:text-pink-300">avg progress</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg rounded-lg p-3 sm:p-4 lg:p-6">
                <Button 
                  onClick={handleDownload}
                  className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Report
                </Button>
                <Button 
                  onClick={handleEmail}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Report
                </Button>
                <Button 
                  onClick={handlePrint}
                  variant="outline"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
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

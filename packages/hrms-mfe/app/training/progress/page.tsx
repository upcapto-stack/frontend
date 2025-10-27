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
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Target, Users, TrendingUp, Award, Clock, AlertTriangle, Eye, Edit, Download, BarChart3, ChevronLeft, ChevronRight } from 'lucide-react'

export default function TrainingProgressPage() {
  const [progressStats, setProgressStats] = useState({
    totalAssignments: 1250,
    inProgress: 450,
    completed: 650,
    overdue: 150,
    averageProgress: 68.5,
    completionRate: 52.0,
    passRate: 85.2,
    averageScore: 78.5
  })
  const [progressRecords, setProgressRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    program: '',
    employee: '',
    status: ''
  })
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalRecords: 0,
    totalPages: 0,
    hasNext: false,
    hasPrev: false
  })

  // Fetch progress data from backend
  useEffect(() => {
    const fetchProgressData = async () => {
      try {
        setLoading(true)
        
        // Fetch progress statistics
        const statsResult = await safeFetch('/api/training/progress/stats')
        
        if (statsResult.success && statsResult.data) {
          setProgressStats(statsResult.data)
        }

        // Fetch progress records
        const params = new URLSearchParams({
          page: pagination.page.toString(),
          limit: pagination.limit.toString()
        })
        
        if (filters.program) params.append('program', filters.program)
        if (filters.employee) params.append('employee', filters.employee)
        if (filters.status) params.append('status', filters.status)

        const recordsResult = await safeFetch(`/api/training/progress?${params}`)
        
        if (recordsResult.success && recordsResult.data) {
          setProgressRecords(recordsResult.data)
          setPagination(recordsResult.pagination || pagination)
        }
      } catch (error) {
        console.error('Error fetching progress data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProgressData()
  }, [pagination.page, filters])

  const programs = ['All Programs', 'Sales Excellence', 'Customer Service', 'Leadership Skills', 'Safety Training', 'Technical Skills']
  const employees = ['All Employees', 'John Doe', 'Jane Smith', 'Bob Wilson', 'Alice M.', 'Mike R.']
  const statuses = ['All', 'In Progress', 'Completed', 'Overdue', 'Not Started']

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'In Progress':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">In Progress</Badge>
      case 'Completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Completed</Badge>
      case 'Overdue':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Overdue</Badge>
      case 'Not Started':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Not Started</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  const handleFilterChange = (field: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleExport = () => {
    alert('Exporting progress report...')
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/training">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Target className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">📊 Training Progress Tracking</span>
                <span className="sm:hidden">📊 Progress</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Button 
                onClick={handleExport}
                variant="outline"
                className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
              >
                <Download className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Export Report</span>
                <span className="sm:hidden">Export</span>
              </Button>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Monitor and track training progress across all programs
          </p>
        </div>

        {/* Progress Overview */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              📊 Progress Overview
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Key training progress metrics and statistics
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4 mb-4 sm:mb-6">
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                <CardContent className="p-4 text-center">
                  <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{progressStats.totalAssignments.toLocaleString()}</h3>
                  <p className="text-sm text-blue-700 dark:text-blue-300">Total Assignments</p>
                  <Link href="/training/progress?status=all">
                    <Button variant="outline" size="sm" className="mt-2 text-blue-600 hover:text-blue-700 border-blue-300 hover:border-blue-400">
                      View All
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                <CardContent className="p-4 text-center">
                  <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{progressStats.inProgress}</h3>
                  <p className="text-sm text-orange-700 dark:text-orange-300">In Progress (36.0%)</p>
                  <Link href="/training/progress?status=in-progress">
                    <Button variant="outline" size="sm" className="mt-2 text-orange-600 hover:text-orange-700 border-orange-300 hover:border-orange-400">
                      View List
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                <CardContent className="p-4 text-center">
                  <Award className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{progressStats.completed}</h3>
                  <p className="text-sm text-green-700 dark:text-green-300">Completed (52.0%)</p>
                  <Link href="/training/progress?status=completed">
                    <Button variant="outline" size="sm" className="mt-2 text-green-600 hover:text-green-700 border-green-300 hover:border-green-400">
                      View List
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                <CardContent className="p-4 text-center">
                  <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{progressStats.overdue}</h3>
                  <p className="text-sm text-red-700 dark:text-red-300">Overdue (12.0%)</p>
                  <Link href="/training/progress?status=overdue">
                    <Button variant="outline" size="sm" className="mt-2 text-red-600 hover:text-red-700 border-red-300 hover:border-red-400">
                      View List
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
              <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                <CardContent className="p-4 text-center">
                  <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{progressStats.averageProgress}%</h3>
                  <p className="text-sm text-purple-700 dark:text-purple-300">Average Progress</p>
                  <Link href="/training/progress?view=analytics">
                    <Button variant="outline" size="sm" className="mt-2 text-purple-600 hover:text-purple-700 border-purple-300 hover:border-purple-400">
                      View Details
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/20 dark:to-indigo-800/20 border border-indigo-200 dark:border-indigo-700">
                <CardContent className="p-4 text-center">
                  <Award className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-indigo-900 dark:text-indigo-100">{progressStats.completionRate}%</h3>
                  <p className="text-sm text-indigo-700 dark:text-indigo-300">Completion Rate</p>
                  <Link href="/training/progress?view=completion">
                    <Button variant="outline" size="sm" className="mt-2 text-indigo-600 hover:text-indigo-700 border-indigo-300 hover:border-indigo-400">
                      View Details
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-900/20 dark:to-teal-800/20 border border-teal-200 dark:border-teal-700">
                <CardContent className="p-4 text-center">
                  <Award className="w-8 h-8 text-teal-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-teal-900 dark:text-teal-100">{progressStats.passRate}%</h3>
                  <p className="text-sm text-teal-700 dark:text-teal-300">Pass Rate</p>
                  <Link href="/training/progress?view=pass-rate">
                    <Button variant="outline" size="sm" className="mt-2 text-teal-600 hover:text-teal-700 border-teal-300 hover:border-teal-400">
                      View Details
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 border border-pink-200 dark:border-pink-700">
                <CardContent className="p-4 text-center">
                  <BarChart3 className="w-8 h-8 text-pink-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-pink-900 dark:text-pink-100">{progressStats.averageScore}/100</h3>
                  <p className="text-sm text-pink-700 dark:text-pink-300">Average Score</p>
                  <Link href="/training/progress?view=scores">
                    <Button variant="outline" size="sm" className="mt-2 text-pink-600 hover:text-pink-700 border-pink-300 hover:border-pink-400">
                      View Details
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Progress Tracking Table */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              📊 Progress Tracking
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Detailed progress tracking for all training assignments
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            {/* Filters */}
            <div className="mb-4 sm:mb-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Program</Label>
                  <Select value={filters.program} onValueChange={(value) => handleFilterChange('program', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Programs" />
                    </SelectTrigger>
                    <SelectContent>
                      {programs.map((program) => (
                        <SelectItem key={program} value={program}>
                          {program}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Employee</Label>
                  <Select value={filters.employee} onValueChange={(value) => handleFilterChange('employee', value)}>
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

                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">Status</Label>
                  <Select value={filters.status} onValueChange={(value) => handleFilterChange('status', value)}>
                    <SelectTrigger className="mt-1 h-10 sm:h-12 text-sm sm:text-base bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-md hover:shadow-lg transition-all duration-300">
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent>
                      {statuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Employee</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Program</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Progress</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Score</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Due Date</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: '1', employee: 'John Doe', program: 'Sales Excellence', status: 'In Progress', progress: '75%', score: '85/100', dueDate: '2024-02-15' },
                    { id: '2', employee: 'Jane Smith', program: 'Customer Service', status: 'In Progress', progress: '60%', score: '78/100', dueDate: '2024-02-20' },
                    { id: '3', employee: 'Bob Wilson', program: 'Leadership Skills', status: 'Completed', progress: '100%', score: '92/100', dueDate: '2024-01-30' },
                    { id: '4', employee: 'Alice M.', program: 'Safety Training', status: 'In Progress', progress: '40%', score: '65/100', dueDate: '2024-03-01' },
                    { id: '5', employee: 'Mike R.', program: 'Technical Skills', status: 'In Progress', progress: '80%', score: '88/100', dueDate: '2024-02-25' }
                  ].map((record) => (
                    <tr key={record.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                            <span className="text-sm">{record.employee.charAt(0)}</span>
                          </div>
                          <div>
                            <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{record.employee}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">{record.program}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        {getStatusBadge(record.status)}
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: record.progress }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600 dark:text-gray-400">{record.progress}</span>
                        </div>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">{record.score}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">{record.dueDate}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <div className="flex space-x-1 sm:space-x-2">
                          <Link href={`/training/progress/${record.id}`}>
                            <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                              <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </Link>
                          <Link href={`/training/progress/${record.id}/edit`}>
                            <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                              <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile/Tablet Card View */}
            <div className="lg:hidden space-y-3">
              {[
                { id: '1', employee: 'John Doe', program: 'Sales Excellence', status: 'In Progress', progress: '75%', score: '85/100', dueDate: '2024-02-15' },
                { id: '2', employee: 'Jane Smith', program: 'Customer Service', status: 'In Progress', progress: '60%', score: '78/100', dueDate: '2024-02-20' },
                { id: '3', employee: 'Bob Wilson', program: 'Leadership Skills', status: 'Completed', progress: '100%', score: '92/100', dueDate: '2024-01-30' },
                { id: '4', employee: 'Alice M.', program: 'Safety Training', status: 'In Progress', progress: '40%', score: '65/100', dueDate: '2024-03-01' },
                { id: '5', employee: 'Mike R.', program: 'Technical Skills', status: 'In Progress', progress: '80%', score: '88/100', dueDate: '2024-02-25' }
              ].map((record) => (
                <Card key={record.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                          <span className="text-sm">{record.employee.charAt(0)}</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{record.employee}</h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{record.program}</p>
                        </div>
                      </div>
                      {getStatusBadge(record.status)}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Progress:</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: record.progress }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600 dark:text-gray-400">{record.progress}</span>
                        </div>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Score:</span>
                        <p className="font-medium text-gray-900 dark:text-white">{record.score}</p>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Due Date:</span>
                        <p className="font-medium text-gray-900 dark:text-white">{record.dueDate}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex space-x-2">
                        <Link href={`/training/progress/${record.id}`}>
                          <Button variant="outline" size="sm" className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                            <Eye className="h-3 w-3" />
                          </Button>
                        </Link>
                        <Link href={`/training/progress/${record.id}/edit`}>
                          <Button variant="outline" size="sm" className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                            <Edit className="h-3 w-3" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Progress Analytics */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              📈 Progress Analytics
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Program performance and completion analytics
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Program Performance</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Sales Excellence</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">75%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Customer Service</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">60%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Leadership Skills</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-purple-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">100%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Safety Training</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '40%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">40%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Technical Skills</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '80%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">80%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center space-x-4">
                <Button 
                  onClick={handleExport}
                  className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Detailed Analytics
                </Button>
                <Button 
                  onClick={handleExport}
                  variant="outline"
                  className="shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Progress Report
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}

'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, CheckCircle, XCircle, Clock, AlertTriangle, UserCheck, UserX, Plus, Edit, Settings, BarChart3, Search, Filter, Download, Mail, Bell, MapPin, Calendar, Eye } from 'lucide-react'

export default function AttendanceDashboardPage() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [attendanceStats, setAttendanceStats] = useState({
    totalEmployees: 1250,
    presentToday: 1180,
    absentToday: 45,
    lateArrivals: 25,
    onLeave: 30,
    pendingApprovals: 12,
    overtime: 15,
    earlyDeparture: 8
  })
  const [loading, setLoading] = useState(true)
  const [todayAttendance, setTodayAttendance] = useState<any[]>([])

  // Fetch attendance data from backend
  useEffect(() => {
    const fetchAttendanceData = async () => {
      try {
        setLoading(true)
        
        // Fetch attendance statistics
        const statsResult = await safeFetch('/api/attendance/stats')
        
        if (statsResult.success) {
          setAttendanceStats(statsResult.data.overall)
        } else {
          console.log('Attendance stats API not available, using mock data:', statsResult.error || statsResult.message)
        }

        // Fetch today's attendance records
        const attendanceResult = await safeFetch('/api/attendance?page=1&limit=5')
        
        if (attendanceResult.success) {
          setTodayAttendance(attendanceResult.data)
        } else {
          console.log('Attendance records API not available, using mock data:', attendanceResult.error || attendanceResult.message)
        }
      } catch (error) {
        console.error('Error fetching attendance data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAttendanceData()
  }, [selectedDate])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Present':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Present</Badge>
      case 'Absent':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Absent</Badge>
      case 'Late':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Late</Badge>
      case 'On Leave':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">On Leave</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>
    }
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col gap-4 mb-4">
            {/* Top row: Back button and Title */}
            <div className="flex items-center justify-between">
              <Link href="/">
                <Button variant="outline" size="sm" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200">
                  <ArrowLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Back to Dashboard</span>
                  <span className="sm:hidden">Back</span>
                </Button>
              </Link>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                Attendance Dashboard
              </h1>
              <div className="w-[100px] sm:w-auto"></div> {/* Spacer for alignment */}
            </div>
            
            {/* Bottom row: Action buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2 sm:gap-2">
              <Link href="/attendance/mark" className="flex-1 sm:flex-none">
                <Button className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white shadow-md hover:shadow-lg transition-all duration-200">
                  <Plus className="w-4 h-4" />
                  <span className="text-sm sm:text-base font-medium">Mark Attendance</span>
                </Button>
              </Link>
              <Link href="/attendance/list" className="flex-1 sm:flex-none">
                <Button variant="outline" className="w-full sm:w-auto flex items-center justify-center space-x-2 border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200">
                  <Eye className="w-4 h-4" />
                  <span className="text-sm sm:text-base font-medium">View All</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Total Employees</CardTitle>
              <Users className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600 dark:text-gray-300" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{attendanceStats.totalEmployees}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">All registered employees</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-green-300 dark:hover:border-green-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Present Today</CardTitle>
              <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 dark:text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">{attendanceStats.presentToday}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {((attendanceStats.presentToday / attendanceStats.totalEmployees) * 100).toFixed(1)}% attendance rate
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-red-300 dark:hover:border-red-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Absent Today</CardTitle>
              <XCircle className="h-4 w-4 sm:h-5 sm:w-5 text-red-600 dark:text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-red-600 dark:text-red-400">{attendanceStats.absentToday}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Requires attention</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-yellow-300 dark:hover:border-yellow-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Late Arrivals</CardTitle>
              <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-600 dark:text-yellow-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-yellow-600 dark:text-yellow-400">{attendanceStats.lateArrivals}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Arrived after time</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">On Leave</CardTitle>
              <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 dark:text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400">{attendanceStats.onLeave}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Approved leave</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-orange-300 dark:hover:border-orange-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Pending Approvals</CardTitle>
              <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-orange-600 dark:text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-orange-600 dark:text-orange-400">{attendanceStats.pendingApprovals}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Awaiting review</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-purple-300 dark:hover:border-purple-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Overtime</CardTitle>
              <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600 dark:text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400">{attendanceStats.overtime}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Employees today</p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-all duration-200 hover:border-pink-300 dark:hover:border-pink-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-gray-900 dark:text-white">Early Departure</CardTitle>
              <UserX className="h-4 w-4 sm:h-5 sm:w-5 text-pink-600 dark:text-pink-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-pink-600 dark:text-pink-400">{attendanceStats.earlyDeparture}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Left early today</p>
            </CardContent>
          </Card>
        </div>

        {/* Today's Attendance */}
        <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
          <CardHeader className="border-b border-gray-200 dark:border-gray-700">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
              <div>
                <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Today's Attendance</CardTitle>
                <CardDescription className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Recent attendance records for {selectedDate}</CardDescription>
              </div>
              <div className="flex items-center flex-wrap gap-2 w-full sm:w-auto">
                <Link href="/attendance/list" className="flex-1 sm:flex-none">
                  <Button variant="outline" size="sm" className="w-full sm:w-auto text-xs sm:text-sm border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200">
                    <Eye className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    View All
                  </Button>
                </Link>
                <Link href="/attendance/reports" className="flex-1 sm:flex-none">
                  <Button variant="outline" size="sm" className="w-full sm:w-auto text-xs sm:text-sm border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200">
                    <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    Reports
                  </Button>
                </Link>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 dark:border-blue-400"></div>
              </div>
            ) : todayAttendance.length > 0 ? (
              <div className="space-y-3 sm:space-y-4">
                {todayAttendance.map((record: any, index: number) => (
                  <div key={index} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50/50 dark:bg-gray-900/30 hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-200">
                    <div className="flex items-center space-x-3 sm:space-x-4 flex-1 min-w-0">
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-sm sm:text-base truncate text-gray-900 dark:text-white">{record.employeeName || record.employee?.name || 'Unknown'}</p>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 truncate">
                          {record.department || record.employee?.department || 'N/A'}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 w-full sm:w-auto">
                      <div className="text-left sm:text-right w-full sm:w-auto">
                        <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                          <span className="font-medium">Check In:</span> <span className="text-gray-600 dark:text-gray-400">{record.checkIn || 'N/A'}</span>
                        </p>
                        <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                          <span className="font-medium">Check Out:</span> <span className="text-gray-600 dark:text-gray-400">{record.checkOut || 'N/A'}</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2 w-full sm:w-auto">
                        <div className="flex-1 sm:flex-none">
                          {getStatusBadge(record.status || 'Unknown')}
                        </div>
                        <Link href={`/attendance/${record.id || index}`} className="flex-shrink-0">
                          <Button variant="ghost" size="sm" className="h-8 w-8 sm:h-10 sm:w-10 p-0 hover:bg-blue-100 dark:hover:bg-blue-900/30 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">No attendance records found for today.</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mt-4 sm:mt-6">
          <Link href="/attendance/mark">
            <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl hover:border-blue-300 dark:hover:border-blue-600 cursor-pointer transition-all duration-200 h-full group">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  <UserCheck className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
                  <span>Mark Attendance</span>
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm mt-2 text-gray-600 dark:text-gray-400">Record check-in/check-out for employees</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/attendance/list">
            <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl hover:border-green-300 dark:hover:border-green-600 cursor-pointer transition-all duration-200 h-full group">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                  <Search className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 dark:text-green-400" />
                  <span>View All Records</span>
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm mt-2 text-gray-600 dark:text-gray-400">Browse and filter attendance records</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/attendance/reports">
            <Card className="bg-white dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl hover:border-purple-300 dark:hover:border-purple-600 cursor-pointer transition-all duration-200 h-full group">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center space-x-2 text-base sm:text-lg text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                  <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 dark:text-purple-400" />
                  <span>Reports & Analytics</span>
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm mt-2 text-gray-600 dark:text-gray-400">Generate attendance reports and insights</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </div>
    </AppLayout>
  )
}

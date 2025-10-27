'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { safeFetch, getErrorMessage } from '@/lib/api-utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, CheckCircle, XCircle, Clock, AlertTriangle, UserCheck, UserX, Plus, Edit, Settings, BarChart3, Search, Filter, Download, Mail, Bell, MapPin, Calendar, Eye, Edit as EditIcon, Trash2, UserPlus, CheckSquare, Square, ArrowRight, ChevronRight } from 'lucide-react'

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
  const [todayAttendance, setTodayAttendance] = useState([])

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
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <Link href="/">
              <Button variant="outline" className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to HR Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
              </Link>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="hidden sm:inline">👥 HR Attendance Control Center</span>
                <span className="sm:hidden">👥 Attendance</span>
              </h1>
            </div>
            <div className="flex space-x-2">
              <Link href="/attendance/mark">
                <Button className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base px-3 sm:px-4 py-2">
                  <Plus className="w-4 h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Mark Attendance</span>
                  <span className="sm:hidden">Mark</span>
                </Button>
              </Link>
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center">
            Complete HR control over employee attendance and leave management
          </p>
        </div>

        {/* HR Attendance Overview */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              📊 HR Attendance Overview
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Complete attendance statistics and control metrics
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4 mb-4 sm:mb-6">
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                <CardContent className="p-4 text-center">
                  <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{attendanceStats.totalEmployees.toLocaleString()}</h3>
                  <p className="text-sm text-blue-700 dark:text-blue-300">Total Employees</p>
                  <Link href="/attendance/list">
                    <Button variant="outline" size="sm" className="mt-2 text-blue-600 hover:text-blue-700 border-blue-300 hover:border-blue-400">
                      Manage All
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-700">
                <CardContent className="p-4 text-center">
                  <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-green-900 dark:text-green-100">{attendanceStats.presentToday.toLocaleString()}</h3>
                  <p className="text-sm text-green-700 dark:text-green-300">Present Today (94.4%)</p>
                  <Link href="/attendance/list?status=present">
                    <Button variant="outline" size="sm" className="mt-2 text-green-600 hover:text-green-700 border-green-300 hover:border-green-400">
                      View List
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border border-red-200 dark:border-red-700">
                <CardContent className="p-4 text-center">
                  <XCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-red-900 dark:text-red-100">{attendanceStats.absentToday}</h3>
                  <p className="text-sm text-red-700 dark:text-red-300">Absent Today (3.6%)</p>
                  <Link href="/attendance/list?status=absent">
                    <Button variant="outline" size="sm" className="mt-2 text-red-600 hover:text-red-700 border-red-300 hover:border-red-400">
                      View List
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700">
                <CardContent className="p-4 text-center">
                  <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">{attendanceStats.lateArrivals}</h3>
                  <p className="text-sm text-yellow-700 dark:text-yellow-300">Late Arrivals (2.0%)</p>
                  <Link href="/attendance/list?status=late">
                    <Button variant="outline" size="sm" className="mt-2 text-yellow-600 hover:text-yellow-700 border-yellow-300 hover:border-yellow-400">
                      View List
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700">
                <CardContent className="p-4 text-center">
                  <UserCheck className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{attendanceStats.onLeave}</h3>
                  <p className="text-sm text-blue-700 dark:text-blue-300">On Leave (2.4%)</p>
                  <Link href="/attendance/list?status=leave">
                    <Button variant="outline" size="sm" className="mt-2 text-blue-600 hover:text-blue-700 border-blue-300 hover:border-blue-400">
                      View List
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border border-orange-200 dark:border-orange-700">
                <CardContent className="p-4 text-center">
                  <AlertTriangle className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-orange-900 dark:text-orange-100">{attendanceStats.pendingApprovals}</h3>
                  <p className="text-sm text-orange-700 dark:text-orange-300">Pending Approvals (1.0%)</p>
                  <Link href="/attendance/approvals">
                    <Button variant="outline" size="sm" className="mt-2 text-orange-600 hover:text-orange-700 border-orange-300 hover:border-orange-400">
                      Approve All
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700">
                <CardContent className="p-4 text-center">
                  <Clock className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">{attendanceStats.overtime}</h3>
                  <p className="text-sm text-purple-700 dark:text-purple-300">Overtime Today (1.2%)</p>
                  <Link href="/attendance/list?status=overtime">
                    <Button variant="outline" size="sm" className="mt-2 text-purple-600 hover:text-purple-700 border-purple-300 hover:border-purple-400">
                      View List
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/20 dark:to-gray-800/20 border border-gray-200 dark:border-gray-700">
                <CardContent className="p-4 text-center">
                  <UserX className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{attendanceStats.earlyDeparture}</h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300">Early Departure (0.6%)</p>
                  <Link href="/attendance/list?status=early">
                    <Button variant="outline" size="sm" className="mt-2 text-gray-600 hover:text-gray-700 border-gray-300 hover:border-gray-400">
                      View List
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* HR Quick Actions */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg mb-4 sm:mb-6 lg:mb-8">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              ⚡ HR Quick Actions
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Quick access to common HR attendance operations
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
              <Link href="/attendance/mark">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Plus className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Mark Attendance
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Mark attendance for employees
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/attendance/list">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Edit className="w-6 h-6 text-green-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Edit Attendance
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Edit attendance records
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/attendance/approvals">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <CheckSquare className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Approve Leave
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Approve leave requests
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/attendance/reports">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Reports
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Generate attendance reports
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/attendance/bulk">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Users className="w-6 h-6 text-indigo-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Bulk Actions
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Bulk attendance operations
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/attendance/settings">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Settings className="w-6 h-6 text-gray-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Settings
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Attendance settings
                    </p>
                  </CardContent>
                </Card>
              </Link>

              <Card 
                className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                onClick={() => alert('Mobile check feature coming soon!')}
              >
                <CardContent className="p-4 text-center">
                  <MapPin className="w-6 h-6 text-teal-600 mx-auto mb-2" />
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                    Mobile Check
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Mobile attendance check
                  </p>
                </CardContent>
              </Card>

              <Link href="/attendance/search">
                <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Search className="w-6 h-6 text-pink-600 mx-auto mb-2" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      Search
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Search attendance records
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Today's Attendance Summary */}
        <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
              📋 Today's Attendance Summary
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Recent attendance records with HR controls
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
          {/* Desktop Table View */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Employee</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Store</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Check In</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Check Out</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Hours</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Status</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">Location</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-semibold text-gray-700 dark:text-gray-300 text-sm">HR Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {todayAttendance.map((attendance) => (
                    <tr key={attendance.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300">
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                            <span className="text-xs sm:text-sm">{attendance.avatar}</span>
                          </div>
                          <div>
                            <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{attendance.employee}</span>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{attendance.employeeId}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">{attendance.store}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">{attendance.checkIn}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">{attendance.checkOut}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">{attendance.hours}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        {getStatusBadge(attendance.status)}
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <span className="text-gray-600 dark:text-gray-400 text-sm">{attendance.location}</span>
                      </td>
                      <td className="py-2 sm:py-4 px-2 sm:px-4">
                        <div className="flex space-x-1 sm:space-x-2">
                          <Link href={`/attendance/${attendance.id}/edit`}>
                            <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                              <EditIcon className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                          </Link>
                          <Link href={`/attendance/${attendance.id}`}>
                            <Button variant="outline" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                              <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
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
            {todayAttendance.map((attendance) => (
              <Card key={attendance.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <span className="text-sm">{attendance.avatar}</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{attendance.employee}</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{attendance.employeeId}</p>
                      </div>
                    </div>
                    {getStatusBadge(attendance.status)}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Store:</span>
                      <p className="font-medium text-gray-900 dark:text-white">{attendance.store}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Location:</span>
                      <p className="font-medium text-gray-900 dark:text-white">{attendance.location}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Check In:</span>
                      <p className="font-medium text-gray-900 dark:text-white">{attendance.checkIn}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Check Out:</span>
                      <p className="font-medium text-gray-900 dark:text-white">{attendance.checkOut}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Hours:</span>
                      <p className="font-medium text-gray-900 dark:text-white">{attendance.hours}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Link href={`/attendance/${attendance.id}/edit`}>
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                          <EditIcon className="h-3 w-3" />
                        </Button>
                      </Link>
                      <Link href={`/attendance/${attendance.id}`}>
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
                          <Eye className="h-3 w-3" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
            
            <div className="mt-4 text-center">
              <Link href="/attendance/list">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
                  <ArrowRight className="w-4 h-4 mr-2" />
                  View All Attendance
                </Button>
              </Link>
        </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
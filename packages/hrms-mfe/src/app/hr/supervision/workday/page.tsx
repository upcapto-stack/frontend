'use client'

import { useState, useEffect } from 'react'
import AppLayout from '@/components/AppLayout'
import { apiClient, toDisplayTime, toDisplayLocation } from '@etelios/shared'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { fetchAttendanceRecords, fetchHrStoresWithParams, fetchHrTimeTracking, fetchRoster } from '@/core/api'
import {

  Clock,
  Calendar,
  Users,
  Search,
  Filter,
  Download,
  RefreshCw,
  Eye,
  CheckCircle,
  XCircle,
  AlertCircle,
  Building2,
  MapPin
} from 'lucide-react'

interface UnifiedWorkdayRecord {
  employeeId: string
  employeeName: string
  date: string
  roster?: {
    shift: string
    shiftStart: string
    shiftEnd: string
    storeName: string
  }
  attendance?: {
    checkIn?: string
    checkOut?: string
    status: string
    location?: string
    totalHours?: number
  }
  timeEntries: Array<{
    projectName?: string
    task?: string
    duration: number
    status: string
  }>
  summary: {
    hasRoster: boolean
    isCheckedIn: boolean
    isCheckedOut: boolean
    hasActiveTimer: boolean
    totalTrackedHours: number
  }
}

export default function WorkdaySupervisionPage() {
  const [loading, setLoading] = useState(false)
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStore, setFilterStore] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [workdayRecords, setWorkdayRecords] = useState<UnifiedWorkdayRecord[]>([])
  const [stores, setStores] = useState<Array<{ id: string; name: string }>>([])

  useEffect(() => {
    fetchStores()
    fetchWorkdayData()
  }, [selectedDate, filterStore, filterStatus])

  const fetchStores = async () => {
    try {
      const response = ({ data: await fetchHrStoresWithParams({ limit: 200, page: 1 } as any) } as any)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      if (result.success && result.data) {
        setStores(Array.isArray(result.data) ? result.data : [])
      }
    } catch (error) {
      console.error('Error fetching stores:', error)
    }
  }

  const fetchWorkdayData = async () => {
    setLoading(true)
    try {
      // Fetch all employees' workday data for the selected date
      // This is a supervision view - showing all employees
      const response = ({ data: await fetchAttendanceRecords({ date: selectedDate } as any) } as any)
      const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
      
      if (result.success && result.data) {
        const attendanceRecords = Array.isArray(result.data) ? result.data : []
        
        // For each attendance record, fetch roster and time tracking
        const unifiedRecords = await Promise.all(
          attendanceRecords.map(async (attendance: any) => {
            const employeeId = attendance.employeeId
            
            // Fetch roster
            const rosterResponse = ({ data: await fetchRoster({ date: selectedDate, employeeId } as any) } as any)
            const rosterResult = { success: true, data: rosterResponse.data } as import('@/lib/api-utils').ApiResponse
            const roster = rosterResult.success && rosterResult.data?.roster?.length > 0
              ? rosterResult.data.roster[0]
              : null

            // Fetch time tracking
            const timeResponse = ({ data: await fetchHrTimeTracking({ employeeId, date: selectedDate } as any) } as any)
            const timeResult = { success: true, data: timeResponse.data } as import('@/lib/api-utils').ApiResponse
            const timeEntries = timeResult.success && timeResult.data
              ? (Array.isArray(timeResult.data) ? timeResult.data : timeResult.data.data || [])
              : []

            return {
              employeeId,
              employeeName: attendance.employeeName || 'Unknown',
              date: selectedDate,
              roster: roster ? {
                shift: roster.shift,
                shiftStart: roster.shiftStart,
                shiftEnd: roster.shiftEnd,
                storeName: roster.storeName
              } : undefined,
              attendance: {
                checkIn: toDisplayTime(attendance.checkIn) || '',
                checkOut: toDisplayTime(attendance.checkOut) || '',
                status: attendance.status,
                location: toDisplayLocation(attendance.location) || (typeof attendance.location === 'string' ? attendance.location : ''),
                totalHours: attendance.totalHours
              },
              timeEntries: timeEntries.map((e: any) => ({
                projectName: e.projectName,
                task: e.task,
                duration: e.duration,
                status: e.status
              })),
              summary: {
                hasRoster: !!roster,
                isCheckedIn: !!attendance.checkIn,
                isCheckedOut: !!attendance.checkOut,
                hasActiveTimer: timeEntries.some((e: any) => e.status === 'running'),
                totalTrackedHours: timeEntries
                  .filter((e: any) => e.status === 'completed')
                  .reduce((sum: number, e: any) => sum + (e.duration || 0), 0)
              }
            }
          })
        )

        setWorkdayRecords(unifiedRecords)
      }
    } catch (error) {
      console.error('Error fetching workday data:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredRecords = workdayRecords.filter(record => {
    const matchesSearch = record.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.employeeId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStore = filterStore === 'all' || record.roster?.storeName === filterStore
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'present' && record.attendance?.status === 'Present') ||
                         (filterStatus === 'absent' && (!record.attendance || record.attendance.status === 'Absent')) ||
                         (filterStatus === 'checked-in' && record.summary.isCheckedIn && !record.summary.isCheckedOut) ||
                         (filterStatus === 'checked-out' && record.summary.isCheckedOut)
    
    return matchesSearch && matchesStore && matchesStatus
  })

  const stats = {
    total: workdayRecords.length,
    present: workdayRecords.filter(r => r.attendance?.status === 'Present').length,
    absent: workdayRecords.filter(r => !r.attendance || r.attendance.status === 'Absent').length,
    checkedIn: workdayRecords.filter(r => r.summary.isCheckedIn && !r.summary.isCheckedOut).length,
    checkedOut: workdayRecords.filter(r => r.summary.isCheckedOut).length,
    activeTimers: workdayRecords.filter(r => r.summary.hasActiveTimer).length
  }

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Workday Supervision</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Monitor all employees' roster, attendance, and time tracking
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={fetchWorkdayData} disabled={loading}>
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-muted-foreground">Employees</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Present</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.present}</div>
              <p className="text-xs text-muted-foreground">Today</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Absent</CardTitle>
              <XCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.absent}</div>
              <p className="text-xs text-muted-foreground">Today</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Checked In</CardTitle>
              <Clock className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.checkedIn}</div>
              <p className="text-xs text-muted-foreground">Active</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Checked Out</CardTitle>
              <CheckCircle className="h-4 w-4 text-orange-600 dark:text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{stats.checkedOut}</div>
              <p className="text-xs text-muted-foreground">Completed</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Timers</CardTitle>
              <AlertCircle className="h-4 w-4 text-purple-600 dark:text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{stats.activeTimers}</div>
              <p className="text-xs text-muted-foreground">Running</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block text-gray-900 dark:text-white">Date</label>
                <Input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block text-gray-900 dark:text-white">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                  <Input
                    placeholder="Search employee..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block text-gray-900 dark:text-white">Store</label>
                <select
                  value={filterStore}
                  onChange={(e) => setFilterStore(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                >
                  <option value="all">All Stores</option>
                  {stores.map(store => (
                    <option key={store.id} value={store.name}>{store.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block text-gray-900 dark:text-white">Status</label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
                >
                  <option value="all">All Status</option>
                  <option value="present">Present</option>
                  <option value="absent">Absent</option>
                  <option value="checked-in">Checked In</option>
                  <option value="checked-out">Checked Out</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Records Table */}
        <Card>
          <CardHeader>
            <CardTitle>Employee Workday Records</CardTitle>
            <CardDescription>
              {filteredRecords.length} {filteredRecords.length === 1 ? 'record' : 'records'} found
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <RefreshCw className="h-6 w-6 text-gray-400 dark:text-gray-500 animate-spin" />
                <span className="ml-2 text-gray-600 dark:text-gray-400">Loading...</span>
              </div>
            ) : filteredRecords.length === 0 ? (
              <p className="text-center text-gray-500 dark:text-gray-400 py-12">No records found</p>
            ) : (
              <div className="space-y-4">
                {filteredRecords.map((record) => (
                  <Card key={record.employeeId} className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {/* Employee Info */}
                        <div>
                          <h4 className="font-semibold text-lg text-gray-900 dark:text-white">{record.employeeName}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{record.employeeId}</p>
                          {record.roster && (
                            <div className="mt-2 flex items-center gap-2">
                              <Building2 className="w-4 h-4 text-gray-400 dark:text-gray-500" />
                              <span className="text-sm text-gray-700 dark:text-gray-300">{record.roster.storeName}</span>
                            </div>
                          )}
                        </div>

                        {/* Roster */}
                        <div>
                          <p className="text-sm font-medium mb-2 text-gray-900 dark:text-white">Roster</p>
                          {record.roster ? (
                            <div className="space-y-1">
                              <Badge>{record.roster.shift}</Badge>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {record.roster.shiftStart} - {record.roster.shiftEnd}
                              </p>
                            </div>
                          ) : (
                            <p className="text-sm text-gray-400 dark:text-gray-500">No roster assigned</p>
                          )}
                        </div>

                        {/* Attendance */}
                        <div>
                          <p className="text-sm font-medium mb-2 text-gray-900 dark:text-white">Attendance</p>
                          {record.attendance ? (
                            <div className="space-y-1">
                              <Badge variant={record.attendance.status === 'Present' ? 'default' : 'destructive'}>
                                {record.attendance.status}
                              </Badge>
                              {record.attendance.checkIn && (
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                  In: {toDisplayTime(record.attendance.checkIn) || '-'}
                                </p>
                              )}
                              {record.attendance.checkOut && (
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                  Out: {toDisplayTime(record.attendance.checkOut) || '-'}
                                </p>
                              )}
                              {record.attendance.totalHours && (
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                  {record.attendance.totalHours.toFixed(2)}h
                                </p>
                              )}
                            </div>
                          ) : (
                            <p className="text-sm text-gray-400 dark:text-gray-500">No attendance</p>
                          )}
                        </div>

                        {/* Time Tracking */}
                        <div>
                          <p className="text-sm font-medium mb-2 text-gray-900 dark:text-white">Time Tracking</p>
                          {record.timeEntries.length > 0 ? (
                            <div className="space-y-1">
                              <p className="text-sm font-medium text-gray-900 dark:text-white">
                                {record.summary.totalTrackedHours.toFixed(1)}h tracked
                              </p>
                              {record.summary.hasActiveTimer && (
                                <Badge variant="outline" className="bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300">
                                  Timer Active
                                </Badge>
                              )}
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {record.timeEntries.length} {record.timeEntries.length === 1 ? 'entry' : 'entries'}
                              </p>
                            </div>
                          ) : (
                            <p className="text-sm text-gray-400 dark:text-gray-500">No time entries</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}


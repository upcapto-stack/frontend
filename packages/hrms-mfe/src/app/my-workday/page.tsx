'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { apiClient, toDisplayTime, toDisplayLocation } from '@etelios/shared'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Clock,
  Calendar,
  MapPin,
  CheckCircle,
  XCircle,
  Play,
  Square as Stop,
  Timer,
  TrendingUp,
  AlertCircle,
  User,
  Building2,
  RefreshCw,
  LogIn,
  LogOut,
  Activity,
  Briefcase
} from 'lucide-react'
import { jtsClient } from '@/lib/api/jts-client'
import { getCurrentEmployeeId, getCurrentEmployeeIdStrict } from '@/lib/auth-helpers'
import { useAuthStore } from '@etelios/shared'
import { getNavTierForUser, type NavTier } from '@etelios/shared/lib/hrms-nav-access'
import { WorkdayOversightPanel } from './WorkdayOversightPanel'
import { fetchAttendanceRecords, fetchAttendanceSummary, fetchAttendanceToday, fetchHrTimeTracking, fetchRoster } from '@/core/api'


interface RosterEntry {
  id: string
  employeeId: string
  employeeName: string
  storeId: string
  storeName: string
  date: string
  shift: 'MORNING' | 'EVENING' | 'NIGHT'
  shiftStart: string
  shiftEnd: string
  status: 'ASSIGNED' | 'CONFIRMED' | 'CANCELLED'
}

interface AttendanceRecord {
  id: string
  employeeId: string
  date: string
  checkIn?: string
  checkOut?: string
  totalHours?: number
  status: 'Present' | 'Absent' | 'Late' | 'On Leave' | 'Half Day'
  location?: string
  approved: boolean
  /** From API when available (Attendance Status API v2) */
  isClockedIn?: boolean
}

interface TimeEntry {
  id: string
  employeeId: string
  projectName?: string
  task?: string
  startTime: string
  endTime?: string
  duration: number
  status: 'running' | 'completed' | 'paused'
  billable?: boolean
}

interface Task {
  id: string
  title: string
  status: string
  priority: string
  dueDate?: string
}

function EmployeeSelfWorkdayPanel() {
  const [activeTab, setActiveTab] = useState<'overview' | 'roster' | 'attendance' | 'timing' | 'tasks'>('overview')
  const [loading, setLoading] = useState(true)
  const [employeeId, setEmployeeId] = useState<string | null>(null)
  
  // Today's data
  const [todayRoster, setTodayRoster] = useState<RosterEntry | null>(null)
  const [todayAttendance, setTodayAttendance] = useState<AttendanceRecord | null>(null)
  const [activeTimer, setActiveTimer] = useState<TimeEntry | null>(null)
  const [todayTimeEntries, setTodayTimeEntries] = useState<TimeEntry[]>([])
  const [todayTasks, setTodayTasks] = useState<Task[]>([])
  
  // Stats
  const [stats, setStats] = useState({
    weeklyHours: 0,
    monthlyAttendance: 0,
    activeTasks: 0,
    completedTasks: 0
  })
  
  // Check-in/out state
  const [isCheckingIn, setIsCheckingIn] = useState(false)
  const [currentLocation, setCurrentLocation] = useState<{lat: number, lng: number} | null>(null)
  const [locationError, setLocationError] = useState<string | null>(null)

  useEffect(() => {
    const empId = getCurrentEmployeeIdStrict() ?? getCurrentEmployeeId()
    setEmployeeId(empId)
    if (empId) {
      fetchAllData(empId)
      getCurrentLocation()
    }
  }, [])

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          })
        },
        (error) => {
          setLocationError('Location access denied. Please enable location services.')
          console.error('Location error:', error)
        }
      )
    } else {
      setLocationError('Geolocation is not supported by your browser.')
    }
  }

  const fetchAllData = async (empId: string) => {
    setLoading(true)
    try {
      const today = new Date().toISOString().split('T')[0]
      
      // Fetch all data in parallel
      await Promise.all([
        fetchTodayRoster(empId, today),
        fetchTodayAttendance(empId, today),
        fetchTodayTimeEntries(empId, today),
        fetchTodayTasks(empId),
        fetchStats(empId)
      ])
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchTodayRoster = async (empId: string, date: string) => {
    try {
      const response = ({ data: await fetchRoster({ date, employeeId: empId } as any) } as any)
      const result = response.data
      if (result?.roster?.length > 0) {
        setTodayRoster(result.roster[0])
      }
    } catch (error) {
      console.error('Error fetching roster:', error)
    }
  }

  /**
   * Fetch today's attendance for button state (industry standard).
   * Step 1: Try GET /api/attendance/today?employeeId= (single record: clockIn, clockOut, status).
   * Step 2: If no /today or empty, fallback to GET /api/attendance?date=&employeeId= and use first record.
   */
  const fetchTodayAttendance = async (empId: string, date: string) => {
    try {
      // Prefer dedicated today endpoint
      let record: AttendanceRecord | null = null
      try {
        const todayRes = ({ data: await fetchAttendanceToday({ employeeId: empId } as any) } as any)
        const todayData = todayRes.data?.data ?? todayRes.data
        if (todayData) {
          // Normalize: use API isClockedIn when present (Attendance Status API v2), else derive from checkIn/checkOut
          const clockIn = todayData.clockIn ?? todayData.checkIn
          const clockOut = todayData.clockOut ?? todayData.checkOut
          const isClockedIn =
            typeof todayData.isClockedIn === 'boolean' ? todayData.isClockedIn : !!(clockIn && !clockOut)
          const checkInStr = toDisplayTime(clockIn) || undefined
          const checkOutStr = toDisplayTime(clockOut) || undefined
          const locationStr = toDisplayLocation(todayData.location) || undefined
          record = {
            id: todayData.id ?? todayData._id ?? '',
            employeeId: todayData.employeeId ?? empId,
            date: todayData.date ?? date,
            checkIn: checkInStr,
            checkOut: checkOutStr,
            totalHours: todayData.totalHours,
            status: (todayData.status === 'CLOCKED_IN' || isClockedIn ? 'Present' : todayData.status) ?? 'Present',
            location: locationStr ?? (typeof todayData.location === 'string' ? todayData.location : undefined),
            approved: todayData.approved ?? false,
            isClockedIn
          }
        }
      } catch {
        // Fallback: list by date
      }
      if (!record) {
        const response = ({ data: await fetchAttendanceRecords({ date, employeeId: empId } as any) } as any)
        const result = response.data
        const data = Array.isArray(result) ? result : (result?.data || [])
        if (data.length > 0) {
          const raw = data[0] as Record<string, unknown>
          const rCheckIn = raw.checkIn ?? raw.check_in ?? raw.clockIn
          const rCheckOut = raw.checkOut ?? raw.check_out ?? raw.clockOut
          record = {
            ...raw,
            id: raw.id ?? raw._id ?? '',
            checkIn: toDisplayTime(rCheckIn) || undefined,
            checkOut: toDisplayTime(rCheckOut) || undefined,
            location: toDisplayLocation(raw.location) || (typeof raw.location === 'string' ? raw.location : undefined),
          } as AttendanceRecord
        }
      }
      // If we got record from /today but missing id (needed for clock-out), fetch from list to get id
      if (record && !record.id) {
        try {
          const listRes = ({ data: await fetchAttendanceRecords({ date, employeeId: empId } as any) } as any)
          const listData = Array.isArray(listRes.data) ? listRes.data : (listRes.data?.data || [])
          if (listData.length > 0 && listData[0].id) {
            record = { ...record, id: listData[0].id }
          }
        } catch {
          // keep record as-is
        }
      }
      setTodayAttendance(record)
    } catch (error) {
      console.error('Error fetching attendance:', error)
      setTodayAttendance(null)
    }
  }

  const fetchTodayTimeEntries = async (empId: string, date: string) => {
    try {
      const response = ({ data: await fetchHrTimeTracking({ employeeId: empId, date } as any) } as any)
      const result = response.data
      const entries = Array.isArray(result) ? result : (result?.data || [])
      setTodayTimeEntries(entries)
      // Find active timer
      const active = entries.find((e: TimeEntry) => e.status === 'running')
      if (active) {
        setActiveTimer(active)
      }
    } catch (error) {
      console.error('Error fetching time entries:', error)
    }
  }

  const fetchTodayTasks = async (empId: string) => {
    try {
      const today = new Date().toISOString().split('T')[0]
      const tasks = await jtsClient.getTasks({
        employeeId: empId,
        date: today
      })
      if (tasks.data) {
        setTodayTasks(tasks.data)
      }
    } catch (error) {
      console.error('Error fetching tasks:', error)
    }
  }

  const fetchStats = async (empId: string) => {
    try {
      // Fetch weekly hours
      const weekStart = new Date()
      weekStart.setDate(weekStart.getDate() - weekStart.getDay())
      const weekStartStr = weekStart.toISOString().split('T')[0]
      
      const timeResponse = ({ data: await fetchHrTimeTracking({ employeeId: empId, startDate: weekStartStr } as any) } as any)
      const timeResult = timeResponse.data
      if (timeResult) {
        const entries = Array.isArray(timeResult) ? timeResult : (timeResult.data || [])
        const weeklyHours = entries
          .filter((e: TimeEntry) => e.status === 'completed')
          .reduce((sum: number, e: TimeEntry) => sum + (e.duration || 0), 0)
        setStats(prev => ({ ...prev, weeklyHours }))
      }

      // Monthly attendance: prefer canonical summary (ISO range); fallback to list
      const monthStart = new Date()
      monthStart.setDate(1)
      const monthEnd = new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 0)
      const startIso = `${monthStart.toISOString().split('T')[0]}T00:00:00.000Z`
      const endIso = `${monthEnd.toISOString().split('T')[0]}T23:59:59.999Z`
      try {
        const sumRes = ({ data: await fetchAttendanceSummary({ startDate: startIso, endDate: endIso, employeeId: empId } as any) } as any)
        const raw = sumRes.data as { data?: Record<string, unknown> }
        const sd = raw?.data ?? (sumRes.data as Record<string, unknown>)
        const present =
          typeof sd?.presentDays === 'number'
            ? sd.presentDays
            : typeof sd?.present === 'number'
              ? sd.present
              : typeof sd?.daysPresent === 'number'
                ? sd.daysPresent
                : typeof sd?.totalPresent === 'number'
                  ? sd.totalPresent
                  : null
        if (present != null && Number.isFinite(present)) {
          setStats((prev) => ({ ...prev, monthlyAttendance: Math.round(present as number) }))
        } else {
          throw new Error('summary shape')
        }
      } catch {
        const monthStartStr = monthStart.toISOString().split('T')[0]
        const attendanceResponse = ({ data: await fetchAttendanceRecords({ employeeId: empId, startDate: monthStartStr } as any) } as any)
        const attendanceResult = attendanceResponse.data
        if (attendanceResult) {
          const records = Array.isArray(attendanceResult)
            ? attendanceResult
            : (attendanceResult as { data?: unknown }).data || []
          const presentDays = (records as AttendanceRecord[]).filter((r) => r.status === 'Present').length
          setStats((prev) => ({ ...prev, monthlyAttendance: presentDays }))
        }
      }

      // Fetch task stats
      const taskSummary = await jtsClient.getTaskSummary()
      setStats(prev => ({
        ...prev,
        activeTasks: taskSummary.inProgress + taskSummary.pending,
        completedTasks: taskSummary.completed
      }))
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const handleCheckIn = async () => {
    if (!employeeId) return
    if (!currentLocation && !locationError) {
      getCurrentLocation()
      return
    }
    if (!currentLocation) {
      alert(locationError || 'Location is required to clock in. Enable location permissions and try again.')
      return
    }

    setIsCheckingIn(true)
    try {
      const today = new Date().toISOString().split('T')[0]
      const response = await apiClient.post('/api/attendance/clock-in', {
        latitude: currentLocation.lat,
        longitude: currentLocation.lng,
        notes: 'Clock in from My Workday',
        timestamp: Date.now(),
      })
      const result = response.data
      const ok =
        result &&
        ((result as { success?: boolean }).success !== false ||
          (result as { data?: unknown }).data != null ||
          (result as { id?: string }).id != null)

      if (ok || (result as { success?: boolean })?.success === true) {
        await fetchTodayAttendance(employeeId, today)
        if (todayRoster) {
          await apiClient.post('/api/roster/sync-attendance', { date: today, employeeId })
        }
      } else {
        const msg =
          (result as { error?: string; message?: string })?.error ||
          (result as { message?: string })?.message ||
          'Clock-in failed'
        alert(msg)
      }
    } catch (error) {
      console.error('Error checking in:', error)
      const err = error as { response?: { data?: { message?: string; error?: string } } }
      alert(err?.response?.data?.message || err?.response?.data?.error || 'Clock-in failed. Try again.')
    } finally {
      setIsCheckingIn(false)
    }
  }

  const handleCheckOut = async () => {
    if (!employeeId || !todayAttendance) return

    let location = currentLocation
    if (!location) {
      getCurrentLocation()
      try {
        location = await new Promise<{ lat: number; lng: number } | null>((resolve) => {
          if (!navigator.geolocation) {
            resolve(null)
            return
          }
          navigator.geolocation.getCurrentPosition(
            (pos) =>
              resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
            () => resolve(null),
            { timeout: 10000 }
          )
        })
      } catch {
        location = null
      }
    }
    if (!location) {
      alert('Location is required to clock out. Enable location permissions and try again.')
      return
    }

    setIsCheckingIn(true)
    try {
      const today = new Date().toISOString().split('T')[0]
      if (activeTimer) {
        await apiClient.post(`/api/hr/time-tracking/${activeTimer.id}/stop`, {})
      }

      const body: Record<string, unknown> = {
        employeeId,
        latitude: location.lat,
        longitude: location.lng,
        notes: 'Clock out from My Workday',
        timestamp: new Date().toISOString(),
      }
      if (todayAttendance.id) body.attendanceId = todayAttendance.id

      const response = await apiClient.post('/api/attendance/check-out', body)
      const result = response.data
      const ok =
        result &&
        ((result as { success?: boolean }).success === true ||
          (result as { data?: unknown }).data != null)

      if (ok) {
        await fetchTodayAttendance(employeeId, today)
        await fetchTodayTimeEntries(employeeId, today)
      } else {
        const msg =
          (result as { error?: string; message?: string })?.error ||
          (result as { message?: string })?.message ||
          'Clock-out failed'
        alert(msg)
      }
    } catch (error) {
      console.error('Error checking out:', error)
      const err = error as { response?: { data?: { message?: string; error?: string } } }
      alert(err?.response?.data?.message || err?.response?.data?.error || 'Clock-out failed. Try again.')
    } finally {
      setIsCheckingIn(false)
    }
  }

  const handleStartTimer = async (taskId?: string) => {
    if (!employeeId) return

    try {
      if (taskId) {
        // Start timer for a specific task
        await jtsClient.startTimer(taskId)
      } else {
        // Employee-safe fallback: start timer against an actionable JTS task
        // (HR time-tracking endpoint may require elevated permission: hr.timetracking.create).
        let nextTask = todayTasks.find(
          (t) =>
            t.status !== 'COMPLETED' &&
            t.status?.toLowerCase() !== 'completed'
        )
        if (!nextTask) {
          // If today's filtered list is empty, try full "my tasks" list.
          const mine = await jtsClient.getTasksMy({ page: 1, limit: 100 } as any)
          const list = Array.isArray((mine as any)?.data) ? (mine as any).data : []
          nextTask = list.find(
            (t: any) =>
              t?.id &&
              t?.status !== 'COMPLETED' &&
              String(t?.status || '').toLowerCase() !== 'completed'
          )
        }
        if (!nextTask) {
          console.warn('No active task available to start timer')
          return
        }
        await jtsClient.startTimer(nextTask.id)
      }
      await fetchTodayTimeEntries(employeeId, new Date().toISOString().split('T')[0])
    } catch (error) {
      console.error('Error starting timer:', error)
    }
  }

  const handleStopTimer = async () => {
    if (!activeTimer || !employeeId) return

    try {
      await apiClient.post(`/api/hr/time-tracking/${activeTimer.id}/stop`, {})
      await fetchTodayTimeEntries(employeeId, new Date().toISOString().split('T')[0])
    } catch (error) {
      console.error('Error stopping timer:', error)
    }
  }

  /** Guide: API duration is in hours (decimal). Pass isHours: false for local timer (minutes). */
  const formatDuration = (value: number, isHours = true) => {
    const hours = isHours ? value : value / 60
    const h = Math.floor(hours)
    const m = Math.round((hours - h) * 60)
    if (h === 0) return `${m}m`
    return m === 0 ? `${h}h` : `${h}h ${m}m`
  }

  const formatTime = (timeString: string) => {
    return new Date(timeString).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  // Use isClockedIn from API when present (Attendance Status API v2), else derive from checkIn/checkOut
  const canCheckIn = !todayAttendance?.checkIn
  const canCheckOut =
    typeof todayAttendance?.isClockedIn === 'boolean'
      ? todayAttendance.isClockedIn
      : !!(todayAttendance?.checkIn && !todayAttendance?.checkOut)

  return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Workday</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Roster • Attendance • Time Tracking • Tasks
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => employeeId && fetchAllData(employeeId)}
            disabled={loading}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        {/* Quick Actions - Check In/Out */}
        <Card className="border-blue-200 dark:border-blue-800 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Today's Status
                </h3>
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  {todayRoster && (
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-blue-600" />
                      <span className="text-gray-700 dark:text-gray-300">
                        {todayRoster.shift} Shift: {todayRoster.shiftStart} - {todayRoster.shiftEnd}
                      </span>
                      <Badge variant="outline">{todayRoster.storeName}</Badge>
                    </div>
                  )}
                  {todayAttendance?.checkIn && (
                    <div className="flex items-center gap-2">
                      <LogIn className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700 dark:text-gray-300">
                        Checked In: {toDisplayTime(todayAttendance.checkIn) || '-'}
                      </span>
                    </div>
                  )}
                  {todayAttendance?.checkOut && (
                    <div className="flex items-center gap-2">
                      <LogOut className="w-4 h-4 text-orange-600" />
                      <span className="text-gray-700 dark:text-gray-300">
                        Checked Out: {toDisplayTime(todayAttendance.checkOut) || '-'}
                      </span>
                    </div>
                  )}
                  {activeTimer && (
                    <div className="flex items-center gap-2">
                      <Timer className="w-4 h-4 text-purple-600 animate-pulse" />
                      <span className="text-gray-700 dark:text-gray-300">
                        Timer Running: {formatDuration(
                          Math.round((new Date().getTime() - new Date(activeTimer.startTime).getTime()) / 60000),
                          false
                        )}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                {canCheckIn && (
                  <Button
                    onClick={handleCheckIn}
                    disabled={isCheckingIn}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    {isCheckingIn ? 'Checking In...' : 'Check In'}
                  </Button>
                )}
                {canCheckOut && (
                  <Button
                    onClick={handleCheckOut}
                    disabled={isCheckingIn}
                    className="bg-orange-600 hover:bg-orange-700 text-white"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    {isCheckingIn ? 'Checking Out...' : 'Check Out'}
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Weekly Hours</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.weeklyHours.toFixed(1)}h</div>
              <p className="text-xs text-muted-foreground">This week</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Attendance</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.monthlyAttendance} days</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Tasks</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeTasks}</div>
              <p className="text-xs text-muted-foreground">In progress</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed Tasks</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.completedTasks}</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="roster">My Roster</TabsTrigger>
            <TabsTrigger value="attendance">Attendance</TabsTrigger>
            <TabsTrigger value="timing">Time Tracking</TabsTrigger>
            <TabsTrigger value="tasks">Tasks</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            {/* Today's Roster */}
            {todayRoster && (
              <Card>
                <CardHeader>
                  <CardTitle>Today's Roster</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Shift</span>
                      <Badge>{todayRoster.shift}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Time</span>
                      <span className="font-medium text-gray-900 dark:text-white">{todayRoster.shiftStart} - {todayRoster.shiftEnd}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Store</span>
                      <span className="font-medium text-gray-900 dark:text-white">{todayRoster.storeName}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Status</span>
                      <Badge variant={todayRoster.status === 'CONFIRMED' ? 'default' : 'secondary'}>
                        {todayRoster.status}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Today's Time Entries */}
            {todayTimeEntries.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Today's Time Entries</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {todayTimeEntries.map((entry) => (
                      <div key={entry.id} className="flex items-center justify-between p-2 border rounded">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{entry.projectName || 'General Work'}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{entry.task}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-gray-900 dark:text-white">{formatDuration(entry.duration)}</p>
                          <Badge variant={entry.status === 'running' ? 'default' : 'secondary'}>
                            {entry.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Today's Tasks */}
            {todayTasks.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Today's Tasks</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {todayTasks.map((task) => (
                      <div key={task.id} className="flex items-center justify-between p-2 border rounded gap-2">
                        <div className="min-w-0">
                          <Link
                            href={`/tasks/${task.id}?view=employee`}
                            className="font-medium text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 block truncate"
                          >
                            {task.title}
                          </Link>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Priority: {task.priority}</p>
                        </div>
                        <Badge
                          variant={
                            task.status === 'COMPLETED' || task.status?.toLowerCase() === 'completed'
                              ? 'default'
                              : 'secondary'
                          }
                        >
                          {task.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="roster">
            <Card>
              <CardHeader>
                <CardTitle>My Roster</CardTitle>
                <CardDescription>View your assigned shifts</CardDescription>
              </CardHeader>
              <CardContent>
                {todayRoster ? (
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Date</p>
                          <p className="font-medium">{new Date(todayRoster.date).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Shift</p>
                          <Badge>{todayRoster.shift}</Badge>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Start Time</p>
                          <p className="font-medium">{todayRoster.shiftStart}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">End Time</p>
                          <p className="font-medium">{todayRoster.shiftEnd}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Store</p>
                          <p className="font-medium">{todayRoster.storeName}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
                          <Badge variant={todayRoster.status === 'CONFIRMED' ? 'default' : 'secondary'}>
                            {todayRoster.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-center text-gray-500 py-8">No roster assigned for today</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="attendance">
            <Card>
              <CardHeader>
                <CardTitle>My Attendance</CardTitle>
                <CardDescription>View your attendance records</CardDescription>
              </CardHeader>
              <CardContent>
                {todayAttendance ? (
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Date</p>
                          <p className="font-medium">{new Date(todayAttendance.date).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
                          <Badge variant={todayAttendance.status === 'Present' ? 'default' : 'destructive'}>
                            {todayAttendance.status}
                          </Badge>
                        </div>
                        {todayAttendance.checkIn && (
                          <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Check In</p>
                            <p className="font-medium text-gray-900 dark:text-white">{toDisplayTime(todayAttendance.checkIn) || '-'}</p>
                          </div>
                        )}
                        {todayAttendance.checkOut && (
                          <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Check Out</p>
                            <p className="font-medium text-gray-900 dark:text-white">{toDisplayTime(todayAttendance.checkOut) || '-'}</p>
                          </div>
                        )}
                        {todayAttendance.totalHours && (
                          <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Total Hours</p>
                            <p className="font-medium text-gray-900 dark:text-white">{todayAttendance.totalHours.toFixed(2)}h</p>
                          </div>
                        )}
                        {todayAttendance.location && (
                          <div className="col-span-2">
                            <p className="text-sm text-gray-600 dark:text-gray-400">Location</p>
                            <p className="font-medium text-gray-900 dark:text-white">{toDisplayLocation(todayAttendance.location) || (typeof todayAttendance.location === 'string' ? todayAttendance.location : '') || '-'}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-center text-gray-500 py-8">No attendance record for today</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="timing">
            <Card>
              <CardHeader>
                <CardTitle>Time Tracking</CardTitle>
                <CardDescription>Track your working hours</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeTimer ? (
                    <div className="p-4 border-2 border-blue-500 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Active Timer</p>
                          <p className="text-sm text-gray-600">{activeTimer.projectName || 'General Work'}</p>
                          <p className="text-2xl font-bold mt-2">
                            {formatDuration(
                              Math.round((new Date().getTime() - new Date(activeTimer.startTime).getTime()) / 60000),
                              false
                            )}
                          </p>
                        </div>
                        <Button onClick={handleStopTimer} className="bg-red-600 hover:bg-red-700">
                          <Stop className="w-4 h-4 mr-2" />
                          Stop Timer
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button onClick={() => handleStartTimer()} className="w-full">
                      <Play className="w-4 h-4 mr-2" />
                      Start Timer
                    </Button>
                  )}

                  {todayTimeEntries.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-medium">Today's Entries</h4>
                      {todayTimeEntries.map((entry) => (
                        <div key={entry.id} className="flex items-center justify-between p-3 border rounded">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{entry.projectName || 'General Work'}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{entry.task}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-500">
                              {formatTime(entry.startTime)} - {entry.endTime ? formatTime(entry.endTime) : 'Running'}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-gray-900 dark:text-white">{formatDuration(entry.duration)}</p>
                            {entry.billable && <Badge variant="outline">Billable</Badge>}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tasks">
            <Card>
              <CardHeader>
                <CardTitle>My Tasks</CardTitle>
                <CardDescription>Tasks from JTS</CardDescription>
              </CardHeader>
              <CardContent>
                {todayTasks.length > 0 ? (
                  <div className="space-y-2">
                    {todayTasks.map((task) => (
                      <div key={task.id} className="flex items-center justify-between p-3 border rounded gap-2">
                        <div className="min-w-0">
                          <Link
                            href={`/tasks/${task.id}?view=employee`}
                            className="font-medium text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 block truncate"
                          >
                            {task.title}
                          </Link>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Priority: {task.priority}</p>
                          {task.dueDate && (
                            <p className="text-xs text-gray-500 dark:text-gray-500">Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <Badge
                            variant={
                              task.status === 'COMPLETED' || task.status?.toLowerCase() === 'completed'
                                ? 'default'
                                : 'secondary'
                            }
                          >
                            {task.status}
                          </Badge>
                          {task.status !== 'COMPLETED' &&
                            task.status?.toLowerCase() !== 'completed' && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleStartTimer(task.id)}
                              >
                                <Play className="w-3 h-3 mr-1" />
                                Start
                              </Button>
                            )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-gray-500 py-8">No tasks for today</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
  )
}

export default function MyWorkdayPage() {
  const authUser = useAuthStore((s) => s.user)
  const [mounted, setMounted] = useState(false)
  const [tier, setTier] = useState<NavTier>('employee')
  const [leadTab, setLeadTab] = useState<'self' | 'team'>('self')

  useEffect(() => {
    setMounted(true)
    setTier(getNavTierForUser(authUser ?? null))
  }, [authUser])

  if (!mounted) {
    return (
      <AppLayout>
        <div className="flex min-h-[40vh] items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500" />
        </div>
      </AppLayout>
    )
  }

  if (tier === 'admin') {
    return (
      <AppLayout>
        <WorkdayOversightPanel
          scope="tenant"
          title="Workday oversight"
          description="Roster and attendance for every staff member. Pick a date to review the full organization."
        />
      </AppLayout>
    )
  }

  if (tier === 'manager' || tier === 'hr') {
    return (
      <AppLayout>
        <div className="space-y-6">
          <Tabs value={leadTab} onValueChange={(v) => setLeadTab(v as 'self' | 'team')}>
            <TabsList className="grid w-full max-w-lg grid-cols-2 h-auto p-1">
              <TabsTrigger value="self" className="py-2">
                My workday
              </TabsTrigger>
              <TabsTrigger value="team" className="py-2">
                {tier === 'hr' ? 'Organization' : 'Team workday'}
              </TabsTrigger>
            </TabsList>
            <TabsContent value="self" className="mt-6">
              <EmployeeSelfWorkdayPanel />
            </TabsContent>
            <TabsContent value="team" className="mt-6">
              <WorkdayOversightPanel
                scope={tier === 'hr' ? 'tenant' : 'team'}
                title={tier === 'hr' ? 'Organization workday' : 'Team workday'}
                description={
                  tier === 'hr'
                    ? 'All employees: shift roster and attendance for the selected date.'
                    : 'Your direct reports: shift roster and attendance for the selected date.'
                }
              />
            </TabsContent>
          </Tabs>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <EmployeeSelfWorkdayPanel />
    </AppLayout>
  )
}


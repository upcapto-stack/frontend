'use client'

import { useState, useEffect } from 'react'
import AppLayout from '@/components/AppLayout'
import { safeFetch } from '@/lib/api-utils'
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

// Helper to get current employee ID
function getCurrentEmployeeId(): string | null {
  if (typeof window === 'undefined') return null
  try {
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user')
    if (userData) {
      const user = JSON.parse(userData)
      return user.employeeId || user.id || user.userId || null
    }
    // Try from token
    const token = localStorage.getItem('access_token') || sessionStorage.getItem('access_token')
    if (token) {
      const parts = token.split('.')
      if (parts.length === 3) {
        const payload = JSON.parse(atob(parts[1]))
        return payload.employeeId || payload.sub || payload.userId || null
      }
    }
  } catch (e) {
    console.warn('Error getting employee ID:', e)
  }
  return null
}

export default function MyWorkdayPage() {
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
    const empId = getCurrentEmployeeId()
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
      const result = await safeFetch(`/api/roster?date=${date}&employeeId=${empId}`)
      if (result.success && result.data?.roster?.length > 0) {
        setTodayRoster(result.data.roster[0])
      }
    } catch (error) {
      console.error('Error fetching roster:', error)
    }
  }

  const fetchTodayAttendance = async (empId: string, date: string) => {
    try {
      const result = await safeFetch(`/api/attendance?date=${date}&employeeId=${empId}`)
      if (result.success && result.data?.length > 0) {
        setTodayAttendance(result.data[0])
      }
    } catch (error) {
      console.error('Error fetching attendance:', error)
    }
  }

  const fetchTodayTimeEntries = async (empId: string, date: string) => {
    try {
      const result = await safeFetch(`/api/time-tracking?employeeId=${empId}&date=${date}`)
      if (result.success && result.data) {
        const entries = Array.isArray(result.data) ? result.data : result.data.data || []
        setTodayTimeEntries(entries)
        // Find active timer
        const active = entries.find((e: TimeEntry) => e.status === 'running')
        if (active) {
          setActiveTimer(active)
        }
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
      
      const timeResult = await safeFetch(`/api/time-tracking?employeeId=${empId}&startDate=${weekStartStr}`)
      if (timeResult.success && timeResult.data) {
        const entries = Array.isArray(timeResult.data) ? timeResult.data : timeResult.data.data || []
        const weeklyHours = entries
          .filter((e: TimeEntry) => e.status === 'completed')
          .reduce((sum: number, e: TimeEntry) => sum + (e.duration || 0), 0) / 60
        setStats(prev => ({ ...prev, weeklyHours }))
      }

      // Fetch monthly attendance
      const monthStart = new Date()
      monthStart.setDate(1)
      const monthStartStr = monthStart.toISOString().split('T')[0]
      
      const attendanceResult = await safeFetch(`/api/attendance?employeeId=${empId}&startDate=${monthStartStr}`)
      if (attendanceResult.success && attendanceResult.data) {
        const records = Array.isArray(attendanceResult.data) ? attendanceResult.data : []
        const presentDays = records.filter((r: AttendanceRecord) => r.status === 'Present').length
        setStats(prev => ({ ...prev, monthlyAttendance: presentDays }))
      }

      // Fetch task stats
      const taskSummary = await jtsClient.getTaskSummary(empId)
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

    setIsCheckingIn(true)
    try {
      const today = new Date().toISOString().split('T')[0]
      const now = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })
      
      const locationStr = currentLocation 
        ? `${currentLocation.lat}, ${currentLocation.lng}`
        : 'Location not available'

      const result = await safeFetch('/api/attendance', {
        method: 'POST',
        body: JSON.stringify({
          employeeId,
          date: today,
          checkIn: now,
          status: 'Present',
          location: locationStr,
          source: 'self_service'
        })
      })

      if (result.success) {
        await fetchTodayAttendance(employeeId, today)
        // Auto-sync with roster if exists
        if (todayRoster) {
          await safeFetch('/api/roster/sync-attendance', {
            method: 'POST',
            body: JSON.stringify({ date: today, employeeId })
          })
        }
      }
    } catch (error) {
      console.error('Error checking in:', error)
    } finally {
      setIsCheckingIn(false)
    }
  }

  const handleCheckOut = async () => {
    if (!employeeId || !todayAttendance) return

    setIsCheckingIn(true)
    try {
      const now = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })
      
      // Stop any active timers first
      if (activeTimer) {
        await safeFetch(`/api/time-tracking/${activeTimer.id}/stop`, { method: 'POST' })
      }

      const result = await safeFetch(`/api/attendance/${todayAttendance.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          checkOut: now
        })
      })

      if (result.success) {
        await fetchTodayAttendance(employeeId, new Date().toISOString().split('T')[0])
        await fetchTodayTimeEntries(employeeId, new Date().toISOString().split('T')[0])
      }
    } catch (error) {
      console.error('Error checking out:', error)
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
        // Start general time tracking
        const result = await safeFetch('/api/time-tracking/start', {
          method: 'POST',
          body: JSON.stringify({
            employeeId,
            projectName: 'General Work',
            task: 'Daily Tasks'
          })
        })
      }
      await fetchTodayTimeEntries(employeeId, new Date().toISOString().split('T')[0])
    } catch (error) {
      console.error('Error starting timer:', error)
    }
  }

  const handleStopTimer = async () => {
    if (!activeTimer || !employeeId) return

    try {
      await safeFetch(`/api/time-tracking/${activeTimer.id}/stop`, { method: 'POST' })
      await fetchTodayTimeEntries(employeeId, new Date().toISOString().split('T')[0])
    } catch (error) {
      console.error('Error stopping timer:', error)
    }
  }

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }

  const formatTime = (timeString: string) => {
    return new Date(timeString).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  const canCheckIn = !todayAttendance?.checkIn
  const canCheckOut = todayAttendance?.checkIn && !todayAttendance?.checkOut

  return (
    <AppLayout>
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
                        Checked In: {todayAttendance.checkIn}
                      </span>
                    </div>
                  )}
                  {todayAttendance?.checkOut && (
                    <div className="flex items-center gap-2">
                      <LogOut className="w-4 h-4 text-orange-600" />
                      <span className="text-gray-700 dark:text-gray-300">
                        Checked Out: {todayAttendance.checkOut}
                      </span>
                    </div>
                  )}
                  {activeTimer && (
                    <div className="flex items-center gap-2">
                      <Timer className="w-4 h-4 text-purple-600 animate-pulse" />
                      <span className="text-gray-700 dark:text-gray-300">
                        Timer Running: {formatDuration(
                          Math.round((new Date().getTime() - new Date(activeTimer.startTime).getTime()) / 60000)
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
                      <div key={task.id} className="flex items-center justify-between p-2 border rounded">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{task.title}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Priority: {task.priority}</p>
                        </div>
                        <Badge variant={task.status === 'completed' ? 'default' : 'secondary'}>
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
                            <p className="font-medium text-gray-900 dark:text-white">{todayAttendance.checkIn}</p>
                          </div>
                        )}
                        {todayAttendance.checkOut && (
                          <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Check Out</p>
                            <p className="font-medium text-gray-900 dark:text-white">{todayAttendance.checkOut}</p>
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
                            <p className="font-medium text-gray-900 dark:text-white">{todayAttendance.location}</p>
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
                              Math.round((new Date().getTime() - new Date(activeTimer.startTime).getTime()) / 60000)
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
                      <div key={task.id} className="flex items-center justify-between p-3 border rounded">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{task.title}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Priority: {task.priority}</p>
                          {task.dueDate && (
                            <p className="text-xs text-gray-500 dark:text-gray-500">Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={task.status === 'completed' ? 'default' : 'secondary'}>
                            {task.status}
                          </Badge>
                          {task.status !== 'completed' && (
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
    </AppLayout>
  )
}


'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { apiClient } from '@etelios/shared'
import { fetchAttendanceLeaveList } from '@/core/api'
import { 

  Calendar,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Filter,
  Download,
  CheckCircle,
  XCircle,
  Clock,
  Loader2
} from 'lucide-react'

interface LeaveEvent {
  id: string
  employee: string
  employeeId: string
  type: string
  status: 'pending' | 'approved' | 'rejected'
  startDate: Date
  endDate: Date
  days: number
}

export default function HRLeaveCalendarPage() {
  const router = useRouter()
  const [currentDate, setCurrentDate] = useState(new Date())
  const [viewMode, setViewMode] = useState<'month' | 'week'>('month')
  const [departmentFilter, setDepartmentFilter] = useState('all')
  const [leaveEvents, setLeaveEvents] = useState<LeaveEvent[]>([])
  const [loading, setLoading] = useState(true)

  const currentMonth = currentDate.getMonth()
  const currentYear = currentDate.getFullYear()

  useEffect(() => {
    const fetchLeaveEvents = async () => {
      try {
        setLoading(true)
        // Get date range for current month
        const firstDay = new Date(currentYear, currentMonth, 1)
        const lastDay = new Date(currentYear, currentMonth + 1, 0)
        
        const params = new URLSearchParams()
        params.append('dateFrom', firstDay.toISOString().split('T')[0])
        params.append('dateTo', lastDay.toISOString().split('T')[0])
        if (departmentFilter !== 'all') params.append('department', departmentFilter)

        const response = ({ data: await fetchAttendanceLeaveList(Object.fromEntries(params) as any) } as any)
        const result = { success: true, data: response.data } as import('@/lib/api-utils').ApiResponse
        
        if (result.success && result.data) {
          const transformed = Array.isArray(result.data) ? result.data.map((item: any) => ({
            id: item.id || item.requestId || item._id,
            employee: item.employeeName || item.employee || item.name,
            employeeId: item.employeeId || item.empId,
            type: item.leaveType || item.type,
            status: (item.status || 'pending').toLowerCase(),
            startDate: item.fromDate ? new Date(item.fromDate) : new Date(),
            endDate: item.toDate ? new Date(item.toDate) : new Date(),
            days: item.days || item.totalDays || 0
          })) : []
          setLeaveEvents(transformed)
        }
      } catch (error) {
        console.error('Error fetching leave events:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchLeaveEvents()
  }, [currentYear, currentMonth, departmentFilter])

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    return { daysInMonth, startingDayOfWeek, year, month }
  }

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentDate)

  const getEventsForDate = (day: number) => {
    const date = new Date(year, month, day)
    return leaveEvents.filter(event => {
      const eventStart = new Date(event.startDate.getFullYear(), event.startDate.getMonth(), event.startDate.getDate())
      const eventEnd = new Date(event.endDate.getFullYear(), event.endDate.getMonth(), event.endDate.getDate())
      const current = new Date(year, month, day)
      return current >= eventStart && current <= eventEnd
    })
  }

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'approved':
        return { bg: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400', icon: CheckCircle }
      case 'pending':
        return { bg: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400', icon: Clock }
      case 'rejected':
        return { bg: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400', icon: XCircle }
      default:
        return { bg: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200', icon: Clock }
    }
  }

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev)
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1)
      } else {
        newDate.setMonth(prev.getMonth() + 1)
      }
      return newDate
    })
  }

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const days = []
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null)
  }
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day)
  }

  return (
    <Layout title="Leave Calendar" subtitle="View all leave applications in calendar format">
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => router.push('/hr/leave/dashboard')} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Leave Calendar</h1>
          </div>
          <div className="flex items-center gap-2">
            <Select value={viewMode} onValueChange={(v: 'month' | 'week') => setViewMode(v)}>
              <SelectTrigger className="w-32 bg-white dark:bg-gray-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="month">Month</SelectItem>
                <SelectItem value="week">Week</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <Button variant="ghost" size="sm" onClick={() => navigateMonth('prev')}>
                <ChevronLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                {monthNames[month]} {year}
              </h2>
              <Button variant="ghost" size="sm" onClick={() => navigateMonth('next')}>
                Next
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              {monthNames[month]} {year}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
              </div>
            ) : (
            <div className="grid grid-cols-7 gap-2">
              {dayNames.map(day => (
                <div key={day} className="text-center font-semibold text-sm text-gray-600 dark:text-gray-400 py-2">
                  {day}
                </div>
              ))}

              {days.map((day, index) => {
                if (day === null) {
                  return <div key={`empty-${index}`} className="min-h-[100px] border border-gray-200 dark:border-gray-700 rounded-lg"></div>
                }

                const events = getEventsForDate(day)
                const isToday = day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear()

                return (
                  <div
                    key={day}
                    className={`min-h-[100px] border rounded-lg p-2 ${
                      isToday
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    <div className={`text-sm font-semibold mb-1 ${isToday ? 'text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-white'}`}>
                      {day}
                    </div>
                    <div className="space-y-1">
                      {events.slice(0, 3).map(event => {
                        const status = getStatusBadge(event.status)
                        return (
                          <div
                            key={event.id}
                            className={`text-xs p-1 rounded cursor-pointer hover:opacity-80 ${status.bg}`}
                            onClick={() => router.push(`/hr/leave/approve/${event.id}`)}
                            title={`${event.employee} - ${event.type} (${event.days} days)`}
                          >
                            <div className="truncate">{event.employee}</div>
                            <div className="text-xs opacity-75">{event.type} - {event.days}d</div>
                          </div>
                        )
                      })}
                      {events.length > 3 && (
                        <div className="text-xs text-gray-500 dark:text-gray-400 p-1">
                          +{events.length - 3} more
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">Legend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <Badge className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 border-0">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Approved
                </Badge>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400 border-0">
                  <Clock className="h-3 w-3 mr-1" />
                  Pending
                </Badge>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400 border-0">
                  <XCircle className="h-3 w-3 mr-1" />
                  Rejected
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}


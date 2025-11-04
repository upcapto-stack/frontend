'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Plane,
  Heart,
  AlertCircle,
  Gift,
  Home,
  Eye
} from 'lucide-react'

interface LeaveEvent {
  id: string
  date: string
  type: string
  employee: string
  status: string
  isStart: boolean
  isEnd: boolean
  days?: number
}

export default function LeaveCalendarPage() {
  const router = useRouter()
  const [currentDate, setCurrentDate] = useState(new Date())
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'list'>('month')
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const monthName = currentDate.toLocaleString('default', { month: 'long' })

  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstDayOfMonth = new Date(year, month, 1).getDay()

  const leaves: LeaveEvent[] = [
    { id: '1', date: '2024-01-25', type: 'EL', employee: 'You', status: 'approved', isStart: true, isEnd: false, days: 4 },
    { id: '2', date: '2024-01-26', type: 'EL', employee: 'You', status: 'approved', isStart: false, isEnd: false, days: 4 },
    { id: '3', date: '2024-01-27', type: 'EL', employee: 'You', status: 'approved', isStart: false, isEnd: false, days: 4 },
    { id: '4', date: '2024-01-28', type: 'EL', employee: 'You', status: 'approved', isStart: false, isEnd: true, days: 4 },
    { id: '5', date: '2024-01-05', type: 'EL', employee: 'Raj', status: 'approved', isStart: true, isEnd: false, days: 5 },
    { id: '6', date: '2024-01-12', type: 'SL', employee: 'Priya', status: 'approved', isStart: true, isEnd: false, days: 1 },
  ]

  const getLeaveForDate = (date: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`
    return leaves.filter(l => l.date === dateStr)
  }

  const getLeaveTypeIcon = (type: string) => {
    switch(type) {
      case 'EL': return Plane
      case 'CL': return Heart
      case 'SL': return AlertCircle
      case 'CO': return Gift
      case 'WFH': return Home
      default: return CalendarIcon
    }
  }

  const getLeaveTypeColor = (type: string) => {
    switch(type) {
      case 'EL': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400'
      case 'CL': return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
      case 'SL': return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
      case 'CO': return 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400'
      case 'WFH': return 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-400'
      default: return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
    }
  }

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(new Date(year, month + (direction === 'next' ? 1 : -1), 1))
  }

  const goToToday = () => {
    setCurrentDate(new Date())
  }

  const dayLeaves = selectedDate ? leaves.filter(l => l.date === selectedDate) : []

  return (
    <Layout title="Leave Calendar" subtitle="View your leave calendar">
      <div className="space-y-6">
        {/* Controls */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => navigateMonth('prev')}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={goToToday}>
                  Today
                </Button>
                <Button variant="outline" size="sm" onClick={() => navigateMonth('next')}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white ml-4">
                  {monthName} {year}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <Select value={viewMode} onValueChange={(v: any) => setViewMode(v)}>
                  <SelectTrigger className="w-40 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="month">📅 Month View</SelectItem>
                    <SelectItem value="week">📋 Week View</SelectItem>
                    <SelectItem value="list">📊 List View</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Calendar Grid */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardContent className="p-6">
            <div className="grid grid-cols-7 gap-2 mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center text-sm font-semibold text-gray-600 dark:text-gray-400 py-2">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: firstDayOfMonth }).map((_, idx) => (
                <div key={`empty-${idx}`} className="aspect-square" />
              ))}
              {Array.from({ length: daysInMonth }).map((_, idx) => {
                const date = idx + 1
                const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`
                const dayLeaves = getLeaveForDate(date)
                const isToday = new Date().toDateString() === new Date(year, month, date).toDateString()
                const isSelected = selectedDate === dateStr

                return (
                  <div
                    key={date}
                    className={`aspect-square border border-gray-200 dark:border-gray-700 rounded-lg p-2 cursor-pointer transition-colors ${
                      isToday ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-300 dark:border-blue-700' : ''
                    } ${isSelected ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-300 dark:border-yellow-700' : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'}`}
                    onClick={() => setSelectedDate(dateStr)}
                  >
                    <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">{date}</div>
                    <div className="space-y-1">
                      {dayLeaves.map(leave => {
                        const Icon = getLeaveTypeIcon(leave.type)
                        return (
                          <div
                            key={leave.id}
                            className={`text-xs p-1 rounded ${getLeaveTypeColor(leave.type)} flex items-center gap-1`}
                          >
                            <Icon className="h-3 w-3" />
                            <span className="truncate">{leave.employee === 'You' ? 'You' : leave.type}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Legend */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">LEGEND</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <Plane className="h-4 w-4 text-blue-600" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Earned Leave</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-green-600" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Casual Leave</span>
              </div>
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Sick Leave</span>
              </div>
              <div className="flex items-center gap-2">
                <Gift className="h-4 w-4 text-purple-600" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Comp Off</span>
              </div>
              <div className="flex items-center gap-2">
                <Home className="h-4 w-4 text-orange-600" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Work from Home</span>
              </div>
              <div className="flex items-center gap-2 ml-4">
                <Badge className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400">✅ Approved</Badge>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400">⏳ Pending</Badge>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400">❌ Rejected</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Day Detail View */}
        {selectedDate && dayLeaves.length > 0 && (
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <CalendarIcon className="h-5 w-5" />
                {new Date(selectedDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' })}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {dayLeaves.map(leave => {
                  const Icon = getLeaveTypeIcon(leave.type)
                  return (
                    <div key={leave.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Icon className={`h-5 w-5 ${getLeaveTypeColor(leave.type)}`} />
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                              {leave.employee} - {leave.type === 'EL' ? 'Earned Leave' : leave.type === 'CL' ? 'Casual Leave' : leave.type === 'SL' ? 'Sick Leave' : leave.type}
                            </p>
                            {leave.days && (
                              <p className="text-xs text-gray-600 dark:text-gray-400">
                                Duration: {leave.days} day{leave.days !== 1 ? 's' : ''}
                              </p>
                            )}
                          </div>
                        </div>
                        <Badge className={`${leave.status === 'approved' ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400' : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400'}`}>
                          {leave.status === 'approved' ? '✅ Approved' : '⏳ Pending'}
                        </Badge>
                      </div>
                      <Button variant="ghost" size="sm" className="mt-2">
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                  )
                })}
              </div>
              <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-blue-900 dark:text-blue-100">
                  🎉 Republic Day (National Holiday)
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  )
}


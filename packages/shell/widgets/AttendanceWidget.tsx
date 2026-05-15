/**
 * Attendance Widget - View-only attendance history
 * Displays attendance records, history, and statistics
 */

'use client'

import { useState, useEffect } from 'react'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock, LogIn, LogOut, Coffee, TrendingUp, MapPin } from 'lucide-react'
import { workforceApi } from '@/lib/api/workforceApi'
import { toDisplayTime } from '@etelios/shared'
import type { User } from '@/lib/rbac'

interface AttendanceWidgetProps {
  user: User
}

interface AttendanceRecord {
  id: string
  date: string
  checkIn: string | null
  checkOut: string | null
  status: 'Present' | 'Absent' | 'Late' | 'On Leave' | 'Half Day'
  workingHours?: number
  breaks?: Array<{
    id: string
    startTime: string
    endTime: string | null
    duration: number
    type: string
  }>
  totalBreakTime?: number
  netWorkingHours?: number
}

interface AttendanceStats {
  thisMonthPresent: number
  totalPresent: number
  averageHours: number
  thisMonthAbsent: number
  thisMonthLeaves: number
  thisMonthTotalDays: number
}

interface RosterEntry {
  id: string
  date: string
  shiftStart: string
  shiftEnd: string
  storeName?: string
  location?: { lat: number; lng: number; radius?: number }
}

export default function AttendanceWidget({ user }: AttendanceWidgetProps) {
  const [attendanceHistory, setAttendanceHistory] = useState<AttendanceRecord[]>([])
  const [stats, setStats] = useState<AttendanceStats | null>(null)
  const [roster, setRoster] = useState<RosterEntry | null>(null)
  const [loading, setLoading] = useState(true)

  // Load attendance history and stats
  useEffect(() => {
    const loadData = async () => {
      try {
        const employeeId = user.id
        const today = new Date().toISOString().split('T')[0]

        // Load today's roster
        const rosterRes = await workforceApi.getRoster(employeeId, today)
        if (rosterRes.success && rosterRes.data) {
          const rosterData = rosterRes.data[0]
          if (rosterData && !rosterData.location) {
            rosterData.location = { lat: 28.6139, lng: 77.2090, radius: 100 }
          }
          setRoster(rosterData || null)
        }

        // Load attendance history (last 30 days)
        const historyPromises = []
        for (let i = 0; i < 30; i++) {
          const date = new Date()
          date.setDate(date.getDate() - i)
          const dateStr = date.toISOString().split('T')[0]
          historyPromises.push(workforceApi.getAttendance(employeeId, dateStr))
        }
        const historyResults = await Promise.all(historyPromises)
        const history = historyResults
          .filter((r) => r.success && r.data && r.data[0])
          .map((r) => r.data![0])
          .reverse()
        setAttendanceHistory(history)

        // Calculate monthly stats from history
        const currentMonth = new Date().getMonth()
        const currentYear = new Date().getFullYear()
        
        const thisMonthRecords = history.filter(record => {
          const recordDate = new Date(record.date)
          return recordDate.getMonth() === currentMonth && recordDate.getFullYear() === currentYear
        })

        const thisMonthPresent = thisMonthRecords.filter(r => r.status === 'Present' || r.status === 'Late').length
        const thisMonthAbsent = thisMonthRecords.filter(r => r.status === 'Absent').length
        const thisMonthLeaves = thisMonthRecords.filter(r => r.status === 'On Leave' || r.status === 'Half Day').length
        const thisMonthTotalDays = thisMonthRecords.length

        // Calculate average hours from present days
        const presentDays = thisMonthRecords.filter(r => r.status === 'Present' || r.status === 'Late')
        let totalHours = 0
        presentDays.forEach(record => {
          if (record.checkIn && record.checkOut) {
            const ci = toDisplayTime(record.checkIn) || ''
            const co = toDisplayTime(record.checkOut) || ''
            if (!ci || !co) return
            const checkInTime = new Date(`${record.date}T${ci}`)
            const checkOutTime = new Date(`${record.date}T${co}`)
            const diff = checkOutTime.getTime() - checkInTime.getTime()
            let hours = diff / (1000 * 60 * 60)
            if (record.totalBreakTime) {
              hours -= record.totalBreakTime / 60
            }
            totalHours += hours
          } else if (record.workingHours) {
            totalHours += record.workingHours
          }
        })
        const averageHours = presentDays.length > 0 ? totalHours / presentDays.length : 0

        // Load stats from API and merge with calculated stats
        const statsRes = await workforceApi.getAttendanceStats(employeeId)
        const apiStats = statsRes.success && statsRes.data ? statsRes.data : {}
        
        setStats({
          thisMonthPresent,
          thisMonthAbsent,
          thisMonthLeaves,
          thisMonthTotalDays,
          totalPresent: apiStats.totalPresent || thisMonthPresent,
          averageHours: apiStats.averageHours || averageHours
        })
      } catch (error) {
        console.error('Error loading attendance data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [user.id])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-32">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-3 h-full flex flex-col">
      {/* Shift Timing and Location */}
      {roster && (
        <div className="p-2 sm:p-3 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg border border-blue-200 dark:border-blue-800 flex-shrink-0">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <p className="text-[10px] sm:text-xs text-blue-600 dark:text-blue-400 mb-1.5 sm:mb-2 font-medium">Today&apos;s Shift</p>
              <div className="space-y-1 sm:space-y-1.5">
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                  <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-blue-900 dark:text-blue-100 truncate">
                    {roster.shiftStart} - {roster.shiftEnd}
                  </span>
                </div>
                {roster.storeName && (
                  <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                    <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                    <span className="text-[10px] sm:text-xs text-blue-700 dark:text-blue-300 truncate">
                      {roster.storeName}
                    </span>
                  </div>
                )}
                {roster.location && (
                  <div className="text-[9px] sm:text-xs text-blue-600 dark:text-blue-400 mt-1 break-words">
                    <span className="font-mono break-all">
                      {roster.location.lat.toFixed(4)}, {roster.location.lng.toFixed(4)}
                    </span>
                    {roster.location.radius && (
                      <span className="ml-1 sm:ml-2">(Radius: {roster.location.radius}m)</span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Monthly Stats Summary */}
      {stats && (
        <div className="space-y-2 flex-shrink-0">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white truncate">
              Monthly Statistics
            </p>
            <span className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 flex-shrink-0">
              {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </span>
          </div>
          
          <div className="grid grid-cols-3 gap-1 sm:gap-1.5 md:gap-2">
            <div className="p-1 sm:p-1.5 md:p-2 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800 text-center min-w-0">
              <p className="text-[9px] sm:text-[10px] md:text-xs text-green-600 dark:text-green-400 mb-0.5 truncate">Present</p>
              <p className="text-sm sm:text-base md:text-lg font-bold text-green-900 dark:text-green-100">{stats.thisMonthPresent}</p>
              <p className="text-[8px] sm:text-[9px] md:text-[10px] text-green-600 dark:text-green-400">days</p>
            </div>
            <div className="p-1 sm:p-1.5 md:p-2 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800 text-center min-w-0">
              <p className="text-[9px] sm:text-[10px] md:text-xs text-red-600 dark:text-red-400 mb-0.5 truncate">Absent</p>
              <p className="text-sm sm:text-base md:text-lg font-bold text-red-900 dark:text-red-100">{stats.thisMonthAbsent}</p>
              <p className="text-[8px] sm:text-[9px] md:text-[10px] text-red-600 dark:text-red-400">days</p>
            </div>
            <div className="p-1 sm:p-1.5 md:p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800 text-center min-w-0">
              <p className="text-[9px] sm:text-[10px] md:text-xs text-purple-600 dark:text-purple-400 mb-0.5 truncate">Leaves</p>
              <p className="text-sm sm:text-base md:text-lg font-bold text-purple-900 dark:text-purple-100">{stats.thisMonthLeaves}</p>
              <p className="text-[8px] sm:text-[9px] md:text-[10px] text-purple-600 dark:text-purple-400">days</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-1 sm:gap-1.5 md:gap-2">
            <div className="p-1 sm:p-1.5 md:p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800 text-center min-w-0">
              <p className="text-[9px] sm:text-[10px] md:text-xs text-blue-600 dark:text-blue-400 mb-0.5 truncate">Total Days</p>
              <p className="text-xs sm:text-sm md:text-base font-bold text-blue-900 dark:text-blue-100">{stats.thisMonthTotalDays}</p>
            </div>
            <div className="p-1 sm:p-1.5 md:p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-200 dark:border-indigo-800 text-center min-w-0">
              <p className="text-[9px] sm:text-[10px] md:text-xs text-indigo-600 dark:text-indigo-400 mb-0.5 truncate">Avg Hours</p>
              <p className="text-xs sm:text-sm md:text-base font-bold text-indigo-900 dark:text-indigo-100">{stats.averageHours.toFixed(1)}</p>
              <p className="text-[8px] sm:text-[9px] md:text-[10px] text-indigo-600 dark:text-indigo-400">hrs/day</p>
            </div>
          </div>
        </div>
      )}

      {/* Attendance History */}
      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex items-center justify-between mb-2 flex-shrink-0">
          <p className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-1.5 sm:gap-2 min-w-0">
            <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0" />
            <span className="truncate">Attendance History</span>
          </p>
          <span className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 flex-shrink-0 ml-2">
            Last {attendanceHistory.length} days
          </span>
        </div>
        
        {attendanceHistory.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400 flex-shrink-0">
            <Calendar className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No attendance records found</p>
          </div>
        ) : (
          <div className="space-y-2 flex-1 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent min-h-0">
            {attendanceHistory.map((record) => {
              const recordDate = new Date(record.date)
              const isToday = recordDate.toDateString() === new Date().toDateString()
              const dayName = recordDate.toLocaleDateString('en-US', { weekday: 'short' })
              const dateStr = recordDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
              
              // Calculate total working hours (before breaks)
              let totalHours = 0
              if (record.checkIn && record.checkOut) {
                const ci = toDisplayTime(record.checkIn) || ''
                const co = toDisplayTime(record.checkOut) || ''
                if (ci && co) {
                  const checkInTime = new Date(`${record.date}T${ci}`)
                  const checkOutTime = new Date(`${record.date}T${co}`)
                  if (!Number.isNaN(checkInTime.getTime()) && !Number.isNaN(checkOutTime.getTime())) {
                    const diff = checkOutTime.getTime() - checkInTime.getTime()
                    totalHours = diff / (1000 * 60 * 60)
                  }
                }
              } else if (record.workingHours) {
                totalHours = record.workingHours
              }
              
              // Net working hours (after breaks)
              const netHours = record.netWorkingHours || (totalHours - ((record.totalBreakTime || 0) / 60))
              
              return (
                <div 
                  key={record.id} 
                  className={`p-2 rounded-lg border ${
                    isToday 
                      ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800' 
                      : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <div className="flex items-start justify-between mb-1.5 sm:mb-2 gap-1.5 sm:gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1 sm:gap-1.5 md:gap-2 mb-1 sm:mb-1.5 md:mb-2 flex-wrap">
                        <span className="text-[10px] sm:text-xs md:text-sm font-semibold text-gray-900 dark:text-white truncate">
                          {dayName}, {dateStr}
                        </span>
                        {isToday && (
                          <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-[9px] sm:text-[10px] md:text-xs px-1 sm:px-1.5 py-0 flex-shrink-0 whitespace-nowrap">
                            Today
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 text-[9px] sm:text-[10px] md:text-xs mb-1 sm:mb-1.5 md:mb-2 flex-wrap">
                        {record.checkIn && (
                          <div className="flex items-center gap-0.5 sm:gap-1 text-gray-600 dark:text-gray-400">
                            <LogIn className="h-2 w-2 sm:h-2.5 sm:w-2.5 md:h-3 md:w-3 flex-shrink-0" />
                            <span className="font-medium">{toDisplayTime(record.checkIn) || '--'}</span>
                          </div>
                        )}
                        {record.checkOut && (
                          <div className="flex items-center gap-0.5 sm:gap-1 text-gray-600 dark:text-gray-400">
                            <LogOut className="h-2 w-2 sm:h-2.5 sm:w-2.5 md:h-3 md:w-3 flex-shrink-0" />
                            <span className="font-medium">{toDisplayTime(record.checkOut) || '--'}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-0.5 sm:gap-1 flex-shrink-0">
                      {record.status === 'Present' ? (
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 text-[9px] sm:text-[10px] md:text-xs px-1 sm:px-1.5 md:px-2 py-0.5 whitespace-nowrap">
                          Present
                        </Badge>
                      ) : record.status === 'Absent' ? (
                        <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 text-[9px] sm:text-[10px] md:text-xs px-1 sm:px-1.5 md:px-2 py-0.5 whitespace-nowrap">
                          Absent
                        </Badge>
                      ) : record.status === 'Late' ? (
                        <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 text-[9px] sm:text-[10px] md:text-xs px-1 sm:px-1.5 md:px-2 py-0.5 whitespace-nowrap">
                          Late
                        </Badge>
                      ) : record.status === 'On Leave' ? (
                        <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 text-[9px] sm:text-[10px] md:text-xs px-1 sm:px-1.5 md:px-2 py-0.5 whitespace-nowrap">
                          On Leave
                        </Badge>
                      ) : (
                        <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 text-[9px] sm:text-[10px] md:text-xs px-1 sm:px-1.5 md:px-2 py-0.5 whitespace-nowrap">
                          {record.status}
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  {/* Hours and Break Information */}
                  {(totalHours > 0 || record.totalBreakTime) && (
                    <div className="mt-1 sm:mt-1.5 md:mt-2 pt-1 sm:pt-1.5 md:pt-2 border-t border-gray-200 dark:border-gray-700 space-y-0.5 sm:space-y-1">
                      {totalHours > 0 && (
                        <div className="flex items-center justify-between text-[9px] sm:text-[10px] md:text-xs">
                          <span className="text-gray-600 dark:text-gray-400 flex items-center gap-0.5 sm:gap-1 min-w-0">
                            <Clock className="h-2 w-2 sm:h-2.5 sm:w-2.5 md:h-3 md:w-3 flex-shrink-0" />
                            <span className="truncate">Total Hours</span>
                          </span>
                          <span className="font-semibold text-gray-900 dark:text-white flex-shrink-0 ml-1 sm:ml-2">
                            {totalHours.toFixed(1)}h
                          </span>
                        </div>
                      )}
                      {record.totalBreakTime && record.totalBreakTime > 0 && (
                        <div className="flex items-center justify-between text-[9px] sm:text-[10px] md:text-xs">
                          <span className="text-gray-600 dark:text-gray-400 flex items-center gap-0.5 sm:gap-1 min-w-0">
                            <Coffee className="h-2 w-2 sm:h-2.5 sm:w-2.5 md:h-3 md:w-3 flex-shrink-0" />
                            <span className="truncate">Total Break</span>
                          </span>
                          <span className="font-semibold text-gray-900 dark:text-white flex-shrink-0 ml-1 sm:ml-2">
                            {Math.floor(record.totalBreakTime / 60)}h {record.totalBreakTime % 60}m
                          </span>
                        </div>
                      )}
                      {netHours > 0 && netHours !== totalHours && (
                        <div className="flex items-center justify-between text-[9px] sm:text-[10px] md:text-xs pt-0.5 sm:pt-1 border-t border-gray-200 dark:border-gray-700">
                          <span className="text-gray-700 dark:text-gray-300 font-medium flex items-center gap-0.5 sm:gap-1 min-w-0">
                            <TrendingUp className="h-2 w-2 sm:h-2.5 sm:w-2.5 md:h-3 md:w-3 flex-shrink-0" />
                            <span className="truncate">Net Hours</span>
                          </span>
                          <span className="font-bold text-gray-900 dark:text-white flex-shrink-0 ml-1 sm:ml-2">
                            {netHours.toFixed(1)}h
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
        
        {/* Scroll indicator */}
        {attendanceHistory.length > 5 && (
          <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-2">
            Scroll to see more
          </p>
        )}
      </div>
    </div>
  )
}


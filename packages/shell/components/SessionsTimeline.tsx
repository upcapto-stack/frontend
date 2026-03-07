'use client'

import { Clock, LogIn, LogOut, AlertCircle, CheckCircle, Timer } from 'lucide-react'
import type { AttendanceSession } from '@/types/attendance'
import { formatDuration, meetsMinimumHours } from '@/types/attendance'

interface SessionsTimelineProps {
  /** Array of attendance sessions for the day */
  sessions: AttendanceSession[]
  /** Total hours worked across all sessions */
  totalHours: number
  /** Minimum hours required (default: 10) */
  minimumHours?: number
  /** Compact mode for smaller displays */
  compact?: boolean
}

/**
 * Timeline component showing multiple attendance sessions in a day.
 * 
 * Features:
 * - Visual timeline of all sessions
 * - Total hours summary with 10-hour rule indicator
 * - Geofence violation highlighting
 * - Active session indicator
 */
export function SessionsTimeline({ 
  sessions, 
  totalHours, 
  minimumHours = 10,
  compact = false 
}: SessionsTimelineProps) {
  const meetsMinimum = meetsMinimumHours(totalHours, minimumHours)
  const hoursRemaining = Math.max(0, minimumHours - totalHours)
  
  const formatTime = (isoString: string) => {
    try {
      return new Date(isoString).toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })
    } catch {
      return '--:--'
    }
  }

  if (sessions.length === 0) {
    return (
      <div className="text-center py-4 text-gray-500 dark:text-gray-400">
        <Clock className="h-8 w-8 mx-auto mb-2 opacity-50" />
        <p className="text-sm">No sessions today</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Total Hours Summary */}
      <div className={`
        flex items-center justify-between p-3 rounded-lg
        ${meetsMinimum 
          ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' 
          : 'bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800'
        }
      `}>
        <div className="flex items-center gap-2">
          {meetsMinimum ? (
            <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
          ) : (
            <Timer className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          )}
          <span className="text-sm text-gray-600 dark:text-gray-400">
            Total Hours Today
          </span>
        </div>
        <div className="text-right">
          <span className={`font-bold text-lg ${meetsMinimum ? 'text-green-600 dark:text-green-400' : 'text-amber-600 dark:text-amber-400'}`}>
            {totalHours.toFixed(2)}h
          </span>
          {!meetsMinimum && (
            <p className="text-xs text-amber-600 dark:text-amber-400">
              Need {hoursRemaining.toFixed(1)}h more for &quot;present&quot;
            </p>
          )}
        </div>
      </div>

      {/* Sessions List */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
          <Clock className="h-4 w-4" />
          Sessions ({sessions.length})
        </h4>
        
        <div className={`space-y-2 ${compact ? 'max-h-48 overflow-y-auto' : ''}`}>
          {sessions.map((session, index) => {
            const isActive = !session.checkOutTime
            
            return (
              <div 
                key={session.id || index}
                className={`
                  p-3 border rounded-lg transition-colors
                  ${session.isGeofenceViolation 
                    ? 'border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/20' 
                    : isActive
                      ? 'border-green-300 dark:border-green-700 bg-green-50 dark:bg-green-900/20'
                      : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50'
                  }
                `}
              >
                {/* Session Header */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`
                      text-xs font-medium px-2 py-0.5 rounded-full
                      ${isActive 
                        ? 'bg-green-200 dark:bg-green-800 text-green-800 dark:text-green-200' 
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }
                    `}>
                      Session {index + 1}
                    </span>
                    {isActive && (
                      <span className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        Active
                      </span>
                    )}
                  </div>
                  
                  {/* Duration Badge */}
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {formatDuration(session.duration)}
                  </span>
                </div>

                {/* Time Details */}
                <div className={`
                  grid gap-2
                  ${compact ? 'grid-cols-2' : 'grid-cols-3'}
                `}>
                  {/* Check In */}
                  <div className="flex items-center gap-2">
                    <LogIn className="h-4 w-4 text-green-500" />
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">In</p>
                      <p className="text-sm font-medium">{formatTime(session.checkInTime)}</p>
                    </div>
                  </div>

                  {/* Check Out */}
                  <div className="flex items-center gap-2">
                    <LogOut className={`h-4 w-4 ${session.checkOutTime ? 'text-red-500' : 'text-gray-300'}`} />
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Out</p>
                      <p className={`text-sm font-medium ${!session.checkOutTime ? 'text-green-600' : ''}`}>
                        {session.checkOutTime ? formatTime(session.checkOutTime) : 'Active'}
                      </p>
                    </div>
                  </div>

                  {/* Duration (only in non-compact mode) */}
                  {!compact && (
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-blue-500" />
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Duration</p>
                        <p className="text-sm font-medium">{formatDuration(session.duration)}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Geofence Violation Warning */}
                {session.isGeofenceViolation && (
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/30 px-2 py-1 rounded">
                    <AlertCircle className="h-3 w-3" />
                    <span>Ended due to geofence violation</span>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* 10-Hour Rule Info */}
      {!meetsMinimum && (
        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <p className="text-sm text-blue-700 dark:text-blue-300">
            <strong>Note:</strong> You need at least {minimumHours} hours of work to be marked as &quot;present&quot; for today. 
            Keep working to complete your required hours.
          </p>
        </div>
      )}
    </div>
  )
}

/**
 * Compact session summary for dashboard cards
 */
export function SessionsSummary({ 
  sessions, 
  totalHours 
}: { 
  sessions: AttendanceSession[]
  totalHours: number 
}) {
  const activeSession = sessions.find(s => !s.checkOutTime)
  
  return (
    <div className="flex items-center justify-between text-sm">
      <div className="flex items-center gap-2">
        <Clock className="h-4 w-4 text-gray-400" />
        <span>{sessions.length} session{sessions.length !== 1 ? 's' : ''}</span>
        {activeSession && (
          <span className="flex items-center gap-1 text-green-600">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Active
          </span>
        )}
      </div>
      <span className={`font-medium ${totalHours >= 10 ? 'text-green-600' : 'text-amber-600'}`}>
        {totalHours.toFixed(1)}h
      </span>
    </div>
  )
}

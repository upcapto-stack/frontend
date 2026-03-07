/**
 * Attendance System Types
 * Frontend type definitions for attendance features
 * 
 * Features covered:
 * - Multiple sessions per day
 * - Geofence tracking with grace period
 * - 10-hour minimum work rule
 * - Total hours aggregation
 */

/**
 * Single attendance session within a day.
 * Employee can have multiple sessions per day.
 */
export interface AttendanceSession {
  id: string
  checkInTime: string              // ISO timestamp
  checkOutTime: string | null      // null if session is active
  duration: number                 // Duration in minutes
  isGeofenceViolation: boolean
}

/**
 * Location data for check-in/check-out
 */
export interface AttendanceLocation {
  latitude: number
  longitude: number
  address?: string
  accuracy?: number
}

/**
 * Check-in/check-out time object (backend may return object or string)
 */
export interface AttendanceTimeEntry {
  time: string
  location?: AttendanceLocation
  selfie?: string | null
}

/**
 * Today's attendance response from /api/attendance/today
 */
export interface TodayAttendanceResponse {
  id: string
  _id?: string
  employeeId: string
  employeeName?: string
  date: string                     // YYYY-MM-DD or ISO timestamp
  
  // Current state
  isClockedIn: boolean
  
  // Legacy fields (single session - backward compatible)
  checkIn?: string | AttendanceTimeEntry
  checkOut?: string | AttendanceTimeEntry
  check_in?: string | AttendanceTimeEntry
  check_out?: string | AttendanceTimeEntry
  
  // Multiple sessions support
  sessions?: AttendanceSession[]
  
  // Aggregated hours across all sessions
  totalHoursToday?: number
  totalHours?: number
  total_hours?: number
  
  // Status based on 10-hour rule
  status?: 'present' | 'absent' | 'late' | 'on_leave' | null
  
  // Geofence tracking
  isWithinGeofence?: boolean
  gracePeriodRemaining?: number    // Minutes remaining (null if not in grace period)
  geofence_violation_start_time?: string
  geofence_grace_period_end_time?: string
  
  // Store info
  storeId?: string
  storeCode?: string
  store_id?: string
  store_code?: string
}

/**
 * Track location API request
 */
export interface TrackLocationRequest {
  latitude: number
  longitude: number
}

/**
 * Track location API response
 */
export interface TrackLocationResponse {
  success: boolean
  data: {
    action: 'none' | 'warning' | 'logout'
    withinGeofence: boolean
    gracePeriodRemaining?: number  // Minutes remaining
    distance?: number              // Meters from geofence center
    message?: string
  }
  message?: string
}

/**
 * Clock-in request
 */
export interface ClockInRequest {
  latitude: number
  longitude: number
  timestamp?: number
  notes?: string
  accuracy?: number
  selfie?: string
}

/**
 * Clock-in response
 */
export interface ClockInResponse {
  success: boolean
  data: {
    id: string
    employeeId: string
    employeeName?: string
    date: string
    isClockedIn: boolean
    checkIn: AttendanceTimeEntry
    status: 'present' | 'absent'
    storeId?: string
    storeCode?: string
  }
  message: string
}

/**
 * Clock-out request
 */
export interface ClockOutRequest {
  latitude: number
  longitude: number
  timestamp?: number
  notes?: string
  employeeId?: string
}

/**
 * Clock-out response with 10-hour rule
 */
export interface ClockOutResponse {
  success: boolean
  data: {
    _id: string
    id?: string
    employee_id?: string
    employeeId?: string
    check_in_time?: string
    check_out_time?: string
    checkIn?: string | AttendanceTimeEntry
    checkOut?: string | AttendanceTimeEntry
    total_hours?: number
    totalHours?: number
    status: 'present' | 'absent'   // 'absent' if < 10 hours
    notes?: string                 // May contain 10-hour rule message
    is_geofence_violation?: boolean
    isGeofenceViolation?: boolean
  }
  message: string
}

/**
 * Geofence state for tracking
 */
export interface GeofenceState {
  isWithinGeofence: boolean
  gracePeriodRemaining: number | null  // minutes
  lastChecked: Date | null
  error: string | null
  isTracking: boolean
}

/**
 * Dashboard widget data for attendance
 */
export interface AttendanceDashboardWidget {
  totalLoginTimeToday: {
    hours: number
    minutes: number
    formatted: string              // "4h 30m"
    formattedDetailed: string      // "4 hours 30 minutes"
    sessionsCount: number
    sessions: AttendanceSession[]
  }
  today: {
    status: 'present' | 'absent' | null
    checkIn: string | null
    checkOut: string | null
  }
  weekly: {
    present: number
    total: number
  }
}

/**
 * Attendance settings
 */
export interface AttendanceSettings {
  workingHours: {
    start: string
    end: string
    breakStart: string
    breakEnd: string
    overtimeThreshold: number
  }
  locationSettings: {
    gpsTracking: boolean
    locationAccuracy: number
    geofencing: boolean
  }
  systemSettings: {
    autoApproval: boolean
    maxOvertimeHours: number
    minWorkingHours: number
    gracePeriod: number          // minutes (should be 10 for geofence)
    lateThreshold: number        // minutes
    minimumRequiredHours: number // 10 hours for present status
  }
}

/**
 * Helper type for extracting time from check-in/check-out
 */
export type TimeValue = string | AttendanceTimeEntry | null | undefined

/**
 * Extract time string from various formats
 */
export function extractTimeString(value: TimeValue): string | null {
  if (!value) return null
  if (typeof value === 'string') return value
  if (typeof value === 'object' && value.time) return value.time
  return null
}

/**
 * Calculate total hours from sessions
 */
export function calculateTotalHours(sessions: AttendanceSession[]): number {
  return sessions.reduce((total, session) => {
    return total + (session.duration / 60) // Convert minutes to hours
  }, 0)
}

/**
 * Format duration from minutes
 */
export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60)
  const m = Math.round(minutes % 60)
  if (h > 0 && m > 0) return `${h}h ${m}m`
  if (h > 0) return `${h}h`
  return `${m}m`
}

/**
 * Check if employee meets 10-hour rule
 */
export function meetsMinimumHours(totalHours: number, minimumRequired: number = 10): boolean {
  return totalHours >= minimumRequired
}

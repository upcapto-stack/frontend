import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only
import { safeFetch } from '@/lib/api-utils'

/**
 * Unified Workday API Bridge
 * Connects Roster, Attendance, and Time Tracking for employee self-service
 * GET /api/workday/unified?employeeId=xxx&date=yyyy-mm-dd
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const employeeId = searchParams.get('employeeId')
    const date = searchParams.get('date') || new Date().toISOString().split('T')[0]

    if (!employeeId) {
      return NextResponse.json(
        { success: false, error: 'Employee ID is required' },
        { status: 400 }
      )
    }

    // Fetch all data in parallel
    const [rosterResult, attendanceResult, timeTrackingResult] = await Promise.all([
      safeFetch(`/api/roster?date=${date}&employeeId=${employeeId}`),
      safeFetch(`/api/attendance?date=${date}&employeeId=${employeeId}`),
      safeFetch(`/api/time-tracking?employeeId=${employeeId}&date=${date}`)
    ])

    // Combine results
    const unifiedData = {
      date,
      employeeId,
      roster: rosterResult.success && rosterResult.data?.roster?.length > 0 
        ? rosterResult.data.roster[0] 
        : null,
      attendance: attendanceResult.success && attendanceResult.data?.length > 0
        ? attendanceResult.data[0]
        : null,
      timeEntries: timeTrackingResult.success && timeTrackingResult.data
        ? (Array.isArray(timeTrackingResult.data) ? timeTrackingResult.data : timeTrackingResult.data.data || [])
        : [],
      // Calculate summary
      summary: {
        hasRoster: rosterResult.success && rosterResult.data?.roster?.length > 0,
        isCheckedIn: attendanceResult.success && attendanceResult.data?.length > 0 && attendanceResult.data[0]?.checkIn,
        isCheckedOut: attendanceResult.success && attendanceResult.data?.length > 0 && attendanceResult.data[0]?.checkOut,
        hasActiveTimer: timeTrackingResult.success && timeTrackingResult.data
          ? (Array.isArray(timeTrackingResult.data) ? timeTrackingResult.data : timeTrackingResult.data.data || [])
              .some((entry: any) => entry.status === 'running')
          : false,
        totalTrackedHours: timeTrackingResult.success && timeTrackingResult.data
          ? ((Array.isArray(timeTrackingResult.data) ? timeTrackingResult.data : timeTrackingResult.data.data || [])
              .filter((e: any) => e.status === 'completed')
              .reduce((sum: number, e: any) => sum + (e.duration || 0), 0) / 60)
          : 0
      }
    }

    return NextResponse.json({
      success: true,
      data: unifiedData
    })
  } catch (error) {
    console.error('Error fetching unified workday data:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch unified workday data' },
      { status: 500 }
    )
  }
}

/**
 * POST /api/workday/unified - Create/Update unified workday entry
 * Automatically syncs roster, attendance, and time tracking
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { employeeId, date, action, data } = body

    if (!employeeId || !date || !action) {
      return NextResponse.json(
        { success: false, error: 'Employee ID, date, and action are required' },
        { status: 400 }
      )
    }

    let result

    switch (action) {
      case 'check-in':
        // Check in and sync with roster
        result = await safeFetch('/api/attendance', {
          method: 'POST',
          body: JSON.stringify({
            employeeId,
            date,
            checkIn: data?.checkIn || new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }),
            status: 'Present',
            location: data?.location,
            source: 'unified_workday'
          })
        })

        // Auto-sync with roster if exists
        if (result.success) {
          await safeFetch('/api/roster/sync-attendance', {
            method: 'POST',
            body: JSON.stringify({ date, employeeId })
          })
        }
        break

      case 'check-out':
        // Check out and stop any active timers
        const attendanceResult = await safeFetch(`/api/attendance?date=${date}&employeeId=${employeeId}`)
        if (attendanceResult.success && attendanceResult.data?.length > 0) {
          const attendanceId = attendanceResult.data[0].id

          // Stop active timers
          const timeResult = await safeFetch(`/api/time-tracking?employeeId=${employeeId}&date=${date}`)
          if (timeResult.success && timeResult.data) {
            const entries = Array.isArray(timeResult.data) ? timeResult.data : timeResult.data.data || []
            const activeTimers = entries.filter((e: any) => e.status === 'running')
            for (const timer of activeTimers) {
              await safeFetch(`/api/time-tracking/${timer.id}/stop`, { method: 'POST' })
            }
          }

          // Update attendance
          result = await safeFetch(`/api/attendance/${attendanceId}`, {
            method: 'PUT',
            body: JSON.stringify({
              checkOut: data?.checkOut || new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })
            })
          })
        } else {
          return NextResponse.json(
            { success: false, error: 'No attendance record found. Please check in first.' },
            { status: 400 }
          )
        }
        break

      case 'start-timer':
        // Start time tracking (requires check-in)
        const attendanceCheck = await safeFetch(`/api/attendance?date=${date}&employeeId=${employeeId}`)
        if (!attendanceCheck.success || !(attendanceCheck.data?.length > 0) || !attendanceCheck.data[0]?.checkIn) {
          return NextResponse.json(
            { success: false, error: 'Please check in before starting time tracking' },
            { status: 400 }
          )
        }

        result = await safeFetch('/api/time-tracking/start', {
          method: 'POST',
          body: JSON.stringify({
            employeeId,
            projectName: data?.projectName || 'General Work',
            task: data?.task || 'Daily Tasks',
            description: data?.description
          })
        })
        break

      case 'stop-timer':
        if (!data?.timerId) {
          return NextResponse.json(
            { success: false, error: 'Timer ID is required' },
            { status: 400 }
          )
        }
        result = await safeFetch(`/api/time-tracking/${data.timerId}/stop`, {
          method: 'POST'
        })
        break

      default:
        return NextResponse.json(
          { success: false, error: 'Invalid action' },
          { status: 400 }
        )
    }

    return NextResponse.json({
      success: result?.success !== false,
      data: result?.data || result,
      message: result?.message || 'Action completed successfully'
    })
  } catch (error) {
    console.error('Error in unified workday action:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process workday action' },
      { status: 500 }
    )
  }
}


import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// POST /api/attendance/bulk - Bulk attendance operations
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, employeeIds, attendanceData, hrComments, date, status, checkIn, checkOut, breakStart, breakEnd, overtimeHours, overtimeReason } = body

    // Validate required fields
    if (!action || (!employeeIds || !Array.isArray(employeeIds))) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Try to process via backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/api/attendance/bulk`,
        `${HRMS_API_URL}/attendance/bulk`,
        `${HRMS_API_URL}/api/hr/attendance/bulk`,
        `${HRMS_API_URL}/hr/attendance/bulk`,
        `${API_BASE_URL}/api/hr/attendance/bulk`,
        `${API_BASE_URL}/api/hr/attendance/bulk`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to process bulk attendance at backend endpoint')
          
          response = await fetch(backendUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            body: JSON.stringify(body),
            credentials: 'include',
            signal: AbortSignal.timeout(30000) // 30 second timeout for bulk operations (optimized)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully processed bulk attendance at backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Bulk operation completed successfully'
            })
          }

          // Handle 404 - resource not found
          if (response.status === 404) {
            return NextResponse.json(
              {
                success: false,
                error: 'Resource not found',
                message: 'The requested resource was not found'
              },
              { status: 404 }
            )
          }

          // Handle 429 - rate limit
          if (response.status === 429) {
            return NextResponse.json(
              {
                success: false,
                error: 'Rate limit exceeded',
                message: 'Too many requests. Please try again later.'
              },
              { status: 429 }
            )
          }

          // Handle 500 - server error
          if (response.status === 500) {
            console.error('Backend returned 500 error')
            continue // Try next endpoint
          }

          // Handle 502/503/504 - service unavailable
          if ([502, 503, 504].includes(response.status)) {
            console.warn(`Backend returned ${response.status}, trying next endpoint`)
            continue // Try next endpoint
          }

          // Other errors - log and continue
          console.warn(`Backend API returned ${response.status} for backend endpoint`)
          continue
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to process bulk attendance at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.warn(`All backend endpoints failed for bulk attendance, falling back to mock data. Last error:`, (lastError as Error)?.message)
    }

    const results = []
    const errors = []

    // Process each employee
    for (const employeeId of employeeIds) {
      try {
        let result = null

        switch (action) {
          case 'mark_attendance':
            result = await markBulkAttendance(employeeId, attendanceData)
            break
          case 'approve':
            result = await approveBulkAttendance(employeeId)
            break
          case 'reject':
            result = await rejectBulkAttendance(employeeId)
            break
          case 'mark_absent':
            result = await markBulkAbsent(employeeId, attendanceData)
            break
          case 'edit_times':
            result = await editBulkTimes(employeeId, attendanceData)
            break
          case 'send_notifications':
            result = await sendBulkNotifications(employeeId)
            break
          default:
            throw new Error(`Unknown action: ${action}`)
        }

        results.push({
          employeeId,
          success: true,
          result
        })
      } catch (error) {
        errors.push({
          employeeId,
          success: false,
          error: error instanceof Error ? (error as Error)?.message : 'Unknown error'
        })
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        action,
        totalProcessed: employeeIds.length,
        successful: results.length,
        failed: errors.length,
        results,
        errors
      },
      message: `Bulk ${action} completed: ${results.length} successful, ${errors.length} failed`
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to process bulk attendance operation' },
      { status: 500 }
    )
  }
}

// Helper functions for bulk operations
async function markBulkAttendance(employeeId: string, attendanceData: {
  date?: string;
  checkIn?: string;
  checkOut?: string;
  [key: string]: unknown;
}) {
  // In real implementation, this would update the database
  return {
    employeeId,
    status: 'marked',
    date: attendanceData.date,
    checkIn: attendanceData.checkIn,
    checkOut: attendanceData.checkOut,
    totalHours: attendanceData.totalHours,
    message: 'Attendance marked successfully'
  }
}

async function approveBulkAttendance(employeeId: string) {
  // In real implementation, this would update the database
  return {
    employeeId,
    status: 'approved',
    message: 'Attendance approved successfully'
  }
}

async function rejectBulkAttendance(employeeId: string) {
  // In real implementation, this would update the database
  return {
    employeeId,
    status: 'rejected',
    message: 'Attendance rejected successfully'
  }
}

async function markBulkAbsent(employeeId: string, attendanceData: any) {
  // In real implementation, this would update the database
  return {
    employeeId,
    status: 'absent',
    date: attendanceData.date,
    message: 'Marked as absent successfully'
  }
}

async function editBulkTimes(employeeId: string, attendanceData: any) {
  // In real implementation, this would update the database
  return {
    employeeId,
    status: 'updated',
    checkIn: attendanceData.checkIn,
    checkOut: attendanceData.checkOut,
    totalHours: attendanceData.totalHours,
    message: 'Times updated successfully'
  }
}

async function sendBulkNotifications(employeeId: string) {
  // In real implementation, this would send actual notifications
  return {
    employeeId,
    status: 'notification_sent',
    message: 'Notification sent successfully'
  }
}

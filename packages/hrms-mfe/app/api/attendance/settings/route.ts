import { NextRequest, NextResponse } from 'next/server'

// Force dynamic rendering (uses request.headers)
export const dynamic = 'force-dynamic'

// Mock database - In real implementation, this would be connected to actual database
let attendanceSettings = {
  workingHours: {
    start: '09:00',
    end: '18:00',
    breakStart: '13:00',
    breakEnd: '14:00',
    overtimeThreshold: 8.5
  },
  locationSettings: {
    gpsTracking: false,
    locationAccuracy: 10,
    geofencing: false
  },
  hrPermissions: {
    editAnyAttendance: true,
    markAttendance: true,
    approveRejectRequests: true,
    overrideLocation: true,
    accessAllReports: true,
    manageSettings: true,
    sendNotifications: true,
    exportData: true
  },
  notifications: {
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    reminderNotifications: true
  },
  systemSettings: {
    autoApproval: false,
    maxOvertimeHours: 12,
    minWorkingHours: 4,
    gracePeriod: 10, // minutes - geofence grace period before auto clock-out
    lateThreshold: 30, // minutes
    minimumRequiredHours: 10 // hours - for "present" status (10-hour rule)
  }
}

// GET /api/attendance/settings - Get attendance settings
export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({
      success: true,
      data: attendanceSettings
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch attendance settings' },
      { status: 500 }
    )
  }
}

// POST /api/attendance/settings - Update attendance settings
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { workingHours, locationSettings, hrPermissions, notifications, systemSettings } = body

    // Update settings
    if (workingHours) {
      attendanceSettings.workingHours = { ...attendanceSettings.workingHours, ...workingHours }
    }
    if (locationSettings) {
      attendanceSettings.locationSettings = { ...attendanceSettings.locationSettings, ...locationSettings }
    }
    if (hrPermissions) {
      attendanceSettings.hrPermissions = { ...attendanceSettings.hrPermissions, ...hrPermissions }
    }
    if (notifications) {
      attendanceSettings.notifications = { ...attendanceSettings.notifications, ...notifications }
    }
    if (systemSettings) {
      attendanceSettings.systemSettings = { ...attendanceSettings.systemSettings, ...systemSettings }
    }

    // In real implementation, save to database
    // await saveSettings(attendanceSettings)

    return NextResponse.json({
      success: true,
      data: attendanceSettings,
      message: 'Settings updated successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update attendance settings' },
      { status: 500 }
    )
  }
}

// PUT /api/attendance/settings - Reset to defaults
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { resetType } = body

    if (resetType === 'all') {
      // Reset all settings to defaults
      attendanceSettings = {
        workingHours: {
          start: '09:00',
          end: '18:00',
          breakStart: '13:00',
          breakEnd: '14:00',
          overtimeThreshold: 8.5
        },
        locationSettings: {
          gpsTracking: false,
          locationAccuracy: 10,
          geofencing: false
        },
        hrPermissions: {
          editAnyAttendance: true,
          markAttendance: true,
          approveRejectRequests: true,
          overrideLocation: true,
          accessAllReports: true,
          manageSettings: true,
          sendNotifications: true,
          exportData: true
        },
        notifications: {
          emailNotifications: true,
          smsNotifications: false,
          pushNotifications: true,
          reminderNotifications: true
        },
        systemSettings: {
          autoApproval: false,
          maxOvertimeHours: 12,
          minWorkingHours: 4,
          gracePeriod: 10,
          lateThreshold: 30,
          minimumRequiredHours: 10
        }
      }
    }

    return NextResponse.json({
      success: true,
      data: attendanceSettings,
      message: 'Settings reset to defaults successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to reset attendance settings' },
      { status: 500 }
    )
  }
}

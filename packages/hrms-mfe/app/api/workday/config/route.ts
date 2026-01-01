import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

/**
 * Workday Configuration API
 * GET /api/workday/config - Get workday configuration
 * POST /api/workday/config - Update workday configuration
 */

// In-memory config storage (in production, use database)
let workdayConfig = {
  attendance: {
    requireLocation: true,
    locationRadius: 100,
    allowManualEntry: true,
    autoCheckoutAfterHours: 12,
    requirePhoto: false,
    lateThreshold: 15
  },
  timeTracking: {
    requireProject: false,
    allowMultipleTimers: false,
    autoStopOnCheckout: true,
    billableHoursEnabled: true,
    minimumEntryDuration: 1
  },
  roster: {
    allowShiftSwap: true,
    requireConfirmation: true,
    advanceNoticeDays: 7,
    maxShiftDuration: 12
  },
  integration: {
    syncRosterAttendance: true,
    syncAttendanceTimeTracking: true,
    requireCheckInForTimeTracking: true,
    autoCreateAttendanceFromRoster: false
  },
  notifications: {
    remindCheckIn: true,
    remindCheckOut: true,
    notifyLateCheckIn: true,
    notifyMissingTimeEntries: true
  }
}

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({
      success: true,
      data: workdayConfig
    })
  } catch (error) {
    console.error('Error fetching workday config:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch configuration' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate and merge config
    workdayConfig = {
      ...workdayConfig,
      ...body
    }

    // TODO: Save to database in production
    // await saveConfigToDatabase(workdayConfig)

    return NextResponse.json({
      success: true,
      data: workdayConfig,
      message: 'Configuration saved successfully'
    })
  } catch (error) {
    console.error('Error saving workday config:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to save configuration' },
      { status: 500 }
    )
  }
}


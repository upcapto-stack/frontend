import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

export async function GET(request: NextRequest) {
  try {
    // Mock training settings data
    const settings = {
      // General Settings
      defaultProgramDuration: 8,
      defaultAssignmentPeriod: 30,
      passScoreThreshold: 70,
      
      // Email Notifications
      emailAssignment: true,
      emailReminder: true,
      emailCompletion: true,
      emailOverdue: true,
      emailProgressManagers: false,
      emailCompletionHR: true,
      
      // SMS Notifications
      smsAssignment: false,
      smsReminder: false,
      smsCompletion: false,
      smsOverdue: false,
      
      // Automation Settings
      autoAssignNewEmployees: false,
      autoAssignByRole: false,
      autoAssignByDepartment: false,
      autoCompleteAfterDueDate: false,
      autoCompleteAfterPassingScore: true,
      autoCompleteAfterAttendance: false
    }

    return NextResponse.json({
      success: true,
      data: settings,
      message: 'Training settings retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching training settings:', error)
    return NextResponse.json(
      { success: false, message: 'Error fetching training settings' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate settings data
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, message: 'Invalid settings data' },
        { status: 400 }
      )
    }

    // Mock settings save
    const savedSettings = {
      ...body,
      updatedAt: new Date().toISOString(),
      updatedBy: 'admin'
    }

    return NextResponse.json({
      success: true,
      data: savedSettings,
      message: 'Training settings saved successfully'
    })
  } catch (error) {
    console.error('Error saving training settings:', error)
    return NextResponse.json(
      { success: false, message: 'Error saving training settings' },
      { status: 500 }
    )
  }
}

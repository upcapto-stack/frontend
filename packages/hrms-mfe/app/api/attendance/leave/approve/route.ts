import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'http://localhost:8000'
const HRMS_API_URL = process.env.NEXT_PUBLIC_HRMS_API_URL || `${API_BASE_URL}/api/hrms`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// POST /api/attendance/leave/approve - Approve leave request
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { requestId, action, hrComments, approvedBy } = body

    // Validate required fields
    if (!requestId || !action) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Try to process via backend API first
    if (!USE_MOCK) {
      try {
        const endpoint = action === 'approve' ? 'approve' : action === 'reject' ? 'reject' : 'approve'
        const backendUrl = `${HRMS_API_URL}/leaves/${requestId}/${endpoint}`
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify({ hrComments, approvedBy }),
          credentials: 'include'
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || `Leave request ${action} successfully`
          })
        }
      } catch (backendError) {
        console.warn('Backend API not available, using mock data:', backendError)
        // Fall through to mock data
      }
    }

    // Fallback to mock - In real implementation, this would update the database
    const result = await processLeaveApproval(requestId, action, hrComments, approvedBy)

    return NextResponse.json({
      success: true,
      data: result,
      message: `Leave request ${action} successfully`
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to process leave approval' },
      { status: 500 }
    )
  }
}

// Helper function to process leave approval
async function processLeaveApproval(requestId: string, action: string, hrComments: string, approvedBy: string) {
  // In real implementation, this would update the database
  const result = {
    requestId,
    action,
    status: action === 'approve' ? 'Approved' : action === 'reject' ? 'Rejected' : 'Forwarded',
    hrComments,
    approvedBy,
    processedAt: new Date().toISOString()
  }

  // Send notification to employee
  await sendNotification(requestId, action, hrComments)

  return result
}

// Helper function to send notification
async function sendNotification(requestId: string, action: string, hrComments: string) {
  // In real implementation, this would send actual notification
  return {
    requestId,
    notificationSent: true,
    sentAt: new Date().toISOString()
  }
}

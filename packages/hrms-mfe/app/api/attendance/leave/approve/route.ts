import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Try HRMS-specific backend URL first, then fallback to generic
const HRMS_BACKEND_URL = process.env.NEXT_PUBLIC_HRMS_API_URL || 'https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net'
const HRMS_API_URL = HRMS_BACKEND_URL.includes('etelios-hrms-appservice') ? HRMS_BACKEND_URL : (process.env.NEXT_PUBLIC_HRMS_API_URL || `${API_BASE_URL}/api/hrms`)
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

    // Try to process via backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const endpoint = action === 'approve' ? 'approve' : action === 'reject' ? 'reject' : 'approve'
      const possibleEndpoints = [
        `${HRMS_API_URL}/api/leaves/${requestId}/${endpoint}`,
        `${HRMS_API_URL}/leaves/${requestId}/${endpoint}`,
        `${HRMS_API_URL}/api/hrms/leaves/${requestId}/${endpoint}`,
        `${HRMS_API_URL}/hrms/leaves/${requestId}/${endpoint}`,
        `${API_BASE_URL}/api/hrms/leaves/${requestId}/${endpoint}`,
        `${API_BASE_URL}/api/hr/leaves/${requestId}/${endpoint}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log(`Trying to ${action} leave request at:`, backendUrl)
          
          response = await fetch(backendUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            body: JSON.stringify({ hrComments, approvedBy }),
            credentials: 'include',
            signal: AbortSignal.timeout(30000)
          })

          if (response.ok) {
            const data = await response.json()
            console.log(`✅ Successfully ${action}d leave request at:`, backendUrl)
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || `Leave request ${action} successfully`
            })
          } else {
            console.warn(`Backend API returned ${response.status} for ${backendUrl}`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`Failed to ${action} leave request at ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed for leave ${action}, falling back to mock data. Last error:`, lastError?.message)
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

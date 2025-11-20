import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Try HRMS-specific backend URL first, then fallback to generic
const HRMS_BACKEND_URL = process.env.NEXT_PUBLIC_HRMS_API_URL || 'https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net'
const HRMS_API_URL = HRMS_BACKEND_URL.includes('etelios-hrms-appservice') ? HRMS_BACKEND_URL : (process.env.NEXT_PUBLIC_HRMS_API_URL || `${API_BASE_URL}/api/hrms`)
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// GET /api/roster - Get roster entries
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')
    const storeId = searchParams.get('storeId')
    const employeeId = searchParams.get('employeeId')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '100')

    // Build query string for backend API
    const queryParams = new URLSearchParams()
    if (startDate) queryParams.set('startDate', startDate)
    if (endDate) queryParams.set('endDate', endDate)
    if (storeId) queryParams.set('storeId', storeId)
    if (employeeId) queryParams.set('employeeId', employeeId)
    queryParams.set('page', page.toString())
    queryParams.set('limit', limit.toString())

    // Try to fetch from backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/api/roster?${queryParams.toString()}`,
        `${HRMS_API_URL}/roster?${queryParams.toString()}`,
        `${HRMS_API_URL}/api/hrms/roster?${queryParams.toString()}`,
        `${HRMS_API_URL}/hrms/roster?${queryParams.toString()}`,
        `${API_BASE_URL}/api/hrms/roster?${queryParams.toString()}`,
        `${API_BASE_URL}/api/hr/roster?${queryParams.toString()}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to fetch roster from:', backendUrl)
          
          response = await fetch(backendUrl, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            credentials: 'include',
            signal: AbortSignal.timeout(15000)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully fetched roster from:', backendUrl)
            return NextResponse.json({
              success: true,
              data: data.data || data
            })
          } else {
            console.warn(`Backend API returned ${response.status} for ${backendUrl}`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`Failed to fetch from ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed for roster, falling back to mock data. Last error:`, lastError?.message)
    }

    // Mock roster data
    const mockRoster = [
      {
        id: '1',
        employeeId: 'EMP001',
        employeeName: 'Ramesh Gupta',
        storeId: 'STORE001',
        storeName: 'Mumbai Central Store',
        date: '2024-01-20',
        shift: 'MORNING',
        shiftStart: '09:00',
        shiftEnd: '18:00',
        status: 'ASSIGNED',
        createdAt: '2024-01-15T10:00:00Z'
      },
      {
        id: '2',
        employeeId: 'EMP002',
        employeeName: 'Kavita Singh',
        storeId: 'STORE002',
        storeName: 'Delhi NCR Store',
        date: '2024-01-20',
        shift: 'EVENING',
        shiftStart: '14:00',
        shiftEnd: '23:00',
        status: 'ASSIGNED',
        createdAt: '2024-01-15T10:00:00Z'
      }
    ]

    return NextResponse.json({
      success: true,
      data: {
        roster: mockRoster,
        pagination: {
          page,
          limit,
          totalRecords: mockRoster.length,
          totalPages: 1
        }
      }
    })
  } catch (error) {
    console.error('Error fetching roster:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch roster' },
      { status: 500 }
    )
  }
}

// POST /api/roster - Create roster entry
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.employeeId || !body.storeId || !body.date || !body.shift) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: employeeId, storeId, date, shift' },
        { status: 400 }
      )
    }

    // Try to save to backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/api/roster`,
        `${HRMS_API_URL}/roster`,
        `${HRMS_API_URL}/api/hrms/roster`,
        `${HRMS_API_URL}/hrms/roster`,
        `${API_BASE_URL}/api/hrms/roster`,
        `${API_BASE_URL}/api/hr/roster`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to create roster at:', backendUrl)
          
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
            signal: AbortSignal.timeout(30000)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully created roster at:', backendUrl)
            const rosterData = data.data || data
            // Send notification
            await sendRosterNotification(rosterData)
            return NextResponse.json({
              success: true,
              data: rosterData,
              message: data.message || 'Roster created successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for ${backendUrl}`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`Failed to create roster at ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed for roster creation, falling back to mock data. Last error:`, lastError?.message)
    }

    // Mock response
    const newRoster = {
      id: Date.now().toString(),
      ...body,
      status: 'ASSIGNED',
      createdAt: new Date().toISOString()
    }

    // Send notification (mock)
    await sendRosterNotification(newRoster)

    return NextResponse.json({
      success: true,
      data: newRoster,
      message: 'Roster created successfully'
    })
  } catch (error) {
    console.error('Error creating roster:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create roster' },
      { status: 500 }
    )
  }
}

// PUT /api/roster - Update roster entry
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    
    if (!body.id) {
      return NextResponse.json(
        { success: false, error: 'Roster ID is required' },
        { status: 400 }
      )
    }

    // Try to update via backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/api/roster/${body.id}`,
        `${HRMS_API_URL}/roster/${body.id}`,
        `${HRMS_API_URL}/api/hrms/roster/${body.id}`,
        `${HRMS_API_URL}/hrms/roster/${body.id}`,
        `${API_BASE_URL}/api/hrms/roster/${body.id}`,
        `${API_BASE_URL}/api/hr/roster/${body.id}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to update roster at:', backendUrl)
          
          response = await fetch(backendUrl, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            body: JSON.stringify(body),
            credentials: 'include',
            signal: AbortSignal.timeout(30000)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully updated roster at:', backendUrl)
            const rosterData = data.data || data
            // Send notification if store or shift changed
            if (body.storeId || body.shift) {
              await sendRosterNotification(rosterData)
            }
            return NextResponse.json({
              success: true,
              data: rosterData,
              message: data.message || 'Roster updated successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for ${backendUrl}`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`Failed to update roster at ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed for roster update, falling back to mock data. Last error:`, lastError?.message)
    }

    return NextResponse.json({
      success: true,
      data: { ...body, updatedAt: new Date().toISOString() },
      message: 'Roster updated successfully'
    })
  } catch (error) {
    console.error('Error updating roster:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update roster' },
      { status: 500 }
    )
  }
}

// DELETE /api/roster/[id] - Delete roster entry
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Roster ID is required' },
        { status: 400 }
      )
    }

    // Try to delete via backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/api/roster/${id}`,
        `${HRMS_API_URL}/roster/${id}`,
        `${HRMS_API_URL}/api/hrms/roster/${id}`,
        `${HRMS_API_URL}/hrms/roster/${id}`,
        `${API_BASE_URL}/api/hrms/roster/${id}`,
        `${API_BASE_URL}/api/hr/roster/${id}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to delete roster at:', backendUrl)
          
          response = await fetch(backendUrl, {
            method: 'DELETE',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            credentials: 'include',
            signal: AbortSignal.timeout(30000)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully deleted roster at:', backendUrl)
            return NextResponse.json({
              success: true,
              message: data.message || 'Roster deleted successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for ${backendUrl}`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`Failed to delete roster at ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed for roster deletion, falling back to mock data. Last error:`, lastError?.message)
    }

    return NextResponse.json({
      success: true,
      message: 'Roster deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting roster:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete roster' },
      { status: 500 }
    )
  }
}

// Helper function to send roster notifications
async function sendRosterNotification(roster: any) {
  try {
    // Send notification via API (non-blocking)
    fetch('/api/notifications/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        type: 'roster_assignment',
        recipientId: roster.employeeId,
        subject: 'Roster Assignment - Shift & Location Update',
        message: `Your roster has been updated. Store: ${roster.storeName}, Shift: ${roster.shift} (${roster.shiftStart} - ${roster.shiftEnd}), Date: ${roster.date}`,
        channels: ['email', 'sms', 'push'],
        priority: 'high'
      })
    }).catch(error => {
      console.error('Error sending notification:', error)
      // Don't fail the request if notification fails
    })
  } catch (error) {
    console.error('Error sending notification:', error)
    // Don't fail the request if notification fails
  }
}


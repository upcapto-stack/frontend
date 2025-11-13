import { NextRequest, NextResponse } from 'next/server'
import { safeFetch } from '@/lib/api-utils'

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

    // Try to fetch from backend API
    try {
      const queryParams = new URLSearchParams()
      if (startDate) queryParams.set('startDate', startDate)
      if (endDate) queryParams.set('endDate', endDate)
      if (storeId) queryParams.set('storeId', storeId)
      if (employeeId) queryParams.set('employeeId', employeeId)
      queryParams.set('page', page.toString())
      queryParams.set('limit', limit.toString())

      const result = await safeFetch(`/api/hr/roster?${queryParams.toString()}`)
      
      if (result.success && result.data) {
        return NextResponse.json({
          success: true,
          data: result.data
        })
      }
    } catch (error) {
      console.log('Backend API not available, using mock data')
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

    // Try to save to backend API
    try {
      const result = await safeFetch('/api/hr/roster', {
        method: 'POST',
        body: JSON.stringify(body)
      })

      if (result.success) {
        // Send notification
        await sendRosterNotification(result.data)
        return NextResponse.json({
          success: true,
          data: result.data,
          message: 'Roster created successfully'
        })
      }
    } catch (error) {
      console.log('Backend API not available, using mock response')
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

    // Try to update via backend API
    try {
      const result = await safeFetch(`/api/hr/roster/${body.id}`, {
        method: 'PUT',
        body: JSON.stringify(body)
      })

      if (result.success) {
        // Send notification if store or shift changed
        if (body.storeId || body.shift) {
          await sendRosterNotification(result.data)
        }
        return NextResponse.json({
          success: true,
          data: result.data,
          message: 'Roster updated successfully'
        })
      }
    } catch (error) {
      console.log('Backend API not available, using mock response')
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

    // Try to delete via backend API
    try {
      const result = await safeFetch(`/api/hr/roster/${id}`, {
        method: 'DELETE'
      })

      if (result.success) {
        return NextResponse.json({
          success: true,
          message: 'Roster deleted successfully'
        })
      }
    } catch (error) {
      console.log('Backend API not available, using mock response')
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
    // Send notification via API
    await safeFetch('/api/notifications/send', {
      method: 'POST',
      body: JSON.stringify({
        type: 'roster_assignment',
        recipientId: roster.employeeId,
        subject: 'Roster Assignment - Shift & Location Update',
        message: `Your roster has been updated. Store: ${roster.storeName}, Shift: ${roster.shift} (${roster.shiftStart} - ${roster.shiftEnd}), Date: ${roster.date}`,
        channels: ['email', 'sms', 'push'],
        priority: 'high'
      })
    })
  } catch (error) {
    console.error('Error sending notification:', error)
    // Don't fail the request if notification fails
  }
}


import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Entry ID is required' },
        { status: 400 }
      )
    }

    // Try to fetch from real backend API first
    if (!USE_MOCK) {
      try {
        const backendUrl = `${HRMS_API_URL}/time-tracking/${id}`
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          credentials: 'include'
        })

        if (response.ok) {
          const result = await response.json()
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Time tracking entry retrieved successfully'
          })
        }
      } catch (backendError) {
        console.warn('Backend API call failed, using mock response:', backendError)
        // Fall through to mock response
      }
    }

    // Fallback to mock response
    const mockEntry = {
      id,
      employee_id: 'EMP001',
      employee_name: 'John Doe',
      project: 'Project Alpha',
      task: 'Development',
      start_time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      end_time: null,
      duration: 7200,
      status: 'active',
      description: 'Working on feature implementation'
    }

    return NextResponse.json({
      success: true,
      data: mockEntry,
      message: 'Time tracking entry retrieved successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching time tracking entry:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch time tracking entry' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Entry ID is required' },
        { status: 400 }
      )
    }

    // Try to delete from real backend API first
    if (!USE_MOCK) {
      try {
        const backendUrl = `${HRMS_API_URL}/time-tracking/${id}`
        const response = await fetch(backendUrl, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          credentials: 'include'
        })

        if (response.ok) {
          const result = await response.json()
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Time tracking entry deleted successfully'
          })
        }
      } catch (backendError) {
        console.warn('Backend API call failed, using mock response:', backendError)
        // Fall through to mock response
      }
    }

    // Fallback to mock response
    return NextResponse.json({
      success: true,
      data: { id },
      message: 'Time tracking entry deleted successfully (mock)'
    })
  } catch (error) {
    console.error('Error deleting time tracking entry:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete time tracking entry' },
      { status: 500 }
    )
  }
}


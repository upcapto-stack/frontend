import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'
import { mockEmployees } from '@/lib/mock-employees'

// PATCH /api/employees/[id]/status - Update employee status
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { status } = body

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Employee ID is required' },
        { status: 400 }
      )
    }

    if (!status) {
      return NextResponse.json(
        { success: false, error: 'Status is required' },
        { status: 400 }
      )
    }

    // Try to update status via backend API
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/employees/${id}/status`, // Primary: Backend actual endpoint
        `${HRMS_API_URL}/employees/${id}/status`, // Fallback
        `${API_BASE_URL}/api/hr/employees/${id}/status`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('🔍 Trying to update employee status at:', backendUrl)
          
          response = await fetch(backendUrl, {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            body: JSON.stringify({ status }),
            credentials: 'include',
            signal: AbortSignal.timeout(15000) // 15 second timeout
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully updated employee status at:', backendUrl)
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Employee status updated successfully'
            })
          } else {
            const errorData = await response.json().catch(() => ({}))
            console.warn(`❌ Backend API returned ${response.status} for ${backendUrl}:`, errorData)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`❌ Failed to update employee status at ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed for status update, falling back to mock data. Last error:`, lastError?.message)
    }

    // Fallback to mock data
    const employeeIndex = mockEmployees.findIndex(emp => emp.id === id || emp.employeeId === id)

    if (employeeIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Employee not found' },
        { status: 404 }
      )
    }

    // Update mock employee status
    mockEmployees[employeeIndex] = {
      ...mockEmployees[employeeIndex],
      status: status,
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: mockEmployees[employeeIndex],
      message: 'Employee status updated successfully (mock data)'
    })
  } catch (error) {
    console.error('Error updating employee status:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update employee status', message: 'Internal server error' },
      { status: 500 }
    )
  }
}


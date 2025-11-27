import { NextRequest, NextResponse } from 'next/server'
import { mockPolicies } from '@/lib/mock-compliance-policies'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// GET /api/compliance/policies/[id] - Get policy by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_API_URL}/compliance/policies/${id}`,
        `${BACKEND_API_URL}/hr/compliance/policies/${id}`
      ]

      let response: Response | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          response = await fetch(backendUrl, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            credentials: 'include',
            signal: AbortSignal.timeout(8000)
          })

          if (response.ok) {
            const data = await response.json()
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: 'Policy fetched successfully'
            })
          }
        } catch (error) {
          console.warn('Failed to fetch policy from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }
    }

    // Fallback to mock data
    const policy = (mockPolicies as any[]).find(p => p.id === id)
    if (!policy) {
      return NextResponse.json(
        { success: false, error: 'Policy not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: policy,
      message: 'Policy fetched successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching policy:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch policy', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// PUT /api/compliance/policies/[id] - Update policy
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()

    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_API_URL}/compliance/policies/${id}`,
        `${BACKEND_API_URL}/hr/compliance/policies/${id}`
      ]

      let response: Response | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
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
            signal: AbortSignal.timeout(15000)
          })

          if (response.ok) {
            const data = await response.json()
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Policy updated successfully'
            })
          }
        } catch (error) {
          console.warn('Failed to update policy at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }
    }

    // Fallback to mock data
    const policyIndex = (mockPolicies as any[]).findIndex(p => p.id === id)
    if (policyIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Policy not found' },
        { status: 404 }
      )
    }

    ;(mockPolicies as any[])[policyIndex] = {
      ...(mockPolicies as any[])[policyIndex],
      ...body,
      lastUpdated: new Date().toISOString().split('T')[0]
    }

    return NextResponse.json({
      success: true,
      data: (mockPolicies as any[])[policyIndex],
      message: 'Policy updated successfully (mock)'
    })
  } catch (error) {
    console.error('Error updating policy:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update policy', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// DELETE /api/compliance/policies/[id] - Delete policy
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_API_URL}/compliance/policies/${id}`,
        `${BACKEND_API_URL}/hr/compliance/policies/${id}`
      ]

      let response: Response | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          response = await fetch(backendUrl, {
            method: 'DELETE',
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
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Policy deleted successfully'
            })
          }
        } catch (error) {
          console.warn('Failed to delete policy at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }
    }

    // Fallback to mock data
    const policyIndex = (mockPolicies as any[]).findIndex(p => p.id === id)
    if (policyIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Policy not found' },
        { status: 404 }
      )
    }

    ;(mockPolicies as any[]).splice(policyIndex, 1)

    return NextResponse.json({
      success: true,
      message: 'Policy deleted successfully (mock)'
    })
  } catch (error) {
    console.error('Error deleting policy:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete policy', message: 'Internal server error' },
      { status: 500 }
    )
  }
}


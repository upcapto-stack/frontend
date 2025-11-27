import { NextRequest, NextResponse } from 'next/server'
import { mockPolicies } from '@/lib/mock-compliance-policies'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// GET /api/compliance/policies - Get all policies
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const status = searchParams.get('status')
    const type = searchParams.get('type')
    const department = searchParams.get('department')

    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_API_URL}/compliance/policies`,
        `${BACKEND_API_URL}/hr/compliance/policies`
      ]

      let response: Response | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          const url = new URL(backendUrl)
          if (status) url.searchParams.append('status', status)
          if (type) url.searchParams.append('type', type)
          if (department) url.searchParams.append('department', department)

          response = await fetch(url.toString(), {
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
              message: 'Policies fetched successfully'
            })
          }
        } catch (error) {
          console.warn('Failed to fetch policies from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }
    }

    // Fallback to mock data
    let filteredPolicies = [...(mockPolicies as any[])]
    if (status) {
      filteredPolicies = filteredPolicies.filter(p => p.status === status.toUpperCase())
    }
    if (type) {
      filteredPolicies = filteredPolicies.filter(p => p.type === type.toUpperCase())
    }
    if (department && department !== 'all') {
      filteredPolicies = filteredPolicies.filter(p => p.department === department || p.department === 'All')
    }

    return NextResponse.json({
      success: true,
      data: filteredPolicies,
      message: 'Policies fetched successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching policies:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch policies', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/compliance/policies - Create new policy
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_API_URL}/compliance/policies`,
        `${BACKEND_API_URL}/hr/compliance/policies`
      ]

      let response: Response | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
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
            signal: AbortSignal.timeout(15000)
          })

          if (response.ok) {
            const data = await response.json()
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Policy created successfully'
            }, { status: 201 })
          }
        } catch (error) {
          console.warn('Failed to create policy at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }
    }

    // Fallback to mock data
    const newPolicy = {
      id: `CP-${String((mockPolicies as any[]).length + 1).padStart(3, '0')}`,
      name: body.name || '',
      type: body.type || '',
      department: body.department || 'All',
      status: body.status || 'ACTIVE',
      effectiveDate: body.effectiveDate || new Date().toISOString().split('T')[0],
      complianceLevel: body.complianceLevel || 'MEDIUM',
      priority: body.priority || 'MEDIUM',
      description: body.description || '',
      lastUpdated: new Date().toISOString().split('T')[0],
      assignedEmployees: 0,
      compliantEmployees: 0,
      complianceRate: 0,
      ...body
    }
    ;(mockPolicies as any[]).push(newPolicy)

    return NextResponse.json({
      success: true,
      data: newPolicy,
      message: 'Policy created successfully (mock)'
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating policy:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create policy', message: 'Internal server error' },
      { status: 500 }
    )
  }
}


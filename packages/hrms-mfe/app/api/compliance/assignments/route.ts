import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// Mock data
const mockAssignments = [
  {
    id: 'CA-001',
    policyId: 'CP-001',
    policyName: 'POSH Policy',
    employeeId: 'EMP001',
    employeeName: 'John Doe',
    status: 'COMPLIANT',
    assignedDate: '2024-01-01',
    dueDate: '2024-02-15',
    completedDate: '2024-02-10',
    complianceRate: 100
  }
]

// GET /api/compliance/assignments - Get all assignments
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const policyId = searchParams.get('policyId')
    const employeeId = searchParams.get('employeeId')
    const status = searchParams.get('status')

    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_API_URL}/compliance/assignments`,
        `${BACKEND_API_URL}/hr/compliance/assignments`
      ]

      let response: Response | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          const url = new URL(backendUrl)
          if (policyId) url.searchParams.append('policyId', policyId)
          if (employeeId) url.searchParams.append('employeeId', employeeId)
          if (status) url.searchParams.append('status', status)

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
              message: 'Assignments fetched successfully'
            })
          }
        } catch (error) {
          console.warn('Failed to fetch assignments from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }
    }

    // Fallback to mock data
    let filteredAssignments = [...mockAssignments]
    if (policyId) {
      filteredAssignments = filteredAssignments.filter(a => a.policyId === policyId)
    }
    if (employeeId) {
      filteredAssignments = filteredAssignments.filter(a => a.employeeId === employeeId)
    }
    if (status) {
      filteredAssignments = filteredAssignments.filter(a => a.status === status.toUpperCase())
    }

    return NextResponse.json({
      success: true,
      data: filteredAssignments,
      message: 'Assignments fetched successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching assignments:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch assignments', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/compliance/assignments - Create assignment
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_API_URL}/compliance/assignments`,
        `${BACKEND_API_URL}/hr/compliance/assignments`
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
              message: data.message || 'Assignment created successfully'
            }, { status: 201 })
          }
        } catch (error) {
          console.warn('Failed to create assignment at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }
    }

    // Fallback to mock data
    const newAssignment = {
      id: `CA-${String(mockAssignments.length + 1).padStart(3, '0')}`,
      policyId: body.policyId || '',
      policyName: body.policyName || '',
      employeeId: body.employeeId || '',
      employeeName: body.employeeName || '',
      status: 'PENDING',
      assignedDate: body.assignedDate || new Date().toISOString().split('T')[0],
      dueDate: body.dueDate || '',
      complianceRate: 0,
      ...body
    }
    mockAssignments.push(newAssignment)

    return NextResponse.json({
      success: true,
      data: newAssignment,
      message: 'Assignment created successfully (mock)'
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating assignment:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create assignment', message: 'Internal server error' },
      { status: 500 }
    )
  }
}


import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// Mock data fallback
const mockDepartments = [
  {
    id: 'DEPT001',
    name: 'Human Resources',
    code: 'HR',
    manager: 'Priya Sharma',
    employees: 25,
    budget: '₹15,00,000',
    status: 'Active',
    location: 'Floor 2, Building A',
    phone: '+91 98765 43210',
    email: 'hr@company.com',
    established: '2020-01-15',
    description: 'Manages all human resource functions including recruitment, training, and employee relations.'
  },
  {
    id: 'DEPT002',
    name: 'Information Technology',
    code: 'IT',
    manager: 'Amit Kumar',
    employees: 18,
    budget: '₹20,00,000',
    status: 'Active',
    location: 'Floor 3, Building A',
    phone: '+91 98765 43211',
    email: 'it@company.com',
    established: '2020-02-01',
    description: 'Handles all technology infrastructure, software development, and technical support.'
  }
]

export async function GET(request: NextRequest) {
  try {
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_API_URL}/departments`,
        `${BACKEND_API_URL}/hr/departments`
      ]

      for (const backendUrl of possibleEndpoints) {
        try {
          const response = await fetch(backendUrl, {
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
              message: 'Departments fetched successfully'
            })
          }
        } catch (error) {
          // Don't log URLs to prevent exposing sensitive environment variables
          console.warn('Failed to fetch departments from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }
      
      // All endpoints failed - return error instead of mock data
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to fetch departments from backend', 
          message: 'Backend API is unavailable. Please try again later.' 
        },
        { status: 503 }
      )
    }

    // USE_MOCK is true - return mock data (but this should never happen as USE_MOCK is forced to false)
    return NextResponse.json({
      success: true,
      data: mockDepartments,
      message: 'Departments fetched successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching departments:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch departments', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_API_URL}/departments`,
        `${BACKEND_API_URL}/hr/departments`
      ]

      for (const backendUrl of possibleEndpoints) {
        try {
          const response = await fetch(backendUrl, {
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
              message: data.message || 'Department created successfully'
            }, { status: 201 })
          }
        } catch (error) {
          // Don't log URLs to prevent exposing sensitive environment variables
          console.warn('Failed to create department at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }
      
      // All endpoints failed - return error instead of mock data
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to create department in backend', 
          message: 'Backend API is unavailable. Please try again later.' 
        },
        { status: 503 }
      )
    }

    // USE_MOCK is true - return mock data (but this should never happen as USE_MOCK is forced to false)
    return NextResponse.json({
      success: true,
      data: {
        id: `DEPT${Date.now()}`,
        ...body,
        status: 'Active',
        createdAt: new Date().toISOString()
      },
      message: 'Department created successfully (mock)'
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating department:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create department', message: 'Internal server error' },
      { status: 500 }
    )
  }
}


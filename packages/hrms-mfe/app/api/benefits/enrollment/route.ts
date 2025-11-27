import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

export async function GET(request: NextRequest) {
  try {
    // Mock enrollment data
    const enrollmentData = {
      totalEmployees: 150,
      enrolled: 120,
      pending: 25,
      notEligible: 5,
      benefits: [
        {
          id: '1',
          name: 'Health Insurance',
          category: 'Medical',
          cost: 500,
          enrolled: 120,
          available: true,
          type: 'Mandatory'
        },
        {
          id: '2',
          name: 'Life Insurance',
          category: 'Insurance',
          cost: 200,
          enrolled: 115,
          available: true,
          type: 'Mandatory'
        },
        {
          id: '3',
          name: 'Provident Fund',
          category: 'Retirement',
          cost: 1800,
          enrolled: 150,
          available: true,
          type: 'Mandatory'
        },
        {
          id: '4',
          name: 'ESIC',
          category: 'Medical',
          cost: 394,
          enrolled: 120,
          available: true,
          type: 'Mandatory'
        },
        {
          id: '5',
          name: 'Gym Membership',
          category: 'Wellness',
          cost: 1000,
          enrolled: 45,
          available: true,
          type: 'Optional'
        },
        {
          id: '6',
          name: 'Meal Vouchers',
          category: 'Food',
          cost: 800,
          enrolled: 80,
          available: true,
          type: 'Optional'
        },
        {
          id: '7',
          name: 'Transport Allowance',
          category: 'Transport',
          cost: 2000,
          enrolled: 60,
          available: true,
          type: 'Optional'
        },
        {
          id: '8',
          name: 'Mobile Reimbursement',
          category: 'Telecom',
          cost: 500,
          enrolled: 90,
          available: true,
          type: 'Optional'
        }
      ]
    }

    return NextResponse.json({
      success: true,
      data: enrollmentData,
      message: 'Enrollment data retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching enrollment data:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch enrollment data' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Try to enroll via backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/api/benefits/enrollment`,
        `${HRMS_API_URL}/benefits/enrollment`,
        `${HRMS_API_URL}/api/hr/benefits/enrollment`,
        `${HRMS_API_URL}/hr/benefits/enrollment`,
        `${API_BASE_URL}/api/hr/benefits/enrollment`,
        `${API_BASE_URL}/api/hr/benefits/enrollment`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to enroll employee in benefits at backend endpoint')
          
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
            signal: AbortSignal.timeout(15000) // 15 second timeout (optimized)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully enrolled employee at backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Employee enrolled successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for backend endpoint`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to enroll employee at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.warn(`All backend endpoints failed for benefits enrollment, falling back to mock data. Last error:`, (lastError as Error)?.message)
    }
    
    // Mock enroll employee in benefits
    const enrollment = {
      id: Date.now().toString(),
      employeeId: body.employeeId,
      benefits: body.benefits,
      enrollmentDate: new Date().toISOString(),
      status: 'Pending',
      createdAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: enrollment,
      message: 'Employee enrolled successfully (mock)'
    })
  } catch (error) {
    console.error('Error enrolling employee:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to enroll employee' },
      { status: 500 }
    )
  }
}

import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Try HRMS-specific backend URL first, then fallback to generic
const HRMS_BACKEND_URL = process.env.NEXT_PUBLIC_HRMS_API_URL || 'https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net'
const HRMS_API_URL = HRMS_BACKEND_URL.includes('etelios-hrms-appservice') ? HRMS_BACKEND_URL : (process.env.NEXT_PUBLIC_HRMS_API_URL || `${API_BASE_URL}/hrms`)
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// Mock data for departments
const mockDepartments = [
  { name: 'Optometry', employees: 156, growth: 12.5, color: 'bg-blue-500' },
  { name: 'Sales', employees: 234, growth: 8.2, color: 'bg-green-500' },
  { name: 'HR', employees: 45, growth: 15.3, color: 'bg-purple-500' },
  { name: 'Technology', employees: 189, growth: 22.1, color: 'bg-orange-500' },
  { name: 'Finance', employees: 78, growth: 5.7, color: 'bg-pink-500' },
  { name: 'Marketing', employees: 67, growth: 18.9, color: 'bg-indigo-500' },
  { name: 'Operations', employees: 113, growth: 9.8, color: 'bg-cyan-500' }
]

// GET /api/hrms/dashboard/departments
export async function GET(request: NextRequest) {
  try {
    // If using mock data or no backend URL configured, return mock data
    if (USE_MOCK || !HRMS_API_URL || HRMS_API_URL.includes('localhost:8000')) {
      return NextResponse.json({
        success: true,
        data: mockDepartments,
        message: 'Department statistics retrieved successfully (mock data)'
      })
    }

    // Try to fetch from real backend API - try multiple endpoint patterns
    try {
      const possibleEndpoints = [
        `${HRMS_API_URL}/api/dashboard/departments`,
        `${HRMS_API_URL}/dashboard/departments`,
        `${HRMS_API_URL}/api/hrms/dashboard/departments`,
        `${HRMS_API_URL}/hrms/dashboard/departments`,
        `${API_BASE_URL}/api/hrms/dashboard/departments`,
        `${API_BASE_URL}/hrms/dashboard/departments`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to fetch departments from:', backendUrl)
          
          response = await fetch(backendUrl, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              // Add any authentication headers if needed
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization')!
              })
            },
            // Add timeout
            signal: AbortSignal.timeout(10000)
          })

          if (response.ok) {
            console.log('✅ Successfully fetched departments from:', backendUrl)
            break
          } else {
            console.warn(`Backend API returned ${response.status} for ${backendUrl}`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`Failed to fetch from ${backendUrl}:`, error)
          continue
        }
      }

      if (!response || !response.ok) {
        console.warn(`All backend endpoints failed, falling back to mock data. Last error:`, lastError?.message)
        return NextResponse.json({
          success: true,
          data: mockDepartments,
          message: 'Department statistics retrieved successfully (fallback to mock data)'
        })
      }

      const data = await response.json()
      
      // Ensure the data has the expected structure
      const departments = (data.data || data).map((dept: any) => ({
        name: dept.name || dept.department_name,
        employees: dept.employees || dept.employee_count || 0,
        growth: dept.growth || dept.growth_rate || 0,
        color: dept.color || getColorForDepartment(dept.name || dept.department_name)
      }))

      return NextResponse.json({
        success: true,
        data: departments,
        message: 'Department statistics retrieved successfully'
      })

    } catch (backendError) {
      console.warn('Backend API error, falling back to mock data:', backendError)
      return NextResponse.json({
        success: true,
        data: mockDepartments,
        message: 'Department statistics retrieved successfully (fallback to mock data)'
      })
    }

  } catch (error) {
    console.error('Error in departments API:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch department statistics',
      message: 'Internal server error'
    }, { status: 500 })
  }
}

// Helper function to assign colors to departments
function getColorForDepartment(departmentName: string): string {
  const colorMap: Record<string, string> = {
    'Optometry': 'bg-blue-500',
    'Sales': 'bg-green-500',
    'HR': 'bg-purple-500',
    'Technology': 'bg-orange-500',
    'Finance': 'bg-pink-500',
    'Marketing': 'bg-indigo-500',
    'Operations': 'bg-cyan-500'
  }
  
  return colorMap[departmentName] || 'bg-gray-500'
}


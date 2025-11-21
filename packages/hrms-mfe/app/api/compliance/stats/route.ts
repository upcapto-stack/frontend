import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// GET /api/compliance/stats - Get compliance statistics
export async function GET(request: NextRequest) {
  try {
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_API_URL}/compliance/stats`,
        `${BACKEND_API_URL}/hr/compliance/stats`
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
              message: 'Stats fetched successfully'
            })
          }
        } catch (error) {
          console.warn(`Failed to fetch stats from ${backendUrl}:`, error)
          continue
        }
      }
    }

    // Fallback to mock data
    const mockStats = {
      totalEmployees: 1250,
      compliantEmployees: 1100,
      nonCompliantEmployees: 100,
      pendingCompliance: 50,
      poshCompliance: 95.2,
      ndaCompliance: 92.8,
      confidentialityCompliance: 88.5,
      dataProtectionCompliance: 90.1,
      totalAssignments: 1250,
      compliantAssignments: 1100,
      nonCompliantAssignments: 100,
      pendingAssignments: 50,
      averageCompliance: 88.0,
      completionRate: 92.0,
      overdueAssignments: 25,
      criticalIssues: 5
    }

    return NextResponse.json({
      success: true,
      data: mockStats,
      message: 'Stats fetched successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching stats:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch stats', message: 'Internal server error' },
      { status: 500 }
    )
  }
}


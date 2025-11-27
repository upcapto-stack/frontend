import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// Mock data
const mockExports = [
  {
    id: '1',
    exportType: 'epf',
    period: '2024-03',
    status: 'generated',
    fileName: 'EPF_ECR_2024-03.txt',
    filePath: '#',
    recordCount: 1250,
    createdAt: '2024-03-31',
    generatedAt: '2024-03-31'
  },
  {
    id: '2',
    exportType: 'esic',
    period: '2024-03',
    status: 'generated',
    fileName: 'ESIC_2024-03.txt',
    filePath: '#',
    recordCount: 1250,
    createdAt: '2024-03-31',
    generatedAt: '2024-03-31'
  }
]

export async function GET(request: NextRequest) {
  try {
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_API_URL}/statutory/exports`,
        `${BACKEND_API_URL}/hr/statutory/exports`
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
              message: 'Exports fetched successfully'
            })
          }
        } catch (error) {
          console.warn('Failed to fetch exports from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }
    }

    // Mock data fallback
    return NextResponse.json({
      success: true,
      data: mockExports,
      message: 'Exports fetched successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching exports:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch exports', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

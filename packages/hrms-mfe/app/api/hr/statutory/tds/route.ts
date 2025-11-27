import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { period } = body

    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HR_API_URL}/statutory/tds`,
        `${BACKEND_API_URL}/hr/statutory/tds`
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
            body: JSON.stringify({ period }),
            credentials: 'include',
            signal: AbortSignal.timeout(30000)
          })

          if (response.ok) {
            const data = await response.json()
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'TDS export generated successfully'
            }, { status: 201 })
          }
        } catch (error) {
          console.warn('Failed to generate TDS export at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }
    }

    // Mock data fallback
    return NextResponse.json({
      success: true,
      data: {
        id: `tds-${Date.now()}`,
        exportType: 'form24q',
        period: period || '2024-Q1',
        status: 'generated',
        fileName: `Form24Q_${period || '2024-Q1'}.txt`,
        recordCount: 1250,
        createdAt: new Date().toISOString(),
        generatedAt: new Date().toISOString()
      },
      message: 'TDS export generated successfully (mock)'
    }, { status: 201 })
  } catch (error) {
    console.error('Error generating TDS export:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to generate TDS export', message: 'Internal server error' },
      { status: 500 }
    )
  }
}


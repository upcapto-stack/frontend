import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const year = searchParams.get('year')
    const period = searchParams.get('period')

    if (!USE_MOCK) {
      const url = new URL(`${HR_API_URL}/statutory/deductions`)
      if (year) url.searchParams.append('year', year)
      if (period) url.searchParams.append('period', period)

      try {
        const response = await fetch(url.toString(), {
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
            message: 'Deductions fetched successfully'
          })
        }
      } catch (error) {
        console.warn(`Failed to fetch deductions:`, error)
      }
    }

    // Mock data fallback
    return NextResponse.json({
      success: true,
      data: {
        deductions: [],
        summary: {
          totalPF: 0,
          totalESI: 0,
          totalTDS: 0,
          totalLWF: 0,
          totalPT: 0,
          grandTotal: 0,
          currentYearTotal: 0,
          lastYearTotal: 0
        }
      },
      message: 'Deductions fetched successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching deductions:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch deductions', message: 'Internal server error' },
      { status: 500 }
    )
  }
}


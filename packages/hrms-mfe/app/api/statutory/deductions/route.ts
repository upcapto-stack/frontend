import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const year = searchParams.get('year')
    const period = searchParams.get('period')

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
        console.error('Backend API error:', error)
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch statutory deductions',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching deductions:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch deductions', message: 'Internal server error' },
      { status: 500 }
    )
  }
}


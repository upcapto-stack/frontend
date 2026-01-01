import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const possibleEndpoints = [
        `${HR_API_URL}/incentive/my-claims`,
        `${BACKEND_API_URL}/hr/incentive/my-claims`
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
              message: 'My claims fetched successfully'
            })
          }
        } catch (error) {
          console.warn('Failed to fetch my claims from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch my claims',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching my claims:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch my claims', message: 'Internal server error' },
      { status: 500 }
    )
  }
}


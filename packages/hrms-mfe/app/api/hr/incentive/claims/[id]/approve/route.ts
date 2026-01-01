import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const { id } = await params
    const body = await request.json().catch(() => ({})) // Optional body for rejection reason

    const possibleEndpoints = [
        `${HR_API_URL}/incentive/claims/${id}/approve`,
        `${BACKEND_API_URL}/hr/incentive/claims/${id}/approve`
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
              message: data.message || 'Claim approved successfully'
            })
          }
        } catch (error) {
          console.warn('Failed to approve claim at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to approve claim',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error approving claim:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to approve claim', message: 'Internal server error' },
      { status: 500 }
    )
  }
}


import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration - Uses environment variables
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
// POST /api/transfers/[id]/reject - Reject transfer request
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const { id } = await params
    const body = await request.json()
    const { rejectionReason } = body || {}

    // Try to reject via backend API - try multiple endpoint patterns
    // Backend uses /api/transfers/:id/reject
      const possibleEndpoints = [
        `${BACKEND_API_URL}/transfers/${id}/reject`, // Primary: Backend actual endpoint
        `${BACKEND_API_URL}/hr/transfers/${id}/reject` // Fallback
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to reject transfer at backend endpoint')
          
          response = await fetch(backendUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            body: JSON.stringify({ rejectionReason }),
            credentials: 'include',
            signal: AbortSignal.timeout(15000) // 15 second timeout (optimized)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully rejected transfer at backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Transfer rejected successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for backend endpoint`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to reject transfer at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.warn(`All backend endpoints failed for transfer rejection, backend API unavailable. Last error:`, (lastError as Error)?.message)
    
    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to reject transfer',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error rejecting transfer:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to reject transfer' },
      { status: 500 }
    )
  }
}


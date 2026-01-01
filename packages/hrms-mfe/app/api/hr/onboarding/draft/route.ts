import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration - Helper function called at runtime (not module level)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { step, data } = body

    if (!step || !data) {
      return NextResponse.json(
        { success: false, error: 'Step and data are required' },
        { status: 400 }
      )
    }

    // Try to save to real backend API first
    try {
        // Get HR API URL at runtime (environment variables available at runtime)
        const HR_API_URL = getHrApiUrl()
        const backendUrl = `${HR_API_URL}/onboarding/draft`
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify({ step, data }),
          credentials: 'include'
        })

        if (response.ok) {
          const result = await response.json()
          return NextResponse.json({
            success: true,
            data: result.data || { step, saved: true },
            message: result.message || 'Draft saved successfully'
          })
        }
      } catch (backendError) {
        console.error('Backend API call failed:', backendError)
        // Backend API unavailable, return error
        return NextResponse.json(
          {
            success: false,
            error: 'Failed to save draft',
            message: 'Backend API is unavailable. Please try again later.'
          },
          { status: 503 }
        )
      }
  } catch (error) {
    console.error('Error saving draft:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to save draft' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const step = searchParams.get('step')

    // Try to fetch from real backend API first
    try {
        // Get HR API URL at runtime (environment variables available at runtime)
        const HR_API_URL = getHrApiUrl()
        const backendUrl = step 
          ? `${HR_API_URL}/onboarding/draft?step=${step}`
          : `${HR_API_URL}/onboarding/draft`
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          credentials: 'include'
        })

        if (response.ok) {
          const result = await response.json()
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Draft retrieved successfully'
          })
        }
      } catch (backendError) {
        console.error('Backend API call failed:', backendError)
        // Backend API unavailable, return error
        return NextResponse.json(
          {
            success: false,
            error: 'Failed to retrieve draft',
            message: 'Backend API is unavailable. Please try again later.'
          },
          { status: 503 }
        )
      }
  } catch (error) {
    console.error('Error fetching draft:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch draft' },
      { status: 500 }
    )
  }
}


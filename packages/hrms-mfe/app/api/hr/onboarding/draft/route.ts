import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Try HRMS-specific backend URL first, then fallback to generic
const HRMS_BACKEND_URL = process.env.NEXT_PUBLIC_HRMS_API_URL || 'https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net'
const HR_API_URL = HRMS_BACKEND_URL.includes('etelios-hrms-appservice') ? HRMS_BACKEND_URL : (process.env.NEXT_PUBLIC_HR_API_URL || `${API_BASE_URL}/api/hr`)
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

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
    if (!USE_MOCK) {
      try {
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
        console.warn('Backend API call failed, using mock response:', backendError)
        // Fall through to mock response
      }
    }

    // Fallback to mock response
    return NextResponse.json({
      success: true,
      data: {
        step,
        saved: true,
        timestamp: new Date().toISOString()
      },
      message: 'Draft saved successfully (mock)'
    })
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
    if (!USE_MOCK) {
      try {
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
        console.warn('Backend API call failed, using mock response:', backendError)
        // Fall through to mock response
      }
    }

    // Fallback to mock response
    return NextResponse.json({
      success: true,
      data: {
        step: step ? parseInt(step) : null,
        data: {}
      },
      message: 'Draft retrieved successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching draft:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch draft' },
      { status: 500 }
    )
  }
}


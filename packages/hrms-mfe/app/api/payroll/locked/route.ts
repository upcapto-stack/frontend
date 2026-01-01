import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'

// GET /api/payroll/locked - Get all locked payrolls
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const PAYROLL_API_URL = `${BACKEND_API_URL}/payroll`
    
    // Try to fetch from real backend API first
    try {
        const backendUrl = `${PAYROLL_API_URL}/locked`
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
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data || data,
            message: data.message || 'Locked payrolls retrieved successfully'
          })
        }
      } catch (backendError) {
        console.error('Backend API error:', backendError)
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch locked payrolls',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching locked payrolls:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch locked payrolls' },
      { status: 500 }
    )
  }
}


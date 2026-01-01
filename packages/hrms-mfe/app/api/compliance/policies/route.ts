import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only
import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
import { mockPolicies } from '@/lib/mock-compliance-policies'

// API Configuration
// GET /api/compliance/policies - Get all policies
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const searchParams = request.nextUrl.searchParams
    const status = searchParams.get('status')
    const type = searchParams.get('type')
    const department = searchParams.get('department')

    const possibleEndpoints = [
        `${HR_API_URL}/compliance/policies`,
        `${BACKEND_API_URL}/hr/compliance/policies`
      ]

      let response: Response | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          const url = new URL(backendUrl)
          if (status) url.searchParams.append('status', status)
          if (type) url.searchParams.append('type', type)
          if (department) url.searchParams.append('department', department)

          response = await fetch(url.toString(), {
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
              message: 'Policies fetched successfully'
            })
          }
        } catch (error) {
          console.warn('Failed to fetch policies from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch policies',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching policies:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch policies', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/compliance/policies - Create new policy
export async function POST(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const body = await request.json()

    const possibleEndpoints = [
        `${HR_API_URL}/compliance/policies`,
        `${BACKEND_API_URL}/hr/compliance/policies`
      ]

      let response: Response | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          response = await fetch(backendUrl, {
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
              message: data.message || 'Policy created successfully'
            }, { status: 201 })
          }
        } catch (error) {
          console.warn('Failed to create policy at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create policy',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error creating policy:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create policy', message: 'Internal server error' },
      { status: 500 }
    )
  }
}


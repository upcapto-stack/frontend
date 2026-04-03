import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration
// Mock data
const mockAssignments = [
  {
    id: 'CA-001',
    policyId: 'CP-001',
    policyName: 'POSH Policy',
    employeeId: 'EMP001',
    employeeName: 'John Doe',
    status: 'COMPLIANT',
    assignedDate: '2024-01-01',
    dueDate: '2024-02-15',
    completedDate: '2024-02-10',
    complianceRate: 100
  }
]

// GET /api/compliance/assignments - Get all assignments
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const HR_API_URL = getHrApiUrl()
    const searchParams = request.nextUrl.searchParams
    const policyId = searchParams.get('policyId')
    const employeeId = searchParams.get('employeeId')
    const status = searchParams.get('status')

    const possibleEndpoints = [
        `${HR_API_URL}/compliance/assignments`,
        `${BACKEND_API_URL}/hr/compliance/assignments`
      ]

      let response: Response | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          const url = new URL(backendUrl)
          if (policyId) url.searchParams.append('policyId', policyId)
          if (employeeId) url.searchParams.append('employeeId', employeeId)
          if (status) url.searchParams.append('status', status)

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
              message: 'Assignments fetched successfully'
            })
          }
        } catch (error) {
          console.warn('Failed to fetch assignments from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch assignments',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching assignments:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch assignments', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/compliance/assignments - Create assignment
export async function POST(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const HR_API_URL = getHrApiUrl()
    const body = await request.json()

    const possibleEndpoints = [
        `${HR_API_URL}/compliance/assignments`,
        `${BACKEND_API_URL}/hr/compliance/assignments`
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
              message: data.message || 'Assignment created successfully'
            }, { status: 201 })
          }
        } catch (error) {
          console.warn('Failed to create assignment at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create assignment',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error creating assignment:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create assignment', message: 'Internal server error' },
      { status: 500 }
    )
  }
}


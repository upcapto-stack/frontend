import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration - Uses environment variables
import { mockEmployees } from '@/lib/mock-employees'

// POST /api/employees/[id]/assign-role - Assign role to employee
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { id } = await params
    const body = await request.json()
    const { roleName } = body

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Employee ID is required' },
        { status: 400 }
      )
    }

    if (!roleName) {
      return NextResponse.json(
        { success: false, error: 'Role name is required' },
        { status: 400 }
      )
    }

    // Try to assign role via backend API
    const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/employees/${id}/assign-role`, // Primary: Backend actual endpoint
        `${HRMS_API_URL}/employees/${id}/assign-role`, // Fallback
        `${API_BASE_URL}/api/hr/employees/${id}/assign-role`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('🔍 Trying to assign role at backend endpoint')
          
          response = await fetch(backendUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            body: JSON.stringify({ roleName }),
            credentials: 'include',
            signal: AbortSignal.timeout(15000) // 15 second timeout
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully assigned role at backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Role assigned successfully'
            })
          } else {
            const errorData = await response.json().catch(() => ({}))
            console.warn(`❌ Backend API returned ${response.status} for backend endpoint:`, errorData)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('❌ Failed to assign role at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.error(`All backend endpoints failed for role assignment. Last error:`, (lastError as Error)?.message)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to assign role in backend', 
          message: 'Backend API is unavailable. Please try again later.' 
        },
        { status: 503 }
      )
  } catch (error) {
    console.error('Error assigning role:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to assign role', message: 'Internal server error' },
      { status: 500 }
    )
  }
}


import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only
import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
import { getAuthHeader, createFetchOptions } from '@/lib/api-route-helpers'

// API Configuration - Uses environment variables
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
// NO MOCK DATA - Real backend API only

// GET /api/employees/[id] - Get single employee by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { id } = await params

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Employee ID is required' },
        { status: 400 }
      )
    }

    // Try to fetch from real backend API - try multiple endpoint patterns
    const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/employees/${id}`, // Primary: Backend actual endpoint
        `${HRMS_API_URL}/employees/${id}`, // Fallback
        `${API_BASE_URL}/api/hr/employees/${id}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('🔍 Trying to fetch employee from backend endpoint:', backendUrl)
          
          response = await fetch(backendUrl, {
            method: 'GET',
            ...createFetchOptions(request), // Uses getAuthHeader internally and includes credentials
            signal: AbortSignal.timeout(10000) // 10 second timeout
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully fetched employee from backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Employee retrieved successfully'
            })
          }

          // Handle 404 - Employee not found
          if (response.status === 404) {
            console.warn(`❌ Employee ${id} not found`)
            return NextResponse.json({
              success: false,
              error: 'Employee not found',
              message: `Employee with ID ${id} does not exist`
            }, { status: 404 })
          }

          // Handle 401/403 - Authentication errors
          if (response.status === 401 || response.status === 403) {
            console.warn(`❌ Authentication error for employee ${id}`)
            return NextResponse.json({
              success: false,
              error: 'Authentication required',
              message: 'Please login to access this resource'
            }, { status: response.status })
          }

          // Handle 500/503 - Server errors, try next endpoint
          if (response.status === 500 || response.status === 503) {
            console.warn(`❌ Backend API returned ${response.status} for ${backendUrl}, trying next endpoint`)
            continue
          }

          // Other errors - log and continue
          const errorText = await response.text().catch(() => '')
          console.warn(`❌ Backend API returned ${response.status} for ${backendUrl}`)
          console.warn(`Error response:`, errorText.substring(0, 200))
          continue
        } catch (error) {
          lastError = error as Error
          const errorMessage = error instanceof Error ? error.message : 'Unknown error'
          
          // Handle SSL certificate errors gracefully
          if (errorMessage.includes('certificate') || errorMessage.includes('SSL') || errorMessage.includes('TLS') || errorMessage.includes('CERT')) {
            console.warn('⚠️ SSL certificate error (development mode):', errorMessage)
            continue // In development, continue to next endpoint
          }
          
          console.warn('❌ Failed to fetch from backend endpoint:', errorMessage)
          continue
        }
      }

      // If 404, return 404
      if (response?.status === 404) {
        return NextResponse.json(
          { success: false, error: 'Employee not found' },
          { status: 404 }
        )
      }

      // If all endpoints failed, return error
      if (!response || !response.ok) {
        console.error(`All backend endpoints failed for employee ${id}. Last error:`, (lastError as Error)?.message)
        return NextResponse.json(
          { 
            success: false, 
            error: 'Failed to fetch employee from backend', 
            message: 'Backend API is unavailable. Please try again later.' 
          },
          { status: 503 }
        )
      }

      // Success - return real data
      const data = await response.json()
      return NextResponse.json({
        success: true,
        data: data.data || data,
        message: 'Employee retrieved successfully'
      })

    // This should never be reached if all endpoints failed, but just in case
    console.error(`All backend endpoints failed for employee ${id}`)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch employee', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching employee:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch employee', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// PUT /api/employees/[id] - Update employee
export async function PUT(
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

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Employee ID is required' },
        { status: 400 }
      )
    }

    // Try to update via backend API
    const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/employees/${id}`, // Primary: Backend actual endpoint
        `${HRMS_API_URL}/employees/${id}`, // Fallback
        `${API_BASE_URL}/api/hr/employees/${id}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('🔍 Trying to update employee at backend endpoint')
          
          response = await fetch(backendUrl, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            body: JSON.stringify(body),
            credentials: 'include',
            signal: AbortSignal.timeout(15000) // 15 second timeout for PUT
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully updated employee at backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Employee updated successfully'
            })
          } else {
            const errorData = await response.json().catch(() => ({}))
            console.warn(`❌ Backend API returned ${response.status} for backend endpoint:`, errorData)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('❌ Failed to update employee at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.error(`All backend endpoints failed for employee update. Last error:`, (lastError as Error)?.message)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to update employee in backend', 
          message: 'Backend API is unavailable. Please try again later.' 
        },
        { status: 503 }
      )
  } catch (error) {
    console.error('Error updating employee:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update employee', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// DELETE /api/employees/[id] - Delete employee
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { id } = await params

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Employee ID is required' },
        { status: 400 }
      )
    }

    // Try to delete via backend API
    const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/employees/${id}`, // Primary: Backend actual endpoint
        `${HRMS_API_URL}/employees/${id}`, // Fallback
        `${API_BASE_URL}/api/hr/employees/${id}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('🔍 Trying to delete employee at backend endpoint')
          
          response = await fetch(backendUrl, {
            method: 'DELETE',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            credentials: 'include',
            signal: AbortSignal.timeout(15000) // 15 second timeout for DELETE
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully deleted employee at backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Employee deleted successfully'
            })
          } else {
            const errorData = await response.json().catch(() => ({}))
            console.warn(`❌ Backend API returned ${response.status} for backend endpoint:`, errorData)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('❌ Failed to delete employee at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.error(`All backend endpoints failed for employee deletion. Last error:`, (lastError as Error)?.message)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to delete employee from backend', 
          message: 'Backend API is unavailable. Please try again later.' 
        },
        { status: 503 }
      )
  } catch (error) {
    console.error('Error deleting employee:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete employee', message: 'Internal server error' },
      { status: 500 }
    )
  }
}


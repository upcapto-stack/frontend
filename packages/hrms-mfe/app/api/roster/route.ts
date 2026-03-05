import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration - Uses environment variables
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
// Helper function to safely parse JSON response, handling HTML error pages
async function safeParseJsonResponse(response: Response): Promise<{ isHtml: boolean; data?: any; error?: string }> {
  try {
    // Clone response to read text without consuming the original
    const text = await response.clone().text()
    const contentType = response.headers.get('content-type') || ''
    
    // Check if response is HTML
    if (contentType.includes('text/html') || text.trim().startsWith('<!DOCTYPE') || text.trim().startsWith('<html')) {
      return { isHtml: true, error: 'Server returned HTML error page instead of JSON' }
    }
    
    // Try to parse as JSON
    const data = JSON.parse(text)
    return { isHtml: false, data }
  } catch (error) {
    // If JSON parsing fails, it might be HTML or invalid JSON
    return { isHtml: false, error: error instanceof Error ? (error as Error)?.message : 'Failed to parse response' }
  }
}

// GET /api/roster - Get roster entries
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')
    const storeId = searchParams.get('storeId')
    const employeeId = searchParams.get('employeeId')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '100')

    // Build query string for backend API
    const queryParams = new URLSearchParams()
    if (startDate) queryParams.set('startDate', startDate)
    if (endDate) queryParams.set('endDate', endDate)
    if (storeId) queryParams.set('storeId', storeId)
    if (employeeId) queryParams.set('employeeId', employeeId)
    queryParams.set('page', page.toString())
    queryParams.set('limit', limit.toString())

    // Try to fetch from backend API - try multiple endpoint patterns
    const possibleEndpoints = [
        `${HRMS_API_URL}/roster?${queryParams.toString()}`,
        `${BACKEND_API_URL}/hr/roster?${queryParams.toString()}`,
        `${API_BASE_URL}/api/hr/roster?${queryParams.toString()}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to fetch roster from backend endpoint')
          
          response = await fetch(backendUrl, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            credentials: 'include',
            signal: AbortSignal.timeout(8000) // 8 second timeout (optimized)
          })

          if (response.ok) {
            const parsed = await safeParseJsonResponse(response)
            if (parsed.isHtml) {
              console.warn(`Backend API returned HTML instead of JSON for backend endpoint`)
              continue
            }
            if (parsed.error) {
              console.warn('Failed to parse response from backend endpoint:', parsed.error)
              continue
            }
            console.log('✅ Successfully fetched roster from backend endpoint')
            return NextResponse.json({
              success: true,
              data: parsed.data?.data || parsed.data
            })
          }

          // Handle 404 - return empty array for list endpoints
          if (response.status === 404) {
            return NextResponse.json({
              success: true,
              data: [],
              message: 'No roster found'
            })
          }

          // Handle 429 - rate limit
          if (response.status === 429) {
            return NextResponse.json(
              {
                success: false,
                error: 'Rate limit exceeded',
                message: 'Too many requests. Please try again later.'
              },
              { status: 429 }
            )
          }

          // Handle 500 - server error
          if (response.status === 500) {
            console.error('Backend returned 500 error')
            continue // Try next endpoint
          }

          // Handle 502/503/504 - service unavailable
          if ([502, 503, 504].includes(response.status)) {
            console.warn(`Backend returned ${response.status}, trying next endpoint`)
            continue // Try next endpoint
          }

          // Other errors - log and continue
          const parsed = await safeParseJsonResponse(response).catch(() => ({ isHtml: false }))
          if (parsed.isHtml) {
            console.warn(`Backend API returned HTML error page (${response.status}) for backend endpoint`)
          } else {
            console.warn(`Backend API returned ${response.status} for backend endpoint`)
          }
          continue
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      // All backend endpoints failed - determine error type
      if (response?.status === 404) {
        return NextResponse.json({
          success: true,
          data: [],
          message: 'No roster found'
        })
      }

      if (response?.status === 429) {
        return NextResponse.json(
          {
            success: false,
            error: 'Rate limit exceeded',
            message: 'Too many requests. Please try again later.'
          },
          { status: 429 }
        )
      }

      if (response?.status === 500) {
        return NextResponse.json(
          {
            success: false,
            error: 'Internal server error',
            message: 'Backend server error. Please try again later.'
          },
          { status: 500 }
        )
      }

      // Network error or service unavailable
      console.error(`All backend endpoints failed for roster. Last error:`, (lastError as Error)?.message)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to fetch roster from backend',
          message: (lastError as Error)?.message || 'Backend API is not available'
        },
        { status: 503 }
      )
  } catch (error) {
    console.error('Error fetching roster:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch roster' },
      { status: 500 }
    )
  }
}

// POST /api/roster - Create roster entry
export async function POST(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()
    
    // Validate required fields
    if (!body.employeeId || !body.storeId || !body.date || !body.shift) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: employeeId, storeId, date, shift' },
        { status: 400 }
      )
    }

    // Try to save to backend API - try multiple endpoint patterns
    const possibleEndpoints = [
        `${HRMS_API_URL}/roster`,
        `${BACKEND_API_URL}/hr/roster`,
        `${API_BASE_URL}/api/hr/roster`
      ]

      const authHeader = request.headers.get('authorization')
      const tenantId = request.headers.get('x-tenant-id')
      const forwardHeaders: Record<string, string> = {
        'Content-Type': 'application/json',
        ...(authHeader && { Authorization: authHeader }),
        ...(tenantId && { 'X-Tenant-Id': tenantId })
      }

      let response: Response | null = null
      let lastError: Error | null = null
      let last4xxStatus: number | null = null
      let last4xxData: unknown = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to create roster at backend endpoint:', backendUrl)

          response = await fetch(backendUrl, {
            method: 'POST',
            headers: forwardHeaders,
            body: JSON.stringify(body),
            credentials: 'include',
            signal: AbortSignal.timeout(15000) // 15 second timeout (optimized)
          })

          if (response.ok) {
            const parsed = await safeParseJsonResponse(response)
            if (parsed.isHtml) {
              console.warn(`Backend API returned HTML instead of JSON for backend endpoint`)
              continue
            }
            if (parsed.error) {
              console.warn('Failed to parse response from backend endpoint:', parsed.error)
              continue
            }
            console.log('✅ Successfully created roster at backend endpoint')
            const rosterData = parsed.data?.data || parsed.data
            // Send notification
            await sendRosterNotification(rosterData)
            return NextResponse.json({
              success: true,
              data: rosterData,
              message: parsed.data?.message || 'Roster created successfully'
            })
          }

          // Forward 4xx client errors (validation, not found, etc.) to the client instead of 503
          if (response.status >= 400 && response.status < 500) {
            const parsed = await safeParseJsonResponse(response)
            if (!parsed.isHtml && parsed.data) {
              last4xxStatus = response.status
              last4xxData = parsed.data
              break
            }
          }

          const parsed = await safeParseJsonResponse(response)
          if (parsed.isHtml) {
            console.warn(`Backend API returned HTML error page (${response.status}) for backend endpoint`)
            continue
          }
          console.warn(`Backend API returned ${response.status} for backend endpoint`)
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to create roster at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      if (last4xxStatus != null && last4xxData != null) {
        return NextResponse.json(last4xxData, { status: last4xxStatus })
      }

      console.error(`All backend endpoints failed for roster creation. Last error:`, (lastError as Error)?.message)
      return NextResponse.json(
        {
          success: false,
          error: 'Failed to create roster in backend',
          message: (lastError as Error)?.message || 'Backend API is not available'
        },
        { status: 503 }
      )
  } catch (error) {
    console.error('Error creating roster:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create roster' },
      { status: 500 }
    )
  }
}

// PUT /api/roster - Update roster entry
export async function PUT(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()
    
    if (!body.id) {
      return NextResponse.json(
        { success: false, error: 'Roster ID is required' },
        { status: 400 }
      )
    }

    // Try to update via backend API - try multiple endpoint patterns
    const possibleEndpoints = [
        `${HRMS_API_URL}/roster/${body.id}`,
        `${BACKEND_API_URL}/hr/roster/${body.id}`,
        `${API_BASE_URL}/api/hr/roster/${body.id}`,
        `${API_BASE_URL}/api/hr/roster/${body.id}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to update roster at backend endpoint')
          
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
            signal: AbortSignal.timeout(15000) // 15 second timeout (optimized)
          })

          if (response.ok) {
            const parsed = await safeParseJsonResponse(response)
            if (parsed.isHtml) {
              console.warn(`Backend API returned HTML instead of JSON for backend endpoint`)
              continue
            }
            if (parsed.error) {
              console.warn('Failed to parse response from backend endpoint:', parsed.error)
              continue
            }
            console.log('✅ Successfully updated roster at backend endpoint')
            const rosterData = parsed.data?.data || parsed.data
            // Send notification if store or shift changed
            if (body.storeId || body.shift) {
              await sendRosterNotification(rosterData)
            }
            return NextResponse.json({
              success: true,
              data: rosterData,
              message: parsed.data?.message || 'Roster updated successfully'
            })
          } else {
            const parsed = await safeParseJsonResponse(response)
            if (parsed.isHtml) {
              console.warn(`Backend API returned HTML error page (${response.status}) for backend endpoint`)
              continue
            }
            console.warn(`Backend API returned ${response.status} for backend endpoint`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to update roster at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.error(`All backend endpoints failed for roster update. Last error:`, (lastError as Error)?.message)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to update roster in backend',
          message: (lastError as Error)?.message || 'Backend API is not available'
        },
        { status: 503 }
      )
  } catch (error) {
    console.error('Error updating roster:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update roster' },
      { status: 500 }
    )
  }
}

// DELETE /api/roster/[id] - Delete roster entry
export async function DELETE(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Roster ID is required' },
        { status: 400 }
      )
    }

    // Try to delete via backend API - try multiple endpoint patterns
    const possibleEndpoints = [
        `${HRMS_API_URL}/roster/${id}`,
        `${BACKEND_API_URL}/hr/roster/${id}`,
        `${API_BASE_URL}/api/hr/roster/${id}`,
        `${API_BASE_URL}/api/hr/roster/${id}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to delete roster at backend endpoint')
          
          response = await fetch(backendUrl, {
            method: 'DELETE',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            credentials: 'include',
            signal: AbortSignal.timeout(15000) // 15 second timeout (optimized)
          })

          if (response.ok) {
            const parsed = await safeParseJsonResponse(response)
            if (parsed.isHtml) {
              console.warn(`Backend API returned HTML instead of JSON for backend endpoint`)
              continue
            }
            console.log('✅ Successfully deleted roster at backend endpoint')
            return NextResponse.json({
              success: true,
              message: parsed.data?.message || 'Roster deleted successfully'
            })
          } else {
            const parsed = await safeParseJsonResponse(response)
            if (parsed.isHtml) {
              console.warn(`Backend API returned HTML error page (${response.status}) for backend endpoint`)
              continue
            }
            console.warn(`Backend API returned ${response.status} for backend endpoint`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to delete roster at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.error(`All backend endpoints failed for roster deletion. Last error:`, (lastError as Error)?.message)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to delete roster from backend',
          message: (lastError as Error)?.message || 'Backend API is not available'
        },
        { status: 503 }
      )
  } catch (error) {
    console.error('Error deleting roster:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete roster' },
      { status: 500 }
    )
  }
}

// Helper function to send roster notifications
async function sendRosterNotification(roster: any) {
  try {
    // Send notification via API (non-blocking)
    fetch('/api/notifications/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        type: 'roster_assignment',
        recipientId: roster.employeeId,
        subject: 'Roster Assignment - Shift & Location Update',
        message: `Your roster has been updated. Store: ${roster.storeName}, Shift: ${roster.shift} (${roster.shiftStart} - ${roster.shiftEnd}), Date: ${roster.date}`,
        channels: ['email', 'sms', 'push'],
        priority: 'high'
      })
    }).catch(error => {
      console.error('Error sending notification:', error)
      // Don't fail the request if notification fails
    })
  } catch (error) {
    console.error('Error sending notification:', error)
    // Don't fail the request if notification fails
  }
}


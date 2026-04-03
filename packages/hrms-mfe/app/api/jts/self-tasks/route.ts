import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'
import { resolveAuthorizationForUpstream } from '@/lib/api-route-helpers'

// POST /api/jts/self-tasks - Create self task (requires approval)
export async function POST(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const JTS_API_URL = `${BACKEND_API_URL}/jts`
    const body = await request.json()
    
    // Validate required fields
    if (!body.title || !body.taskType) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Title and task type are required',
          message: 'Validation failed'
        },
        { status: 400 }
      )
    }

    // jts-service v3: self tasks often mount as POST .../tasks/self under /jts (see selfTask.routes.js).
    // Legacy / alternate: POST .../self-tasks. Try service-canonical paths first.
    const possibleEndpoints = [
      `${JTS_API_URL}/tasks/self`,
      `${BACKEND_API_URL}/api/jts/tasks/self`,
      `${API_BASE_URL}/api/jts/tasks/self`,
      `${JTS_API_URL}/self-tasks`,
      `${BACKEND_API_URL}/jts/self-tasks`,
      `${BACKEND_API_URL}/api/jts/self-tasks`,
      `${API_BASE_URL}/api/jts/self-tasks`,
      `${BACKEND_API_URL}/task/self-tasks`,
      `${API_BASE_URL}/api/task/self-tasks`,
    ]

    let response: Response | null = null
    let lastError: Error | null = null
    const authHeader = resolveAuthorizationForUpstream(request)

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to create self task at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader && { Authorization: authHeader }),
            ...(request.headers.get('x-tenant-id') && {
              'X-Tenant-Id': request.headers.get('x-tenant-id') || ''
            })
          },
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok || response.status === 201) {
          const result = await response.json()
          console.log('✅ Successfully created self task at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Self task created successfully, pending approval'
          }, { status: 201 })
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to create self task at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed
    console.error(`All backend endpoints failed for self task creation. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create self task in backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )

  } catch (error) {
    console.error('Error creating self task:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create self task',
        message: 'Internal server error'
      },
      { status: 500 }
    )
  }
}


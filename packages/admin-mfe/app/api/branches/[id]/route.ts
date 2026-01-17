import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`

// GET /api/branches/[id] - Get single branch (READ-ONLY)
// NOTE: Platform Admin can only VIEW branches, not edit/delete them
// Branch management is tenant-operational and must be done by tenant admins
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Branch ID is required' },
        { status: 400 }
      )
    }

    // Try to fetch from backend API
    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/stores/${id}`,
      `${HR_API_URL}/stores/${id}`,
      `${API_BASE_URL}/api/hr/stores/${id}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch branch from backend endpoint')
        
        response = await fetch(backendUrl, {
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
          const result = await response.json()
          console.log('✅ Successfully fetched branch from backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Branch retrieved successfully'
          })
        } else if (response.status === 404) {
          // Backend returned 404 - branch doesn't exist
          return NextResponse.json(
            { success: false, error: `Branch with ID ${id} not found`, message: 'Branch not found in backend' },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error instead of mock data
    console.error(`All backend endpoints failed for branch ${id}. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch branch from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching branch:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch branch' },
      { status: 500 }
    )
  }
}

// PUT /api/branches/[id] - REMOVED: Platform Admin cannot update tenant branches
// Tenant branches must be managed by tenant admins within their own tenant context
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return NextResponse.json(
    { 
      success: false, 
      error: 'FORBIDDEN',
      message: 'Platform Admin cannot update tenant branches. Branch management is tenant-operational and must be performed by tenant admins.'
    },
    { status: 403 }
  )
}

// DELETE /api/branches/[id] - REMOVED: Platform Admin cannot delete tenant branches
// Tenant branches must be managed by tenant admins within their own tenant context
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return NextResponse.json(
    { 
      success: false, 
      error: 'FORBIDDEN',
      message: 'Platform Admin cannot delete tenant branches. Branch management is tenant-operational and must be performed by tenant admins.'
    },
    { status: 403 }
  )
}

import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`

// GET /api/branches/[id] - Get single branch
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

// PUT /api/branches/[id] - Update branch
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Branch ID is required' },
        { status: 400 }
      )
    }

    // Try to update via backend API
    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/stores/${id}`,
      `${HR_API_URL}/stores/${id}`,
      `${API_BASE_URL}/api/hr/stores/${id}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to update branch at backend endpoint')
        
        const backendPayload = {
          name: body.name,
          code: body.code,
          storeCode: body.code,
          address: body.address,
          latitude: body.latitude ? Number(body.latitude) : undefined,
          longitude: body.longitude ? Number(body.longitude) : undefined,
          lat: body.latitude ? Number(body.latitude) : undefined,
          lng: body.longitude ? Number(body.longitude) : undefined,
          gst: body.gst,
          gstNumber: body.gst,
          gstPercentage: body.gstPercentage ? Number(body.gstPercentage) : undefined,
          gst_percentage: body.gstPercentage ? Number(body.gstPercentage) : undefined,
          nature: body.nature,
          type: body.nature,
          useAsWarehouse: body.useAsWarehouse,
          status: body.status
        }

        response = await fetch(backendUrl, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          body: JSON.stringify(backendPayload),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('✅ Successfully updated branch at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Branch updated successfully'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { success: false, error: `Branch with ID ${id} not found`, message: 'Branch not found in backend' },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to update at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error instead of mock data
    console.error(`All backend endpoints failed for branch update ${id}. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update branch in backend', 
        message: 'Backend API is unavailable. Branch was not updated. Please try again later.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error updating branch:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update branch' },
      { status: 500 }
    )
  }
}

// DELETE /api/branches/[id] - Delete branch
export async function DELETE(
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

    // Try to delete via backend API
    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/stores/${id}`,
      `${HR_API_URL}/stores/${id}`,
      `${API_BASE_URL}/api/hr/stores/${id}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to delete branch at backend endpoint')
        
        response = await fetch(backendUrl, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })

        if (response.ok) {
          console.log('✅ Successfully deleted branch at backend endpoint')
          return NextResponse.json({
            success: true,
            message: 'Branch deleted successfully'
          })
        } else if (response.status === 404) {
          return NextResponse.json(
            { success: false, error: `Branch with ID ${id} not found`, message: 'Branch not found in backend' },
            { status: 404 }
          )
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to delete at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error instead of mock data
    console.error(`All backend endpoints failed for branch deletion ${id}. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delete branch in backend', 
        message: 'Backend API is unavailable. Branch was not deleted. Please try again later.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error deleting branch:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete branch' },
      { status: 500 }
    )
  }
}

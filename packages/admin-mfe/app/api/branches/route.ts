import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`

// GET /api/branches - Get all branches (READ-ONLY)
// NOTE: Platform Admin can only VIEW branches, not create/edit/delete them
// Branch management is tenant-operational and must be done by tenant admins
// This endpoint requires tenantId filter to view branches of a specific company
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const limit = searchParams.get('limit') || '100'
    const search = searchParams.get('search')
    const status = searchParams.get('status')
    const nature = searchParams.get('nature')

    // Try to fetch from real backend API
    const params = new URLSearchParams()
    if (limit) params.append('limit', limit)
    if (search) params.append('search', search)
    if (status) params.append('status', status)
    if (nature) params.append('nature', nature)

    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/stores?${params.toString()}`,
      `${HR_API_URL}/stores?${params.toString()}`,
      `${API_BASE_URL}/api/hr/stores?${params.toString()}`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to fetch branches from backend endpoint')
        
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
          console.log('✅ Successfully fetched branches from backend endpoint')
          
          // Transform backend response to match frontend format
          const branches = (result.data || result).map((store: any) => ({
            id: store.id || store.storeId,
            name: store.name || store.storeName,
            code: store.code || store.storeCode,
            address: store.address || `${store.city || ''}, ${store.state || ''} - ${store.pincode || ''}`,
            latitude: store.latitude || store.lat,
            longitude: store.longitude || store.lng || store.lon,
            googleMapsLink: (store.latitude && store.longitude) 
              ? `https://www.google.com/maps?q=${store.latitude},${store.longitude}`
              : undefined,
            gst: store.gst || store.gstNumber || '',
            gstPercentage: store.gstPercentage || store.gst_percentage,
            nature: store.nature || store.type || 'STORE',
            useAsWarehouse: store.useAsWarehouse || false,
            status: store.status || 'ACTIVE',
            createdAt: store.createdAt || store.created_at,
            updatedAt: store.updatedAt || store.updated_at
          }))
          
          return NextResponse.json({
            success: true,
            data: branches,
            message: result.message || 'Branches retrieved successfully'
          })
        } else {
          console.warn(`❌ Backend API returned ${response.status} for backend endpoint`)
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error instead of mock data
    console.error(`All backend endpoints failed for branches. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch branches from backend', 
        message: 'Backend API is unavailable. Please try again later.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching branches:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch branches' },
      { status: 500 }
    )
  }
}

// POST /api/branches - REMOVED: Platform Admin cannot create tenant branches
// Tenant branches must be managed by tenant admins within their own tenant context
export async function POST(request: NextRequest) {
  return NextResponse.json(
    { 
      success: false, 
      error: 'FORBIDDEN',
      message: 'Platform Admin cannot create tenant branches. Branch management is tenant-operational and must be performed by tenant admins.'
    },
    { status: 403 }
  )
}

// OLD POST HANDLER - REMOVED FOR PLATFORM ADMIN
/*
export async function POST_OLD(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.name || !body.code || !body.address || !body.gst) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: name, code, address, gst' },
        { status: 400 }
      )
    }

    // Try to create via backend API
    const possibleEndpoints = [
      `${BACKEND_API_URL}/hr/stores`,
      `${HR_API_URL}/stores`,
      `${API_BASE_URL}/api/hr/stores`
    ]

    let response: Response | null = null
    let lastError: Error | null = null

    for (const backendUrl of possibleEndpoints) {
      try {
        console.log('🔍 Trying to create branch at backend endpoint')
        
        // Transform frontend format to backend format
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
          nature: body.nature || 'STORE',
          type: body.nature || 'STORE',
          useAsWarehouse: body.useAsWarehouse || false,
          status: body.status || 'ACTIVE'
        }

        response = await fetch(backendUrl, {
          method: 'POST',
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
          console.log('✅ Successfully created branch at backend endpoint')
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Branch created successfully'
          })
        } else {
          const errorData = await response.json().catch(() => ({}))
          console.warn(`❌ Backend API returned ${response.status} for backend endpoint:`, errorData)
        }
      } catch (error) {
        lastError = error as Error
        console.warn('❌ Failed to create branch at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
        continue
      }
    }

    // All backend endpoints failed - return error instead of mock data
    console.error(`All backend endpoints failed for branch creation. Last error:`, lastError?.message)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create branch in backend', 
        message: 'Backend API is unavailable. Branch was not saved. Please try again later.' 
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error creating branch:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create branch' },
      { status: 500 }
    )
  }
}
*/


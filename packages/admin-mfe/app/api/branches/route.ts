import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// Shared mock branches data (in-memory for consistency)
export const mockBranches: any[] = [
  {
    id: '1',
    name: 'Mumbai Central Store',
    code: 'ST001',
    address: '123, MG Road, Fort, Mumbai, Maharashtra - 400001',
    gst: '27AABCU9603R1ZM',
    nature: 'STORE',
    useAsWarehouse: false,
    status: 'ACTIVE',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15'
  },
  {
    id: '2',
    name: 'Delhi NCR Warehouse',
    code: 'WH001',
    address: '456, Industrial Area, Noida, Uttar Pradesh - 201301',
    gst: '09AABCU9603R1ZN',
    nature: 'WAREHOUSE',
    useAsWarehouse: true,
    status: 'ACTIVE',
    createdAt: '2024-01-20',
    updatedAt: '2024-01-20'
  },
  {
    id: '3',
    name: 'Corporate Office',
    code: 'OF001',
    address: '789, Business Park, Gurgaon, Haryana - 122001',
    gst: '06AABCU9603R1ZO',
    nature: 'OFFICE',
    useAsWarehouse: false,
    status: 'ACTIVE',
    createdAt: '2024-01-10',
    updatedAt: '2024-01-10'
  }
]

// GET /api/branches - Get all branches
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const limit = searchParams.get('limit') || '100'
    const search = searchParams.get('search')
    const status = searchParams.get('status')
    const nature = searchParams.get('nature')

    // Try to fetch from real backend API
    if (!USE_MOCK) {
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
          console.log('🔍 Trying to fetch branches from:', backendUrl)
          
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
            console.log('✅ Successfully fetched branches from:', backendUrl)
            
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
            console.warn(`❌ Backend API returned ${response.status} for ${backendUrl}`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`❌ Failed to fetch from ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed, falling back to mock data. Last error:`, lastError?.message)
    }

    // Fallback to mock data
    let filteredBranches = [...mockBranches]
    
    if (search) {
      const searchLower = search.toLowerCase()
      filteredBranches = filteredBranches.filter(branch => 
        branch.name.toLowerCase().includes(searchLower) ||
        branch.code.toLowerCase().includes(searchLower) ||
        branch.address.toLowerCase().includes(searchLower)
      )
    }
    
    if (status) {
      filteredBranches = filteredBranches.filter(branch => branch.status === status.toUpperCase())
    }
    
    if (nature) {
      filteredBranches = filteredBranches.filter(branch => branch.nature === nature.toUpperCase())
    }

    const limitedBranches = filteredBranches.slice(0, parseInt(limit))

    return NextResponse.json({
      success: true,
      data: limitedBranches,
      message: 'Branches retrieved successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching branches:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch branches' },
      { status: 500 }
    )
  }
}

// POST /api/branches - Create new branch
export async function POST(request: NextRequest) {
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
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/stores`,
        `${HR_API_URL}/stores`,
        `${API_BASE_URL}/api/hr/stores`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('🔍 Trying to create branch at:', backendUrl)
          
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
            console.log('✅ Successfully created branch at:', backendUrl)
            return NextResponse.json({
              success: true,
              data: result.data || result,
              message: result.message || 'Branch created successfully'
            })
          } else {
            const errorData = await response.json().catch(() => ({}))
            console.warn(`❌ Backend API returned ${response.status} for ${backendUrl}:`, errorData)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`❌ Failed to create branch at ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed, falling back to mock data. Last error:`, lastError?.message)
    }

    // Fallback to mock data
    const newBranch = {
      id: String(mockBranches.length + 1),
      ...body,
      latitude: body.latitude ? Number(body.latitude) : undefined,
      longitude: body.longitude ? Number(body.longitude) : undefined,
      gstPercentage: body.gstPercentage ? Number(body.gstPercentage) : undefined,
      googleMapsLink: (body.latitude && body.longitude) 
        ? `https://www.google.com/maps?q=${body.latitude},${body.longitude}`
        : undefined,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    }

    mockBranches.push(newBranch)

    return NextResponse.json({
      success: true,
      data: newBranch,
      message: 'Branch created successfully (mock)'
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating branch:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create branch' },
      { status: 500 }
    )
  }
}


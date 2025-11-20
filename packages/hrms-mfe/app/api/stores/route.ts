import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HR_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const limit = searchParams.get('limit') || '100'
    const search = searchParams.get('search')
    const status = searchParams.get('status')

    // Try to fetch from real backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const params = new URLSearchParams()
      if (limit) params.append('limit', limit)
      if (search) params.append('search', search)
      if (status) params.append('status', status)

      // Backend uses /api/hr/stores
      const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/stores?${params.toString()}`, // Primary: Backend actual endpoint
        `${HR_API_URL}/stores?${params.toString()}`, // Fallback: HR_API_URL already includes /hr
        `${API_BASE_URL}${apiPrefix}/hr/stores?${params.toString()}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to fetch stores from:', backendUrl)
          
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
            const result = await response.json()
            
            // Check if response is Gateway info instead of actual data
            if (result.service === 'Etelios API Gateway - All Microservices' || 
                result.message === 'Welcome to Etelios HRMS & ERP API Gateway') {
              console.warn(`⚠️  Gateway info received instead of data from ${backendUrl} - Backend proxy not forwarding correctly`)
              continue
            }
            
            // Check if we have actual data
            if (result.data || Array.isArray(result) || (result.stores || result.items)) {
              console.log('✅ Successfully fetched stores from:', backendUrl)
              return NextResponse.json({
                success: true,
                data: result.data || result,
                message: result.message || 'Stores retrieved successfully'
              })
            } else {
              console.warn(`⚠️  Response OK but no data structure from ${backendUrl} - might be Gateway info`)
              continue
            }
          } else {
            console.warn(`Backend API returned ${response.status} for ${backendUrl}`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`Failed to fetch from ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed for stores, falling back to mock data. Last error:`, lastError?.message)
    }

    // Fallback to mock stores data
    const mockStores = [
      {
        id: 'STORE001',
        name: 'Main Store - Mumbai',
        code: 'MUM001',
        address: '123 Main Street, Mumbai',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
        phone: '+91-22-12345678',
        email: 'mumbai@etelios.com',
        manager_id: 'EMP001',
        manager_name: 'John Doe',
        status: 'ACTIVE',
        store_type: 'RETAIL',
        opening_date: '2020-01-15',
        total_employees: 25
      },
      {
        id: 'STORE002',
        name: 'Branch Store - Delhi',
        code: 'DEL001',
        address: '456 Market Road, Delhi',
        city: 'Delhi',
        state: 'Delhi',
        pincode: '110001',
        phone: '+91-11-87654321',
        email: 'delhi@etelios.com',
        manager_id: 'EMP002',
        manager_name: 'Jane Smith',
        status: 'ACTIVE',
        store_type: 'RETAIL',
        opening_date: '2020-03-20',
        total_employees: 20
      },
      {
        id: 'STORE003',
        name: 'Outlet Store - Bangalore',
        code: 'BLR001',
        address: '789 Commercial Street, Bangalore',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560001',
        phone: '+91-80-11223344',
        email: 'bangalore@etelios.com',
        manager_id: 'EMP003',
        manager_name: 'Raj Kumar',
        status: 'ACTIVE',
        store_type: 'OUTLET',
        opening_date: '2021-06-10',
        total_employees: 15
      },
      {
        id: 'STORE004',
        name: 'Express Store - Pune',
        code: 'PUN001',
        address: '321 Express Avenue, Pune',
        city: 'Pune',
        state: 'Maharashtra',
        pincode: '411001',
        phone: '+91-20-55667788',
        email: 'pune@etelios.com',
        manager_id: 'EMP004',
        manager_name: 'Priya Sharma',
        status: 'ACTIVE',
        store_type: 'EXPRESS',
        opening_date: '2022-01-05',
        total_employees: 10
      },
      {
        id: 'STORE005',
        name: 'Flagship Store - Hyderabad',
        code: 'HYD001',
        address: '654 Grand Plaza, Hyderabad',
        city: 'Hyderabad',
        state: 'Telangana',
        pincode: '500001',
        phone: '+91-40-99887766',
        email: 'hyderabad@etelios.com',
        manager_id: 'EMP005',
        manager_name: 'Amit Patel',
        status: 'ACTIVE',
        store_type: 'FLAGSHIP',
        opening_date: '2019-11-12',
        total_employees: 30
      }
    ]

    // Apply filters
    let filteredStores = mockStores
    if (search) {
      const searchLower = search.toLowerCase()
      filteredStores = filteredStores.filter(store => 
        store.name.toLowerCase().includes(searchLower) ||
        store.code.toLowerCase().includes(searchLower) ||
        store.city.toLowerCase().includes(searchLower)
      )
    }
    if (status) {
      filteredStores = filteredStores.filter(store => store.status === status.toUpperCase())
    }

    // Apply limit
    const limitedStores = filteredStores.slice(0, parseInt(limit))

    return NextResponse.json({
      success: true,
      data: limitedStores,
      pagination: {
        total: filteredStores.length,
        limit: parseInt(limit),
        page: 1,
        hasMore: filteredStores.length > parseInt(limit)
      },
      message: 'Stores retrieved successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching stores:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch stores' },
      { status: 500 }
    )
  }
}


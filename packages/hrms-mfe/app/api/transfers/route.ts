import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// GET /api/transfers - Get transfers list
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const status = searchParams.get('status')
    const employeeId = searchParams.get('employeeId')

    // Try to fetch from real backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const params = new URLSearchParams()
      if (page) params.append('page', page.toString())
      if (limit) params.append('limit', limit.toString())
      if (status) params.append('status', status)
      if (employeeId) params.append('employeeId', employeeId)

      const possibleEndpoints = [
        `${HRMS_API_URL}/transfers?${params.toString()}`,
        `${BACKEND_API_URL}/transfers?${params.toString()}`, // Primary: Backend actual endpoint
        `${BACKEND_API_URL}/hr/transfers?${params.toString()}`, // Fallback
        `${API_BASE_URL}${apiPrefix}/transfers?${params.toString()}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to fetch transfers from:', backendUrl)
          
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
            const data = await response.json()
            
            // Check if response is Gateway info instead of actual data
            if (data.service === 'Etelios API Gateway - All Microservices' || 
                data.message === 'Welcome to Etelios HRMS & ERP API Gateway') {
              console.warn(`⚠️  Gateway info received instead of data from ${backendUrl} - Backend proxy not forwarding correctly`)
              continue
            }
            
            // Check if we have actual data
            if (data.data || Array.isArray(data) || (data.transfers || data.items)) {
              console.log('✅ Successfully fetched transfers from:', backendUrl)
              return NextResponse.json({
                success: true,
                data: data.data || data,
                pagination: data.pagination,
                message: data.message || 'Transfers retrieved successfully'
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

      console.warn(`All backend endpoints failed for transfers, falling back to mock data. Last error:`, lastError?.message)
    }

    // Fallback to mock data
    const mockTransfers = [
      {
        id: '1',
        employeeId: 'EMP001',
        employeeName: 'Ramesh Gupta',
        fromStore: 'Mumbai Central Store',
        toStore: 'Delhi NCR Store',
        requestDate: '2024-01-10',
        effectiveDate: '2024-02-01',
        status: 'PENDING',
        reason: 'Better career opportunities'
      }
    ]

    return NextResponse.json({
      success: true,
      data: mockTransfers,
      pagination: {
        page,
        limit,
        totalRecords: mockTransfers.length,
        totalPages: 1
      },
      message: 'Transfers retrieved successfully (mock)'
    })
  } catch (error) {
    console.error('Error fetching transfers:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch transfers' },
      { status: 500 }
    )
  }
}

// POST /api/transfers - Create transfer request
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { employeeId, requestedStoreId, effectiveDate, reason } = body

    // Validate required fields
    if (!employeeId || !requestedStoreId || !effectiveDate) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: employeeId, requestedStoreId, effectiveDate' },
        { status: 400 }
      )
    }

    // Try to create via backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/transfers`,
        `${BACKEND_API_URL}/transfers`, // Primary: Backend actual endpoint
        `${BACKEND_API_URL}/hr/transfers` // Fallback
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to create transfer at:', backendUrl)
          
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
            signal: AbortSignal.timeout(15000) // 15 second timeout (optimized)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully created transfer at:', backendUrl)
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Transfer request created successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for ${backendUrl}`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`Failed to create transfer at ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed for transfer creation, falling back to mock data. Last error:`, lastError?.message)
    }

    // Fallback to mock response
    const newTransfer = {
      id: `TRF-${Date.now()}`,
      employeeId,
      requestedStoreId,
      effectiveDate,
      reason,
      status: 'PENDING',
      requestDate: new Date().toISOString(),
      createdAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: newTransfer,
      message: 'Transfer request created successfully (mock)'
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating transfer:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create transfer request' },
      { status: 500 }
    )
  }
}


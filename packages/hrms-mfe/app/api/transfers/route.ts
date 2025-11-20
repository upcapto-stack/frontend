import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Try HRMS-specific backend URL first, then fallback to generic
const HRMS_BACKEND_URL = process.env.NEXT_PUBLIC_HRMS_API_URL || 'https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net'
const HRMS_API_URL = HRMS_BACKEND_URL.includes('etelios-hrms-appservice') ? HRMS_BACKEND_URL : (process.env.NEXT_PUBLIC_HRMS_API_URL || `${API_BASE_URL}/api/hrms`)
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
        `${HRMS_API_URL}/api/transfers?${params.toString()}`,
        `${HRMS_API_URL}/transfers?${params.toString()}`,
        `${HRMS_API_URL}/api/hrms/transfers?${params.toString()}`,
        `${HRMS_API_URL}/hrms/transfers?${params.toString()}`,
        `${API_BASE_URL}/api/hrms/transfers?${params.toString()}`,
        `${API_BASE_URL}/api/hr/transfers?${params.toString()}`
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
            signal: AbortSignal.timeout(15000)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully fetched transfers from:', backendUrl)
            return NextResponse.json({
              success: true,
              data: data.data || data,
              pagination: data.pagination,
              message: data.message || 'Transfers retrieved successfully'
            })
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
        `${HRMS_API_URL}/api/transfers`,
        `${HRMS_API_URL}/transfers`,
        `${HRMS_API_URL}/api/hrms/transfers`,
        `${HRMS_API_URL}/hrms/transfers`,
        `${API_BASE_URL}/api/hrms/transfers`,
        `${API_BASE_URL}/api/hr/transfers`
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
            signal: AbortSignal.timeout(30000)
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


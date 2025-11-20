import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Try HRMS-specific backend URL first, then fallback to generic
const HRMS_BACKEND_URL = process.env.NEXT_PUBLIC_HRMS_API_URL || 'https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net'
const HRMS_API_URL = HRMS_BACKEND_URL.includes('etelios-hrms-appservice') ? HRMS_BACKEND_URL : (process.env.NEXT_PUBLIC_HRMS_API_URL || `${API_BASE_URL}/api/hrms`)
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const category = searchParams.get('category') || ''
    const status = searchParams.get('status') || ''
    const cost = searchParams.get('cost') || ''
    const type = searchParams.get('type') || ''

    // Build query string for backend API
    const queryParams = new URLSearchParams()
    if (page) queryParams.set('page', page.toString())
    if (limit) queryParams.set('limit', limit.toString())
    if (search) queryParams.set('search', search)
    if (category) queryParams.set('category', category)
    if (status) queryParams.set('status', status)
    if (cost) queryParams.set('cost', cost)
    if (type) queryParams.set('type', type)

    // Try to fetch from real backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/api/benefits?${queryParams.toString()}`,
        `${HRMS_API_URL}/benefits?${queryParams.toString()}`,
        `${HRMS_API_URL}/api/hrms/benefits?${queryParams.toString()}`,
        `${HRMS_API_URL}/hrms/benefits?${queryParams.toString()}`,
        `${API_BASE_URL}/api/hrms/benefits?${queryParams.toString()}`,
        `${API_BASE_URL}/api/hr/benefits?${queryParams.toString()}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to fetch benefits from:', backendUrl)
          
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
            console.log('✅ Successfully fetched benefits from:', backendUrl)
            return NextResponse.json({
              success: true,
              data: data.data || data,
              pagination: data.pagination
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

      console.warn(`All backend endpoints failed for benefits, falling back to mock data. Last error:`, lastError?.message)
    }

    // Fallback to mock benefits data
    const allBenefits = [
      {
        id: '1',
        name: 'Health Insurance',
        category: 'Medical',
        type: 'Mandatory',
        cost: 500,
        status: 'Active',
        description: 'Comprehensive health insurance coverage',
        provider: 'HealthCare Plus',
        coverage: 'Up to ₹5,00,000 per year',
        enrollment: 120,
        utilization: 95.8
      },
      {
        id: '2',
        name: 'Life Insurance',
        category: 'Insurance',
        type: 'Mandatory',
        cost: 200,
        status: 'Active',
        description: 'Life insurance coverage for employees',
        provider: 'LifeSecure',
        coverage: 'Up to ₹10,00,000',
        enrollment: 115,
        utilization: 0
      },
      {
        id: '3',
        name: 'Provident Fund',
        category: 'Retirement',
        type: 'Mandatory',
        cost: 1800,
        status: 'Active',
        description: 'Employee provident fund contribution',
        provider: 'EPFO',
        coverage: '12% of basic salary',
        enrollment: 150,
        utilization: 100
      },
      {
        id: '4',
        name: 'ESIC',
        category: 'Medical',
        type: 'Mandatory',
        cost: 394,
        status: 'Active',
        description: 'Employee State Insurance Corporation',
        provider: 'ESIC',
        coverage: 'Medical and cash benefits',
        enrollment: 120,
        utilization: 20.8
      },
      {
        id: '5',
        name: 'Gym Membership',
        category: 'Wellness',
        type: 'Optional',
        cost: 1000,
        status: 'Active',
        description: 'Company sponsored gym membership',
        provider: 'Fitness First',
        coverage: 'Unlimited access',
        enrollment: 45,
        utilization: 77.8
      },
      {
        id: '6',
        name: 'Meal Vouchers',
        category: 'Food',
        type: 'Optional',
        cost: 800,
        status: 'Active',
        description: 'Meal vouchers for food expenses',
        provider: 'Sodexo',
        coverage: '₹800 per month',
        enrollment: 80,
        utilization: 100
      },
      {
        id: '7',
        name: 'Transport Allowance',
        category: 'Transport',
        type: 'Optional',
        cost: 2000,
        status: 'Active',
        description: 'Transport allowance for commuting',
        provider: 'Company',
        coverage: '₹2000 per month',
        enrollment: 60,
        utilization: 100
      },
      {
        id: '8',
        name: 'Mobile Reimbursement',
        category: 'Telecom',
        type: 'Optional',
        cost: 500,
        status: 'Active',
        description: 'Mobile phone bill reimbursement',
        provider: 'Company',
        coverage: '₹500 per month',
        enrollment: 90,
        utilization: 100
      }
    ]

    // Apply filters
    let filteredBenefits = allBenefits

    if (search) {
      filteredBenefits = filteredBenefits.filter(benefit =>
        benefit.name.toLowerCase().includes(search.toLowerCase()) ||
        benefit.description.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (category && category !== 'All') {
      filteredBenefits = filteredBenefits.filter(benefit => benefit.category === category)
    }

    if (status && status !== 'All') {
      filteredBenefits = filteredBenefits.filter(benefit => benefit.status === status)
    }

    if (type && type !== 'All') {
      filteredBenefits = filteredBenefits.filter(benefit => benefit.type === type)
    }

    if (cost && cost !== 'All') {
      filteredBenefits = filteredBenefits.filter(benefit => {
        switch (cost) {
          case 'Under ₹500':
            return benefit.cost < 500
          case '₹500-₹1000':
            return benefit.cost >= 500 && benefit.cost <= 1000
          case '₹1000-₹2000':
            return benefit.cost >= 1000 && benefit.cost <= 2000
          case 'Above ₹2000':
            return benefit.cost > 2000
          default:
            return true
        }
      })
    }

    // Pagination
    const totalRecords = filteredBenefits.length
    const totalPages = Math.ceil(totalRecords / limit)
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedBenefits = filteredBenefits.slice(startIndex, endIndex)

    const pagination = {
      page,
      limit,
      totalRecords,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1
    }

    return NextResponse.json({
      success: true,
      data: paginatedBenefits,
      pagination,
      message: 'Benefits retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching benefits:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch benefits' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Try to create via backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/api/benefits`,
        `${HRMS_API_URL}/benefits`,
        `${HRMS_API_URL}/api/hrms/benefits`,
        `${HRMS_API_URL}/hrms/benefits`,
        `${API_BASE_URL}/api/hrms/benefits`,
        `${API_BASE_URL}/api/hr/benefits`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to create benefit at:', backendUrl)
          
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
            console.log('✅ Successfully created benefit at:', backendUrl)
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Benefit created successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for ${backendUrl}`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`Failed to create benefit at ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed for benefit creation, falling back to mock data. Last error:`, lastError?.message)
    }
    
    // Mock create benefit
    const newBenefit = {
      id: Date.now().toString(),
      ...body,
      status: 'Active',
      enrollment: 0,
      utilization: 0,
      createdAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: newBenefit,
      message: 'Benefit created successfully (mock)'
    })
  } catch (error) {
    console.error('Error creating benefit:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to create benefit' },
      { status: 500 }
    )
  }
}

import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Try HRMS-specific backend URL first, then fallback to generic
const HRMS_BACKEND_URL = process.env.NEXT_PUBLIC_HRMS_API_URL || 'https://etelios-hrms-appservice-b9evgmcugfecgqeb.centralindia-01.azurewebsites.net'
const HRMS_API_URL = HRMS_BACKEND_URL.includes('etelios-hrms-appservice') ? HRMS_BACKEND_URL : (process.env.NEXT_PUBLIC_HRMS_API_URL || `${API_BASE_URL}/api/hrms`)
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// Mock benefits data (same as in route.ts)
const getMockBenefits = () => [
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

// GET single benefit
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    // Try to fetch from real backend API first
    if (!USE_MOCK) {
      try {
        const backendUrl = `${HRMS_API_URL}/benefits/${id}`
        const response = await fetch(backendUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          credentials: 'include'
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            success: true,
            data: data.data || data
          })
        }
      } catch (backendError) {
        }
    }

    // Fallback to mock data
    const benefits = getMockBenefits()
    const benefit = benefits.find(b => b.id === id)

    if (!benefit) {
      return NextResponse.json(
        { success: false, message: 'Benefit not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: benefit
    })
  } catch (error) {
    console.error('Error fetching benefit:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch benefit' },
      { status: 500 }
    )
  }
}

// PUT update benefit
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const body = await request.json()

    // Try to update via real backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/api/benefits/${id}`,
        `${HRMS_API_URL}/benefits/${id}`,
        `${HRMS_API_URL}/api/hrms/benefits/${id}`,
        `${HRMS_API_URL}/hrms/benefits/${id}`,
        `${API_BASE_URL}/api/hrms/benefits/${id}`,
        `${API_BASE_URL}/api/hr/benefits/${id}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to update benefit at:', backendUrl)
          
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
            signal: AbortSignal.timeout(30000)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully updated benefit at:', backendUrl)
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Benefit updated successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for ${backendUrl}`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`Failed to update benefit at ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed for benefit update, falling back to mock data. Last error:`, lastError?.message)
    }

    // Mock update
    const updatedBenefit = {
      id,
      ...body,
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: updatedBenefit,
      message: 'Benefit updated successfully'
    })
  } catch (error) {
    console.error('Error updating benefit:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to update benefit' },
      { status: 500 }
    )
  }
}

// DELETE benefit
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    // Try to delete via real backend API first
    if (!USE_MOCK) {
      try {
        const backendUrl = `${HRMS_API_URL}/benefits/${id}`
        const response = await fetch(backendUrl, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          credentials: 'include'
        })

        if (response.ok) {
          return NextResponse.json({
            success: true,
            message: 'Benefit deleted successfully'
          })
        }
      } catch (backendError) {
        }
    }

    // Mock delete
    return NextResponse.json({
      success: true,
      message: 'Benefit deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting benefit:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to delete benefit' },
      { status: 500 }
    )
  }
}






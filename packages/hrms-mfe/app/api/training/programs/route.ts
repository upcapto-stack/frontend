import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const category = searchParams.get('category') || ''
    const status = searchParams.get('status') || ''

    // Build query string for backend API
    const queryParams = new URLSearchParams()
    if (page) queryParams.set('page', page.toString())
    if (limit) queryParams.set('limit', limit.toString())
    if (search) queryParams.set('search', search)
    if (category) queryParams.set('category', category)
    if (status) queryParams.set('status', status)

    // Try to fetch from real backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/api/training/programs?${queryParams.toString()}`,
        `${HRMS_API_URL}/training/programs?${queryParams.toString()}`,
        `${HRMS_API_URL}/api/hr/training/programs?${queryParams.toString()}`,
        `${HRMS_API_URL}/hr/training/programs?${queryParams.toString()}`,
        `${API_BASE_URL}/api/hr/training/programs?${queryParams.toString()}`,
        `${API_BASE_URL}/api/hr/training/programs?${queryParams.toString()}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to fetch training programs from backend endpoint')
          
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
            console.log('✅ Successfully fetched training programs from backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              pagination: data.pagination
            })
          }

          // Handle 404 - return empty array for list endpoints
          if (response.status === 404) {
            return NextResponse.json({
              success: true,
              data: [],
              pagination: {
                page: 1,
                limit: 25,
                total: 0,
                totalPages: 0
              },
              message: 'No training programs found'
            })
          }

          // Handle 429 - rate limit
          if (response.status === 429) {
            return NextResponse.json(
              {
                success: false,
                error: 'Rate limit exceeded',
                message: 'Too many requests. Please try again later.'
              },
              { status: 429 }
            )
          }

          // Handle 500 - server error
          if (response.status === 500) {
            console.error('Backend returned 500 error')
            continue // Try next endpoint
          }

          // Handle 502/503/504 - service unavailable
          if ([502, 503, 504].includes(response.status)) {
            console.warn(`Backend returned ${response.status}, trying next endpoint`)
            continue // Try next endpoint
          }

          // Other errors - log and continue
          console.warn(`Backend API returned ${response.status} for backend endpoint`)
          continue
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.warn(`All backend endpoints failed for training programs, falling back to mock data. Last error:`, (lastError as Error)?.message)
    }

    // Fallback to mock training programs data
    const allPrograms = [
      { id: 'TR-001', name: 'Sales Excellence', category: 'Sales', duration: '8 hours', participants: 25, status: 'Active' },
      { id: 'TR-002', name: 'Customer Service', category: 'Service', duration: '6 hours', participants: 30, status: 'Active' },
      { id: 'TR-003', name: 'Leadership Skills', category: 'Leadership', duration: '12 hours', participants: 15, status: 'Completed' },
      { id: 'TR-004', name: 'Safety Training', category: 'Safety', duration: '4 hours', participants: 50, status: 'Active' },
      { id: 'TR-005', name: 'Technical Skills', category: 'Technical', duration: '10 hours', participants: 20, status: 'Active' },
      { id: 'TR-006', name: 'Communication Skills', category: 'Soft Skills', duration: '6 hours', participants: 35, status: 'Pending' },
      { id: 'TR-007', name: 'Project Management', category: 'Management', duration: '16 hours', participants: 12, status: 'Active' },
      { id: 'TR-008', name: 'Digital Marketing', category: 'Marketing', duration: '8 hours', participants: 18, status: 'Active' }
    ]

    // Filter programs
    let filteredPrograms = allPrograms

    if (search) {
      filteredPrograms = filteredPrograms.filter(program =>
        program.name.toLowerCase().includes(search.toLowerCase()) ||
        program.category.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (category && category !== 'All Categories') {
      filteredPrograms = filteredPrograms.filter(program => program.category === category)
    }

    if (status && status !== 'All Status') {
      filteredPrograms = filteredPrograms.filter(program => program.status === status)
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedPrograms = filteredPrograms.slice(startIndex, endIndex)

    const pagination = {
      page,
      limit,
      totalRecords: filteredPrograms.length,
      totalPages: Math.ceil(filteredPrograms.length / limit),
      hasNext: endIndex < filteredPrograms.length,
      hasPrev: page > 1
    }

    return NextResponse.json({
      success: true,
      data: paginatedPrograms,
      pagination,
      message: 'Training programs retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching training programs:', error)
    return NextResponse.json(
      { success: false, message: 'Error fetching training programs' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.programName || !body.programCode || !body.description || !body.category) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Try to create via backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/api/training/programs`,
        `${HRMS_API_URL}/training/programs`,
        `${HRMS_API_URL}/api/hr/training/programs`,
        `${HRMS_API_URL}/hr/training/programs`,
        `${API_BASE_URL}/api/hr/training/programs`,
        `${API_BASE_URL}/api/hr/training/programs`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to create training program at backend endpoint')
          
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
            console.log('✅ Successfully created training program at backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Training program created successfully'
            })
          } else {
            console.warn(`Backend API returned ${response.status} for backend endpoint`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to create training program at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.warn(`All backend endpoints failed for training program creation, falling back to mock data. Last error:`, (lastError as Error)?.message)
    }

    // Mock program creation
    const newProgram = {
      id: `TR-${Date.now()}`,
      name: body.programName,
      code: body.programCode,
      description: body.description,
      category: body.category,
      duration: body.duration,
      targetAudience: body.targetAudience,
      department: body.department,
      role: body.role,
      instructor: body.instructor,
      coInstructor: body.coInstructor,
      startDate: body.startDate,
      endDate: body.endDate,
      trainingDays: body.trainingDays,
      trainingTimeFrom: body.trainingTimeFrom,
      trainingTimeTo: body.trainingTimeTo,
      materials: body.materials,
      status: 'Draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      data: newProgram,
      message: 'Training program created successfully (mock)'
    })
  } catch (error) {
    console.error('Error creating training program:', error)
    return NextResponse.json(
      { success: false, message: 'Error creating training program' },
      { status: 500 }
    )
  }
}

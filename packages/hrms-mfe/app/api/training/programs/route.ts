import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'http://localhost:8000'
const HRMS_API_URL = process.env.NEXT_PUBLIC_HRMS_API_URL || `${API_BASE_URL}/api/hrms`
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

    // Try to fetch from real backend API first
    if (!USE_MOCK) {
      try {
        const backendUrl = `${HRMS_API_URL}/training/programs?${queryParams.toString()}`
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
            data: data.data || data,
            pagination: data.pagination
          })
        }
      } catch (backendError) {
        console.warn('Backend API not available, using mock data:', backendError)
        // Fall through to mock data
      }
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
      message: 'Training program created successfully'
    })
  } catch (error) {
    console.error('Error creating training program:', error)
    return NextResponse.json(
      { success: false, message: 'Error creating training program' },
      { status: 500 }
    )
  }
}

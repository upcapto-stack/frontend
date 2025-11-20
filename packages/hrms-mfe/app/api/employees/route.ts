import { NextRequest, NextResponse } from 'next/server'

// API Configuration - Uses environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
// Backend API URL - should point to the actual backend API, not the frontend
// Check if API_BASE_URL already includes /api, if not add it
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// Mock employee data - Fallback when backend is unavailable
const mockEmployees = [
  {
    id: '1',
    employeeId: 'EMP001',
    code: 'E001',
    fullName: 'Ramesh Gupta',
    firstName: 'Ramesh',
    lastName: 'Gupta',
    fatherName: 'Suresh Gupta',
    dob: '1985-03-15',
    aadharMasked: '****-****-1234',
    email: 'ramesh.gupta@company.com',
    phone: '+91 98765 43210',
    designation: 'Store Manager',
    gradeBand: 'M1',
    roleFamily: 'Sales',
    department: 'Sales',
    reportingManager: 'Rajesh Kumar',
    reportingManagerId: 'MGR001',
    workLocation: {
      storeId: 'ST001',
      storeName: 'Mumbai Central',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001'
    },
    doj: '2020-01-15',
    confirmationDate: '2020-07-15',
    uan: '123456789012',
    esiNo: 'ESI001234',
    currentAddress: {
      lines: '123, MG Road',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001'
    },
    status: 'ACTIVE',
    createdAt: '2020-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: '2',
    employeeId: 'EMP002',
    code: 'E002',
    fullName: 'Kavita Singh',
    firstName: 'Kavita',
    lastName: 'Singh',
    fatherName: 'Vikram Singh',
    dob: '1990-07-22',
    aadharMasked: '****-****-5678',
    email: 'kavita.singh@company.com',
    phone: '+91 98765 43211',
    designation: 'Optometrist',
    gradeBand: 'P2',
    roleFamily: 'Optometry',
    department: 'Medical',
    reportingManager: 'Dr. Priya Sharma',
    reportingManagerId: 'MGR002',
    workLocation: {
      storeId: 'ST002',
      storeName: 'Delhi NCR',
      city: 'Delhi',
      state: 'Delhi',
      pincode: '110001'
    },
    doj: '2021-03-01',
    confirmationDate: '2021-09-01',
    uan: '123456789013',
    esiNo: 'ESI001235',
    currentAddress: {
      lines: '456, CP Market',
      city: 'Delhi',
      state: 'Delhi',
      pincode: '110001'
    },
    status: 'ACTIVE',
    createdAt: '2021-03-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: '3',
    employeeId: 'EMP003',
    code: 'E003',
    fullName: 'Suresh Kumar',
    firstName: 'Suresh',
    lastName: 'Kumar',
    fatherName: 'Ramesh Kumar',
    dob: '1988-11-10',
    aadharMasked: '****-****-9012',
    email: 'suresh.kumar@company.com',
    phone: '+91 98765 43212',
    designation: 'Lab Technician',
    gradeBand: 'P1',
    roleFamily: 'Lab',
    department: 'Technical',
    reportingManager: 'Amit Patel',
    reportingManagerId: 'MGR003',
    workLocation: {
      storeId: 'ST003',
      storeName: 'Bangalore Central',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001'
    },
    doj: '2019-06-15',
    confirmationDate: '2019-12-15',
    uan: '123456789014',
    esiNo: 'ESI001236',
    currentAddress: {
      lines: '789, Brigade Road',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001'
    },
    status: 'ON_LEAVE',
    createdAt: '2019-06-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: '4',
    employeeId: 'EMP004',
    code: 'E004',
    fullName: 'Priya Sharma',
    firstName: 'Priya',
    lastName: 'Sharma',
    fatherName: 'Rajesh Sharma',
    dob: '1987-05-20',
    aadharMasked: '****-****-3456',
    email: 'priya.sharma@company.com',
    phone: '+91 98765 43213',
    designation: 'HR Manager',
    gradeBand: 'M2',
    roleFamily: 'HR',
    department: 'Human Resources',
    reportingManager: 'Director',
    reportingManagerId: 'MGR004',
    workLocation: {
      storeId: 'ST001',
      storeName: 'Mumbai Central',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001'
    },
    doj: '2018-02-10',
    confirmationDate: '2018-08-10',
    uan: '123456789015',
    esiNo: 'ESI001237',
    currentAddress: {
      lines: '321, Andheri',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400053'
    },
    status: 'ACTIVE',
    createdAt: '2018-02-10T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: '5',
    employeeId: 'EMP005',
    code: 'E005',
    fullName: 'Amit Patel',
    firstName: 'Amit',
    lastName: 'Patel',
    fatherName: 'Vijay Patel',
    dob: '1992-08-30',
    aadharMasked: '****-****-7890',
    email: 'amit.patel@company.com',
    phone: '+91 98765 43214',
    designation: 'Software Developer',
    gradeBand: 'P3',
    roleFamily: 'IT',
    department: 'Information Technology',
    reportingManager: 'CTO',
    reportingManagerId: 'MGR005',
    workLocation: {
      storeId: 'ST004',
      storeName: 'Pune Office',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411001'
    },
    doj: '2022-01-10',
    confirmationDate: '2022-07-10',
    uan: '123456789016',
    esiNo: 'ESI001238',
    currentAddress: {
      lines: '654, Hinjewadi',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411057'
    },
    status: 'ACTIVE',
    createdAt: '2022-01-10T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  }
]

// GET /api/employees - Get employees list with filtering and pagination
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const department = searchParams.get('department') || ''
    const status = searchParams.get('status') || ''
    const store = searchParams.get('store') || ''
    const role = searchParams.get('role') || ''
    const manager = searchParams.get('manager') || ''

    // Build query string for backend API
    const queryParams = new URLSearchParams()
    if (page) queryParams.set('page', page.toString())
    if (limit) queryParams.set('limit', limit.toString())
    if (search) queryParams.set('search', search)
    if (department) queryParams.set('department', department)
    if (status) queryParams.set('status', status)
    if (store) queryParams.set('store', store)
    if (role) queryParams.set('role', role)
    if (manager) queryParams.set('manager', manager)

    // Try to fetch from real backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      // Check if base URL already includes /api, adjust endpoints accordingly
      const apiPrefix = API_BASE_URL.endsWith('/api') ? '' : '/api'
      // Backend uses /api/hr/employees (not /api/hr/employees)
      const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/employees?${queryParams.toString()}`, // Primary: Backend actual endpoint
        `${HRMS_API_URL}/employees?${queryParams.toString()}`, // Fallback: HRMS_API_URL already includes /hr
        `${API_BASE_URL}${apiPrefix}/hr/employees?${queryParams.toString()}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to fetch employees from:', backendUrl)
          
          response = await fetch(backendUrl, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              // Forward authorization header if present
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            // Forward cookies if needed
            credentials: 'include',
            signal: AbortSignal.timeout(8000) // 8 second timeout (optimized for faster failure detection)
          })

          if (response.ok) {
            const data = await response.json()
            
            // Check if response is Gateway info instead of actual data
            if (data.service === 'Etelios API Gateway - All Microservices' || 
                data.message === 'Welcome to Etelios HRMS & ERP API Gateway') {
              console.warn(`⚠️  Gateway info received instead of data from ${backendUrl} - Backend proxy not forwarding correctly`)
              // Don't return Gateway info, will fallback to mock data
              continue
            }
            
            // Check if we have actual data (not just Gateway info)
            if (data.data || Array.isArray(data) || (data.employees || data.items || data.results)) {
              console.log('✅ Successfully fetched employees from:', backendUrl)
              return NextResponse.json({
                success: true,
                data: data.data || data,
                pagination: data.pagination,
                message: data.message || 'Employees retrieved successfully'
              })
            } else {
              // Response is OK but no actual data - might be Gateway info
              console.warn(`⚠️  Response OK but no data structure from ${backendUrl} - might be Gateway info`)
              continue
            }
          } else {
            // Better error logging to distinguish between different error types
            if (response.status === 401) {
              console.warn(`🔒 Authentication required (401) for ${backendUrl} - Backend exists but needs auth token`)
            } else if (response.status === 403) {
              console.warn(`🚫 Forbidden (403) for ${backendUrl} - Token valid but insufficient permissions`)
            } else if (response.status === 404) {
              console.warn(`❌ Not Found (404) for ${backendUrl} - Endpoint may not be implemented in backend yet`)
            } else if (response.status === 503) {
              console.warn(`⚠️  Service Unavailable (503) for ${backendUrl} - Backend service is down`)
            } else {
              console.warn(`⚠️  Backend API returned ${response.status} for ${backendUrl}`)
            }
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`Failed to fetch from ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed for employees, falling back to mock data. Last error:`, lastError?.message)
    }

    // Fallback to mock data if backend is unavailable or USE_MOCK is true
    let filteredData = [...mockEmployees]

    // Apply filters
    if (search) {
      filteredData = filteredData.filter(emp => 
        emp.fullName.toLowerCase().includes(search.toLowerCase()) ||
        emp.employeeId.toLowerCase().includes(search.toLowerCase()) ||
        emp.email.toLowerCase().includes(search.toLowerCase()) ||
        emp.department.toLowerCase().includes(search.toLowerCase())
      )
    }
    if (department && department !== 'All Departments') {
      filteredData = filteredData.filter(emp => emp.department === department)
    }
    if (status && status !== 'all' && status !== 'All') {
      filteredData = filteredData.filter(emp => emp.status === status)
    }
    if (store && store !== 'All Stores') {
      filteredData = filteredData.filter(emp => 
        emp.workLocation?.storeName === store || 
        emp.workLocation?.storeId === store
      )
    }
    if (role && role !== 'All Roles') {
      filteredData = filteredData.filter(emp => 
        emp.roleFamily === role || 
        emp.designation === role
      )
    }
    if (manager && manager !== 'All Managers') {
      filteredData = filteredData.filter(emp => 
        emp.reportingManager === manager
      )
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedData = filteredData.slice(startIndex, endIndex)

    // Calculate pagination metadata
    const totalRecords = filteredData.length
    const totalPages = Math.ceil(totalRecords / limit)

    return NextResponse.json({
      success: true,
      data: paginatedData,
      pagination: {
        page,
        limit,
        totalRecords,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      },
      message: 'Employees retrieved successfully'
    })
  } catch (error) {
    console.error('Error fetching employees:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch employees', message: 'An error occurred while fetching employees' },
      { status: 500 }
    )
  }
}

// POST /api/employees - Create new employee
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.fullName || !body.email || !body.department) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: fullName, email, department' },
        { status: 400 }
      )
    }

    // Try to create via backend API - try multiple endpoint patterns
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${BACKEND_API_URL}/hr/employees`, // Primary: Backend actual endpoint
        `${HRMS_API_URL}/employees`, // Fallback
        `${API_BASE_URL}/api/hr/employees`,
        `${API_BASE_URL}/api/hr/employees`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to create employee at:', backendUrl)
          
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
            signal: AbortSignal.timeout(15000) // 15 second timeout for POST (optimized)
          })

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully created employee at:', backendUrl)
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Employee created successfully'
            })
          } else {
            const errorData = await response.json().catch(() => ({}))
            console.warn(`Backend API returned ${response.status} for ${backendUrl}:`, errorData)
          }
        } catch (error) {
          lastError = error as Error
          console.warn(`Failed to create employee at ${backendUrl}:`, error)
          continue
        }
      }

      console.warn(`All backend endpoints failed for employee creation, falling back to mock data. Last error:`, lastError?.message)
    }

    // Fallback to mock data
    const newEmployee = {
      id: (mockEmployees.length + 1).toString(),
      employeeId: `EMP${String(mockEmployees.length + 1).padStart(3, '0')}`,
      code: `E${String(mockEmployees.length + 1).padStart(3, '0')}`,
      ...body,
      status: body.status || 'ACTIVE',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    // In real implementation, save to database
    mockEmployees.push(newEmployee)

    return NextResponse.json({
      success: true,
      data: newEmployee,
      message: 'Employee created successfully (mock)'
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating employee:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create employee', message: 'An error occurred while creating employee' },
      { status: 500 }
    )
  }
}







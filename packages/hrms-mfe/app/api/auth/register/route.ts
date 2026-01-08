import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getAuthApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
import { getAuthHeader } from '@/lib/api-route-helpers'
// API Configuration - Uses environment variables
// POST /api/auth/register - Register new employee
export async function POST(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()

    // Validate all required fields according to API specification
    const requiredFields = [
      'employee_id',
      'name',
      'email',
      'phone',
      'password',
      'role',
      'department',
      'designation',
      'joining_date'
    ]
    
    const missingFields = requiredFields.filter(field => !body[field] || body[field] === '')
    
    if (missingFields.length > 0) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Missing required fields',
          message: `Missing required fields: ${missingFields.join(', ')}`,
          missingFields
        },
        { status: 400 }
      )
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid email format',
          message: 'Email must be a valid email address'
        },
        { status: 400 }
      )
    }
    
    // Validate phone format (allows +, digits, spaces, hyphens, parentheses)
    const phoneRegex = /^\+?[\d\s-()]+$/
    if (!phoneRegex.test(body.phone)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid phone format',
          message: 'Phone must match pattern: ^\\+?[\\d\\s-()]+$'
        },
        { status: 400 }
      )
    }
    
    // Validate password length - Auth Service accepts min 6, HR Service requires min 8
    // Use min 8 for compatibility with both services
    if (body.password.length < 8 || body.password.length > 100) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid password length',
          message: 'Password must be between 8 and 100 characters'
        },
        { status: 400 }
      )
    }
    
    // Validate role - Backend only supports 5 roles: superadmin, admin, hr, manager, employee
    const validRoles = ['superadmin', 'admin', 'hr', 'manager', 'employee']
    const roleLower = body.role?.toLowerCase()?.trim()
    if (!roleLower || !validRoles.includes(roleLower)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid role',
          message: `Role must be one of: ${validRoles.join(', ')}`
        },
        { status: 400 }
      )
    }
    
    // Validate employee_id length
    if (body.employee_id.length > 20) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid employee_id length',
          message: 'Employee ID must be 20 characters or less'
        },
        { status: 400 }
      )
    }
    
    // Validate name length
    if (body.name.length > 100) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid name length',
          message: 'Name must be 100 characters or less'
        },
        { status: 400 }
      )
    }
    
    // Validate department - required and non-empty
    if (!body.department || body.department.trim() === '') {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Missing required field',
          message: 'Department is required and cannot be empty'
        },
        { status: 400 }
      )
    }
    if (body.department.length > 100) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid department length',
          message: 'Department must be 100 characters or less'
        },
        { status: 400 }
      )
    }
    
    // Validate designation - required and non-empty
    if (!body.designation || body.designation.trim() === '') {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Missing required field',
          message: 'Designation is required and cannot be empty'
        },
        { status: 400 }
      )
    }
    if (body.designation.length > 100) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid designation length',
          message: 'Designation must be 100 characters or less'
        },
        { status: 400 }
      )
    }
    
    // Validate joining_date - required and non-empty
    if (!body.joining_date || body.joining_date.trim() === '') {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Missing required field',
          message: 'Joining date is required and cannot be empty'
        },
        { status: 400 }
      )
    }
    // Validate date format (ISO 8601)
    const dateRegex = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d{3})?Z?)?$/
    if (!dateRegex.test(body.joining_date)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid date format',
          message: 'Joining date must be in ISO 8601 format (YYYY-MM-DD or YYYY-MM-DDTHH:mm:ss.sssZ)'
        },
        { status: 400 }
      )
    }
    
    // Validate optional fields if provided
    if (body.stores && !Array.isArray(body.stores)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid stores format',
          message: 'Stores must be an array of ObjectIds'
        },
        { status: 400 }
      )
    }
    
    if (body.reporting_manager && typeof body.reporting_manager !== 'string') {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid reporting_manager format',
          message: 'Reporting manager must be a valid ObjectId string'
        },
        { status: 400 }
      )
    }
    
    if (body.date_of_birth && !dateRegex.test(body.date_of_birth)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid date_of_birth format',
          message: 'Date of birth must be in ISO 8601 format'
        },
        { status: 400 }
      )
    }
    
    // Validate address object if provided
    if (body.address && typeof body.address === 'object') {
      const addressFields = ['street', 'city', 'state', 'country', 'pincode']
      const invalidFields = Object.keys(body.address).filter(key => !addressFields.includes(key))
      if (invalidFields.length > 0) {
        return NextResponse.json(
          { 
            success: false, 
            error: 'Invalid address fields',
            message: `Address contains invalid fields: ${invalidFields.join(', ')}. Valid fields: ${addressFields.join(', ')}`
          },
          { status: 400 }
        )
      }
    }
    
    // Validate emergency_contact object if provided
    if (body.emergency_contact && typeof body.emergency_contact === 'object') {
      if (body.emergency_contact.phone && !phoneRegex.test(body.emergency_contact.phone)) {
        return NextResponse.json(
          { 
            success: false, 
            error: 'Invalid emergency contact phone format',
            message: 'Emergency contact phone must match pattern: ^\\+?[\\d\\s-()]+$'
          },
          { status: 400 }
        )
      }
    }
    
    // Prepare request body - ensure employee_id is uppercase and role is normalized
    const requestBody = {
      ...body,
      employee_id: body.employee_id.toUpperCase(), // Automatically convert to uppercase
      email: body.email.toLowerCase(), // Automatically lowercased
      role: roleLower, // Use normalized role (lowercase, trimmed)
      // Address should be sent as object (not string) according to spec
      address: body.address && typeof body.address === 'object' ? body.address : undefined
    }

    // Try to register via backend API
    // According to API spec: POST /api/auth/register (PUBLIC - no auth required)
    const possibleEndpoints = [
        `${BACKEND_API_URL}/auth/register`, // Primary: Backend actual endpoint
        `${API_BASE_URL}/api/auth/register`,
        // Fallback: Try HR service if auth service doesn't have register endpoint
        `${getHrApiUrl()}/employees` // HR service create employee (requires auth)
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('🔍 Trying to register employee at backend endpoint:', backendUrl)
          console.log('📦 Request payload:', JSON.stringify(requestBody, null, 2))
          console.log('🔑 Role being sent:', requestBody.role)
          
          // Registration endpoint requires auth token (part of onboarding flow)
          // Get auth token from headers or cookies using helper function
          const authHeader = getAuthHeader(request)
          
          // Check if backend returned HTML (endpoint doesn't exist)
          // If /api/auth/register returns HTML, it means endpoint doesn't exist
          // According to API spec, /api/auth/register should be PUBLIC (no auth required)
          // But if it doesn't exist, we might need to use /api/hr/employees instead
          
          response = await fetch(backendUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'Host': 'api.etelios.com', // Add Host header for backend routing
              // Note: According to API spec, /api/auth/register is PUBLIC (no auth required)
              // But if endpoint doesn't exist, HR service endpoint requires auth
              ...(authHeader ? { 'Authorization': authHeader } : {})
            },
            body: JSON.stringify(requestBody),
            credentials: 'include',
            signal: AbortSignal.timeout(30000) // 30 second timeout (increased from 15s)
          })
          
          // Check if response is HTML (endpoint doesn't exist)
          const contentType = response.headers.get('content-type') || ''
          if (contentType.includes('text/html')) {
            const htmlText = await response.clone().text()
            console.warn(`⚠️ Backend returned HTML instead of JSON for ${backendUrl}`)
            console.warn(`HTML preview: ${htmlText.substring(0, 200)}`)
            console.warn(`This usually means the endpoint doesn't exist or there's a routing issue`)
            // Continue to next endpoint
            continue
          }

          if (response.ok) {
            const data = await response.json()
            console.log('✅ Successfully registered employee at backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Employee registered successfully'
            })
          } else {
            const errorData = await response.json().catch(() => ({}))
            console.warn(`❌ Backend API returned ${response.status} for ${backendUrl}:`, errorData)
            
            // If it's a 4xx error (client error), don't try other endpoints
            if (response.status >= 400 && response.status < 500) {
              // Handle 409 Conflict (email/employee_id already exists)
              if (response.status === 409) {
                return NextResponse.json({
                  success: false,
                  error: 'Conflict',
                  message: errorData.message || 'Email or Employee ID already exists',
                  details: errorData
                }, { status: 409 })
              }
              
              // Handle 401 Unauthorized - This means endpoint exists but needs auth
              if (response.status === 401) {
                console.warn('⚠️ Registration endpoint requires authentication. Checking if auth token is available...')
                console.warn('Auth header:', authHeader ? 'Present' : 'Missing')
                
                // If this is the first endpoint and auth is missing, try with auth from next iteration
                // But if auth is present and still 401, it means token is invalid
                if (!authHeader) {
                  console.warn('⚠️ No auth token provided. Registration endpoint requires authentication.')
                  // Continue to next endpoint which might not require auth
                  continue
                } else {
                  // Auth token was provided but still got 401 - token might be invalid
                  return NextResponse.json({
                    success: false,
                    error: 'Unauthorized',
                    message: errorData.message || 'Authentication failed. Please login with admin or HR role and try again.',
                    details: errorData,
                    hint: 'The registration endpoint requires a valid authentication token. Please ensure you are logged in with admin or HR role.'
                  }, { status: 401 })
                }
              }
              
              // Handle other 4xx errors
              return NextResponse.json({
                success: false,
                error: errorData.error || 'Registration failed',
                message: errorData.message || `Backend returned ${response.status}`,
                details: errorData
              }, { status: response.status })
            }
            
            // For 5xx errors, continue to next endpoint
            if (response.status >= 500) {
              console.warn(`⚠️ Backend returned ${response.status}, trying next endpoint...`)
              continue
            }
          }
        } catch (error) {
          lastError = error as Error
          console.warn('❌ Failed to register employee at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.warn(`All backend endpoints failed for registration, backend API unavailable. Last error:`, (lastError as Error)?.message)
      console.warn('Last error details:', {
        message: (lastError as Error)?.message,
        stack: (lastError as Error)?.stack,
        name: (lastError as Error)?.name
      })
    
    // Backend API unavailable, return error with more details
    return NextResponse.json(
      {
        success: false,
        error: 'Backend service unavailable',
        message: 'The backend service is currently unavailable. Please try again later.',
        fullResponse: {
          success: false,
          error: 'Backend service unavailable',
          message: 'The backend service is currently unavailable. Please try again later.',
          data: null
        },
        debug: {
          triedEndpoints: possibleEndpoints,
          lastError: (lastError as Error)?.message || 'Unknown error',
          backendUrl: BACKEND_API_URL,
          apiBaseUrl: API_BASE_URL
        }
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error registering employee:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to register employee', message: 'Internal server error' },
      { status: 500 }
    )
  }
}


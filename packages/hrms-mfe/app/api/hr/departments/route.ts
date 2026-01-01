import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only
import { getHrApiUrl } from '@/lib/api-config-helper'

/**
 * GET /api/hr/departments - Get departments list
 * Proxies to backend API
 */
export async function GET(request: NextRequest) {
  try {
    // Get HR API URL at runtime (environment variables available at runtime)
    const HR_API_URL = getHrApiUrl()
    const backendUrl = `${HR_API_URL}/departments`
    
    console.log('🔄 Fetching departments from backend:', backendUrl)
    
    const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')
    
    // Forward request to backend with better error handling
    // Note: Native fetch in Next.js doesn't support agent option
    // SSL certificate handling is done via NODE_TLS_REJECT_UNAUTHORIZED env var
    const response = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(authHeader ? { 'Authorization': authHeader } : {}),
      },
      signal: AbortSignal.timeout(30000), // 30 second timeout (increased for slow connections)
    })

    // Handle non-JSON responses
    let data: any
    const contentType = response.headers.get('content-type')
    
    if (contentType?.includes('application/json')) {
      data = await response.json()
    } else {
      const text = await response.text()
      console.error('❌ Backend returned non-JSON:', text.substring(0, 200))
      return NextResponse.json({
        success: false,
        error: 'Backend returned invalid response',
        message: `Backend returned ${response.status}: ${text.substring(0, 100)}`
      }, { status: response.status || 500 })
    }
    
    if (response.ok) {
      const departmentsData = data.data || data
      const departmentsArray = Array.isArray(departmentsData) ? departmentsData : []
      
      console.log('✅ [API /api/hr/departments] Successfully fetched departments from backend')
      console.log('📊 [API] Backend URL:', backendUrl)
      console.log('📊 [API] Response status:', response.status)
      console.log('📊 [API] Departments count:', departmentsArray.length)
      console.log('📊 [API] Department IDs:', departmentsArray.map((d: any) => d.id || d._id || 'No ID').slice(0, 10))
      console.log('📊 [API] Department names:', departmentsArray.map((d: any) => d.name || d.code || 'Unknown').slice(0, 10))
      
      if (departmentsArray.length > 0) {
        console.log('🔍 [API] First department sample from backend:', JSON.stringify(departmentsArray[0], null, 2))
        console.log('⚠️ [API] NOTE: All departments shown are from BACKEND API response, not frontend mock data.')
      } else {
        console.log('ℹ️ [API] No departments returned from backend (empty array)')
      }
      
      return NextResponse.json({
        success: true,
        data: departmentsArray,
        message: data.message || 'Departments retrieved successfully',
        _debug: {
          backendUrl,
          count: departmentsArray.length,
          source: 'backend-api'
        }
      })
    }
    
    console.error(`❌ Backend returned ${response.status}:`, data)
    return NextResponse.json({
      success: false,
      data: data.data || data,
      error: data.error || data.message,
      message: data.message || `Backend returned ${response.status}`
    }, { status: response.status })
  } catch (error: any) {
    console.error('❌ Error fetching departments:', error)
    console.error('Error details:', {
      message: error.message,
      name: error.name,
      stack: error.stack?.substring(0, 200)
    })
    
    // Check if it's the helper function error
    if (error.message?.includes('NEXT_PUBLIC_API_BASE_URL is not set')) {
      return NextResponse.json({
        success: false,
        error: 'API configuration error',
        message: 'NEXT_PUBLIC_API_BASE_URL is not set. Please set it in .env.local'
      }, { status: 500 })
    }
    
    // Check if it's a network/timeout error
    if (error.name === 'AbortError' || error.message?.includes('timeout') || error.message?.includes('fetch failed')) {
      return NextResponse.json({
        success: false,
        error: 'Backend connection failed',
        message: 'Unable to connect to backend. Please check if the backend server is running and accessible.'
      }, { status: 503 })
    }
    
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch departments',
      message: error.message || 'Unknown error'
    }, { status: 500 })
  }
}

/**
 * POST /api/hr/departments - Create new department
 * Proxies to backend API - REAL DATA ONLY
 */
export async function POST(request: NextRequest) {
  try {
    // Get HR API URL at runtime (environment variables available at runtime)
    const HR_API_URL = getHrApiUrl()
    const backendUrl = `${HR_API_URL}/departments`
    
    const body = await request.json()
    const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')
    
    console.log('🔄 Creating department at backend:', backendUrl)
    console.log('🔄 Request body:', JSON.stringify(body, null, 2))
    console.log('🔄 Auth header:', authHeader ? 'Present' : 'Missing')
    
    // Forward request to backend
    const response = await fetch(backendUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(authHeader ? { 'Authorization': authHeader } : {}),
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(30000), // 30 second timeout
    })
    
    console.log('🔄 Response status:', response.status)
    console.log('🔄 Response headers:', Object.fromEntries(response.headers.entries()))
    
    // Handle non-JSON responses
    let data: any
    const contentType = response.headers.get('content-type')
    
    if (contentType?.includes('application/json')) {
      data = await response.json()
    } else {
      const text = await response.text()
      console.error('❌ Backend returned non-JSON:', text.substring(0, 200))
      return NextResponse.json({
        success: false,
        error: 'Backend returned invalid response',
        message: `Backend returned ${response.status}: ${text.substring(0, 100)}`
      }, { status: response.status || 500 })
    }
    
    // Log full backend response for debugging
    if (!response.ok) {
      console.error(`[API Proxy] Backend error response (POST):`, {
        status: response.status,
        data: JSON.stringify(data, null, 2)
      })
    }
    
    if (response.ok) {
      console.log('✅ Successfully created department at backend')
      return NextResponse.json({
        success: true,
        data: data.data || data,
        message: data.message || 'Department created successfully',
      })
    }
    
    // Extract better error message
    let errorMessage = data.error || data.message || data.errorMessage
    if (response.status === 400) {
      errorMessage = data.error || data.message || 'Invalid request data'
    } else if (response.status === 409) {
      errorMessage = data.error || data.message || 'Department already exists'
    } else if (response.status >= 500) {
      errorMessage = data.error || data.message || 'An internal server error occurred in backend'
    }
    
    console.error(`❌ Backend returned ${response.status}:`, data)
    return NextResponse.json({
      success: false,
      data: data.data || data,
      error: errorMessage,
      message: data.message || `Backend returned ${response.status}`
    }, { status: response.status })
  } catch (error: any) {
    console.error('❌ Error creating department:', error)
    console.error('Error details:', {
      message: error.message,
      name: error.name,
      stack: error.stack?.substring(0, 200)
    })
    
    // Check if it's the helper function error
    if (error.message?.includes('NEXT_PUBLIC_API_BASE_URL is not set')) {
      return NextResponse.json({
        success: false,
        error: 'API configuration error',
        message: 'NEXT_PUBLIC_API_BASE_URL is not set. Please set it in .env.local'
      }, { status: 500 })
    }
    
    // Check if it's a network/timeout error
    if (error.name === 'AbortError' || error.message?.includes('timeout') || error.message?.includes('fetch failed')) {
      return NextResponse.json({
        success: false,
        error: 'Backend connection failed',
        message: 'Unable to connect to backend. Please check if the backend server is running and accessible.'
      }, { status: 503 })
    }
    
    return NextResponse.json({
      success: false,
      error: 'Failed to create department',
      message: error.message || 'Unknown error'
    }, { status: 500 })
  }
}

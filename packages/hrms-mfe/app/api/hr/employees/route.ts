import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only
import { getHrApiUrl } from '@/lib/api-config-helper'

// API Configuration - Helper function called at runtime (not module level)

/**
 * POST /api/hr/employees - Create new employee
 * Proxies to backend API
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Get HR API URL at runtime (environment variables available at runtime)
    const HR_API_URL = getHrApiUrl()
    
    // Get auth token from request headers
    const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')
    
    console.log(`[API Proxy] POST ${HR_API_URL}/employees`)
    
    // Forward request to backend
    const response = await fetch(`${HR_API_URL}/employees`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(authHeader ? { 'Authorization': authHeader } : {}),
      },
      body: JSON.stringify(body),
    })

    // Check if response is JSON before parsing
    const contentType = response.headers.get('content-type')
    const isJson = contentType?.includes('application/json')
    
    if (!isJson) {
      const text = await response.text()
      console.error(`[API Proxy] Non-JSON response from backend:`, {
        status: response.status,
        contentType,
        textPreview: text.substring(0, 200)
      })
      
      return NextResponse.json({
        success: false,
        error: 'Backend returned non-JSON response',
        message: `Server returned ${contentType || 'unknown content type'}. Backend may be unavailable or misconfigured.`
      }, { status: response.status || 500 })
    }

    const data = await response.json()
    
    return NextResponse.json({
      success: response.ok,
      data: data.data || data,
      message: data.message,
      error: response.ok ? undefined : (data.error || data.message || 'An internal server error occurred')
    }, { status: response.status })
  } catch (error: any) {
    console.error('[API Proxy] Detailed Error creating employee:', {
      name: error.name,
      message: error.message,
      code: error.code, // SSL errors: 'UNABLE_TO_VERIFY_LEAF_SIGNATURE', 'CERT_HAS_EXPIRED', etc.
      syscall: error.syscall,
      hostname: error.hostname,
      stack: error.stack?.substring(0, 500),
      HR_API_URL: HR_API_URL,
      backendUrl: backendUrl,
      env: {
        NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
        NODE_TLS_REJECT_UNAUTHORIZED: process.env.NODE_TLS_REJECT_UNAUTHORIZED
      }
    })
    
    // Check for SSL certificate errors
    if (error.code === 'UNABLE_TO_VERIFY_LEAF_SIGNATURE' || 
        error.code === 'CERT_HAS_EXPIRED' ||
        error.code === 'SELF_SIGNED_CERT_IN_CHAIN' ||
        error.code === 'DEPTH_ZERO_SELF_SIGNED_CERT' ||
        error.message?.includes('certificate') ||
        error.message?.includes('SSL') ||
        error.message?.includes('TLS')) {
      return NextResponse.json({
        success: false,
        error: 'SSL Certificate Error',
        message: `Backend SSL certificate validation failed (${error.code || error.message}). Set NODE_TLS_REJECT_UNAUTHORIZED=0 in .env.local and restart server.`,
        code: error.code,
        hint: 'Add NODE_TLS_REJECT_UNAUTHORIZED=0 to packages/hrms-mfe/.env.local'
      }, { status: 503 })
    }
    
    // Check if it's a network error (backend unreachable)
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      return NextResponse.json({
        success: false,
        error: 'Backend API is unavailable',
        message: 'Unable to connect to backend server. Please check if the backend is running.',
        code: error.code,
        hint: 'Check if https://98.70.245.87 is accessible'
      }, { status: 503 })
    }
    
    return NextResponse.json({
      success: false,
      error: 'Failed to create employee',
      message: error.message || 'An internal server error occurred',
      code: error.code,
      name: error.name
    }, { status: 500 })
  }
}

/**
 * GET /api/hr/employees - Get employees list
 * Proxies to backend API
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const queryString = searchParams.toString()
    
    // Get HR API URL at runtime (environment variables available at runtime)
    const HR_API_URL = getHrApiUrl()
    
    // Get auth token from request headers
    const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')
    
    // Forward request to backend
    const url = queryString ? `${HR_API_URL}/employees?${queryString}` : `${HR_API_URL}/employees`
    
    console.log(`[API Proxy] GET ${url}`)
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(authHeader ? { 'Authorization': authHeader } : {}),
      },
    })

    // Handle 401 Unauthorized before parsing (backend might return HTML)
    if (response.status === 401) {
      console.warn(`[API Proxy] 401 Unauthorized - Auth token may be missing or invalid`)
      return NextResponse.json({
        success: false,
        error: 'Authentication required',
        message: 'Please login to access this resource. Your session may have expired.',
        data: null
      }, { status: 401 })
    }
    
    // Handle 503 Service Unavailable
    if (response.status === 503) {
      console.warn(`[API Proxy] 503 Service Unavailable - Backend is down`)
      return NextResponse.json({
        success: false,
        error: 'Backend service unavailable',
        message: 'The backend service is currently unavailable. Please try again later.',
        data: null
      }, { status: 503 })
    }
    
    // Check if response is JSON before parsing
    const contentType = response.headers.get('content-type')
    const isJson = contentType?.includes('application/json')
    
    if (!isJson) {
      const text = await response.text()
      console.error(`[API Proxy] Non-JSON response from backend:`, {
        status: response.status,
        contentType,
        textPreview: text.substring(0, 200)
      })
      
      return NextResponse.json({
        success: false,
        error: 'Backend returned non-JSON response',
        message: `Server returned ${contentType || 'unknown content type'}`
      }, { status: response.status || 500 })
    }

    const data = await response.json()
    
    return NextResponse.json({
      success: response.ok,
      data: data.data || data,
      message: data.message,
      error: response.ok ? undefined : (data.error || data.message || 'An internal server error occurred')
    }, { status: response.status })
  } catch (error: any) {
    console.error('[API Proxy] Detailed Error fetching employees:', {
      name: error.name,
      message: error.message,
      code: error.code, // SSL errors: 'UNABLE_TO_VERIFY_LEAF_SIGNATURE', 'CERT_HAS_EXPIRED', etc.
      syscall: error.syscall,
      hostname: error.hostname,
      stack: error.stack?.substring(0, 500),
      HR_API_URL: HR_API_URL,
      url: url,
      env: {
        NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
        NODE_TLS_REJECT_UNAUTHORIZED: process.env.NODE_TLS_REJECT_UNAUTHORIZED
      }
    })
    
    // Check for SSL certificate errors
    if (error.code === 'UNABLE_TO_VERIFY_LEAF_SIGNATURE' || 
        error.code === 'CERT_HAS_EXPIRED' ||
        error.code === 'SELF_SIGNED_CERT_IN_CHAIN' ||
        error.code === 'DEPTH_ZERO_SELF_SIGNED_CERT' ||
        error.message?.includes('certificate') ||
        error.message?.includes('SSL') ||
        error.message?.includes('TLS')) {
      return NextResponse.json({
        success: false,
        error: 'SSL Certificate Error',
        message: `Backend SSL certificate validation failed (${error.code || error.message}). Set NODE_TLS_REJECT_UNAUTHORIZED=0 in .env.local and restart server.`,
        code: error.code,
        hint: 'Add NODE_TLS_REJECT_UNAUTHORIZED=0 to packages/hrms-mfe/.env.local'
      }, { status: 503 })
    }
    
    // Check if it's a network error (backend unreachable)
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      return NextResponse.json({
        success: false,
        error: 'Backend API is unavailable',
        message: 'Unable to connect to backend server. Please check if the backend is running.',
        code: error.code,
        hint: 'Check if https://98.70.245.87 is accessible'
      }, { status: 503 })
    }
    
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch employees',
      message: error.message || 'Unknown error',
      code: error.code,
      name: error.name
    }, { status: 500 })
  }
}


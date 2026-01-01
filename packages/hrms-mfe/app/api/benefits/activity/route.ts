import { NextRequest, NextResponse } from 'next/server'

import { getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration - Uses environment variables
// NO MOCK DATA - Real backend API only

export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const backendUrl = `${HRMS_API_URL}/benefits/activity`
    
    const authHeader = request.headers.get('authorization') || request.headers.get('Authorization')
    
    console.log('🔄 Fetching benefits activity from backend:', backendUrl)
    
    const response = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(authHeader ? { 'Authorization': authHeader } : {}),
      },
      signal: AbortSignal.timeout(10000)
    })

    // Handle non-JSON responses
    const contentType = response.headers.get('content-type')
    let data: any
    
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
      console.log('✅ Successfully fetched benefits activity from backend')
      return NextResponse.json({
        success: true,
        data: data.data || data,
        message: data.message || 'Benefits activity retrieved successfully'
      })
    }

    // Handle errors
    console.error(`❌ Backend returned ${response.status}:`, data)
    return NextResponse.json({
      success: false,
      error: data.error || data.message || 'Failed to fetch benefits activity',
      message: data.message || `Backend returned ${response.status}`
    }, { status: response.status })
  } catch (error) {
    console.error('Error fetching benefits activity:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch benefits activity' },
      { status: 500 }
    )
  }
}


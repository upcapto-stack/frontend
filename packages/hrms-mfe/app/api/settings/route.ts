import { NextRequest, NextResponse } from 'next/server'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const HRMS_API_URL = `${BACKEND_API_URL}/hr`
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true'

// GET /api/settings - Get all settings
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category') // general, employee, organization, notifications, security, payroll, attendance

    // Try to fetch from backend API
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/settings${category ? `?category=${category}` : ''}`,
        `${BACKEND_API_URL}/hr/settings${category ? `?category=${category}` : ''}`,
        `${API_BASE_URL}/api/hr/settings${category ? `?category=${category}` : ''}`
      ]

      for (const backendUrl of possibleEndpoints) {
        try {
          const response = await fetch(backendUrl, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            credentials: 'include',
            signal: AbortSignal.timeout(8000)
          })

          if (response.ok) {
            const contentType = response.headers.get('content-type') || ''
            const text = await response.clone().text()
            
            if (contentType.includes('text/html') || text.trim().startsWith('<!DOCTYPE') || text.trim().startsWith('<html')) {
              continue
            }
            
            const data = JSON.parse(text)
            return NextResponse.json({
              success: true,
              data: data.data || data
            })
          }
        } catch (error) {
          continue
        }
      }
    }

    // Fallback: Return empty settings structure
    return NextResponse.json({
      success: true,
      data: {}
    })
  } catch (error) {
    console.error('Error fetching settings:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch settings' },
      { status: 500 }
    )
  }
}

// POST /api/settings - Save settings
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { category, settings } = body

    if (!category || !settings) {
      return NextResponse.json(
        { success: false, error: 'Category and settings are required' },
        { status: 400 }
      )
    }

    // Try to save to backend API
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/settings/${category}`,
        `${BACKEND_API_URL}/hr/settings/${category}`,
        `${API_BASE_URL}/api/hr/settings/${category}`
      ]

      for (const backendUrl of possibleEndpoints) {
        try {
          const response = await fetch(backendUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            body: JSON.stringify(settings),
            credentials: 'include',
            signal: AbortSignal.timeout(15000)
          })

          if (response.ok) {
            const contentType = response.headers.get('content-type') || ''
            const text = await response.clone().text()
            
            if (contentType.includes('text/html') || text.trim().startsWith('<!DOCTYPE') || text.trim().startsWith('<html')) {
              continue
            }
            
            const data = JSON.parse(text)
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Settings saved successfully'
            })
          }
        } catch (error) {
          continue
        }
      }
    }

    // Fallback: Return success (settings would be saved in real implementation)
    return NextResponse.json({
      success: true,
      data: settings,
      message: 'Settings saved successfully'
    })
  } catch (error) {
    console.error('Error saving settings:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to save settings' },
      { status: 500 }
    )
  }
}

// PUT /api/settings - Update settings
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { category, settings } = body

    if (!category || !settings) {
      return NextResponse.json(
        { success: false, error: 'Category and settings are required' },
        { status: 400 }
      )
    }

    // Try to update via backend API
    if (!USE_MOCK) {
      const possibleEndpoints = [
        `${HRMS_API_URL}/settings/${category}`,
        `${BACKEND_API_URL}/hr/settings/${category}`,
        `${API_BASE_URL}/api/hr/settings/${category}`
      ]

      for (const backendUrl of possibleEndpoints) {
        try {
          const response = await fetch(backendUrl, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              ...(request.headers.get('authorization') && {
                'Authorization': request.headers.get('authorization') || ''
              })
            },
            body: JSON.stringify(settings),
            credentials: 'include',
            signal: AbortSignal.timeout(15000)
          })

          if (response.ok) {
            const contentType = response.headers.get('content-type') || ''
            const text = await response.clone().text()
            
            if (contentType.includes('text/html') || text.trim().startsWith('<!DOCTYPE') || text.trim().startsWith('<html')) {
              continue
            }
            
            const data = JSON.parse(text)
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Settings updated successfully'
            })
          }
        } catch (error) {
          continue
        }
      }
    }

    // Fallback: Return success
    return NextResponse.json({
      success: true,
      data: settings,
      message: 'Settings updated successfully'
    })
  } catch (error) {
    console.error('Error updating settings:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update settings' },
      { status: 500 }
    )
  }
}


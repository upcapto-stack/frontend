import { NextRequest, NextResponse } from 'next/server'

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration
// GET /api/settings - Get all settings
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category') // general, employee, organization, notifications, security, payroll, attendance

    // Try to fetch from backend API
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
            
            // Parse backend response - handle different response structures
            let settingsData = null
            if (data.data) {
              // If backend returns { data: { ... } }
              settingsData = data.data
            } else if (data.settings) {
              // If backend returns { settings: { ... } }
              settingsData = data.settings
            } else if (category && data[category]) {
              // If backend returns { general: { ... }, employee: { ... } }
              settingsData = data[category]
            } else {
              // Direct data object
              settingsData = data
            }
            
            return NextResponse.json({
              success: true,
              data: settingsData || {}
            })
          }
        } catch (error) {
          continue
        }
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch settings',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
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
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()
    const { category, settings } = body

    if (!category || !settings) {
      return NextResponse.json(
        { success: false, error: 'Category and settings are required' },
        { status: 400 }
      )
    }

    // Try to save to backend API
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
            
            // Parse backend response for save operation
            let savedData = null
            if (data.data) {
              savedData = data.data
            } else if (data.settings) {
              savedData = data.settings
            } else {
              savedData = data
            }
            
            return NextResponse.json({
              success: true,
              data: savedData || {},
              message: data.message || 'Settings saved successfully'
            })
          }
        } catch (error) {
          continue
        }
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to save settings',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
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
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()
    const { category, settings } = body

    if (!category || !settings) {
      return NextResponse.json(
        { success: false, error: 'Category and settings are required' },
        { status: 400 }
      )
    }

    // Try to update via backend API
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
            
            // Parse backend response for update operation
            let updatedData = null
            if (data.data) {
              updatedData = data.data
            } else if (data.settings) {
              updatedData = data.settings
            } else {
              updatedData = data
            }
            
            return NextResponse.json({
              success: true,
              data: updatedData || {},
              message: data.message || 'Settings updated successfully'
            })
          }
        } catch (error) {
          continue
        }
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update settings',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error updating settings:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update settings' },
      { status: 500 }
    )
  }
}


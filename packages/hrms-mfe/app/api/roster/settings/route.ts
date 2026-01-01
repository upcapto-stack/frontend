import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration
// Default roster settings structure
interface RosterSettings {
  storeId: string
  storeName?: string
  minimumRequired: number
  maximumAllowed: number
  shiftRequirements: {
    morning: { min: number; max: number }
    evening: { min: number; max: number }
    night: { min: number; max: number }
  }
  utilizationRules: {
    enableAutoAllocation: boolean
    allowCrossStoreTransfer: boolean
    priorityLevel: 'low' | 'medium' | 'high'
    peakHoursMultiplier: number
    weekendMultiplier: number
  }
  businessHours: {
    openingTime: string
    closingTime: string
    workingDays: string[] // ['Monday', 'Tuesday', ...]
  }
  storeType?: 'retail' | 'warehouse' | 'office' | 'outlet' | 'flagship'
  updatedAt?: string
  updatedBy?: string
}

// GET /api/roster/settings - Get roster settings (all stores or specific store)
export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const { searchParams } = new URL(request.url)
    const storeId = searchParams.get('storeId')

    // Try to fetch from backend API
    const queryParams = new URLSearchParams()
      if (storeId) queryParams.set('storeId', storeId)

      const possibleEndpoints = [
        `${HRMS_API_URL}/roster/settings?${queryParams.toString()}`,
        `${BACKEND_API_URL}/hr/roster/settings?${queryParams.toString()}`,
        `${API_BASE_URL}/api/hr/roster/settings?${queryParams.toString()}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to fetch roster settings from backend endpoint')
          
          response = await fetch(backendUrl, {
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
            // Check if response is JSON before parsing
            const contentType = response.headers.get('content-type') || ''
            const text = await response.clone().text()
            
            if (contentType.includes('text/html') || text.trim().startsWith('<!DOCTYPE') || text.trim().startsWith('<html')) {
              console.warn(`Backend API returned HTML instead of JSON for backend endpoint`)
              continue
            }
            
            const data = JSON.parse(text)
            console.log('✅ Successfully fetched roster settings from backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data
            })
          } else {
            // Check if error response is HTML
            const contentType = response.headers.get('content-type') || ''
            if (contentType.includes('text/html')) {
              console.warn(`Backend API returned HTML error page (${response.status}) for backend endpoint`)
              continue
            }
            console.warn(`Backend API returned ${response.status} for backend endpoint`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to fetch from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.error(`All backend endpoints failed for roster settings. Last error:`, (lastError as Error)?.message)
    
    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch roster settings',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching roster settings:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch roster settings' },
      { status: 500 }
    )
  }
}

// POST /api/roster/settings - Create or update roster settings for a store
export async function POST(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()
    
    if (!body.storeId) {
      return NextResponse.json(
        { success: false, error: 'Store ID is required' },
        { status: 400 }
      )
    }

    // Validate required fields
    if (body.minimumRequired === undefined || body.minimumRequired < 1) {
      return NextResponse.json(
        { success: false, error: 'Minimum required staff must be at least 1' },
        { status: 400 }
      )
    }

    // Try to save to backend API
    const possibleEndpoints = [
        `${HRMS_API_URL}/roster/settings`,
        `${BACKEND_API_URL}/hr/roster/settings`,
        `${API_BASE_URL}/api/hr/roster/settings`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to save roster settings to backend endpoint')
          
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
            signal: AbortSignal.timeout(15000)
          })

          if (response.ok) {
            // Check if response is JSON before parsing
            const contentType = response.headers.get('content-type') || ''
            const text = await response.clone().text()
            
            if (contentType.includes('text/html') || text.trim().startsWith('<!DOCTYPE') || text.trim().startsWith('<html')) {
              console.warn(`Backend API returned HTML instead of JSON for backend endpoint`)
              continue
            }
            
            const data = JSON.parse(text)
            console.log('✅ Successfully saved roster settings to backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Roster settings saved successfully'
            })
          } else {
            // Check if error response is HTML
            const contentType = response.headers.get('content-type') || ''
            if (contentType.includes('text/html')) {
              console.warn(`Backend API returned HTML error page (${response.status}) for backend endpoint`)
              continue
            }
            console.warn(`Backend API returned ${response.status} for backend endpoint`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to save to backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.error(`All backend endpoints failed for roster settings save. Last error:`, (lastError as Error)?.message)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to save roster settings to backend',
          message: (lastError as Error)?.message || 'Backend API is not available'
        },
        { status: 503 }
      )
  } catch (error) {
    console.error('Error saving roster settings:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to save roster settings' },
      { status: 500 }
    )
  }
}

// PUT /api/roster/settings - Update roster settings
export async function PUT(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const BACKEND_API_URL = getBackendApiUrl()
    const API_BASE_URL = getApiBaseUrl()
    const body = await request.json()
    
    if (!body.storeId) {
      return NextResponse.json(
        { success: false, error: 'Store ID is required' },
        { status: 400 }
      )
    }

    // Try to update via backend API
    const possibleEndpoints = [
        `${HRMS_API_URL}/roster/settings/${body.storeId}`,
        `${BACKEND_API_URL}/hr/roster/settings/${body.storeId}`,
        `${API_BASE_URL}/api/hr/roster/settings/${body.storeId}`
      ]

      let response: Response | null = null
      let lastError: Error | null = null

      for (const backendUrl of possibleEndpoints) {
        try {
          console.log('Trying to update roster settings at backend endpoint')
          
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
            signal: AbortSignal.timeout(15000)
          })

          if (response.ok) {
            // Check if response is JSON before parsing
            const contentType = response.headers.get('content-type') || ''
            const text = await response.clone().text()
            
            if (contentType.includes('text/html') || text.trim().startsWith('<!DOCTYPE') || text.trim().startsWith('<html')) {
              console.warn(`Backend API returned HTML instead of JSON for backend endpoint`)
              continue
            }
            
            const data = JSON.parse(text)
            console.log('✅ Successfully updated roster settings at backend endpoint')
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: data.message || 'Roster settings updated successfully'
            })
          } else {
            // Check if error response is HTML
            const contentType = response.headers.get('content-type') || ''
            if (contentType.includes('text/html')) {
              console.warn(`Backend API returned HTML error page (${response.status}) for backend endpoint`)
              continue
            }
            console.warn(`Backend API returned ${response.status} for backend endpoint`)
          }
        } catch (error) {
          lastError = error as Error
          console.warn('Failed to update at backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

      console.error(`All backend endpoints failed for roster settings update. Last error:`, (lastError as Error)?.message)
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to update roster settings in backend',
          message: (lastError as Error)?.message || 'Backend API is not available'
        },
        { status: 503 }
      )
  } catch (error) {
    console.error('Error updating roster settings:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update roster settings' },
      { status: 500 }
    )
  }
}


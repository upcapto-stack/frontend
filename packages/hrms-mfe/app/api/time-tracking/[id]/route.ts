import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// API Configuration - Uses environment variables
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const { id } = await params

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Entry ID is required' },
        { status: 400 }
      )
    }

    // Try to fetch from real backend API first
    try {
        const backendUrl = `${HRMS_API_URL}/time-tracking/${id}`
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
          const result = await response.json()
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Time tracking entry retrieved successfully'
          })
        }
      } catch (backendError) {
        console.error('Backend API call failed:', backendError)
        // Backend API unavailable, return error
        return NextResponse.json(
          {
            success: false,
            error: 'Failed to fetch time tracking entry',
            message: 'Backend API is unavailable. Please try again later.'
          },
          { status: 503 }
        )
      }
  } catch (error) {
    console.error('Error fetching time tracking entry:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch time tracking entry' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const HRMS_API_URL = getHrApiUrl()
    const { id } = await params

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Entry ID is required' },
        { status: 400 }
      )
    }

    // Try to delete from real backend API first
    try {
        const backendUrl = `${HRMS_API_URL}/time-tracking/${id}`
        const response = await fetch(backendUrl, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            ...(request.headers.get('authorization') && {
              'Authorization': request.headers.get('authorization') || ''
            })
          },
          credentials: 'include'
        })

        if (response.ok) {
          const result = await response.json()
          return NextResponse.json({
            success: true,
            data: result.data || result,
            message: result.message || 'Time tracking entry deleted successfully'
          })
        }
      } catch (backendError) {
        console.error('Backend API call failed:', backendError)
        // Backend API unavailable, return error
        return NextResponse.json(
          {
            success: false,
            error: 'Failed to delete time tracking entry',
            message: 'Backend API is unavailable. Please try again later.'
          },
          { status: 503 }
        )
      }
  } catch (error) {
    console.error('Error deleting time tracking entry:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete time tracking entry' },
      { status: 500 }
    )
  }
}


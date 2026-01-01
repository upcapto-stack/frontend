import { NextRequest, NextResponse } from 'next/server'
// NO MOCK DATA - Real backend API only

import { getApiBaseUrl, getBackendApiUrl, getHrApiUrl } from '@/lib/api-config-helper'
// Mock data
const mockExports = [
  {
    id: '1',
    exportType: 'epf',
    period: '2024-03',
    status: 'generated',
    fileName: 'EPF_ECR_2024-03.txt',
    filePath: '#',
    recordCount: 1250,
    createdAt: '2024-03-31',
    generatedAt: '2024-03-31'
  },
  {
    id: '2',
    exportType: 'esic',
    period: '2024-03',
    status: 'generated',
    fileName: 'ESIC_2024-03.txt',
    filePath: '#',
    recordCount: 1250,
    createdAt: '2024-03-31',
    generatedAt: '2024-03-31'
  }
]

export async function GET(request: NextRequest) {
  try {
    // Get API URL at runtime (environment variables available at runtime)
    const BACKEND_API_URL = getBackendApiUrl()
    const possibleEndpoints = [
        `${HR_API_URL}/statutory/exports`,
        `${BACKEND_API_URL}/hr/statutory/exports`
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
            const data = await response.json()
            return NextResponse.json({
              success: true,
              data: data.data || data,
              message: 'Exports fetched successfully'
            })
          }
        } catch (error) {
          console.warn('Failed to fetch exports from backend endpoint:', error instanceof Error ? error.message : 'Unknown error')
          continue
        }
      }

    // Backend API unavailable, return error
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch exports',
        message: 'Backend API is unavailable. Please try again later.'
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Error fetching exports:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch exports', message: 'Internal server error' },
      { status: 500 }
    )
  }
}

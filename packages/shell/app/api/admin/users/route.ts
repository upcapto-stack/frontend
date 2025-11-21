import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

export async function GET(request: NextRequest) {
  try {
    const possibleEndpoints = [
      `${ADMIN_API_URL}/users`,
      `${BACKEND_API_URL}/admin/users`,
      `${API_BASE_URL}/api/admin/users`
    ]
    let response: Response | null = null
    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json', ...(request.headers.get('authorization') && { 'Authorization': request.headers.get('authorization') || '' }) },
          credentials: 'include',
          signal: AbortSignal.timeout(10000)
        })
        if (response.ok) {
          const data = await response.json()
          return NextResponse.json(data.data || data)
        }
      } catch (error) { continue }
    }
    return NextResponse.json({ success: false, error: 'Failed to fetch admin users from backend', message: 'Backend API is unavailable. Please try again later.' }, { status: 503 })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch admin users', message: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const possibleEndpoints = [`${ADMIN_API_URL}/users`, `${BACKEND_API_URL}/admin/users`, `${API_BASE_URL}/api/admin/users`]
    let response: Response | null = null
    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', ...(request.headers.get('authorization') && { 'Authorization': request.headers.get('authorization') || '' }) },
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })
        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({ success: true, data: data.data || data, message: data.message || 'Admin user created successfully' }, { status: 201 })
        }
      } catch (error) { continue }
    }
    return NextResponse.json({ success: false, error: 'Failed to create admin user in backend', message: 'Backend API is unavailable. Please try again later.' }, { status: 503 })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to create admin user', message: 'Internal server error' }, { status: 500 })
  }
}


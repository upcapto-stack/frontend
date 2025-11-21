import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net'
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const ADMIN_API_URL = `${BACKEND_API_URL}/admin`

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const possibleEndpoints = [`${ADMIN_API_URL}/users/${id}`, `${BACKEND_API_URL}/admin/users/${id}`, `${API_BASE_URL}/api/admin/users/${id}`]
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
          return NextResponse.json({ success: true, data: data.data || data })
        } else if (response.status === 404) {
          return NextResponse.json({ success: false, error: `Admin user with ID ${id} not found` }, { status: 404 })
        }
      } catch (error) { continue }
    }
    return NextResponse.json({ success: false, error: 'Failed to fetch admin user from backend', message: 'Backend API is unavailable. Please try again later.' }, { status: 503 })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch admin user', message: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()
    const possibleEndpoints = [`${ADMIN_API_URL}/users/${id}`, `${BACKEND_API_URL}/admin/users/${id}`, `${API_BASE_URL}/api/admin/users/${id}`]
    let response: Response | null = null
    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', ...(request.headers.get('authorization') && { 'Authorization': request.headers.get('authorization') || '' }) },
          body: JSON.stringify(body),
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })
        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({ success: true, data: data.data || data, message: data.message || 'Admin user updated successfully' })
        } else if (response.status === 404) {
          return NextResponse.json({ success: false, error: `Admin user with ID ${id} not found` }, { status: 404 })
        }
      } catch (error) { continue }
    }
    return NextResponse.json({ success: false, error: 'Failed to update admin user in backend', message: 'Backend API is unavailable. Please try again later.' }, { status: 503 })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update admin user', message: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const possibleEndpoints = [`${ADMIN_API_URL}/users/${id}`, `${BACKEND_API_URL}/admin/users/${id}`, `${API_BASE_URL}/api/admin/users/${id}`]
    let response: Response | null = null
    for (const backendUrl of possibleEndpoints) {
      try {
        response = await fetch(backendUrl, {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json', ...(request.headers.get('authorization') && { 'Authorization': request.headers.get('authorization') || '' }) },
          credentials: 'include',
          signal: AbortSignal.timeout(15000)
        })
        if (response.ok) {
          return NextResponse.json({ success: true, message: 'Admin user deleted successfully' })
        } else if (response.status === 404) {
          return NextResponse.json({ success: false, error: `Admin user with ID ${id} not found` }, { status: 404 })
        }
      } catch (error) { continue }
    }
    return NextResponse.json({ success: false, error: 'Failed to delete admin user in backend', message: 'Backend API is unavailable. Please try again later.' }, { status: 503 })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to delete admin user', message: 'Internal server error' }, { status: 500 })
  }
}


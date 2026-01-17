import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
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

    // Safety: disallow creation of platform-level super-admins via UI/API calls
    // Super-admins must be created via a seed process. Allow only when an
    // explicit seed header is present or the server env flag is enabled.
    const requestedRole = (body?.role || body?.user?.role || '').toString()
    const normalizedRole = requestedRole.toLowerCase().replace(/_/g, '-')
    const seedHeader = (request.headers.get('x-seed-creation') || '').toString().toLowerCase()
    const allowSeed = process.env.ALLOW_SEED_SUPERADMIN === 'true' || seedHeader === 'true' || seedHeader === '1'

    if (normalizedRole === 'super-admin' || normalizedRole === 'superadmin') {
      if (!allowSeed) {
        return NextResponse.json(
          {
            success: false,
            error: 'FORBIDDEN',
            message: 'Creation of super-admin accounts via the application is forbidden. Super-admin must be seeded using an admin-only seed process.'
          },
          { status: 403 }
        )
      }
      // If allowed (seed), log an audit hint
      console.warn('⚠️ Super-admin creation allowed via seed header or env flag')
    }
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


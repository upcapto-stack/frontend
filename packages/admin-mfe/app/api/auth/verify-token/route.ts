import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ''
const BACKEND_API_URL = API_BASE_URL.endsWith('/api') ? API_BASE_URL : `${API_BASE_URL}/api`
const AUTH_API_URL = `${BACKEND_API_URL}/auth`

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const token = body.token
    if (!token) {
      return NextResponse.json({ success: false, message: 'Token required' }, { status: 400 })
    }

    // Try profile/verify endpoints
    const possible = [
      `${AUTH_API_URL}/profile`,
      `${AUTH_API_URL}/me`,
      `${AUTH_API_URL}/verify-token`,
      `${BACKEND_API_URL}/auth/profile`,
      `${BACKEND_API_URL}/auth/me`
    ]

    for (const endpoint of possible) {
      try {
        const res = await fetch(endpoint, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json'
          },
          signal: AbortSignal.timeout(5000)
        })

        if (res.ok) {
          const result = await res.json()
          const user = result.data || result.user || result
          return NextResponse.json({ success: true, user })
        }
      } catch (e) {
        continue
      }
    }

    return NextResponse.json({ success: false, message: 'Token validation failed' }, { status: 401 })
  } catch (e) {
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 })
  }
}

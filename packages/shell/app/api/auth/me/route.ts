import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { proxyShellAuthMeGet } from '@/lib/shell-auth-me-proxy'

// GET /api/auth/me — token: prefer Authorization Bearer (Zustand / in-memory), then access_token cookie.
export async function GET(request: NextRequest) {
  try {
    return await proxyShellAuthMeGet(request)
  } catch (error) {
    console.error('Error in /api/auth/me:', error)
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  }
}

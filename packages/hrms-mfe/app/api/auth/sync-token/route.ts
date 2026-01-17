import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

function isProbablyJwt(token: string | null | undefined): token is string {
  if (!token) return false
  if (token.startsWith('mock_') || token.startsWith('mock_access_token_')) return false
  const parts = token.split('.')
  return parts.length === 3 && token.length > 20
}

/**
 * POST /api/auth/sync-token
 * Sets HttpOnly cookies for HRMS origin so middleware can authenticate subsequent navigations.
 *
 * Body: { accessToken: string, refreshToken?: string }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({} as any))
    const accessToken = body?.accessToken
    const refreshToken = body?.refreshToken

    if (!isProbablyJwt(accessToken)) {
      return NextResponse.json({ success: false, error: 'Invalid accessToken' }, { status: 400 })
    }

    const isProduction = process.env.NODE_ENV === 'production'
    const host = request.headers.get('host') || ''
    const isLocalhost = host.includes('localhost') || host.includes('127.0.0.1')
    const isSecure = (process.env.NEXT_PUBLIC_COOKIE_SECURE === 'true' || isProduction) && !isLocalhost
    const sameSite: 'lax' | 'strict' | 'none' = isLocalhost ? 'lax' : (isProduction ? 'strict' : 'lax')

    const res = NextResponse.json({ success: true })

    // 7 days cookie lifetime (token refresh handles real expiry)
    const maxAge = 7 * 24 * 60 * 60

    res.cookies.set('access_token', accessToken, {
      path: '/',
      httpOnly: true,
      secure: isSecure,
      sameSite,
      maxAge,
    })

    if (isProbablyJwt(refreshToken)) {
      res.cookies.set('refresh_token', refreshToken, {
        path: '/',
        httpOnly: true,
        secure: isSecure,
        sameSite,
        maxAge: 30 * 24 * 60 * 60,
      })
    }

    // Optional non-HttpOnly marker for troubleshooting (dev/local only)
    if (!isProduction || isLocalhost) {
      res.cookies.set('access_token_check', 'set', {
        path: '/',
        httpOnly: false,
        secure: isSecure,
        sameSite,
        maxAge: 60,
      })
    }

    return res
  } catch (e) {
    return NextResponse.json({ success: false, error: 'Failed to sync token' }, { status: 500 })
  }
}


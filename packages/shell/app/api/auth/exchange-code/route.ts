/**
 * @file Token Exchange API - Backend Token Transfer
 * @purpose Secure one-time token exchange without exposing tokens in URLs
 * 
 * FORENSIC ANALYSIS FIX: Section 6 - Token Transfer & Security
 * 
 * ARCHITECTURE:
 * 1. Shell generates one-time exchange code (UUID)
 * 2. Shell stores code→token mapping in memory/Redis (60s TTL)
 * 3. Shell navigates to MFE with: ?exchange_code=abc-123
 * 4. MFE calls this API: POST /api/auth/exchange-code {code}
 * 5. API returns token (one-time use, code deleted after)
 * 6. MFE stores token in httpOnly cookie
 * 7. NO tokens in URLs, NO tokens in history
 */

import { NextRequest, NextResponse } from 'next/server'
import { headers } from 'next/headers'

// In-memory store for token exchange codes
// In production, use Redis with TTL
const exchangeCodeStore = new Map<string, {
  token: string
  refreshToken?: string
  user?: any
  expiresAt: number
  used: boolean
}>()

// Cleanup expired codes every minute
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    const now = Date.now()
    for (const [code, data] of exchangeCodeStore.entries()) {
      if (data.expiresAt < now || data.used) {
        exchangeCodeStore.delete(code)
      }
    }
  }, 60000)
}

/**
 * POST /api/auth/exchange-code
 * Exchange one-time code for authentication tokens
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { code } = body

    if (!code || typeof code !== 'string') {
      return NextResponse.json(
        { error: 'Invalid exchange code' },
        { status: 400 }
      )
    }

    // Retrieve token data from store
    const tokenData = exchangeCodeStore.get(code)

    if (!tokenData) {
      console.warn('⚠️ [TokenExchange] Code not found or already used:', code.substring(0, 10))
      return NextResponse.json(
        { error: 'Exchange code not found or expired' },
        { status: 404 }
      )
    }

    // Check expiration
    if (tokenData.expiresAt < Date.now()) {
      exchangeCodeStore.delete(code)
      return NextResponse.json(
        { error: 'Exchange code expired' },
        { status: 410 }
      )
    }

    // Check if already used
    if (tokenData.used) {
      exchangeCodeStore.delete(code)
      return NextResponse.json(
        { error: 'Exchange code already used' },
        { status: 410 }
      )
    }

    // Mark as used and schedule deletion
    tokenData.used = true
    setTimeout(() => {
      exchangeCodeStore.delete(code)
    }, 5000) // Delete after 5 seconds

    console.log('✅ [TokenExchange] Code exchanged successfully')

    return NextResponse.json({
      token: tokenData.token,
      refreshToken: tokenData.refreshToken,
      user: tokenData.user,
    })
  } catch (error) {
    console.error('❌ [TokenExchange] Error processing request:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

/**
 * Store token with one-time exchange code
 * Called by Shell before navigation to MFE
 */
export function storeTokenForExchange(
  token: string,
  refreshToken?: string,
  user?: any
): string {
  // Generate secure random code
  const code = `exc_${crypto.randomUUID()}`
  
  // Store with 60 second expiration
  exchangeCodeStore.set(code, {
    token,
    refreshToken,
    user,
    expiresAt: Date.now() + 60000, // 60 seconds
    used: false,
  })

  console.log('🔐 [TokenExchange] Token stored with exchange code (expires in 60s)')
  
  return code
}

/**
 * GET /api/auth/exchange-code/health
 * Health check endpoint
 */
export async function GET() {
  return NextResponse.json({
    status: 'ok',
    activeCodesCount: exchangeCodeStore.size,
    timestamp: new Date().toISOString(),
  })
}

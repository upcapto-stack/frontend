/**
 * @file Token Exchange API - Backend Token Transfer
 */

import { NextRequest, NextResponse } from 'next/server'
import { getExchangeCodeStore } from '@/lib/token-exchange-store'

export async function POST(request: NextRequest) {
  const exchangeCodeStore = getExchangeCodeStore()
  try {
    const body = await request.json()
    const { code } = body

    if (!code || typeof code !== 'string') {
      return NextResponse.json({ error: 'Invalid exchange code' }, { status: 400 })
    }

    const tokenData = exchangeCodeStore.get(code)

    if (!tokenData) {
      console.warn('⚠️ [TokenExchange] Code not found or already used:', code.substring(0, 10))
      return NextResponse.json({ error: 'Exchange code not found or expired' }, { status: 404 })
    }

    if (tokenData.expiresAt < Date.now()) {
      exchangeCodeStore.delete(code)
      return NextResponse.json({ error: 'Exchange code expired' }, { status: 410 })
    }

    if (tokenData.used) {
      exchangeCodeStore.delete(code)
      return NextResponse.json({ error: 'Exchange code already used' }, { status: 410 })
    }

    tokenData.used = true
    setTimeout(() => {
      exchangeCodeStore.delete(code)
    }, 5000)

    return NextResponse.json({
      token: tokenData.token,
      refreshToken: tokenData.refreshToken,
      user: tokenData.user,
    })
  } catch (error) {
    console.error('❌ [TokenExchange] Error processing request:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET() {
  const exchangeCodeStore = getExchangeCodeStore()
  return NextResponse.json({
    status: 'ok',
    activeCodesCount: exchangeCodeStore.size,
    timestamp: new Date().toISOString(),
  })
}

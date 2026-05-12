import type { NextRequest } from 'next/server'
import { shellBffRelayWriteJsonSequential, shellBffBackendUrlPair } from '@/lib/shell-bff-json-relay'

export async function POST(request: NextRequest) {
  const body = await request.json()
  const [url1, url2] = shellBffBackendUrlPair('auth/verify-2fa')
  return shellBffRelayWriteJsonSequential(request, 'POST', [url1, url2], body, {
    unavailableLabel: 'Failed to verify 2FA code via backend',
    internalLabel: 'Failed to verify 2FA code',
  })
}

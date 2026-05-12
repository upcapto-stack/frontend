import type { NextRequest } from 'next/server'
import { shellBffRelayWriteJsonSequential, shellBffBackendUrlPair } from '@/lib/shell-bff-json-relay'

export async function POST(request: NextRequest) {
  const body = await request.json()
  const [url1, url2] = shellBffBackendUrlPair('auth/2fa/method')
  return shellBffRelayWriteJsonSequential(request, 'POST', [url1, url2], body, {
    unavailableLabel: 'Failed to switch 2FA method via backend',
    internalLabel: 'Failed to switch 2FA method',
  })
}

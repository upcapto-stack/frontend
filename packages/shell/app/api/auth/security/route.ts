import type { NextRequest } from 'next/server'
import {
  shellBffRelayGetJsonTwoCandidates,
  shellBffRelayWriteJsonSequential,
  shellBffBackendUrlPair,
} from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetJsonTwoCandidates(request, 'auth/security', {
    unavailableLabel: 'Failed to fetch security settings from backend',
    internalLabel: 'Failed to fetch security settings',
  })
}

export async function PATCH(request: NextRequest) {
  const body = await request.json()
  const [url1, url2] = shellBffBackendUrlPair('auth/security')
  return shellBffRelayWriteJsonSequential(request, 'PATCH', [url1, url2], body, {
    unavailableLabel: 'Failed to save security settings to backend',
    internalLabel: 'Failed to save security settings',
  })
}

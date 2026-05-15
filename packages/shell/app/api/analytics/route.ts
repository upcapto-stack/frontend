import type { NextRequest } from 'next/server'
import { shellBffRelayGetJsonTwoCandidates } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetJsonTwoCandidates(request, 'analytics', {
    unavailableLabel: 'Failed to fetch analytics from backend',
    internalLabel: 'Failed to fetch analytics',
  })
}

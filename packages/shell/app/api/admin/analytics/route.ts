import type { NextRequest } from 'next/server'
import { shellBffRelayGetJsonTwoCandidates } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetJsonTwoCandidates(request, 'admin/analytics', {
    unavailableLabel: 'Failed to fetch admin analytics from backend',
    internalLabel: 'Failed to fetch admin analytics',
  })
}

import type { NextRequest } from 'next/server'
import { shellBffRelayGetJsonTwoCandidates } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetJsonTwoCandidates(request, 'auth/activity', {
    unavailableLabel: 'Failed to fetch user activity from backend',
    internalLabel: 'Failed to fetch user activity',
  })
}

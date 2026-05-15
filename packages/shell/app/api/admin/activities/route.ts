import type { NextRequest } from 'next/server'
import { shellBffRelayGetJsonTwoCandidates } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetJsonTwoCandidates(request, 'admin/activities', {
    unavailableLabel: 'Failed to fetch admin activities from backend',
    internalLabel: 'Failed to fetch admin activities',
  })
}

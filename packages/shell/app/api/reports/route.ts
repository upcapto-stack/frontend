import type { NextRequest } from 'next/server'
import { shellBffRelayGetJsonTwoCandidates } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetJsonTwoCandidates(request, 'reports', {
    unavailableLabel: 'Failed to fetch reports from backend',
    internalLabel: 'Failed to fetch reports',
  })
}

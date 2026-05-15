import type { NextRequest } from 'next/server'
import { shellBffRelayGetJsonTwoCandidates } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetJsonTwoCandidates(request, 'audit', {
    unavailableLabel: 'Failed to fetch audit from backend',
    internalLabel: 'Failed to fetch audit',
  })
}

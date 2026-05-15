import type { NextRequest } from 'next/server'
import { shellBffRelayGetJsonTwoCandidates } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetJsonTwoCandidates(request, 'admin/permissions', {
    unavailableLabel: 'Failed to fetch permissions from backend',
    internalLabel: 'Failed to fetch permissions',
  })
}

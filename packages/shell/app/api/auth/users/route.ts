import type { NextRequest } from 'next/server'
import { shellBffRelayGetJsonTwoCandidates } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetJsonTwoCandidates(request, 'auth/users', {
    unavailableLabel: 'Failed to fetch users from backend',
    internalLabel: 'Failed to fetch users',
  })
}

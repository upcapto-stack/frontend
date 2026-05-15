import type { NextRequest } from 'next/server'
import { shellBffRelayGetJsonTwoCandidates } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetJsonTwoCandidates(request, 'admin/companies', {
    unavailableLabel: 'Failed to fetch companies from backend',
    internalLabel: 'Failed to fetch companies',
  })
}

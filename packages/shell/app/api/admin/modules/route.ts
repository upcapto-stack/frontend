import type { NextRequest } from 'next/server'
import { shellBffRelayGetJsonTwoCandidates } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetJsonTwoCandidates(request, 'admin/modules', {
    unavailableLabel: 'Failed to fetch modules from backend',
    internalLabel: 'Failed to fetch modules',
  })
}

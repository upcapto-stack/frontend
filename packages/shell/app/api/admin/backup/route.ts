import type { NextRequest } from 'next/server'
import { shellBffRelayGetJsonTwoCandidates } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetJsonTwoCandidates(request, 'admin/backup', {
    unavailableLabel: 'Failed to fetch backup status from backend',
    internalLabel: 'Failed to fetch backup status',
  })
}

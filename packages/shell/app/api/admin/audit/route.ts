import type { NextRequest } from 'next/server'
import { shellBffRelayGetJsonTwoCandidates } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetJsonTwoCandidates(request, 'admin/audit', {
    unavailableLabel: 'Failed to fetch audit logs from backend',
    internalLabel: 'Failed to fetch audit logs',
  })
}

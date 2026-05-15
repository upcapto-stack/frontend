import type { NextRequest } from 'next/server'
import { shellBffRelayGetJsonSequential, shellBffUserPermissionsProbeUrls } from '@/lib/shell-bff-json-relay'
import { shellJsonUpstreamHeaders } from '@/lib/shell-upstream-auth'

export async function GET(request: NextRequest) {
  return shellBffRelayGetJsonSequential(
    request,
    shellBffUserPermissionsProbeUrls(),
    {
      unavailableLabel: 'Failed to fetch permissions from backend',
      internalLabel: 'Failed to fetch permissions',
    },
    {
      headersBase: shellJsonUpstreamHeaders(request),
      mapBody: (raw) => ({
        success: true,
        data: (raw as { data?: unknown }).data ?? raw,
        message: (raw as { message?: string }).message || 'Permissions retrieved successfully',
      }),
    }
  )
}

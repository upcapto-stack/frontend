import type { NextRequest } from 'next/server'
import {
  shellBffBackendUrlPair,
  shellBffRelayGetJsonTwoCandidates,
  shellBffRelayWriteJsonSequential,
} from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetJsonTwoCandidates(request, 'admin/settings', {
    unavailableLabel: 'Failed to fetch admin settings from backend',
    internalLabel: 'Failed to fetch admin settings',
  })
}

export async function PUT(request: NextRequest) {
  const body = await request.json()
  return shellBffRelayWriteJsonSequential(
    request,
    'PUT',
    [...shellBffBackendUrlPair('admin/settings')],
    body,
    {
      unavailableLabel: 'Failed to update admin settings in backend',
      internalLabel: 'Failed to update admin settings',
    },
    {
      timeoutMs: 15_000,
      mapOkBody: (data) => ({
        success: true,
        data: (data as { data?: unknown }).data ?? data,
        message: (data as { message?: string }).message || 'Admin settings updated successfully',
      }),
    }
  )
}

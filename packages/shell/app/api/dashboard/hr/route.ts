import type { NextRequest } from 'next/server'
import { shellBffRelayGetDashboardHr } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetDashboardHr(request)
}

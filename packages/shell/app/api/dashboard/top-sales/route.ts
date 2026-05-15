import type { NextRequest } from 'next/server'
import { shellBffRelayDashboardTopSalesGet } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayDashboardTopSalesGet(request)
}

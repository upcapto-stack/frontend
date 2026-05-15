import type { NextRequest } from 'next/server'
import { proxyShellDashboardStatsGet } from '@/lib/shell-bff-dashboard-stats-proxy'

export async function GET(request: NextRequest) {
  return proxyShellDashboardStatsGet(request)
}

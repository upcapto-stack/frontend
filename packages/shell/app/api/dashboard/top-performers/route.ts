import type { NextRequest } from 'next/server'
import { proxyShellDashboardTopPerformersGet } from '@/lib/shell-bff-dashboard-top-performers-proxy'

export async function GET(request: NextRequest) {
  return proxyShellDashboardTopPerformersGet(request)
}

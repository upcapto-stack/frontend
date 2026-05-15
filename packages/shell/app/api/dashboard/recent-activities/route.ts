import type { NextRequest } from 'next/server'
import { shellBffRelayDashboardRecentActivitiesGet } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayDashboardRecentActivitiesGet(request)
}

import type { NextRequest } from 'next/server'
import { shellBffRelayGetDashboardRole } from '@/lib/shell-bff-json-relay'

export async function GET(request: NextRequest) {
  return shellBffRelayGetDashboardRole(request, 'finance-manager')
}

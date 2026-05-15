import type { NextRequest } from 'next/server'
import { proxyShellAuthLoginPost } from '@/lib/shell-auth-login-proxy'

export async function POST(request: NextRequest) {
  return proxyShellAuthLoginPost(request)
}

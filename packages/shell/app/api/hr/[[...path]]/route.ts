import type { NextRequest } from 'next/server'
import { proxyShellHrCatchall } from '@/lib/shell-bff-hr-catchall-proxy'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await params
  return proxyShellHrCatchall(request, path, 'GET')
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await params
  return proxyShellHrCatchall(request, path, 'POST')
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await params
  return proxyShellHrCatchall(request, path, 'PUT')
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await params
  return proxyShellHrCatchall(request, path, 'PATCH')
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await params
  return proxyShellHrCatchall(request, path, 'DELETE')
}

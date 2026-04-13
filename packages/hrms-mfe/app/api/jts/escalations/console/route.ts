import { NextRequest, NextResponse } from 'next/server'
import { collectJtsEscalationsConsoleUpstreamUrls } from '@/lib/jts-collect-upstream-urls'
import { jtsUpstreamHeaders } from '@/lib/jts-upstream-proxy-shared'

export const runtime = 'nodejs'

const TIMEOUT_MS = 28_000

/**
 * Dedicated proxy for `GET /api/jts/escalations/console` — uses the **same** upstream URL matrix
 * as `GET /api/jts/tasks`, plus optional exact URL override:
 *
 * `JTS_ESCALATIONS_CONSOLE_URL` = full URL that works when you hit the backend directly
 * (e.g. `https://host/api/v1/jts/escalations/console`). Tried first. Set in `packages/hrms-mfe/.env.local`.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const qs = searchParams.toString()
  const querySuffix = qs ? `?${qs}` : ''
  const urls = collectJtsEscalationsConsoleUpstreamUrls(qs)

  if (urls.length === 0) {
    return NextResponse.json(
      { success: false, code: 'JTS_PROXY_CONFIG', message: 'API base URL is not configured' },
      { status: 503 }
    )
  }

  const headers = jtsUpstreamHeaders(request)

  for (const backendUrl of urls) {
    try {
      const res = await fetch(backendUrl, {
        method: 'GET',
        headers,
        credentials: 'include',
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })

      if (res.ok) {
        const buf = await res.arrayBuffer()
        const ct = res.headers.get('content-type') || 'application/json'
        return new NextResponse(buf, { status: res.status, headers: { 'Content-Type': ct } })
      }

      if (res.status === 401 || res.status === 403) {
        const body = await res.json().catch(() => ({}))
        return NextResponse.json(
          {
            success: false,
            error: (body as { error?: string }).error || 'Not authorized',
            message: (body as { message?: string }).message || 'Not authorized',
          },
          { status: res.status }
        )
      }

      if (res.status === 404) continue

      if (res.status === 429) {
        return NextResponse.json(
          { success: false, error: 'Rate limit exceeded', message: 'Too many requests.' },
          { status: 429 }
        )
      }

      if ([500, 502, 503, 504].includes(res.status)) continue
    } catch {
      continue
    }
  }

  return NextResponse.json(
    {
      success: false,
      code: 'JTS_ESCALATIONS_CONSOLE',
      message: 'Escalations console endpoint not found on any configured JTS upstream.',
    },
    { status: 404 }
  )
}

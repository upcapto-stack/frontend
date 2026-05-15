/** Dev-only API tester — probe same-origin routes (used by `/api-tester`). */

export type ShellApiProbeResult = {
  name: string
  method: string
  url: string
  status: number
  ok: boolean
  message: string
  timeMs: number
}

export async function probeShellDevApiEndpoint(options: {
  name: string
  method: string
  url: string
  bearerToken: string | null
}): Promise<ShellApiProbeResult> {
  const { name, method, url, bearerToken } = options
  const start = Date.now()
  const fullUrl = url.startsWith('http') ? url : `${typeof window !== 'undefined' ? window.location.origin : ''}${url}`
  try {
    const res = await fetch(fullUrl, {
      method,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...(bearerToken ? { Authorization: `Bearer ${bearerToken}` } : {}),
      },
    })
    const timeMs = Date.now() - start
    let message = res.statusText
    try {
      const body = (await res.json()) as Record<string, unknown>
      message = String(
        body?.message ??
          body?.error ??
          body?.hint ??
          (Array.isArray(body?.required)
            ? `Required: ${(body.required as string[]).join(', ')}`
            : null) ??
          message
      )
    } catch {
      const text = await res.text().catch(() => '')
      if (text) message = text.slice(0, 200)
    }
    return {
      name,
      method,
      url,
      status: res.status,
      ok: res.ok,
      message,
      timeMs,
    }
  } catch (err: unknown) {
    return {
      name,
      method,
      url,
      status: 0,
      ok: false,
      message: err instanceof Error ? err.message : 'Network error',
      timeMs: Date.now() - start,
    }
  }
}

export async function runShellApiTesterBatch(
  endpoints: { name: string; method: string; url: string }[],
  bearerToken: string | null,
  onProgress: (partial: ShellApiProbeResult[]) => void
): Promise<ShellApiProbeResult[]> {
  const next: ShellApiProbeResult[] = []
  for (const ep of endpoints) {
    const row = await probeShellDevApiEndpoint({
      name: ep.name,
      method: ep.method,
      url: ep.url,
      bearerToken,
    })
    next.push(row)
    onProgress([...next])
  }
  return next
}

import { getApiBaseUrl, getBackendApiUrl } from '@/lib/api-config-helper'
import { getExplicitJtsUpstreamBases } from '@/lib/jts-upstream-proxy-shared'

/**
 * Same URL discovery as `collectJtsTaskUrls` in `app/api/jts/tasks/route.ts`, but for any
 * JTS sub-path (e.g. `tasks`, `escalations/console`). Ensures escalations uses identical
 * gateway patterns as the working tasks list.
 */
export function collectJtsUpstreamUrlsForSubpath(subPath: string, querySuffix: string): string[] {
  const backend = getBackendApiUrl().replace(/\/+$/, '')
  const root = getApiBaseUrl().replace(/\/+$/, '')
  const q = querySuffix.startsWith('?') ? querySuffix : querySuffix ? `?${querySuffix}` : ''
  const withApi = root.endsWith('/api') ? root : `${root}/api`
  const out = new Set<string>()

  const add = (pathNoQuery: string) => {
    if (!pathNoQuery || pathNoQuery.includes('undefined')) return
    out.add(`${pathNoQuery}${q}`)
  }

  const addStandardJtsPaths = (base: string) => {
    if (!base || base.includes('undefined')) return
    add(`${base}/jts/${subPath}`)
    add(`${base}/v1/jts/${subPath}`)
    add(`${base}/v2/jts/${subPath}`)
    add(`${base}/v1/${subPath}`)
    add(`${base}/v2/${subPath}`)
    add(`${base}/task/${subPath}`)
    add(`${base}/hrms/jts/${subPath}`)
    add(`${base}/hr/jts/${subPath}`)
    if (!base.endsWith('/api')) {
      add(`${base}/api/jts/${subPath}`)
      add(`${base}/api/v1/jts/${subPath}`)
      add(`${base}/api/v2/jts/${subPath}`)
      add(`${base}/api/v1/${subPath}`)
      add(`${base}/api/v2/${subPath}`)
      add(`${base}/api/hrms/jts/${subPath}`)
      add(`${base}/api/hr/jts/${subPath}`)
    }
  }

  for (const b of getExplicitJtsUpstreamBases()) {
    addStandardJtsPaths(b)
  }

  if (backend) {
    addStandardJtsPaths(backend)
  }
  if (withApi && withApi !== backend) {
    add(`${withApi}/jts/${subPath}`)
    add(`${withApi}/v1/jts/${subPath}`)
    add(`${withApi}/v2/jts/${subPath}`)
    add(`${withApi}/v1/${subPath}`)
    add(`${withApi}/v2/${subPath}`)
    add(`${withApi}/hrms/jts/${subPath}`)
    add(`${withApi}/hr/jts/${subPath}`)
  }
  if (root && !root.endsWith('/api')) {
    add(`${withApi}/task/${subPath}`)
  } else if (root.endsWith('/api')) {
    add(`${root}/task/${subPath}`)
  }

  return [...out]
}

/**
 * Escalations console upstream list.
 *
 * If the backend works on a URL our heuristics never guess, set **exactly** that URL:
 * `JTS_ESCALATIONS_CONSOLE_URL` or `NEXT_PUBLIC_JTS_ESCALATIONS_CONSOLE_URL`
 * (full URL, no query string), e.g. `https://api.company.com/v1/jts/escalations/console`
 * — it is tried **first** before API_BASE / JTS_API_URL patterns.
 */
export function collectJtsEscalationsConsoleUpstreamUrls(querySuffix: string): string[] {
  const q = querySuffix.startsWith('?') ? querySuffix : querySuffix ? `?${querySuffix}` : ''

  const explicitRaw =
    process.env.JTS_ESCALATIONS_CONSOLE_URL?.trim() ||
    process.env.NEXT_PUBLIC_JTS_ESCALATIONS_CONSOLE_URL?.trim() ||
    ''

  const merged: string[] = []
  const seen = new Set<string>()

  if (explicitRaw && !explicitRaw.includes('undefined')) {
    const u = `${explicitRaw.replace(/\/+$/, '')}${q}`
    seen.add(u)
    merged.push(u)
  }

  const primary = collectJtsUpstreamUrlsForSubpath('escalations/console', querySuffix)
  for (const u of primary) {
    if (seen.has(u)) continue
    seen.add(u)
    merged.push(u)
  }

  const alts = ['internal/escalations/console', 'escalation/console']
  const bases = new Set<string>()
  for (const b of getExplicitJtsUpstreamBases()) bases.add(b.replace(/\/+$/, ''))
  const be = getBackendApiUrl().replace(/\/+$/, '')
  if (be) bases.add(be)
  const root = getApiBaseUrl().replace(/\/+$/, '')
  const withApi = root.endsWith('/api') ? root : `${root}/api`
  bases.add(withApi.replace(/\/+$/, ''))
  for (const base of bases) {
    if (!base || base.includes('undefined')) continue
    for (const alt of alts) {
      for (const u of [`${base}/jts/${alt}${q}`, `${base}/v1/jts/${alt}${q}`]) {
        if (seen.has(u)) continue
        seen.add(u)
        merged.push(u)
      }
    }
  }

  return merged
}

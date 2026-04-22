/**
 * Client-side reverse geocode with in-memory cache.
 * Uses same-origin GET /api/geocode/reverse (proxies OSM Nominatim; avoids CORS).
 */

import { getHrmsAppBasePath } from '@etelios/shared/lib/auth/hrmsAppBasePath'

const cache = new Map<string, string>()

export function parseLatLngString(s: string): { lat: number; lng: number } | null {
  const t = s.trim()
  const m = t.match(/^(-?\d+(?:\.\d+)?)\s*[,;]\s*(-?\d+(?:\.\d+)?)$/)
  if (!m) return null
  const lat = Number(m[1])
  const lng = Number(m[2])
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null
  return { lat, lng }
}

export async function reverseGeocode(lat: number, lng: number, signal?: AbortSignal): Promise<string> {
  const key = `${lat.toFixed(5)},${lng.toFixed(5)}`
  const hit = cache.get(key)
  if (hit) return hit

  const base = typeof window !== 'undefined' ? getHrmsAppBasePath() : ''
  const url = `${base}/api/geocode/reverse?lat=${encodeURIComponent(String(lat))}&lng=${encodeURIComponent(String(lng))}`
  const res = await fetch(url, { signal, headers: { Accept: 'application/json' }, credentials: 'include' })
  if (!res.ok) throw new Error(`geocode ${res.status}`)
  const data = (await res.json()) as { display_name?: string | null }
  const out = (data.display_name || '').trim()
  if (!out) throw new Error('empty')
  cache.set(key, out)
  return out
}

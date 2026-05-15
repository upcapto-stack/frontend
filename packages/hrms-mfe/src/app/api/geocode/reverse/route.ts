import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

const cache = new Map<string, string>()

function buildBigDataCloudLabel(data: Record<string, unknown>): string | null {
  const country = typeof data.countryName === 'string' ? data.countryName : ''
  const city = typeof data.city === 'string' ? data.city : ''
  const locality = typeof data.locality === 'string' ? data.locality : ''
  const subdivision = typeof data.principalSubdivision === 'string' ? data.principalSubdivision : ''
  const place = city || locality
  const parts = [place, subdivision && place !== subdivision ? subdivision : null, country].filter(
    (x): x is string => Boolean(x && String(x).trim())
  )
  const out = parts.join(', ').trim()
  return out || null
}

async function reverseViaBigDataCloud(lat: number, lng: number): Promise<string | null> {
  const u = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(String(lat))}&longitude=${encodeURIComponent(String(lng))}&localityLanguage=en`
  const res = await fetch(u, {
    headers: { Accept: 'application/json', 'User-Agent': 'EteliosHRMS-Frontend/1.0 (fallback geocode)' },
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) return null
  const data = (await res.json()) as Record<string, unknown>
  return buildBigDataCloudLabel(data)
}

/** GET /api/geocode/reverse?lat=&lng= — proxy (Nominatim) with BigDataCloud fallback. */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const lat = Number(searchParams.get('lat'))
  const lng = Number(searchParams.get('lng'))
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return NextResponse.json({ error: 'lat and lng required' }, { status: 400 })
  }

  const key = `${lat.toFixed(5)},${lng.toFixed(5)}`
  const hit = cache.get(key)
  if (hit) {
    return NextResponse.json({ display_name: hit, cached: true })
  }

  const email =
    process.env.NOMINATIM_CONTACT_EMAIL?.trim() ||
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
    ''

  const nominatimParams = new URLSearchParams({
    lat: String(lat),
    lon: String(lng),
    format: 'json',
    ...(email ? { email } : {}),
  })

  const nominatimUrl = `https://nominatim.openstreetmap.org/reverse?${nominatimParams.toString()}`

  try {
    const res = await fetch(nominatimUrl, {
      headers: {
        Accept: 'application/json',
        'User-Agent': 'EteliosHRMS-Frontend/1.0 (https://github.com/etelios/hrms; server geocode proxy)',
        Referer: process.env.NEXT_PUBLIC_APP_URL?.trim() || 'http://localhost:3002/',
      },
      signal: AbortSignal.timeout(10000),
    })

    if (res.ok) {
      const data = (await res.json()) as { display_name?: string }
      const display = (data.display_name || '').trim()
      if (display) {
        cache.set(key, display)
        return NextResponse.json({ display_name: display, source: 'nominatim' })
      }
    } else {
      console.warn('[geocode/reverse] nominatim status', res.status, await res.text().catch(() => ''))
    }
  } catch (e) {
    console.warn('[geocode/reverse] nominatim error', e)
  }

  try {
    const fallback = await reverseViaBigDataCloud(lat, lng)
    if (fallback) {
      cache.set(key, fallback)
      return NextResponse.json({ display_name: fallback, source: 'bigdatacloud' })
    }
  } catch (e) {
    console.warn('[geocode/reverse] fallback error', e)
  }

  // 200 so the client can treat this as “no address” and keep showing lat/lng (no red failed request noise).
  return NextResponse.json({ display_name: null, error: 'Geocoding unavailable', source: null })
}

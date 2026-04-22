'use client'

import { useEffect, useState } from 'react'
import { getAccessToken } from '@etelios/shared/lib/auth/tokenManager'
import { getHrmsAppBasePath } from '@etelios/shared/lib/auth/hrmsAppBasePath'
import { resolveTenantSafe } from '@etelios/shared/lib/tenant-resolver'
import { ImageIcon } from 'lucide-react'

type Props = {
  src: string
}

/** Same-origin paths: under Next basePath (`/hrms`) `/api/...` must be `/hrms/api/...` or fetch 404s. */
function resolveFetchUrl(src: string): string {
  const s = src.trim()
  if (s.startsWith('http://') || s.startsWith('https://')) return s
  if (s.startsWith('//')) return `https:${s}`
  const pathOnly = s.startsWith('/') ? s : `/${s.replace(/^\/+/, '')}`
  if (typeof window !== 'undefined' && pathOnly.startsWith('/api/')) {
    const bp = getHrmsAppBasePath()
    if (bp && !pathOnly.startsWith(`${bp}/`)) return `${bp}${pathOnly}`
  }
  return pathOnly
}

/** Full same-origin URLs from API sometimes omit `/hrms` before `/api/...`. */
function normalizeSameOriginAbsoluteUrl(s: string): string {
  if (typeof window === 'undefined') return s
  try {
    const u = new URL(s)
    if (u.origin !== window.location.origin) return s
    let path = u.pathname + u.search + u.hash
    if (path.startsWith('/api/')) {
      const bp = getHrmsAppBasePath()
      if (bp && !path.startsWith(`${bp}/`)) path = `${bp}${path}`
    }
    return `${u.origin}${path}`
  } catch {
    return s
  }
}

/** Wrong relative path after missing `https://` on S3 URLs: "/bucket.s3.region.amazonaws.com/key" */
function fixMisleadingAwsPath(s: string): string {
  const t = s.trim()
  if (t.startsWith('/') && /^\/[a-z0-9.-]+\.s3[.][a-z0-9.-]+\.amazonaws\.com\//i.test(t)) {
    return `https://${t.slice(1)}`
  }
  return t
}

/**
 * Virtual-hosted S3 object URLs are usually private: browser GET → 403 without AWS signature.
 * Those must load via same-origin `/api/attendance/selfie-image` (JWT + backend presign).
 */
function isAwsS3ObjectHttpsUrl(resolved: string): boolean {
  try {
    const u = new URL(resolved)
    if (u.protocol !== 'https:') return false
    const h = u.hostname.toLowerCase()
    return (h.includes('.s3.') && h.endsWith('.amazonaws.com')) || (h.startsWith('s3.') && h.endsWith('.amazonaws.com'))
  } catch {
    return false
  }
}

/** Public CDNs / non-S3 external images: plain <img> (no app JWT). */
function isExternalNonS3HttpsUrl(resolved: string): boolean {
  if (typeof window === 'undefined') return false
  try {
    if (!/^https?:\/\//i.test(resolved)) return false
    if (isAwsS3ObjectHttpsUrl(resolved)) return false
    return new URL(resolved).origin !== window.location.origin
  } catch {
    return false
  }
}

function selfieProxyUrl(originalS3Https: string): string {
  const base = typeof window !== 'undefined' ? getHrmsAppBasePath() : ''
  return `${base}/api/attendance/selfie-image?u=${encodeURIComponent(originalS3Https)}`
}

/**
 * Loads punch-in images: data URLs; private S3 via authenticated Next proxy; other externals via <img>;
 * same-origin paths via fetch + Bearer.
 */
export function PunchInSelfieThumb({ src }: Props) {
  const [displayUrl, setDisplayUrl] = useState<string | null>(() =>
    src.trim().startsWith('data:') ? src.trim() : null
  )
  const [error, setError] = useState(false)

  useEffect(() => {
    const s = src.trim()
    setError(false)

    if (s.startsWith('data:')) {
      setDisplayUrl(s)
      return
    }

    const fixedAws = fixMisleadingAwsPath(s)
    const resolved =
      fixedAws.startsWith('http://') || fixedAws.startsWith('https://')
        ? normalizeSameOriginAbsoluteUrl(fixedAws)
        : resolveFetchUrl(fixedAws)

    let blobUrl: string | null = null
    const ac = new AbortController()
    const headers: Record<string, string> = { Accept: 'image/*,*/*' }
    const t = getAccessToken()
    if (t) headers.Authorization = `Bearer ${t}`
    const tenantInfo = resolveTenantSafe(t)
    if (tenantInfo?.tenantId) headers['X-Tenant-Id'] = tenantInfo.tenantId

    const loadBlob = (url: string) =>
      fetch(url, { credentials: 'include', signal: ac.signal, headers })
        .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
        .then((b) => {
          if (b.size === 0) throw new Error('empty')
          blobUrl = URL.createObjectURL(b)
          setDisplayUrl(blobUrl)
        })

    // Private S3: never use raw <img src="https://bucket.s3..."> (403). Use Next proxy + JWT.
    if (isAwsS3ObjectHttpsUrl(resolved)) {
      loadBlob(selfieProxyUrl(resolved)).catch(() => {
        setDisplayUrl(null)
        setError(true)
      })
      return () => {
        ac.abort()
        if (blobUrl) URL.revokeObjectURL(blobUrl)
      }
    }

    if (isExternalNonS3HttpsUrl(resolved)) {
      setDisplayUrl(resolved)
      return () => {
        ac.abort()
      }
    }

    loadBlob(resolved).catch(() => {
      setDisplayUrl(null)
      setError(true)
    })

    return () => {
      ac.abort()
      if (blobUrl) URL.revokeObjectURL(blobUrl)
    }
  }, [src])

  if (error) {
    return (
      <span
        className="inline-flex items-center gap-1 text-xs text-amber-600 dark:text-amber-400 max-w-[100px]"
        title="Private S3 selfie needs backend presign (see /api/attendance/selfie-image)"
      >
        <ImageIcon className="h-4 w-4 shrink-0" />
        —
      </span>
    )
  }

  if (!displayUrl) {
    return <span className="text-gray-400 text-xs">…</span>
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={displayUrl}
      alt="Punch-in selfie"
      className="h-16 w-16 rounded-md object-cover border border-gray-200 dark:border-gray-600 bg-gray-100 dark:bg-gray-800"
      loading="lazy"
      onError={() => setError(true)}
    />
  )
}

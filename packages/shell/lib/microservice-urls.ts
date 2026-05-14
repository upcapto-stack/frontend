/**
 * Helper functions to get microservice URLs
 * Handles both build-time and runtime environment variables
 */

/**
 * Get a microservice URL from environment variable with proper fallback
 * In production, if env var is not set, it will be undefined and we should use relative paths or show error
 */
export function getMicroserviceUrl(
  envVar: string | undefined,
  serviceName: string,
  defaultPort: number
): string {
  try {
    // Debug logging removed for production
    
    // If environment variable is set and valid, use it
    if (envVar && 
        typeof envVar === 'string' &&
        envVar !== 'undefined' && 
        envVar !== 'null' &&
        envVar.trim() !== '') {
      
      const trimmedUrl = envVar.trim()
      
      // Handle relative paths (starts with /)
      if (trimmedUrl.startsWith('/')) {
        // In localhost, relative paths mean different ports, not same origin!
        if (typeof window !== 'undefined') {
          const currentOrigin = window.location.origin
          // Check if we're on localhost - if yes, use the correct port for the service
          if (currentOrigin.includes('localhost') || currentOrigin.includes('127.0.0.1')) {
            // In localhost, use the default port for this service
            const localhostUrl = `http://localhost:${defaultPort}`
            return localhostUrl
          }
          // In production, relative paths mean same origin with path
          const fullUrl = currentOrigin + trimmedUrl
          return fullUrl
        }
        // Server-side: in localhost, use default port; in production, return as is
        if (process.env.NODE_ENV !== 'production') {
          return `http://localhost:${defaultPort}`
        }
        return trimmedUrl
      }
      
      // Handle full URLs (http:// or https://)
      if (trimmedUrl.startsWith('http://') || trimmedUrl.startsWith('https://')) {
        try {
          const u = new URL(trimmedUrl)
          // When user is on custom domain (e.g. aap.etelios.com) with HTTPS but env has ALB URL,
          // use current origin + path so redirect stays on custom domain + SSL (no ALB in URL bar).
          if (typeof window !== 'undefined') {
            const origin = window.location.origin
            const protocol = window.location.protocol
            const hostname = window.location.hostname
            const isAlbHost = u.hostname.includes('elb.amazonaws.com')
            const isCustomDomain = hostname.includes('etelios.com') || (protocol === 'https:' && !hostname.includes('elb.amazonaws.com') && !hostname.includes('localhost'))
            if (isAlbHost && isCustomDomain && protocol === 'https:') {
              const pathname = u.pathname.replace(/\/$/, '') || ''
              const path = pathname ? (pathname.startsWith('/') ? pathname : '/' + pathname) : ''
              return (origin + path).replace(/\/$/, '') || origin
            }
          }
          // Prevent duplicate path segments (e.g. .../hrms/hrms → .../hrms)
          const segments = u.pathname.replace(/\/$/, '').split('/').filter(Boolean)
          const deduped: string[] = []
          for (const seg of segments) {
            if (deduped.length > 0 && deduped[deduped.length - 1] === seg) continue
            deduped.push(seg)
          }
          u.pathname = deduped.length ? '/' + deduped.join('/') + (trimmedUrl.endsWith('/') ? '/' : '') : '/'
          return u.toString().replace(/\/$/, '') || trimmedUrl
        } catch {
          return trimmedUrl
        }
      }
      
      // If it's not a relative path or full URL, log warning but return it
      return trimmedUrl
    }
    
    // If envVar is undefined or empty, log warning (not error) in development
    // In production, this should be set, but in development we can use localhost fallback
    if (process.env.NODE_ENV === 'production') {
      console.error(`❌ ${serviceName} URL (NEXT_PUBLIC_${serviceName.toUpperCase()}_URL) is not set!`)
      console.error(`   This variable needs to be set at BUILD TIME in Pipeline Variables, not just App Service Configuration!`)
    } else {
      // In development, just use localhost fallback without error
      // The fallback logic below will handle it
    }

    // Check if we're in browser
    if (typeof window !== 'undefined') {
      try {
        // In browser, try to construct URL from current origin
        const currentOrigin = window.location.origin
        const currentPort = window.location.port
        
        // If we're on a known port, try to construct the service URL
        // This is a fallback for local development
        if (currentPort && !isNaN(Number(currentPort))) {
          const basePort = Number(currentPort)
          const servicePort = defaultPort
          
          // Only use localhost fallback if we're already on localhost
          if (currentOrigin.includes('localhost') || currentOrigin.includes('127.0.0.1')) {
            const localhostUrl = `http://localhost:${servicePort}`
            return localhostUrl
          }
        }
        
        // In production, if env var is not set, log error and return current origin
        // This prevents redirecting to non-existent localhost URLs
        // Return current origin as fallback to prevent 404
        // The page should handle this case and show an error
        return currentOrigin || ''
      } catch (browserError) {
        console.error(`Error accessing window.location for ${serviceName}:`, browserError)
        return ''
      }
    }

    // Server-side fallback (should not happen in client components)
    return `http://localhost:${defaultPort}`
  } catch (error) {
    console.error(`Error in getMicroserviceUrl for ${serviceName}:`, error)
    // Ultimate fallback
    if (typeof window !== 'undefined') {
      try {
        return window.location.origin || ''
      } catch {
        return ''
      }
    }
    return ''
  }
}

/**
 * Server-side: get redirect URL for a microservice when request is from custom domain.
 * Use in API routes (e.g. login redirect) so redirect stays on https://app.etelios.com, not ALB.
 * @param envVar - e.g. process.env.NEXT_PUBLIC_HRMS_URL
 * @param host - request.headers.get('host') (e.g. app.etelios.com)
 * @param protocol - request.headers.get('x-forwarded-proto') || 'https'
 */
export function getMicroserviceUrlForServer(
  envVar: string | undefined,
  host: string | null,
  protocol: string | null
): string {
  if (!envVar?.trim() || !host) return envVar?.trim() || ''
  const trimmed = envVar.trim()
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) return trimmed
  try {
    const u = new URL(trimmed)
    const isAlbHost = u.hostname.includes('elb.amazonaws.com')
    const isCustomDomain = host.includes('etelios.com') || (protocol === 'https' && !host.includes('elb.amazonaws.com') && !host.includes('localhost'))
    if (isAlbHost && isCustomDomain && protocol) {
      const path = u.pathname.replace(/\/$/, '') || ''
      const base = (protocol === 'https' ? 'https' : 'http') + '://' + host
      const pathPart = path.startsWith('/') ? path : '/' + path
      return path ? (base + pathPart).replace(/\/$/, '') || base : base
    }
  } catch {
    // ignore
  }
  return trimmed
}

/**
 * Get HRMS URL
 */
export function getHRMSUrl(): string {
  return getMicroserviceUrl(
    process.env.NEXT_PUBLIC_HRMS_URL,
    'HRMS',
    5002
  )
}

/**
 * Get CRM URL
 */
export function getCRMUrl(): string {
  return getMicroserviceUrl(
    process.env.NEXT_PUBLIC_CRM_URL,
    'CRM',
    5001
  )
}

/**
 * Get Inventory URL
 */
export function getInventoryUrl(): string {
  return getMicroserviceUrl(
    process.env.NEXT_PUBLIC_INVENTORY_URL,
    'Inventory',
    5003
  )
}

/**
 * Get Financial URL
 */
export function getFinancialUrl(): string {
  try {
    const envUrl = process.env.NEXT_PUBLIC_FINANCIAL_URL || process.env.NEXT_PUBLIC_FINANCE_URL
    return getMicroserviceUrl(
      envUrl,
      'Financial',
      5004
    )
  } catch (error) {
    console.error('Error getting Financial URL:', error)
    // Safe fallback - return current origin if in browser, otherwise empty string
    if (typeof window !== 'undefined') {
      return window.location.origin
    }
    return ''
  }
}

/**
 * Get Sales URL
 */
export function getSalesUrl(): string {
  return getMicroserviceUrl(
    process.env.NEXT_PUBLIC_SALES_URL,
    'Sales',
    5005
  )
}

/**
 * Get Admin URL
 */
export function getAdminUrl(): string {
  return getMicroserviceUrl(
    process.env.NEXT_PUBLIC_ADMIN_MFE_URL || process.env.NEXT_PUBLIC_ADMIN_URL,
    'Admin',
    5006
  )
}

/**
 * Admin MFE base URL when explicitly configured at build time
 * (`NEXT_PUBLIC_ADMIN_MFE_URL` or `NEXT_PUBLIC_ADMIN_URL`).
 * Does **not** fall back to localhost:5006 — use only when redirecting to the real Admin MFE.
 */
export function getConfiguredAdminMfeBaseUrl(): string | null {
  if (typeof process === 'undefined') return null
  const raw =
    process.env.NEXT_PUBLIC_ADMIN_MFE_URL || process.env.NEXT_PUBLIC_ADMIN_URL || ''
  const t = String(raw).trim()
  if (!t || t === 'undefined' || t === 'null') return null
  if (t.includes('$(') || t.includes('${')) return null
  return t.replace(/\/+$/, '')
}

/**
 * Get Shell URL
 */
export function getShellUrl(): string {
  return getMicroserviceUrl(
    process.env.NEXT_PUBLIC_SHELL_URL,
    'Shell',
    3000
  )
}

/**
 * Simple URL constructor for separate app services
 * For separate app services, baseUrl is the full domain (e.g., "https://hrms-app.azurewebsites.net")
 * Path is the route within that service (e.g., "/attendance")
 * When behind one ALB, baseUrl may already include path (e.g. "http://alb/hrms") - we must not duplicate it.
 *
 * @param baseUrl - The base microservice URL (e.g., "http://alb/hrms" or "http://localhost:5002")
 * @param path - The route path (e.g., "/" or "/attendance" - never pass "/hrms" when baseUrl already has /hrms)
 * @returns The correctly constructed URL (no .../hrms/hrms)
 */
export function buildMicroserviceUrl(baseUrl: string, path: string): string {
  if (!baseUrl) {
    return path || ''
  }
  if (!path) {
    return baseUrl
  }

  // Normalize baseUrl - remove trailing slash
  let normalizedBase = baseUrl.trim()
  if (normalizedBase.endsWith('/')) {
    normalizedBase = normalizedBase.slice(0, -1)
  }

  // Normalize path - ensure it starts with /
  let normalizedPath = path.trim()
  if (!normalizedPath.startsWith('/')) {
    normalizedPath = '/' + normalizedPath
  }

  // Avoid duplicate path segment (e.g. .../hrms + /hrms => .../hrms, not .../hrms/hrms)
  try {
    const baseUrlObj = new URL(normalizedBase)
    const basePathname = baseUrlObj.pathname.replace(/\/$/, '') // e.g. "" or "/hrms"
    if (basePathname && basePathname !== '/') {
      const pathSegment = basePathname.split('/').filter(Boolean).pop() // e.g. "hrms"
      const pathPrefix = '/' + pathSegment // "/hrms"
      if (
        normalizedPath === pathPrefix ||
        normalizedPath === pathPrefix + '/' ||
        normalizedPath.startsWith(pathPrefix + '/')
      ) {
        const suffix = normalizedPath.slice(pathPrefix.length) || '/'
        return normalizedBase + suffix
      }
    }
  } catch {
    // Invalid baseUrl, fall through to simple concat
  }

  const result = `${normalizedBase}${normalizedPath}`

  // Final guard: strip any duplicate consecutive path segments (e.g. .../hrms/hrms → .../hrms)
  try {
    const u = new URL(result)
    const segments = u.pathname.replace(/\/$/, '').split('/').filter(Boolean)
    const deduped: string[] = []
    for (const seg of segments) {
      if (deduped.length > 0 && deduped[deduped.length - 1] === seg) continue
      deduped.push(seg)
    }
    u.pathname = deduped.length ? '/' + deduped.join('/') + (result.endsWith('/') ? '/' : '') : '/'
    return u.toString()
  } catch {
    return result
  }
}


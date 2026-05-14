/**
 * Cross-Module Navigation Utilities
 * Helper functions for navigating between micro-frontends
 * 
 * Production-ready: Uses environment variables for module URLs
 * Each module should be deployed on separate app services with their own URLs
 */

import type { ModuleType } from '../types/module'
export type { ModuleType }

/** Local monorepo ports when `NEXT_PUBLIC_*_MFE_URL` is unset (development only). */
const DEV_MODULE_FALLBACKS: Record<ModuleType, string> = {
  hrms: 'http://localhost:5002',
  crm: 'http://localhost:5001',
  financial: 'http://localhost:5004',
  inventory: 'http://localhost:5003',
  sales: 'http://localhost:5005',
  admin: 'http://localhost:5006',
  shell: 'http://localhost:3000',
}

/** Prefer primary `NEXT_PUBLIC_*_MFE_URL`; accept legacy `NEXT_PUBLIC_*_URL` aliases from older docs. */
function firstTrimmedEnv(...keys: string[]): string | undefined {
  for (const key of keys) {
    const v = process.env[key]?.trim()
    if (v) return v
  }
  return undefined
}

/**
 * Get module URL from environment variables
 * In production, environment variables must be set for each module
 */
export function getModuleUrl(module: ModuleType): string {
  const envMap: Record<ModuleType, string | undefined> = {
    hrms: firstTrimmedEnv('NEXT_PUBLIC_HRMS_MFE_URL', 'NEXT_PUBLIC_HRMS_URL'),
    crm: firstTrimmedEnv('NEXT_PUBLIC_CRM_MFE_URL', 'NEXT_PUBLIC_CRM_URL'),
    financial: firstTrimmedEnv('NEXT_PUBLIC_FINANCIAL_MFE_URL', 'NEXT_PUBLIC_FINANCIAL_URL'),
    inventory: firstTrimmedEnv('NEXT_PUBLIC_INVENTORY_MFE_URL', 'NEXT_PUBLIC_INVENTORY_URL'),
    sales: firstTrimmedEnv('NEXT_PUBLIC_SALES_MFE_URL', 'NEXT_PUBLIC_SALES_URL'),
    admin: firstTrimmedEnv('NEXT_PUBLIC_ADMIN_MFE_URL', 'NEXT_PUBLIC_ADMIN_URL'),
    shell: firstTrimmedEnv('NEXT_PUBLIC_SHELL_URL', 'NEXT_PUBLIC_APP_URL'),
  }

  let moduleUrl = envMap[module] || undefined

  // When user is on custom domain (e.g. app.etelios.com) with HTTPS but env has ALB URL,
  // use current origin + path so navigation stays on custom domain (no ALB in URL bar).
  if (
    typeof window !== 'undefined' &&
    moduleUrl &&
    (moduleUrl.startsWith('http://') || moduleUrl.startsWith('https://'))
  ) {
    try {
      const u = new URL(moduleUrl)
      const origin = window.location.origin
      const protocol = window.location.protocol
      const hostname = window.location.hostname
      const isAlbHost = u.hostname.includes('elb.amazonaws.com')
      const isCustomDomain =
        hostname.includes('etelios.com') ||
        (protocol === 'https:' && !hostname.includes('elb.amazonaws.com') && !hostname.includes('localhost'))
      if (isAlbHost && isCustomDomain && protocol === 'https:') {
        const path = u.pathname.replace(/\/$/, '') || ''
        moduleUrl = path
          ? (origin + (path.startsWith('/') ? path : '/' + path)).replace(/\/$/, '') || origin
          : origin
      }
    } catch {
      // keep moduleUrl as-is
    }
  }

  if (!moduleUrl) {
    if (process.env.NODE_ENV === 'development') {
      if (typeof window !== 'undefined') {
        console.warn(
          `⚠️  NEXT_PUBLIC_${module.toUpperCase()}_MFE_URL (or legacy NEXT_PUBLIC_${module.toUpperCase()}_URL) is not set. ` +
            `Using dev fallback ${DEV_MODULE_FALLBACKS[module] || '(none)'}. ` +
            `Set the env var for production or non-default ports.`
        )
      }
      return DEV_MODULE_FALLBACKS[module] || ''
    }
    console.error(
      `❌ NEXT_PUBLIC_${module.toUpperCase()}_MFE_URL (or legacy NEXT_PUBLIC_${module.toUpperCase()}_URL) is not set. ` +
        `This is required for production deployment. ` +
        `Please configure it in your deployment environment settings.`
    )
    return ''
  }

  return moduleUrl
}

/**
 * Path segment that matches the module's base (e.g. /hrms for hrms).
 * Avoids .../hrms/hrms when path is "/hrms" and moduleUrl already ends with /hrms.
 */
const MODULE_PATH_SEGMENTS: Partial<Record<ModuleType, string>> = {
  hrms: 'hrms',
  crm: 'crm',
  financial: 'financial',
  inventory: 'inventory',
  sales: 'sales',
  admin: 'admin',
}

/**
 * Build full URL for a module path
 * Handles both same-origin and cross-origin navigation
 * Avoids duplicate path segments (e.g. .../hrms + /hrms => .../hrms)
 */
export function buildModuleUrl(module: ModuleType, path: string): string {
  const moduleUrl = getModuleUrl(module)
  
  // If module URL is not set, return empty string (navigation will fail gracefully)
  if (!moduleUrl) {
    if (process.env.NODE_ENV === 'development') {
      console.warn(`Cannot build URL for module ${module}: no base URL (set NEXT_PUBLIC_${module.toUpperCase()}_MFE_URL)`)
    } else {
      console.error(`Cannot build URL for module ${module}: environment variable not set`)
    }
    return ''
  }
  
  // Remove leading slash from path if present
  let cleanPath = path.startsWith('/') ? path.slice(1) : path
  
  // If path is exactly the module segment or starts with it, avoid duplicating (e.g. path "/hrms" when base is .../hrms)
  try {
    const modulePathSegment = MODULE_PATH_SEGMENTS[module]
    const baseUrl = new URL(moduleUrl)
    const basePath = baseUrl.pathname.replace(/\/$/, '')
    if (modulePathSegment && basePath.endsWith(modulePathSegment)) {
      const prefix = `/${modulePathSegment}`
      if (cleanPath === modulePathSegment || cleanPath === `${modulePathSegment}/`) {
        cleanPath = ''
      } else if (cleanPath.startsWith(`${modulePathSegment}/`)) {
        cleanPath = cleanPath.slice(modulePathSegment.length + 1)
      }
    }
  } catch {
    // ignore
  }
  
  // Check if we're navigating to the same origin (same app service)
  if (typeof window !== 'undefined') {
    try {
      const currentOrigin = window.location.origin
      const moduleOrigin = new URL(moduleUrl).origin
      
      // If same origin, use relative path for better performance
      if (currentOrigin === moduleOrigin) {
        if (cleanPath) return `/${cleanPath}`
        const modPath = new URL(moduleUrl).pathname.replace(/\/$/, '')
        return modPath || '/'
      }
    } catch (e) {
      // If URL parsing fails, continue with full URL construction
      console.warn(`Failed to parse module URL: ${moduleUrl}`, e)
    }
  }
  
  // Cross-origin navigation: use full URL
  const normalizedModuleUrl = moduleUrl.endsWith('/') ? moduleUrl.slice(0, -1) : moduleUrl
  return cleanPath ? `${normalizedModuleUrl}/${cleanPath}` : `${normalizedModuleUrl}/`
}

/**
 * Always build a full absolute URL (`https://host/.../path`), never a same-origin-relative `"/path"`.
 * Use from the Shell **Reports hub** (and similar) so a mis-set `NEXT_PUBLIC_*_MFE_URL` that equals the
 * shell origin does not collapse to `/reports/...` on the shell (where those MFE routes do not exist).
 */
export function buildModuleAbsoluteUrl(module: ModuleType, path: string): string {
  const moduleUrl = getModuleUrl(module)
  if (!moduleUrl) {
    if (process.env.NODE_ENV === 'development') {
      console.warn(`Cannot build URL for module ${module}: no base URL (set NEXT_PUBLIC_${module.toUpperCase()}_MFE_URL)`)
    } else {
      console.error(`Cannot build URL for module ${module}: environment variable not set`)
    }
    return ''
  }

  let cleanPath = path.startsWith('/') ? path.slice(1) : path

  try {
    const modulePathSegment = MODULE_PATH_SEGMENTS[module]
    const baseUrl = new URL(moduleUrl)
    const basePath = baseUrl.pathname.replace(/\/$/, '')
    if (modulePathSegment && basePath.endsWith(modulePathSegment)) {
      if (cleanPath === modulePathSegment || cleanPath === `${modulePathSegment}/`) {
        cleanPath = ''
      } else if (cleanPath.startsWith(`${modulePathSegment}/`)) {
        cleanPath = cleanPath.slice(modulePathSegment.length + 1)
      }
    }
  } catch {
    // ignore
  }

  const normalizedModuleUrl = moduleUrl.endsWith('/') ? moduleUrl.slice(0, -1) : moduleUrl
  return cleanPath ? `${normalizedModuleUrl}/${cleanPath}` : `${normalizedModuleUrl}/`
}

/**
 * Navigate to a module path
 * Validates URL before navigation to prevent errors in production
 */
export function navigateToModule(
  module: ModuleType,
  path: string,
  params?: Record<string, string>
): void {
  if (typeof window === 'undefined') return
  
  let fullPath = path
  
  // Add query parameters if provided
  if (params && Object.keys(params).length > 0) {
    const searchParams = new URLSearchParams(params)
    fullPath = `${path}?${searchParams.toString()}`
  }
  
  const url = buildModuleUrl(module, fullPath)
  
  // Validate URL before navigation
  if (!url) {
    console.error(
      `Cannot navigate to ${module} module: URL could not be constructed. ` +
      `Please ensure NEXT_PUBLIC_${module.toUpperCase()}_MFE_URL is set in your environment variables.`
    )
    return
  }
  
  // Store referrer for back navigation
  const referrerKey = `${module}_referrer`
  sessionStorage.setItem(referrerKey, window.location.href)
  
  // Navigate to module
  window.location.href = url
}

/**
 * Get referrer for a module (for back navigation)
 */
export function getModuleReferrer(module: ModuleType): string | null {
  if (typeof window === 'undefined') return null
  const referrerKey = `${module}_referrer`
  return sessionStorage.getItem(referrerKey)
}

/**
 * Navigate back to referrer module
 */
export function navigateBackToReferrer(module: ModuleType, fallbackPath: string = '/'): void {
  if (typeof window === 'undefined') return
  
  const referrer = getModuleReferrer(module)
  if (referrer) {
    window.location.href = referrer
  } else {
    window.location.href = fallbackPath
  }
}


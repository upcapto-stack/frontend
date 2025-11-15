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
    // Debug logging
    console.log(`🔍 getMicroserviceUrl(${serviceName}):`, {
      envVar,
      envVarType: typeof envVar,
      envVarLength: envVar?.length,
      isUndefined: envVar === undefined,
      isNull: envVar === null,
      isString: typeof envVar === 'string',
      trimmed: envVar?.trim(),
      windowOrigin: typeof window !== 'undefined' ? window.location.origin : 'N/A'
    })
    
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
            console.log(`✅ Using ${serviceName} URL from env (localhost detected, using port ${defaultPort}): ${localhostUrl}`)
            return localhostUrl
          }
          // In production, relative paths mean same origin with path
          const fullUrl = currentOrigin + trimmedUrl
          console.log(`✅ Using ${serviceName} URL from env (relative path): ${fullUrl}`)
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
        console.log(`✅ Using ${serviceName} URL from env: ${trimmedUrl}`)
        return trimmedUrl
      }
      
      // If it's not a relative path or full URL, log warning but return it
      console.warn(`⚠️  ${serviceName} URL format unexpected: ${trimmedUrl}`)
      return trimmedUrl
    }
    
    // If envVar is undefined or empty, log detailed error
    console.error(`❌ ${serviceName} URL (NEXT_PUBLIC_${serviceName.toUpperCase()}_URL) is not set!`)
    console.error(`   envVar value:`, envVar)
    console.error(`   envVar type:`, typeof envVar)
    console.error(`   This variable needs to be set at BUILD TIME in Pipeline Variables, not just App Service Configuration!`)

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
            console.warn(`⚠️  ${serviceName} URL not set, using localhost fallback: ${localhostUrl}`)
            return localhostUrl
          }
        }
        
        // In production, if env var is not set, log error and return current origin
        // This prevents redirecting to non-existent localhost URLs
        console.warn(`⚠️  ${serviceName} URL (NEXT_PUBLIC_${serviceName.toUpperCase()}_URL) is not set!`)
        console.warn(`   Current origin: ${currentOrigin}`)
        console.warn(`   Using current origin as fallback. Please set the environment variable in Azure App Service Configuration`)
        
        // Return current origin as fallback to prevent 404
        // The page should handle this case and show an error
        return currentOrigin || ''
      } catch (browserError) {
        console.error(`Error accessing window.location for ${serviceName}:`, browserError)
        return ''
      }
    }

    // Server-side fallback (should not happen in client components)
    console.warn(`⚠️  ${serviceName} URL not set, using localhost fallback for server-side`)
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
 * Get HRMS URL
 */
export function getHRMSUrl(): string {
  return getMicroserviceUrl(
    process.env.NEXT_PUBLIC_HRMS_URL,
    'HRMS',
    3002
  )
}

/**
 * Get CRM URL
 */
export function getCRMUrl(): string {
  return getMicroserviceUrl(
    process.env.NEXT_PUBLIC_CRM_URL,
    'CRM',
    3001
  )
}

/**
 * Get Inventory URL
 */
export function getInventoryUrl(): string {
  return getMicroserviceUrl(
    process.env.NEXT_PUBLIC_INVENTORY_URL,
    'Inventory',
    3003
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
      3004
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
    3005
  )
}

/**
 * Get Admin URL
 */
export function getAdminUrl(): string {
  return getMicroserviceUrl(
    process.env.NEXT_PUBLIC_ADMIN_URL,
    'Admin',
    3006
  )
}

/**
 * Get Shell URL
 */
export function getShellUrl(): string {
  if (typeof window !== 'undefined') {
    return window.location.origin
  }
  return process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'
}

/**
 * Smart URL constructor that prevents duplicate path prefixes
 * This is the BEST PRACTICE solution for all route navigation
 * 
 * @param baseUrl - The base microservice URL (e.g., "https://example.com/financial")
 * @param path - The route path (e.g., "/financial/reports")
 * @returns The correctly constructed URL without duplicates
 * 
 * @example
 * // If baseUrl already has /financial, it removes duplicate
 * buildMicroserviceUrl("https://example.com/financial", "/financial/reports")
 * // Returns: "https://example.com/financial/reports"
 * 
 * // If baseUrl doesn't have the prefix, it adds the full path
 * buildMicroserviceUrl("https://example.com", "/financial/reports")
 * // Returns: "https://example.com/financial/reports"
 */
export function buildMicroserviceUrl(baseUrl: string, path: string): string {
  if (!baseUrl || !path) {
    return baseUrl || path || ''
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

  // Special case: If path is just "/" (root), return baseUrl with just "/"
  // This ensures http://localhost:3002/hrms + "/" = http://localhost:3002/
  if (normalizedPath === '/') {
    try {
      const baseUrlObj = new URL(normalizedBase)
      // Return just the origin (domain + port) with "/"
      return `${baseUrlObj.origin}/`
    } catch (error) {
      // If not a valid URL, try to extract domain
      // For localhost:3002/hrms, return localhost:3002/
      const match = normalizedBase.match(/^(https?:\/\/[^\/]+)/)
      if (match) {
        return `${match[1]}/`
      }
      // Fallback: if baseUrl is relative path like "/hrms", return "/"
      if (normalizedBase.startsWith('/')) {
        return '/'
      }
      return normalizedBase + '/'
    }
  }

  // Extract the path segment from baseUrl (everything after the domain)
  try {
    const baseUrlObj = new URL(normalizedBase)
    const basePath = baseUrlObj.pathname // e.g., "/financial" or "/hrms"
    
    // If baseUrl has no path (just domain), add the full path
    if (!basePath || basePath === '/') {
      return `${normalizedBase}${normalizedPath}`
    }

    // Extract the first segment of basePath (e.g., "financial" from "/financial")
    const basePathSegments = basePath.split('/').filter(Boolean)
    const firstBaseSegment = basePathSegments[0] // e.g., "financial", "hrms", "crm"

    // Extract the first segment of the incoming path
    const pathSegments = normalizedPath.split('/').filter(Boolean)
    const firstPathSegment = pathSegments[0] // e.g., "financial", "reports"

    // Check if the first segment of path matches the base path segment
    // This handles cases like:
    // - baseUrl: "https://example.com/financial", path: "/financial/reports" → remove duplicate
    // - baseUrl: "https://example.com/financial", path: "/reports" → keep as is
    if (firstPathSegment === firstBaseSegment) {
      // Remove the duplicate prefix from path
      const remainingPath = '/' + pathSegments.slice(1).join('/')
      return `${baseUrlObj.origin}${remainingPath}`
    }

    // No duplicate, just append the path to origin (remove basePath)
    return `${baseUrlObj.origin}${normalizedPath}`
  } catch (error) {
    // If baseUrl is not a valid URL (e.g., relative path), use simple string matching
    // This handles relative paths like "/financial" or "/hrms"
    const basePathSegments = normalizedBase.split('/').filter(Boolean)
    const lastBaseSegment = basePathSegments[basePathSegments.length - 1] // Last segment of base
    
    const pathSegments = normalizedPath.split('/').filter(Boolean)
    const firstPathSegment = pathSegments[0]

    // Check if path starts with the same segment as base ends with
    if (lastBaseSegment && firstPathSegment === lastBaseSegment) {
      // Remove duplicate
      const remainingPath = '/' + pathSegments.slice(1).join('/')
      // Extract domain part if present
      const match = normalizedBase.match(/^(https?:\/\/[^\/]+)/)
      if (match) {
        return `${match[1]}${remainingPath}`
      }
      return remainingPath
    }

    // No duplicate, append path
    // Extract domain part if present
    const match = normalizedBase.match(/^(https?:\/\/[^\/]+)/)
    if (match) {
      return `${match[1]}${normalizedPath}`
    }
    return normalizedBase + normalizedPath
  }
}


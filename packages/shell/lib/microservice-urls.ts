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
    // If environment variable is set and valid, use it
    if (envVar && 
        typeof envVar === 'string' &&
        envVar !== 'undefined' && 
        envVar !== 'null' &&
        envVar.trim() !== '') {
      
      const trimmedUrl = envVar.trim()
      
      // Handle relative paths (starts with /)
      if (trimmedUrl.startsWith('/')) {
        if (typeof window !== 'undefined') {
          const fullUrl = window.location.origin + trimmedUrl
          console.log(`✅ Using ${serviceName} URL from env (relative path): ${fullUrl}`)
          return fullUrl
        }
        // Server-side: return as is, will be handled by Next.js router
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


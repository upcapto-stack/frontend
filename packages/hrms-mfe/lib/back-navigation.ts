/**
 * Shared utility function for back navigation in microservices
 * Handles redirecting back to shell dashboard with proper referrer handling
 */

/**
 * Get the shell URL from environment variable or current origin
 */
function getShellUrl(): string {
  if (typeof window === 'undefined') {
    // Production: require environment variable
    if (process.env.NODE_ENV === 'production') {
      if (!process.env.NEXT_PUBLIC_SHELL_URL) {
        console.error('❌ NEXT_PUBLIC_SHELL_URL is not set. This is required for production.')
      }
      return process.env.NEXT_PUBLIC_SHELL_URL || ''
    }
    // Development fallback
    return process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'
  }

  // Check if env variable is set and valid (not a literal string like $(NEXT_PUBLIC_SHELL_URL))
  const envShellUrl = process.env.NEXT_PUBLIC_SHELL_URL
  if (envShellUrl && !envShellUrl.includes('$(') && !envShellUrl.includes('${')) {
    return envShellUrl
  }

  // Try to get shell URL from document.referrer if available
  if (document.referrer) {
    try {
      const referrerUrl = new URL(document.referrer)
      // If referrer is from shell, use it
      if (referrerUrl.hostname.includes('shell') || referrerUrl.pathname.includes('tenant-admin')) {
        return referrerUrl.origin
      }
    } catch {
      // Invalid referrer, continue
    }
  }

  // For Azure deployments, try to construct shell URL from current hostname
  const currentHost = window.location.hostname
  if (currentHost.includes('azurewebsites.net')) {
    // Extract the app service name pattern and construct shell URL
    // Example: etelios-hrms-appservice-xxx -> etelios-shell-appservice-xxx
    const hostParts = currentHost.split('.')
    if (hostParts.length > 0) {
      const appServiceName = hostParts[0]
      // Replace microservice name with 'shell' in the app service name
      const shellAppServiceName = appServiceName
        .replace(/hrms-mfe|hrms|financial-mfe|financial|crm-mfe|crm|inventory-mfe|inventory|sales-mfe|sales|admin-mfe|admin/, 'shell')
        .replace(/-mfe-appservice/, '-appservice')
        .replace(/-appservice-appservice/, '-appservice')
      
      // If the name changed, construct new URL
      if (shellAppServiceName !== appServiceName) {
        const region = hostParts.length > 1 ? hostParts[1] : 'centralindia-01'
        return `https://${shellAppServiceName}.${region}.azurewebsites.net`
      }
    }
  }

  // Fallback: try to detect from current origin pattern
  // For local development
  if (currentHost.includes('localhost') || currentHost.includes('127.0.0.1')) {
    return window.location.origin.replace(/:\d+$/, ':3000')
  }

  // Last resort: return current origin (will redirect to same app, but better than broken URL)
  return window.location.origin
}

/**
 * Get the correct dashboard URL based on user role
 * This ensures we always have a valid dashboard URL to navigate to
 */
function getDashboardUrl(shellUrl: string): string {
  try {
    const shellUrlObj = new URL(shellUrl)
    
    // Get user role to determine correct dashboard
    let userRole = 'employee'
    try {
      const userStr = localStorage.getItem('user') || sessionStorage.getItem('user')
      if (userStr) {
        try {
          const user = JSON.parse(userStr)
          userRole = user.role || 'employee'
        } catch {
          userRole = localStorage.getItem('userRole') || sessionStorage.getItem('userRole') || 'employee'
        }
      } else {
        userRole = localStorage.getItem('userRole') || sessionStorage.getItem('userRole') || 'employee'
      }
    } catch (error) {
      console.error('Error getting user role:', error)
    }
    
    // Determine dashboard based on role
    const role = userRole.toLowerCase()
    let dashboardUrl: string
    
    if (role === 'super-admin' || role === 'superadmin') {
      const adminMfeUrl = process.env.NEXT_PUBLIC_ADMIN_MFE_URL
      if (adminMfeUrl && !adminMfeUrl.includes('$(') && !adminMfeUrl.includes('${')) {
        dashboardUrl = `${adminMfeUrl}/super-admin`
      } else {
        dashboardUrl = `${shellUrlObj.origin}/tenant-admin`
      }
    } else if (role === 'admin' || role === 'tenant-admin') {
      dashboardUrl = `${shellUrlObj.origin}/tenant-admin`
    } else {
      // All employees (employee, manager, hr, etc.) go to unified dashboard
      dashboardUrl = `${shellUrlObj.origin}/dashboard`
    }
    
    return dashboardUrl
  } catch (error) {
    console.error('Error getting dashboard URL:', error)
    // Fallback to /dashboard
    try {
      const shellUrlObj = new URL(shellUrl)
      return `${shellUrlObj.origin}/dashboard`
    } catch {
      return '/dashboard'
    }
  }
}

/**
 * Validate if a URL is from shell (not from a microservice)
 */
function isShellUrl(url: string): boolean {
  try {
    const urlObj = new URL(url)
    const currentHost = window.location.hostname
    
    // Check if URL is from shell
    if (urlObj.hostname.includes('shell')) {
      return true
    }
    
    // Check if URL is from same origin as shell (for localhost)
    if (currentHost.includes('localhost') || currentHost.includes('127.0.0.1')) {
      // In localhost, shell is typically on port 3000
      if (urlObj.port === '3000' || (!urlObj.port && urlObj.hostname === 'localhost')) {
        return true
      }
    }
    
    // Check if URL is from shell based on Azure hostname pattern
    if (urlObj.hostname.includes('azurewebsites.net')) {
      if (urlObj.hostname.includes('shell')) {
        return true
      }
    }
    
    // Check if pathname indicates shell routes
    if (urlObj.pathname.includes('/tenant-admin') || 
        urlObj.pathname === '/dashboard' ||
        urlObj.pathname === '/' ||
        urlObj.pathname.startsWith('/dashboard')) {
      // Additional check: make sure it's not from a microservice
      if (!urlObj.hostname.includes('hrms') && 
          !urlObj.hostname.includes('crm') && 
          !urlObj.hostname.includes('financial') && 
          !urlObj.hostname.includes('inventory') && 
          !urlObj.hostname.includes('sales') && 
          !urlObj.hostname.includes('admin-mfe')) {
        return true
      }
    }
    
    return false
  } catch {
    return false
  }
}

/**
 * Handle back navigation to shell dashboard
 * Priority:
 * 1. Check sessionStorage for stored referrer (e.g., 'hrms_referrer', 'crm_referrer') - VALIDATE IT
 * 2. Check document.referrer if it's from shell - VALIDATE IT
 * 3. Fallback to shell dashboard based on user role - ALWAYS VALID
 * 
 * @param referrerKey - The sessionStorage key to check for stored referrer (e.g., 'hrms_referrer', 'crm_referrer')
 */
export function handleBackToShell(referrerKey: string = 'shell_referrer'): void {
  if (typeof window === 'undefined') return

  // Get shell URL first (we'll need it for validation and fallback)
  const SHELL_URL = getShellUrl()
  let shellUrlValid = false
  let shellUrlObj: URL | null = null
  
  try {
    if (SHELL_URL && !SHELL_URL.includes('$(') && !SHELL_URL.includes('${')) {
      shellUrlObj = new URL(SHELL_URL)
      shellUrlValid = true
    }
  } catch (error) {
    console.error('Error parsing shell URL:', error)
  }

  // First priority: Check if there's a stored referrer in sessionStorage
  // BUT VALIDATE IT - make sure it's from shell, not from another microservice
  const storedReferrer = sessionStorage.getItem(referrerKey)
  if (storedReferrer) {
    try {
      const referrerUrl = new URL(storedReferrer)
      
      // Validate: Only use referrer if it's from shell
      if (isShellUrl(storedReferrer)) {
        // Don't log URLs to prevent exposing sensitive environment variables
        sessionStorage.removeItem(referrerKey)
        window.location.href = storedReferrer
        return
      } else {
        // Invalid referrer (from another microservice) - remove it and continue
        // Don't log URLs to prevent exposing sensitive environment variables
        console.warn('⚠️ Stored referrer is not from shell, ignoring')
        sessionStorage.removeItem(referrerKey)
      }
    } catch (error) {
      // Invalid URL format - remove it and continue
      // Don't log URLs to prevent exposing sensitive environment variables
      console.warn('⚠️ Invalid stored referrer URL format, removing')
      sessionStorage.removeItem(referrerKey)
    }
  }

  // Second priority: Check if we came from the shell app via referrer
  // BUT VALIDATE IT - make sure it's from shell
  if (document.referrer) {
    try {
      const referrerUrl = new URL(document.referrer)
      
      // Validate: Only use referrer if it's from shell
      if (isShellUrl(document.referrer)) {
        console.log('✅ Using validated document.referrer:', document.referrer)
        window.location.href = document.referrer
        return
      } else {
        console.warn('⚠️ Document referrer is not from shell, ignoring:', document.referrer)
      }
    } catch (error) {
      // Invalid referrer URL, continue to fallback
      console.warn('⚠️ Invalid document.referrer URL format')
    }
  }

  // Third priority: Determine dashboard based on user role
  // This is ALWAYS valid and will work
  if (shellUrlValid && shellUrlObj) {
    const dashboardUrl = getDashboardUrl(SHELL_URL)
    // Don't log URLs to prevent exposing sensitive environment variables
    window.location.href = dashboardUrl
    return
  }

  // Last resort: Try to construct a valid dashboard URL
  // Even if shell URL detection failed, try to use current origin patterns
  try {
    const currentHost = window.location.hostname
    
    // For Azure deployments, try to construct shell URL
    if (currentHost.includes('azurewebsites.net')) {
      const hostParts = currentHost.split('.')
      if (hostParts.length > 0) {
        const appServiceName = hostParts[0]
        const shellAppServiceName = appServiceName
          .replace(/hrms-mfe|hrms|financial-mfe|financial|crm-mfe|crm|inventory-mfe|inventory|sales-mfe|sales|admin-mfe|admin/, 'shell')
          .replace(/-mfe-appservice/, '-appservice')
          .replace(/-appservice-appservice/, '-appservice')
        
        if (shellAppServiceName !== appServiceName) {
          const region = hostParts.length > 1 ? hostParts[1] : 'centralindia-01'
          const fallbackShellUrl = `https://${shellAppServiceName}.${region}.azurewebsites.net`
          const dashboardUrl = getDashboardUrl(fallbackShellUrl)
          // Don't log URLs to prevent exposing sensitive environment variables
          window.location.href = dashboardUrl
          return
        }
      }
    }
    
    // For localhost, try port 3000
    if (currentHost.includes('localhost') || currentHost.includes('127.0.0.1')) {
      const fallbackShellUrl = window.location.origin.replace(/:\d+$/, ':3000')
      const dashboardUrl = getDashboardUrl(fallbackShellUrl)
      // Don't log URLs to prevent exposing sensitive environment variables
      window.location.href = dashboardUrl
      return
    }
  } catch (error) {
    console.error('Error in fallback navigation:', error)
  }

  // Ultimate last resort: Try to navigate to /dashboard on current origin
  // This might not work if we're on a microservice, but it's better than nothing
  try {
    console.warn('⚠️ All navigation methods failed, trying /dashboard on current origin')
    window.location.href = '/dashboard'
  } catch (error) {
    console.error('❌ Error navigating back to dashboard:', error)
  }
}


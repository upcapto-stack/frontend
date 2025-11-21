/**
 * Shared utility function for back navigation in microservices
 * Handles redirecting back to shell dashboard with proper referrer handling
 */

/**
 * Get the shell URL from environment variable or current origin
 */
function getShellUrl(): string {
  if (typeof window === 'undefined') {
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
 * Handle back navigation to shell dashboard
 * Priority:
 * 1. Check sessionStorage for stored referrer (e.g., 'hrms_referrer', 'crm_referrer')
 * 2. Check document.referrer if it's from shell
 * 3. Fallback to shell dashboard (tenant-admin)
 * 
 * @param referrerKey - The sessionStorage key to check for stored referrer (e.g., 'hrms_referrer', 'crm_referrer')
 */
export function handleBackToShell(referrerKey: string = 'shell_referrer'): void {
  if (typeof window === 'undefined') return

  // First priority: Check if there's a stored referrer in sessionStorage
  const storedReferrer = sessionStorage.getItem(referrerKey)
  if (storedReferrer) {
    sessionStorage.removeItem(referrerKey)
    window.location.href = storedReferrer
    return
  }

  // Second priority: Check if we came from the shell app via referrer
  if (document.referrer) {
    try {
      const referrerUrl = new URL(document.referrer)
      
      // Check if referrer is from shell (not from current microservice)
      if (referrerUrl.hostname.includes('shell') || 
          referrerUrl.pathname.includes('tenant-admin') ||
          (!window.location.hostname.includes(referrerUrl.hostname) && 
           (referrerUrl.hostname.includes('localhost') || referrerUrl.hostname.includes('azurewebsites')))) {
        window.location.href = document.referrer
        return
      }
    } catch {
      // Invalid referrer URL, continue to fallback
    }
  }

  // Third priority: Direct navigation to tenant-admin dashboard
  try {
    const SHELL_URL = getShellUrl()
    // Validate that SHELL_URL is a valid URL
    if (SHELL_URL && !SHELL_URL.includes('$(') && !SHELL_URL.includes('${')) {
      const shellUrlObj = new URL(SHELL_URL)
      const dashboardUrl = `${shellUrlObj.origin}/tenant-admin`
      window.location.href = dashboardUrl
      return
    }
  } catch (error) {
    console.error('Error constructing shell URL:', error)
  }

  // Last resort: Try to navigate to tenant-admin on current origin
  // This won't work if we're on a microservice, but it's better than nothing
  try {
    window.location.href = '/tenant-admin'
  } catch (error) {
    console.error('Error navigating back to dashboard:', error)
  }
}


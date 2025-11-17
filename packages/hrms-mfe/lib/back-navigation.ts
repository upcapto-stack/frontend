/**
 * Shared utility function for back navigation in microservices
 * Handles redirecting back to shell dashboard with proper referrer handling
 */

/**
 * Get the shell URL from environment variable or current origin
 */
function getShellUrl(): string {
  if (typeof window !== 'undefined') {
    return process.env.NEXT_PUBLIC_SHELL_URL || window.location.origin.replace(/:\d+$/, ':3000')
  }
  return process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'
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
  const SHELL_URL = getShellUrl()
  if (document.referrer) {
    try {
      const referrerUrl = new URL(document.referrer)
      const shellUrl = new URL(SHELL_URL)
      
      // Check if referrer is from shell (not from current microservice)
      if (referrerUrl.origin === shellUrl.origin || 
          referrerUrl.hostname.includes('shell') ||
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
  const dashboardUrl = `${SHELL_URL}/tenant-admin`
  window.location.href = dashboardUrl
}


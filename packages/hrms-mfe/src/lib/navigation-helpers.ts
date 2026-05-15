/**
 * Navigation Helpers for HRMS MFE
 * Uses Navigation SDK for Shell-aware navigation; optional referrer key uses legacy sessionStorage flow.
 */

import { createMFENavigator } from '@etelios/shared/lib/navigation-sdk'
import { handleBackToShell as handleBackToShellWithReferrer } from './back-navigation'

/**
 * Handle back navigation to Shell.
 * With `referrerKey`, uses sessionStorage-backed flow (e.g. hrms_referrer).
 * Without it, uses Navigation SDK source context.
 */
export function handleBackToShell(referrerKey?: string): void {
  if (referrerKey) {
    handleBackToShellWithReferrer(referrerKey)
    return
  }
  const navigator = createMFENavigator('hrms')
  navigator.backToSource()
}

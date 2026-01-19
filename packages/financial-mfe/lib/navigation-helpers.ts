/**
 * Navigation Helpers for HRMS MFE
 * Uses Navigation SDK for Shell-aware navigation
 */

import { createMFENavigator } from '@etelios/shared/lib/navigation-sdk'

/**
 * Handle back navigation to Shell
 * Uses Navigation SDK to return to actual source page
 */
export function handleBackToShell(): void {
  const navigator = createMFENavigator('financial')
  navigator.backToSource()
}

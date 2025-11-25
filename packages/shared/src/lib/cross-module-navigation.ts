/**
 * Cross-Module Navigation Utilities
 * Helper functions for navigating between micro-frontends
 */

import type { ModuleType } from '../types/module'
export type { ModuleType }

/**
 * Get module URL from environment variables
 */
export function getModuleUrl(module: ModuleType): string {
  if (typeof window === 'undefined') return ''
  
  const envMap: Record<ModuleType, string> = {
    hrms: process.env.NEXT_PUBLIC_HRMS_MFE_URL || 'http://localhost:3002',
    crm: process.env.NEXT_PUBLIC_CRM_MFE_URL || 'http://localhost:3001',
    financial: process.env.NEXT_PUBLIC_FINANCIAL_MFE_URL || 'http://localhost:3004',
    inventory: process.env.NEXT_PUBLIC_INVENTORY_MFE_URL || 'http://localhost:3003',
    sales: process.env.NEXT_PUBLIC_SALES_MFE_URL || 'http://localhost:3005',
    admin: process.env.NEXT_PUBLIC_ADMIN_MFE_URL || 'http://localhost:3006',
    shell: process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000',
  }
  
  return envMap[module] || ''
}

/**
 * Build full URL for a module path
 */
export function buildModuleUrl(module: ModuleType, path: string): string {
  const moduleUrl = getModuleUrl(module)
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
  
  // Remove leading slash from path if present
  const cleanPath = path.startsWith('/') ? path.slice(1) : path
  
  // If module URL is same origin, use relative path
  if (typeof window !== 'undefined' && moduleUrl.includes(window.location.hostname)) {
    return `${basePath}/${cleanPath}`
  }
  
  // Otherwise use full URL
  return `${moduleUrl}${basePath}/${cleanPath}`
}

/**
 * Navigate to a module path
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


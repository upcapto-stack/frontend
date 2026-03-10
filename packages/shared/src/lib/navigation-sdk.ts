/**
 * @file Navigation SDK - Shell-Owned Navigation Coordination
 * @architecture Industry-standard MFE navigation with explicit intent system
 * 
 * PROBLEM SOLVED (from forensic analysis):
 * - Section 1: Split-brain navigation ownership
 * - Section 3: Distributed navigation decisions
 * - Section 4: MFEs calling router.back() blindly
 * - Section 9: No centralized navigation contract
 * 
 * DESIGN PRINCIPLES:
 * 1. Shell is the SINGLE navigation authority
 * 2. MFEs emit navigation INTENTS, Shell executes
 * 3. All cross-app navigation is explicit and trackable
 * 4. Browser history is managed by Shell only
 * 5. Deep URLs are preserved and recoverable
 */

import type { ModuleType } from '../types/module'
import { getModuleUrl } from './cross-module-navigation'

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

/**
 * Navigation Intent - What the MFE wants to do
 * MFEs NEVER navigate directly, they emit intents
 */
export type NavigationIntent = 
  | { type: 'BACK_TO_SOURCE'; context?: Record<string, any> }
  | { type: 'BACK_TO_SHELL_ROOT' }
  | { type: 'NAVIGATE_TO_MODULE'; module: MFEModule; path: string }
  | { type: 'BACK_ONE_LEVEL'; fallbackPath?: string }
  | { type: 'LOGOUT' }
  | { type: 'EXTERNAL_URL'; url: string }

/**
 * MFE Modules Registry
 */
export type MFEModule = 
  | 'shell'
  | 'hrms'
  | 'crm'
  | 'sales'
  | 'financial'
  | 'inventory'
  | 'admin'

/**
 * Navigation Context - Passed from Shell to MFE
 * Contains everything MFE needs to know about where it came from
 */
export interface NavigationContext {
  sourceUrl: string              // Full URL of the page that navigated to MFE
  sourceModule: MFEModule         // Which module initiated navigation
  timestamp: number               // When navigation occurred
  userId?: string                 // User context
  userRole?: string               // User role for routing decisions
  metadata?: Record<string, any>  // Additional context
}

/**
 * Navigation Event - Emitted by MFEs, consumed by Shell
 */
export interface NavigationEvent {
  intent: NavigationIntent
  from: {
    module: MFEModule
    path: string
    timestamp: number
  }
}

// ============================================================================
// URL PARAMETER CONSTANTS
// ============================================================================

/**
 * Standard URL params for cross-app navigation
 * Using URL params because sessionStorage is cross-origin blocked
 */
export const NAV_PARAMS = {
  /** Navigation context (base64 encoded JSON) */
  CONTEXT: '_nav_ctx',
  /** One-time auth transfer code */
  AUTH_CODE: '_auth_code',
  /** Navigation intent for Shell to process */
  INTENT: '_nav_intent',
} as const

// ============================================================================
// NAVIGATION CONTEXT MANAGER
// ============================================================================

/**
 * Manages navigation context using URL params (cross-origin safe)
 * 
 * REPLACES: sessionStorage cross-origin usage (Section 6 - always returns null)
 */
export class NavigationContextManager {
  private static readonly STORAGE_KEY = 'etelios_nav_context'
  
  /**
   * Store navigation context for SAME-ORIGIN use only
   * For cross-origin, use URL params
   */
  static storeLocal(context: NavigationContext): void {
    if (typeof window === 'undefined') return
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(context))
    } catch (error) {
      console.warn('[NavSDK] Failed to store context locally:', error)
    }
  }
  
  /**
   * Retrieve navigation context from multiple sources (priority order)
   * 1. URL params (for cross-origin navigation)
   * 2. localStorage (for same-origin or page refresh)
   */
  static retrieve(): NavigationContext | null {
    if (typeof window === 'undefined') return null
    
    // Priority 1: URL params (cross-origin safe)
    const urlContext = this.retrieveFromUrl()
    if (urlContext) {
      // Store locally for future use and remove from URL
      this.storeLocal(urlContext)
      this.removeFromUrl()
      return urlContext
    }
    
    // Priority 2: localStorage (same origin or persisted)
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY)
      return stored ? JSON.parse(stored) : null
    } catch (error) {
      console.warn('[NavSDK] Failed to retrieve context:', error)
      return null
    }
  }
  
  /**
   * Extract navigation context from URL params
   */
  private static retrieveFromUrl(): NavigationContext | null {
    if (typeof window === 'undefined') return null
    
    try {
      const urlParams = new URLSearchParams(window.location.search)
      const contextParam = urlParams.get(NAV_PARAMS.CONTEXT)
      
      if (!contextParam) return null
      
      // Decode base64 → JSON
      const decoded = atob(contextParam)
      const context = JSON.parse(decoded) as NavigationContext
      
      console.log('✅ [NavSDK] Retrieved context from URL:', {
        sourceUrl: context.sourceUrl,
        sourceModule: context.sourceModule,
      })
      
      return context
    } catch (error) {
      console.error('❌ [NavSDK] Failed to parse context from URL:', error)
      return null
    }
  }
  
  /**
   * Remove navigation context from URL (clean up after retrieval)
   * Uses history.replaceState to avoid creating history entry
   * 
   * FIXES: Section 5 - History pollution from middleware redirects
   */
  private static removeFromUrl(): void {
    if (typeof window === 'undefined') return
    
    try {
      const url = new URL(window.location.href)
      url.searchParams.delete(NAV_PARAMS.CONTEXT)
      url.searchParams.delete(NAV_PARAMS.AUTH_CODE)
      url.searchParams.delete(NAV_PARAMS.INTENT)
      
      const newUrl = url.pathname + (url.search || '') + url.hash
      window.history.replaceState({}, '', newUrl)
      
      console.log('🔒 [NavSDK] Cleaned navigation params from URL')
    } catch (error) {
      console.error('❌ [NavSDK] Failed to clean URL:', error)
    }
  }
  
  /**
   * Clear stored context (on logout or explicit clear)
   */
  static clear(): void {
    if (typeof window === 'undefined') return
    localStorage.removeItem(this.STORAGE_KEY)
  }
  
  /**
   * Encode navigation context to URL-safe format
   */
  static encode(context: NavigationContext): string {
    const json = JSON.stringify(context)
    return btoa(json)
  }
}

// ============================================================================
// NAVIGATION INTENT EMITTER (FOR MFEs)
// ============================================================================

/**
 * MFE Navigation API
 * MFEs use this to emit navigation intents
 * 
 * REPLACES: Direct router.back(), window.location.href, etc.
 * FIXES: Section 4 - MFEs calling router.back() blindly
 */
export class MFENavigator {
  private currentModule: MFEModule
  
  constructor(module: MFEModule) {
    this.currentModule = module
  }
  
  /**
   * Navigate back to the Shell page that opened this MFE
   * 
   * REPLACES: handleBackToShell() 120-line complexity
   * FIXES: Section 3 - Why user lands on Shell root
   */
  backToSource(): void {
    const context = NavigationContextManager.retrieve()
    
    if (context && context.sourceUrl) {
      console.log('📍 [NavSDK] Navigating back to source:', context.sourceUrl)
      this.executeNavigation(context.sourceUrl)
    } else {
      console.warn('⚠️ [NavSDK] No source context, falling back to Shell root')
      this.backToShellRoot()
    }
  }
  
  /**
   * Navigate to Shell root (role-based dashboard)
   */
  backToShellRoot(): void {
    const shellUrl = this.getModuleBaseUrl('shell')
    const context = NavigationContextManager.retrieve()
    
    // Use role-based dashboard if available
    const dashboardPath = this.getDashboardPath(context?.userRole)
    const targetUrl = `${shellUrl}${dashboardPath}`
    
    console.log('🏠 [NavSDK] Navigating to Shell root:', targetUrl)
    this.executeNavigation(targetUrl)
  }
  
  /**
   * Navigate to another MFE module
   */
  navigateToModule(module: MFEModule, path: string = '/'): void {
    const baseUrl = this.getModuleBaseUrl(module)
    
    // Create navigation context
    const context: NavigationContext = {
      sourceUrl: window.location.href,
      sourceModule: this.currentModule,
      timestamp: Date.now(),
      metadata: {
        intent: 'cross_module_navigation',
      },
    }
    
    // Build URL with context
    const url = new URL(path, baseUrl)
    url.searchParams.set(NAV_PARAMS.CONTEXT, NavigationContextManager.encode(context))
    
    console.log('🔀 [NavSDK] Cross-module navigation:', {
      from: this.currentModule,
      to: module,
      path,
    })
    
    this.executeNavigation(url.toString())
  }
  
  /**
   * Navigate back one level in current MFE (internal navigation)
   * Uses pathname manipulation, NOT browser history
   * 
   * REPLACES: BackButton.tsx getParentRoute() logic
   */
  backOneLevel(fallbackPath: string = '/'): string {
    const pathname = window.location.pathname
    const segments = pathname.split('/').filter(Boolean)
    
    if (segments.length > 1) {
      segments.pop()
      return '/' + segments.join('/')
    }
    
    return fallbackPath
  }
  
  /**
   * Execute navigation (private helper)
   * Uses window.location.href for cross-origin navigation
   */
  private executeNavigation(url: string): void {
    if (typeof window === 'undefined') return
    window.location.href = url
  }
  
  /**
   * Get module base URL (uses getModuleUrl so ALB → custom domain resolved when on app.etelios.com)
   */
  private getModuleBaseUrl(module: MFEModule): string {
    if (typeof window === 'undefined') return ''
    const url = getModuleUrl(module as ModuleType)
    if (url) return url
    const envMap: Record<MFEModule, string> = {
      shell: process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000',
      hrms: process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:3002',
      crm: process.env.NEXT_PUBLIC_CRM_URL || 'http://localhost:3001',
      sales: process.env.NEXT_PUBLIC_SALES_URL || 'http://localhost:3005',
      financial: process.env.NEXT_PUBLIC_FINANCIAL_URL || 'http://localhost:3004',
      inventory: process.env.NEXT_PUBLIC_INVENTORY_URL || 'http://localhost:3003',
      admin: process.env.NEXT_PUBLIC_ADMIN_URL || 'http://localhost:3006',
    }
    return envMap[module] || ''
  }
  
  /**
   * Get role-based dashboard path
   */
  private getDashboardPath(role?: string): string {
    if (!role) return '/dashboard'
    
    const normalizedRole = role.toLowerCase().replace(/-/g, '')
    
    if (normalizedRole === 'superadmin') {
      return '/tenant-admin' // Or admin MFE URL
    }
    
    if (normalizedRole === 'admin' || normalizedRole === 'tenantadmin') {
      return '/tenant-admin'
    }
    
    return '/dashboard'
  }
}

// ============================================================================
// SHELL NAVIGATION COORDINATOR
// ============================================================================

/**
 * Shell-side navigation coordination
 * Handles navigation TO MFEs with proper context
 * 
 * FIXES: Section 7 - Shell stores wrong referrer (role dashboard instead of source)
 */
export class ShellNavigationCoordinator {
  /**
   * Navigate to MFE with full context preservation
   * 
   * REPLACES: Sidebar.tsx onClick logic that stores role dashboard
   * FIXES: Preserves ACTUAL source URL, not constructed dashboard
   */
  static async navigateToMFE(
    targetModule: MFEModule,
    targetPath: string = '/',
    options?: {
      userRole?: string
      userId?: string
      metadata?: Record<string, any>
    }
  ): Promise<void> {
    if (typeof window === 'undefined') return
    
    // Create navigation context with ACTUAL source URL
    const context: NavigationContext = {
      sourceUrl: window.location.href, // ← ACTUAL URL, not role dashboard!
      sourceModule: 'shell',
      timestamp: Date.now(),
      userRole: options?.userRole,
      userId: options?.userId,
      metadata: options?.metadata,
    }
    
    // Get target MFE base URL and build final URL without duplicating path (e.g. .../hrms + /hrms => .../hrms)
    const baseUrl = this.getModuleBaseUrl(targetModule)
    const url = this.buildMFEUrl(baseUrl, targetPath)
    
    // Add navigation context to URL
    url.searchParams.set(NAV_PARAMS.CONTEXT, NavigationContextManager.encode(context))
    
    // Add secure token transfer
    await this.addSecureTokenTransfer(url)
    
    console.log('🚀 [NavSDK] Shell navigating to MFE:', {
      from: window.location.href,
      to: url.toString(),
      module: targetModule,
    })
    
    // Execute navigation
    window.location.href = url.toString()
  }
  
  /**
   * Add secure token transfer to URL
   * Uses sessionStorage secure code (same origin) or direct token (cross origin)
   */
  private static async addSecureTokenTransfer(url: URL): Promise<void> {
    try {
      // Get token from localStorage
      const token = localStorage.getItem('access_token') || 
                    localStorage.getItem('accessToken') ||
                    localStorage.getItem('token')
      
      if (!token || token.length < 20 || token.includes('mock') || token.startsWith('mock-')) {
        return
      }
      
      const refreshToken = localStorage.getItem('refresh_token')
      const userDataStr = localStorage.getItem('user_data') || localStorage.getItem('userData')
      
      let user: any = null
      if (userDataStr) {
        try {
          user = JSON.parse(userDataStr)
        } catch (e) {}
      }
      
      // Check if same origin
      const shellOrigin = window.location.origin
      const targetOrigin = url.origin
      const isSameOrigin = shellOrigin === targetOrigin
      
      if (isSameOrigin) {
        // Same origin: Use sessionStorage secure code (works!)
        const { storeTokenWithCode } = await import('./secure-token-transfer')
        const code = storeTokenWithCode(token, user, refreshToken || undefined)
        url.searchParams.set('code', code)
        console.log('🔐 [NavSDK] Same-origin: Using secure code')
      } else {
        // Cross origin: Add token directly (will be cleaned by NavigationContextHandler)
        url.searchParams.set('token', token)
        if (user) {
          url.searchParams.set('user', btoa(JSON.stringify(user)))
        }
        if (refreshToken && !refreshToken.includes('mock')) {
          url.searchParams.set('refreshToken', refreshToken)
        }
        console.log('🔐 [NavSDK] Cross-origin: Using direct token (will be cleaned)')
      }
    } catch (error) {
      console.error('❌ [NavSDK] Token transfer error:', error)
    }
  }
  
  /**
   * Build MFE URL from base URL and path without duplicating path segment.
   * e.g. baseUrl "http://alb/hrms" + path "/hrms" or "/" => "http://alb/hrms" (not .../hrms/hrms)
   */
  private static buildMFEUrl(baseUrl: string, targetPath: string): URL {
    const normalizedBase = baseUrl.trim().replace(/\/+$/, '')
    let path = targetPath.trim() || '/'
    if (!path.startsWith('/')) path = '/' + path

    try {
      const base = new URL(normalizedBase)
      const basePathname = base.pathname.replace(/\/+$/, '') // e.g. "" or "/hrms"
      if (basePathname) {
        const lastSegment = basePathname.split('/').filter(Boolean).pop() // e.g. "hrms"
        const segmentPrefix = '/' + lastSegment
        // Strip leading /hrms from path so we never get .../hrms/hrms
        if (path === segmentPrefix || path === segmentPrefix + '/') path = '/'
        else if (path.startsWith(segmentPrefix + '/')) path = path.slice(segmentPrefix.length) || '/'
      }
      const pathSuffix = path === '/' ? '' : path
      const fullUrl = normalizedBase + pathSuffix
      return new URL(fullUrl)
    } catch {
      return new URL(targetPath, baseUrl)
    }
  }

  /**
   * Get module base URL (uses getModuleUrl so ALB → custom domain resolved when on app.etelios.com)
   */
  private static getModuleBaseUrl(module: MFEModule): string {
    const url = getModuleUrl(module as ModuleType)
    if (url) return url
    const envMap: Record<MFEModule, string> = {
      shell: process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000',
      hrms: process.env.NEXT_PUBLIC_HRMS_URL || 'http://localhost:3002',
      crm: process.env.NEXT_PUBLIC_CRM_URL || 'http://localhost:3001',
      sales: process.env.NEXT_PUBLIC_SALES_URL || 'http://localhost:3005',
      financial: process.env.NEXT_PUBLIC_FINANCIAL_URL || 'http://localhost:3004',
      inventory: process.env.NEXT_PUBLIC_INVENTORY_URL || 'http://localhost:3003',
      admin: process.env.NEXT_PUBLIC_ADMIN_URL || 'http://localhost:3006',
    }
    return envMap[module] || ''
  }
}

// ============================================================================
// CONVENIENCE EXPORTS
// ============================================================================

/**
 * Factory function to create MFE navigator instance
 */
export function createMFENavigator(module: MFEModule): MFENavigator {
  return new MFENavigator(module)
}

/**
 * Check if current environment is Shell
 */
export function isShellEnvironment(): boolean {
  if (typeof window === 'undefined') return false
  const shellUrl = getModuleUrl('shell') || process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000'
  try {
    const currentOrigin = window.location.origin
    const shellOrigin = new URL(shellUrl).origin
    return currentOrigin === shellOrigin
  } catch {
    return false
  }
}

/**
 * Get current module from environment
 */
export function getCurrentModule(): MFEModule | null {
  if (typeof window === 'undefined') return null
  
  const origin = window.location.origin
  const modules: MFEModule[] = ['shell', 'hrms', 'crm', 'sales', 'financial', 'inventory', 'admin']
  for (const module of modules) {
    const url = getModuleUrl(module as ModuleType) || (module === 'shell' ? process.env.NEXT_PUBLIC_SHELL_URL : undefined) ||
      (module === 'hrms' ? process.env.NEXT_PUBLIC_HRMS_URL : undefined) ||
      (module === 'crm' ? process.env.NEXT_PUBLIC_CRM_URL : undefined) ||
      (module === 'sales' ? process.env.NEXT_PUBLIC_SALES_URL : undefined) ||
      (module === 'financial' ? process.env.NEXT_PUBLIC_FINANCIAL_URL : undefined) ||
      (module === 'inventory' ? process.env.NEXT_PUBLIC_INVENTORY_URL : undefined) ||
      (module === 'admin' ? process.env.NEXT_PUBLIC_ADMIN_URL : undefined)
    if (url) {
      try {
        const moduleOrigin = new URL(url).origin
        if (origin === moduleOrigin) return module
      } catch {
        continue
      }
    }
  }
  
  // Fallback: check port numbers
  const port = window.location.port
  const portMap: Record<string, MFEModule> = {
    '3000': 'shell',
    '3001': 'crm',
    '3002': 'hrms',
    '3003': 'inventory',
    '3004': 'financial',
    '3005': 'sales',
    '3006': 'admin',
  }
  
  return portMap[port] || null
}

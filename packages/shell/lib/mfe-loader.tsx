'use client'

import React, { Suspense, lazy, ComponentType } from 'react'
import { Card, CardContent } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Loader2, X, Info, Check, X as XIcon, Info as InfoIcon, Check as CheckIcon } from 'lucide-react'

/**
 * Micro-Frontend Dynamic Loader
 * Loads remote micro-frontends at runtime with error boundaries and loading states
 */

// Loading Component
function LoadingFallback({ message = 'Loading module...' }: { message?: string }) {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <Card className="w-full max-w-md">
        <CardContent className="p-12 text-center">
          <Loader2 className="h-16 w-16 mx-auto mb-4 text-blue-400 animate-spin" />
          <h3 className="text-xl font-semibold text-white mb-2">
            {message}
          </h3>
          <p className="text-gray-200">
            Please wait while we load the module...
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

// Error Boundary Component
class MFEErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback?: React.ReactNode },
  { hasError: boolean; error?: Error }
> {
  constructor(props: any) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('MFE Error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="flex items-center justify-center min-h-screen">
          <Card className="w-full max-w-md border-red-200 dark:border-red-800">
            <CardContent className="p-12 text-center">
              <div className="h-16 w-16 mx-auto mb-4 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <span className="text-3xl">⚠️</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Failed to Load Module
              </h3>
              <p className="text-gray-200 mb-4">
                {this.state.error?.message || 'An error occurred while loading the module'}
              </p>
              <Button 
                onClick={() => window.location.reload()}
                className="bg-gradient-to-r from-blue-600 to-purple-600"
              >
                Reload Page
              </Button>
            </CardContent>
          </Card>
        </div>
      )
    }

    return this.props.children
  }
}

/**
 * Get MFE URL with production-safe fallback
 * In production, environment variables are required
 */
function getMFEUrl(envVar: string | undefined, moduleName: string, defaultPort: number): string {
  // Production: Use environment variable only
  if (envVar && !envVar.includes('$(') && !envVar.includes('${')) {
    return envVar
  }
  
  // Development fallback: use localhost only in dev mode
  if (process.env.NODE_ENV === 'development') {
    console.warn(
      `⚠️  NEXT_PUBLIC_${moduleName.toUpperCase()}_MFE_URL is not set. ` +
      `Using localhost:${defaultPort} for development. ` +
      `For production, please set the environment variable in your deployment configuration.`
    )
    return `http://localhost:${defaultPort}`
  }
  
  // Production: log error if environment variable is missing
  console.error(
    `❌ NEXT_PUBLIC_${moduleName.toUpperCase()}_MFE_URL is not set. ` +
    `This is required for production deployment. ` +
    `Please configure it in your deployment environment settings.`
  )
  
  // Return empty string to prevent loading from wrong URL
  return ''
}

/**
 * Resolve MFE URL at runtime so custom domain + HTTPS is used when user is on app.etelios.com
 * and env points to ALB. Use when fetching remoteEntry or loading scripts.
 */
function resolveMfeUrl(url: string): string {
  if (typeof window === 'undefined' || !url?.trim()) return url || ''
  const trimmed = url.trim()
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) return trimmed
  try {
    const u = new URL(trimmed)
    const origin = window.location.origin
    const protocol = window.location.protocol
    const hostname = window.location.hostname
    const isAlbHost = u.hostname.includes('elb.amazonaws.com')
    const isCustomDomain = hostname.includes('etelios.com') || (protocol === 'https:' && !hostname.includes('elb.amazonaws.com') && !hostname.includes('localhost'))
    if (isAlbHost && isCustomDomain && protocol === 'https:') {
      const path = u.pathname.replace(/\/$/, '') || ''
      return path ? (origin + (path.startsWith('/') ? path : '/' + path)).replace(/\/$/, '') || origin : origin
    }
  } catch {
    // ignore
  }
  return trimmed
}

// Micro-Frontend Configuration
const MFE_CONFIG = {
  crm: {
    url: getMFEUrl(process.env.NEXT_PUBLIC_CRM_MFE_URL, 'CRM_MFE', 3001),
    scope: 'crm',
    module: './Dashboard'
  },
  hrms: {
    url: getMFEUrl(process.env.NEXT_PUBLIC_HRMS_MFE_URL, 'HRMS_MFE', 3002),
    scope: 'hrms',
    module: './Dashboard'
  },
  inventory: {
    url: getMFEUrl(process.env.NEXT_PUBLIC_INVENTORY_MFE_URL, 'INVENTORY_MFE', 3003),
    scope: 'inventory',
    module: './Dashboard'
  },
  financial: {
    url: getMFEUrl(process.env.NEXT_PUBLIC_FINANCIAL_MFE_URL, 'FINANCIAL_MFE', 3004),
    scope: 'financial',
    module: './Dashboard'
  },
  sales: {
    url: getMFEUrl(process.env.NEXT_PUBLIC_SALES_MFE_URL, 'SALES_MFE', 3005),
    scope: 'sales',
    module: './Dashboard'
  },
  admin: {
    url: getMFEUrl(process.env.NEXT_PUBLIC_ADMIN_MFE_URL, 'ADMIN_MFE', 3006),
    scope: 'admin',
    module: './Dashboard'
  }
}

// Dynamic import function
async function loadRemoteModule(
  remoteName: string,
  modulePath: string
): Promise<ComponentType<any>> {
  try {
    // Check if Module Federation is available
    // @ts-expect-error - Dynamic import
    const container = window[remoteName]
    
    if (!container) {
      throw new Error(`Remote module "${remoteName}" not found. Module Federation may not be configured.`)
    }

    // Check if webpack share scopes are available
    // @ts-expect-error - Webpack global
    if (typeof __webpack_share_scopes__ === 'undefined' || !__webpack_share_scopes__.default) {
      throw new Error(`Module Federation share scopes not available. Module Federation may be disabled.`)
    }

    // Initialize the container
    // @ts-expect-error - Webpack global
    await container.init(__webpack_share_scopes__.default)

    // Get the module
    const factory = await container.get(modulePath)
    
    if (typeof factory !== 'function') {
      throw new Error(`Module factory is not a function. Got: ${typeof factory}`)
    }
    
    const Module = factory()

    if (!Module) {
      throw new Error(`Module factory returned undefined or null`)
    }

    return Module.default || Module
  } catch (error) {
    console.error(`Failed to load remote module: ${remoteName}/${modulePath}`, error)
    throw error
  }
}

// Lazy load micro-frontend
export function loadMicroFrontend(mfeName: keyof typeof MFE_CONFIG) {
  const config = MFE_CONFIG[mfeName]
  
  return lazy(async (): Promise<{ default: React.ComponentType<Record<string, unknown>> }> => {
    try {
      // Check if Module Federation is available before attempting to load
      // @ts-expect-error - Dynamic import
      if (typeof window === 'undefined' || !window[config.scope]) {
        // Module Federation not available - return a fallback component
        return {
          default: () => (
            <div className="flex items-center justify-center min-h-screen">
              <Card className="w-full max-w-md border-yellow-200 dark:border-yellow-800">
                <CardContent className="p-12 text-center">
                  <div className="h-16 w-16 mx-auto mb-4 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                    <InfoIcon className="h-8 w-8 text-yellow-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Module Federation Not Available
                  </h3>
                  <p className="text-gray-200 mb-4">
                    The {mfeName} micro-frontend is not available via Module Federation.
                    Please ensure Module Federation is properly configured.
                  </p>
                  <Button 
                    onClick={() => window.location.reload()}
                    className="bg-gradient-to-r from-blue-600 to-purple-600"
                  >
                    Reload Page
                  </Button>
                </CardContent>
              </Card>
            </div>
          )
        }
      }
      
      const Component = await loadRemoteModule(config.scope, config.module)
      return { default: Component as React.ComponentType<Record<string, unknown>> }
    } catch (error) {
      console.error(`Failed to load ${mfeName} micro-frontend:`, error)
      // Return a fallback component instead of throwing
      return {
        default: () => (
          <div className="flex items-center justify-center min-h-screen">
            <Card className="w-full max-w-md border-red-200 dark:border-red-800">
              <CardContent className="p-12 text-center">
                <div className="h-16 w-16 mx-auto mb-4 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                  <XIcon className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  Failed to Load Module
                </h3>
                <p className="text-gray-200 mb-4">
                  {error instanceof Error ? error.message : 'An error occurred while loading the module'}
                </p>
                <Button 
                  onClick={() => window.location.reload()}
                  className="bg-gradient-to-r from-blue-600 to-purple-600"
                >
                  Reload Page
                </Button>
              </CardContent>
            </Card>
          </div>
        )
      }
    }
  })
}

// HOC to wrap MFE with error boundary and loading state
export function withMFE<P extends object>(
  Component: ComponentType<P>,
  loadingMessage?: string
) {
  return function MFEWrapper(props: P) {
    return (
      <MFEErrorBoundary>
        <Suspense fallback={<LoadingFallback message={loadingMessage} />}>
          <Component {...props} />
        </Suspense>
      </MFEErrorBoundary>
    )
  }
}

// Check if MFE is available
export async function checkMFEAvailability(mfeName: keyof typeof MFE_CONFIG): Promise<boolean> {
  const config = MFE_CONFIG[mfeName]
  const url = resolveMfeUrl(config.url)
  if (!url) return false
  try {
    const response = await fetch(`${url}/_next/static/chunks/remoteEntry.js`, {
      method: 'HEAD',
      mode: 'no-cors'
    })
    return true
  } catch (error) {
    return false
  }
}

// Preload MFE
export async function preloadMFE(mfeName: keyof typeof MFE_CONFIG): Promise<void> {
  const config = MFE_CONFIG[mfeName]
  const url = resolveMfeUrl(config.url)
  if (!url) return Promise.reject(new Error(`MFE URL not resolved for ${mfeName}`))
  const script = document.createElement('script')
  script.src = `${url}/_next/static/chunks/remoteEntry.js`
  script.async = true
  
  return new Promise((resolve, reject) => {
    script.onload = () => resolve()
    script.onerror = reject
    document.head.appendChild(script)
  })
}

// Export individual loaders
export const CRMModule = loadMicroFrontend('crm')
export const HRMSModule = loadMicroFrontend('hrms')
export const InventoryModule = loadMicroFrontend('inventory')
export const FinancialModule = loadMicroFrontend('financial')
export const SalesModule = loadMicroFrontend('sales')
export const AdminModule = loadMicroFrontend('admin')

export default {
  loadMicroFrontend,
  withMFE,
  checkMFEAvailability,
  preloadMFE
}

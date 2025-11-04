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
    </div>
  )
}

    return this.props.children
  }
}

// Micro-Frontend Configuration
const MFE_CONFIG = {
  crm: {
    url: process.env.NEXT_PUBLIC_CRM_MFE_URL || 'http://localhost:3001',
    scope: 'crm',
    module: './Dashboard'
  },
  hrms: {
    url: process.env.NEXT_PUBLIC_HRMS_MFE_URL || 'http://localhost:3002',
    scope: 'hrms',
    module: './Dashboard'
  },
  inventory: {
    url: process.env.NEXT_PUBLIC_INVENTORY_MFE_URL || 'http://localhost:3003',
    scope: 'inventory',
    module: './Dashboard'
  },
  financial: {
    url: process.env.NEXT_PUBLIC_FINANCIAL_MFE_URL || 'http://localhost:3004',
    scope: 'financial',
    module: './Dashboard'
  },
  sales: {
    url: process.env.NEXT_PUBLIC_SALES_MFE_URL || 'http://localhost:3005',
    scope: 'sales',
    module: './Dashboard'
  },
  admin: {
    url: process.env.NEXT_PUBLIC_ADMIN_MFE_URL || 'http://localhost:3006',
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
    // @ts-expect-error - Dynamic import
    const container = window[remoteName]
    
    if (!container) {
      throw new Error(`Remote module "${remoteName}" not found`)
    }

    // Initialize the container
    await container.init(__webpack_share_scopes__.default)

    // Get the module
    const factory = await container.get(modulePath)
    const Module = factory()

    return Module.default || Module
  } catch (error) {
    console.error(`Failed to load remote module: ${remoteName}/${modulePath}`, error)
    throw error
  }
}

// Lazy load micro-frontend
export function loadMicroFrontend(mfeName: keyof typeof MFE_CONFIG) {
  const config = MFE_CONFIG[mfeName]
  
  return lazy(async () => {
    try {
      const Component = await loadRemoteModule(config.scope, config.module)
      return { default: Component }
    } catch (error) {
      console.error(`Failed to load ${mfeName} micro-frontend:`, error)
      throw error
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
  
  try {
    const response = await fetch(`${config.url}/_next/static/chunks/remoteEntry.js`, {
      method: 'HEAD',
      mode: 'no-cors'
    })
    return true
  } catch (error) {
    console.warn(`MFE ${mfeName} not available at ${config.url}`)
    return false
  }
}

// Preload MFE
export async function preloadMFE(mfeName: keyof typeof MFE_CONFIG): Promise<void> {
  const config = MFE_CONFIG[mfeName]
  
  const script = document.createElement('script')
  script.src = `${config.url}/_next/static/chunks/remoteEntry.js`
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

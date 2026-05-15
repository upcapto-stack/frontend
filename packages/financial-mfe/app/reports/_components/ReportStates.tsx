'use client'

import { Button } from '@/components/ui/button'

export function LoadingSpinner({ label = 'Loading report data…' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center min-h-[12rem] gap-3 text-gray-600 dark:text-gray-300">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
      <span className="text-sm">{label}</span>
    </div>
  )
}

function isGatewayRouteNotFoundMessage(message: string): boolean {
  return (
    /route not found/i.test(message) ||
    /does not exist or may require authentication/i.test(message)
  )
}

export function ErrorBanner({ message, onRetry }: { message: string; onRetry?: () => void }) {
  const gatewayHint = isGatewayRouteNotFoundMessage(message)
  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950/40">
      <p className="whitespace-pre-wrap break-all text-sm text-red-800 dark:text-red-200">⚠ {message}</p>
      {gatewayHint ? (
        <p className="mt-2 text-xs text-red-900/75 dark:text-red-200/75">
          Backend/gateway response — not a missing Next.js page. If the URL above is Shell only (
          <code className="rounded bg-red-100 px-0.5 font-mono text-[11px] dark:bg-red-900/50">:3000</code>
          ) with no Financial port, fix embed / env; otherwise register that path on the API.
        </p>
      ) : null}
      {onRetry ? (
        <Button type="button" variant="link" className="mt-1 h-auto p-0 text-blue-600" onClick={onRetry}>
          Retry
        </Button>
      ) : null}
    </div>
  )
}

export function EmptyReportState({ message = 'No data available for selected filters' }: { message?: string }) {
  return (
    <div className="py-16 text-center text-sm text-gray-500 dark:text-gray-400">{message}</div>
  )
}

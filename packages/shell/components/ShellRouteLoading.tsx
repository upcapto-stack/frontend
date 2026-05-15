/**
 * Shared segment loading UI (App Router `loading.tsx` boundaries).
 */
export function ShellRouteLoading() {
  return (
    <div className="flex min-h-[200px] w-full items-center justify-center" aria-label="Loading">
      <div className="flex flex-col items-center gap-3">
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600"
          role="status"
          aria-hidden="true"
        />
        <p className="text-sm text-gray-500">Loading...</p>
      </div>
    </div>
  )
}

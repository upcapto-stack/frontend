/**
 * Global loading UI for route transitions (App Router).
 * Shown while segment content is loading.
 */
export default function Loading() {
  return (
    <div className="flex min-h-[200px] w-full items-center justify-center" aria-label="Loading">
      <div className="flex flex-col items-center gap-3">
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent"
          role="status"
          aria-hidden="true"
        />
        <p className="text-sm text-muted-foreground">Loading...</p>
      </div>
    </div>
  )
}

'use client'

/**
 * Minimal error boundary - no shared context or hooks that can break prerender.
 * Avoids Next.js 15 prerender useContext null error (see next.js#82366).
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white dark:bg-gray-900">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Something went wrong!</h2>
      <button
        onClick={() => reset()}
        className="mt-4 rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
      >
        Try again
      </button>
    </div>
  )
}

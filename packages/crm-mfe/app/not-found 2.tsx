/**
 * Minimal not-found page - Server Component only, no context/hooks.
 * Avoids Next.js 15 prerender useContext null error (see next.js#82366).
 */
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white dark:bg-gray-900">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Not Found</h2>
      <p className="mt-2 text-gray-600 dark:text-gray-400">Could not find requested resource</p>
    </div>
  )
}

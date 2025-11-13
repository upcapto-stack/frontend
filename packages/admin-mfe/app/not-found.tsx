'use client'

export const dynamic = 'force-dynamic'
export const dynamicParams = true

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Not Found</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Could not find requested resource</p>
      </div>
    </div>
  )
}

import Link from 'next/link'
import Layout from '@/components/layout/Layout'
import { POS_ROUTES } from '@/lib/pos-routes'

export default function PosOpticalLayout({ children }: { children: React.ReactNode }) {
  return (
    <Layout>
      <div className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 text-sm">
          <Link href={POS_ROUTES.dashboard} className="font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
            POS
          </Link>
          <span className="text-gray-300 dark:text-gray-600">/</span>
          <span className="font-semibold text-gray-900 dark:text-white">Optical</span>
          <span className="hidden text-xs text-gray-400 sm:inline">— GST, Rx, workshop</span>
          <span className="grow" />
          <Link href={POS_ROUTES.optical.orders} className="text-blue-600 hover:underline dark:text-blue-400">
            Orders
          </Link>
          <Link href={POS_ROUTES.optical.newOrder} className="text-blue-600 hover:underline dark:text-blue-400">
            New order
          </Link>
        </div>
        <p className="mx-auto max-w-6xl px-4 pb-2 text-xs text-gray-500 dark:text-gray-400">
          Future business lines can follow <code className="rounded bg-gray-100 px-1 dark:bg-gray-800">/pos/&lt;category&gt;/…</code> the same way.
        </p>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-6">{children}</div>
    </Layout>
  )
}

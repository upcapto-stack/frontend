'use client'

import Layout from '@/components/layout/Layout'
import SmartAnalytics from '@/components/ai/SmartAnalytics'

// Force dynamic rendering to avoid SSR issues with auth
export const dynamic = 'force-dynamic'

export default function SmartAnalyticsPage() {
  return (
    <Layout>
      <div className="p-6">
        <SmartAnalytics />
      </div>
    </Layout>
  )
}

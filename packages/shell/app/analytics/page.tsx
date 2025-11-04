'use client'

import AdminLayout from '../../components/layout/AdminLayout'
import CompleteAnalytics from '../../components/analytics/CompleteAnalytics'

export default function AnalyticsPage() {
  return (
    <AdminLayout>
      <div className="p-4 sm:p-6">
        <CompleteAnalytics />
      </div>
    </AdminLayout>
  )
}


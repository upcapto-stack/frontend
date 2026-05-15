'use client'

import AdminLayout from '@/components/layout/AdminLayout'
import { FinancialReportsIframe } from '@/components/reports/FinancialReportsIframe'

export default function ShellReportsFinancialHubPage() {
  return (
    <AdminLayout>
      <div className="p-2 sm:p-4">
        <FinancialReportsIframe financialPath="/reports" title="Reports hub" />
      </div>
    </AdminLayout>
  )
}
